var n0=0,Sd=1,i0=2;var pr=1,s0=2,go=3,es=0,mn=1,Pn=2,ci=0,xo=1,xs=2,bd=3,wd=4,kc=5;var _s=100,r0=101,o0=102,a0=103,l0=104,zc=200,_o=201,c0=202,u0=203,Td=204,Ad=205,h0=206,d0=207,f0=208,p0=209,m0=210,g0=211,x0=212,_0=213,v0=214,oc=0,ac=1,lc=2,$r=3,cc=4,uc=5,hc=6,dc=7,Ed=0,y0=1,M0=2,ts=0,Rd=1,Cd=2,Pd=3,Fa=4,Id=5,Ld=6,Dd=7;var Nd=300,vs=301,ks=302,Oa=303,Ba=304,vi=1e3,$i=1001,fc=1002,Qt=1003,Gc=1004;var Ud=1005;var Hn=1006,S0=1007;var mr=1008;var jn=1009,Fd=1010,Od=1011,vo=1012,Vc=1013,Ui=1014,Xn=1015,_n=1016,Hc=1017,Wc=1018,gr=1020,Bd=35902,kd=35899,zd=1021,Gd=1022,Fi=1023,Zi=1026,ns=1027,Xc=1028,qc=1029,zs=1030,Yc=1031;var $c=1033,ka=33776,za=33777,Ga=33778,Va=33779,Zc=35840,Jc=35841,Kc=35842,jc=35843,Qc=36196,eu=37492,tu=37496,nu=37488,iu=37489,Ha=37490,su=37491,ru=37808,ou=37809,au=37810,lu=37811,cu=37812,uu=37813,hu=37814,du=37815,fu=37816,pu=37817,mu=37818,gu=37819,xu=37820,_u=37821,vu=36492,yu=36494,Mu=36495,Su=36283,bu=36284,Wa=36285,wu=36286;var la=2300,pc=2301,ic=2302,cd=2303,ud=2400,hd=2401,dd=2402;var b0=3200;var Tu=0,w0=1,Oi="",Ut="srgb",ca="srgb-linear",ua="linear",Ft="srgb";var sc=7680;var T0=519,A0=512,E0=513,R0=514,Vd=515,C0=516,P0=517,Hd=518,Wd=519,Xd=35044;var qd="300 es",xi=2e3,Zr=2001;function cx(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var ux={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ux.Float16Array=Float16Array);function hx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function I0(){let i=Jr("canvas");return i.style.display="block",i}var fp={},Kr=null;function ha(...i){let e="THREE."+i.shift();Kr?Kr("log",e,...i):console.log(e,...i)}function L0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=L0(i);let e="THREE."+i.shift();if(Kr)Kr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ke(...i){i=L0(i);let e="THREE."+i.shift();if(Kr)Kr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function _i(...i){let e=i.join(" ");e in fp||(fp[e]=!0,nt(...i))}function D0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var N0={[oc]:oc,[lc]:hc,[cc]:cc,[$r]:uc,[ac]:ac,[hc]:lc,[dc]:dc,[uc]:$r},Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pp=1234567,sa=Math.PI/180,ar=180/Math.PI;function ys(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function vt(i,e,t){return Math.max(e,Math.min(t,i))}function Yd(i,e){return(i%e+e)%e}function dx(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function fx(i,e,t){return i!==e?(t-i)/(e-i):0}function ra(i,e,t){return(1-t)*i+t*e}function px(i,e,t,n){return ra(i,e,1-Math.exp(-t*n))}function mx(i,e=1){return e-Math.abs(Yd(i,e*2)-e)}function gx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function xx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function _x(i,e){return i+Math.floor(Math.random()*(e-i+1))}function vx(i,e){return i+Math.random()*(e-i)}function yx(i){return i*(.5-Math.random())}function Mx(i){i!==void 0&&(pp=i);let e=pp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sx(i){return i*sa}function bx(i){return i*ar}function wx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Tx(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Xa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ax(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),h=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*d,l*h,a*c);break;case"YZY":i.set(l*h,a*u,l*d,a*c);break;case"ZXZ":i.set(l*d,l*h,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*u,a*c);break;default:nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Au(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $d(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Au(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Zd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Au(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Rt={DEG2RAD:sa,RAD2DEG:ar,generateUUID:ys,clamp:vt,euclideanModulo:Yd,mapLinear:dx,inverseLerp:fx,lerp:ra,damp:px,pingpong:mx,smoothstep:gx,smootherstep:xx,randInt:_x,randFloat:vx,randFloatSpread:yx,seededRandom:Mx,degToRad:Sx,radToDeg:bx,isPowerOfTwo:wx,ceilPowerOfTwo:Tx,floorPowerOfTwo:Xa,setQuaternionFromProperEuler:Ax,normalize:Zd,denormalize:$d},ie=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},on=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(d!==_||l!==h||c!==f||u!==p){let m=l*h+c*f+u*p+d*_;m<0&&(h=-h,f=-f,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let M=Math.acos(m),A=Math.sin(M);g=Math.sin(g*M)/A,a=Math.sin(a*M)/A,l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+_*a}else{l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+_*a;let M=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=M,c*=M,u*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[o],h=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+u*d+l*f-c*h,e[t+1]=l*p+u*h+c*d-a*f,e[t+2]=c*p+u*f+a*h-l*d,e[t+3]=u*p-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),d=a(r/2),h=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Oh.copy(this).projectOnVector(e),this.sub(Oh)}reflect(e){return this.sub(Oh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oh=new R,mp=new on,rt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],_=s[0],m=s[3],g=s[6],M=s[1],A=s[4],b=s[7],E=s[2],S=s[5],x=s[8];return r[0]=o*_+a*M+l*E,r[3]=o*m+a*A+l*S,r[6]=o*g+a*b+l*x,r[1]=c*_+u*M+d*E,r[4]=c*m+u*A+d*S,r[7]=c*g+u*b+d*x,r[2]=h*_+f*M+p*E,r[5]=h*m+f*A+p*S,r[8]=h*g+f*b+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,p=t*d+n*h+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=d*_,e[1]=(s*c-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=h*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bh.makeScale(e,t)),this}rotate(e){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bh.makeRotation(-e)),this}translate(e,t){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bh=new rt,gp=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xp=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ex(){let i={enabled:!0,workingColorSpace:ca,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ft&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ft&&(s.r=Yr(s.r),s.g=Yr(s.g),s.b=Yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?ua:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ca]:{primaries:e,whitePoint:n,transfer:ua,toXYZ:gp,fromXYZ:xp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:Ft,toXYZ:gp,fromXYZ:xp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),i}var At=Ex();function fs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rr,mc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rr===void 0&&(Rr=Jr("canvas")),Rr.width=e.width,Rr.height=e.height;let s=Rr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Jr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fs(t[n]/255)*255):t[n]=fs(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rx=0,jr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(kh(s[o].image)):r.push(kh(s[o]))}else r=kh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function kh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var Cx=0,zh=new R,Fn=class i extends Ji{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=$i,s=$i,r=Hn,o=mr,a=Fi,l=jn,c=i.DEFAULT_ANISOTROPY,u=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=ys(),this.name="",this.source=new jr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zh).x}get height(){return this.source.getSize(zh).y}get depth(){return this.source.getSize(zh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vi:e.x=e.x-Math.floor(e.x);break;case $i:e.x=e.x<0?0:1;break;case fc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vi:e.y=e.y-Math.floor(e.y);break;case $i:e.y=e.y<0?0:1;break;case fc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Nd;Fn.DEFAULT_ANISOTROPY=1;var kt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=vt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,b=(f+1)/2,E=(g+1)/2,S=(u+h)/4,x=(d+_)/4,v=(p+m)/4;return A>b&&A>E?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=S/n,r=x/n):b>E?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=S/s,r=v/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=v/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(d-_)/M,this.z=(h-u)/M,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gc=class extends Ji{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Fn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new jr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends gc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},da=class extends Fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xc=class extends Fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Et=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,u,d,h,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,d,h,f,p,_,m)}set(e,t,n,s,r,o,a,l,c,u,d,h,f,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Cr.setFromMatrixColumn(e,0).length(),r=1/Cr.setFromMatrixColumn(e,1).length(),o=1/Cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,f=o*d,p=a*u,_=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=h-_*c,t[9]=-a*l,t[2]=_-h*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,p=c*u,_=c*d;t[0]=h+_*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=_+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,p=c*u,_=c*d;t[0]=h-_*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,p=a*u,_=a*d;t[0]=l*u,t[4]=p*c-f,t[8]=h*c+_,t[1]=l*d,t[5]=_*c+h,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=_-h*d,t[8]=p*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+p,t[10]=h-_*d}else if(e.order==="XZY"){let h=o*l,f=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+_,t[5]=o*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Px,e,Ix)}lookAt(e,t,n){let s=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),Cs.crossVectors(n,ii),Cs.lengthSq()===0&&(Math.abs(n.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),Cs.crossVectors(n,ii)),Cs.normalize(),wl.crossVectors(ii,Cs),s[0]=Cs.x,s[4]=wl.x,s[8]=ii.x,s[1]=Cs.y,s[5]=wl.y,s[9]=ii.y,s[2]=Cs.z,s[6]=wl.z,s[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],_=n[6],m=n[10],g=n[14],M=n[3],A=n[7],b=n[11],E=n[15],S=s[0],x=s[4],v=s[8],L=s[12],P=s[1],D=s[5],O=s[9],F=s[13],k=s[2],V=s[6],X=s[10],H=s[14],J=s[3],z=s[7],Z=s[11],fe=s[15];return r[0]=o*S+a*P+l*k+c*J,r[4]=o*x+a*D+l*V+c*z,r[8]=o*v+a*O+l*X+c*Z,r[12]=o*L+a*F+l*H+c*fe,r[1]=u*S+d*P+h*k+f*J,r[5]=u*x+d*D+h*V+f*z,r[9]=u*v+d*O+h*X+f*Z,r[13]=u*L+d*F+h*H+f*fe,r[2]=p*S+_*P+m*k+g*J,r[6]=p*x+_*D+m*V+g*z,r[10]=p*v+_*O+m*X+g*Z,r[14]=p*L+_*F+m*H+g*fe,r[3]=M*S+A*P+b*k+E*J,r[7]=M*x+A*D+b*V+E*z,r[11]=M*v+A*O+b*X+E*Z,r[15]=M*L+A*F+b*H+E*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],_=e[7],m=e[11],g=e[15],M=l*f-c*h,A=a*f-c*d,b=a*h-l*d,E=o*f-c*u,S=o*h-l*u,x=o*d-a*u;return t*(_*M-m*A+g*b)-n*(p*M-m*E+g*S)+s*(p*A-_*E+g*x)-r*(p*b-_*S+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],_=e[13],m=e[14],g=e[15],M=t*a-n*o,A=t*l-s*o,b=t*c-r*o,E=n*l-s*a,S=n*c-r*a,x=s*c-r*l,v=u*_-d*p,L=u*m-h*p,P=u*g-f*p,D=d*m-h*_,O=d*g-f*_,F=h*g-f*m,k=M*F-A*O+b*D+E*P-S*L+x*v;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/k;return e[0]=(a*F-l*O+c*D)*V,e[1]=(s*O-n*F-r*D)*V,e[2]=(_*x-m*S+g*E)*V,e[3]=(h*S-d*x-f*E)*V,e[4]=(l*P-o*F-c*L)*V,e[5]=(t*F-s*P+r*L)*V,e[6]=(m*b-p*x-g*A)*V,e[7]=(u*x-h*b+f*A)*V,e[8]=(o*O-a*P+c*v)*V,e[9]=(n*P-t*O-r*v)*V,e[10]=(p*S-_*b+g*M)*V,e[11]=(d*b-u*S-f*M)*V,e[12]=(a*L-o*D-l*v)*V,e[13]=(t*D-n*L+s*v)*V,e[14]=(_*A-p*E-m*M)*V,e[15]=(u*E-d*A+h*M)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,p=r*d,_=o*u,m=o*d,g=a*d,M=l*c,A=l*u,b=l*d,E=n.x,S=n.y,x=n.z;return s[0]=(1-(_+g))*E,s[1]=(f+b)*E,s[2]=(p-A)*E,s[3]=0,s[4]=(f-b)*S,s[5]=(1-(h+g))*S,s[6]=(m+M)*S,s[7]=0,s[8]=(p+A)*x,s[9]=(m-M)*x,s[10]=(1-(h+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Cr.set(s[0],s[1],s[2]).length(),a=Cr.set(s[4],s[5],s[6]).length(),l=Cr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ci.copy(this);let c=1/o,u=1/a,d=1/l;return Ci.elements[0]*=c,Ci.elements[1]*=c,Ci.elements[2]*=c,Ci.elements[4]*=u,Ci.elements[5]*=u,Ci.elements[6]*=u,Ci.elements[8]*=d,Ci.elements[9]*=d,Ci.elements[10]*=d,t.setFromRotationMatrix(Ci),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=xi,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===xi)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Zr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=xi,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===xi)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Zr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Cr=new R,Ci=new Et,Px=new R(0,0,0),Ix=new R(1,1,1),Cs=new R,wl=new R,ii=new R,_p=new Et,vp=new on,Kn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-vt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _p.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_p,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vp.setFromEuler(this),this.setFromQuaternion(vp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var Qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Lx=0,yp=new R,Pr=new on,ls=new Et,Tl=new R,$o=new R,Dx=new R,Nx=new on,Mp=new R(1,0,0),Sp=new R(0,1,0),bp=new R(0,0,1),wp={type:"added"},Ux={type:"removed"},Ir={type:"childadded",child:null},Gh={type:"childremoved",child:null},Vh=!0,Hh=!0,Vt=class i extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new Kn,n=new on,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new rt}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=Vh,this.matrixWorldAutoUpdate=Hh,this.matrixWorldNeedsUpdate=!1,this.layers=new Qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.premultiply(Pr),this}rotateX(e){return this.rotateOnAxis(Mp,e)}rotateY(e){return this.rotateOnAxis(Sp,e)}rotateZ(e){return this.rotateOnAxis(bp,e)}translateOnAxis(e,t){return yp.copy(e).applyQuaternion(this.quaternion),this.position.add(yp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mp,e)}translateY(e){return this.translateOnAxis(Sp,e)}translateZ(e){return this.translateOnAxis(bp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ls.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tl.copy(e):Tl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ls.lookAt($o,Tl,this.up):ls.lookAt(Tl,$o,this.up),this.quaternion.setFromRotationMatrix(ls),s&&(ls.extractRotation(s.matrixWorld),Pr.setFromRotationMatrix(ls),this.quaternion.premultiply(Pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wp),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ux),Gh.child=e,this.dispatchEvent(Gh),Gh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ls.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ls.multiply(e.parent.matrixWorld)),e.applyMatrix4(ls),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wp),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,e,Dx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,Nx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){_i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){_i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hh=e}};Vt.DEFAULT_UP=new R(0,1,0);var Cn=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fx={type:"move"},eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},U0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},tr={h:0,s:0,l:0};function Wh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var De=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=At.workingColorSpace){if(e=Yd(e,1),t=vt(t,0,1),n=vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Wh(o,r,e+1/3),this.g=Wh(o,r,e),this.b=Wh(o,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=U0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}copyLinearToSRGB(e){return this.r=Yr(e.r),this.g=Yr(e.g),this.b=Yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return At.workingToColorSpace(Un.copy(this),e),Math.round(vt(Un.r*255,0,255))*65536+Math.round(vt(Un.g*255,0,255))*256+Math.round(vt(Un.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(Un.copy(this),t);let n=Un.r,s=Un.g,r=Un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=Ut){At.workingToColorSpace(Un.copy(this),e);let t=Un.r,n=Un.g,s=Un.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(tr),Pi.s===0&&(Pi.h=tr.h),tr.s===0&&(tr.h=Pi.h);let n=ra(Pi.h,tr.h,t),s=ra(Pi.s,tr.s,t),r=ra(Pi.l,tr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new De;De.NAMES=U0;var fa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new De(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var to=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ii=new R,cs=new R,Xh=new R,us=new R,Lr=new R,Dr=new R,Tp=new R,qh=new R,Yh=new R,$h=new R,Zh=new kt,Jh=new kt,Kh=new kt,no=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ii.subVectors(e,t),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ii.subVectors(s,t),cs.subVectors(n,t),Xh.subVectors(e,t);let o=Ii.dot(Ii),a=Ii.dot(cs),l=Ii.dot(Xh),c=cs.dot(cs),u=cs.dot(Xh),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,us)===null?!1:us.x>=0&&us.y>=0&&us.x+us.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,us)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,us.x),l.addScaledVector(o,us.y),l.addScaledVector(a,us.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Zh.setScalar(0),Jh.setScalar(0),Kh.setScalar(0),Zh.fromBufferAttribute(e,t),Jh.fromBufferAttribute(e,n),Kh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Zh,r.x),o.addScaledVector(Jh,r.y),o.addScaledVector(Kh,r.z),o}static isFrontFacing(e,t,n,s){return Ii.subVectors(n,t),cs.subVectors(e,t),Ii.cross(cs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ii.subVectors(this.c,this.b),cs.subVectors(this.a,this.b),Ii.cross(cs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Lr.subVectors(s,n),Dr.subVectors(r,n),qh.subVectors(e,n);let l=Lr.dot(qh),c=Dr.dot(qh);if(l<=0&&c<=0)return t.copy(n);Yh.subVectors(e,s);let u=Lr.dot(Yh),d=Dr.dot(Yh);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Lr,o);$h.subVectors(e,r);let f=Lr.dot($h),p=Dr.dot($h);if(p>=0&&f<=p)return t.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Dr,a);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return Tp.subVectors(r,s),a=(d-u)/(d-u+(f-p)),t.copy(s).addScaledVector(Tp,a);let g=1/(m+_+h);return o=_*g,a=h*g,t.copy(n).addScaledVector(Lr,o).addScaledVector(Dr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ki=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Li):Li.fromBufferAttribute(r,o),Li.applyMatrix4(e.matrixWorld),this.expandByPoint(Li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Al.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Al.copy(n.boundingBox)),Al.applyMatrix4(e.matrixWorld),this.union(Al)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Li),Li.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Zo),El.subVectors(this.max,Zo),Nr.subVectors(e.a,Zo),Ur.subVectors(e.b,Zo),Fr.subVectors(e.c,Zo),!jh(Ox,Nr,Ur,Fr,El)))return!1;Ps.subVectors(Ur,Nr),Is.subVectors(Fr,Ur),nr.subVectors(Nr,Fr);let t=[0,-Ps.z,Ps.y,0,-Is.z,Is.y,0,-nr.z,nr.y,Ps.z,0,-Ps.x,Is.z,0,-Is.x,nr.z,0,-nr.x,-Ps.y,Ps.x,0,-Is.y,Is.x,0,-nr.y,nr.x,0];return jh(t,Nr,Ur,Fr,El)?(Rl.crossVectors(Ps,Is),t=[Rl.x,Rl.y,Rl.z],jh(t,Nr,Ur,Fr,El)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hs=[new R,new R,new R,new R,new R,new R,new R,new R],Li=new R,Al=new Ki,Nr=new R,Ur=new R,Fr=new R,Ps=new R,Is=new R,nr=new R,Zo=new R,El=new R,Rl=new R,ir=new R,Ox=[1,0,0,0,1,0,0,0,1];function jh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ir.fromArray(i,r);let a=s.x*Math.abs(ir.x)+s.y*Math.abs(ir.y)+s.z*Math.abs(ir.z),l=e.dot(ir),c=t.dot(ir),u=n.dot(ir);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var fn=new R,Cl=new ie,Bx=0,pn=class extends Ji{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xd,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=e!==void 0?Au(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Cl.fromBufferAttribute(this,t),Cl.applyMatrix3(e),this.setXY(t,Cl.x,Cl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$d(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zd(e,this.array)}};var io=class extends pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var so=class extends pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends pn{constructor(e,t,n){super(new Float32Array(e),t,n)}},kx=new Ki,Jo=new R,Qh=new R,ps=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):kx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jo.subVectors(e,this.center);let t=Jo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Jo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jo.copy(e.center).add(Qh)),this.expandByPoint(Jo.copy(e.center).sub(Qh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zx=0,gi=new Et,ed=new Vt,Or=new R,si=new Ki,Ko=new Ki,qi=new R,Pl=new R,Il=new R,It=class i extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cx(e)?so:io)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return gi.makeRotationFromQuaternion(e),this.applyMatrix4(gi),this}rotateX(e){return gi.makeRotationX(e),this.applyMatrix4(gi),this}rotateY(e){return gi.makeRotationY(e),this.applyMatrix4(gi),this}rotateZ(e){return gi.makeRotationZ(e),this.applyMatrix4(gi),this}translate(e,t,n){return gi.makeTranslation(e,t,n),this.applyMatrix4(gi),this}scale(e,t,n){return gi.makeScale(e,t,n),this.applyMatrix4(gi),this}lookAt(e){return ed.lookAt(e),ed.updateMatrix(),this.applyMatrix4(ed.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new it(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];si.setFromBufferAttribute(r),this.morphTargetsRelative?(Pl.addVectors(this.boundingBox.min,si.min),Il.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Pl),this.boundingBox.expandByPoint(Il)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ko.setFromBufferAttribute(a),this.morphTargetsRelative?(Pl.addVectors(si.min,Ko.min),Il.addVectors(si.max,Ko.max),si.expandByPoint(Pl),si.expandByPoint(Il)):(si.expandByPoint(Ko.min),si.expandByPoint(Ko.max))}si.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)qi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(qi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)qi.fromBufferAttribute(a,c),l&&(Or.fromBufferAttribute(e,c),qi.add(Or)),s=Math.max(s,n.distanceToSquared(qi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new R,l[L]=new R;let u=new R,d=new R,h=new R,f=new ie,p=new ie,_=new ie,m=new R,g=new R;function M(L,P,D){c[L]=c[P]=c[D]=1,u.fromBufferAttribute(n,L),d.fromBufferAttribute(n,P),h.fromBufferAttribute(n,D),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,P),_.fromBufferAttribute(r,D),d.sub(u),h.sub(u),p.sub(f),_.sub(f);let O=1/(p.x*_.y-_.x*p.y);isFinite(O)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(O),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(O),a[L].add(m),a[P].add(m),a[D].add(m),l[L].add(g),l[P].add(g),l[D].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let L=0,P=A.length;L<P;++L){let D=A[L],O=D.start,F=D.count;for(let k=O,V=Math.min(e.count,O+F);k<V;k+=3)M(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let b=new R,E=new R,S=new R,x=new R;function v(L){S.fromBufferAttribute(s,L),x.copy(S);let P=a[L];b.copy(P),b.sub(S.multiplyScalar(S.dot(P))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),E.crossVectors(x,P);let O=E.dot(l[L])<0?-1:1;o.setXYZW(L,b.x,b.y,b.z,O)}for(let L=0,P=n.count;L<P;++L)c[L]&&v(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new R,r=new R,o=new R,a=new R,l=new R,c=new R,u=new R,d=new R;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qi.fromBufferAttribute(e,t),qi.normalize(),e.setXYZ(t,qi.x,qi.y,qi.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*u;for(let g=0;g<u;g++)h[p++]=c[f++]}return new pn(h,u,d)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},pa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xd,this.updateRanges=[],this.version=0,this.uuid=ys()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ap(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ap(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ap(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ys()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Vn=new R,ro=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Au(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix4(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyNormalMatrix(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.transformDirection(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ha("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new pn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ha("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$d(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zd(e,this.data.array)}},td=new R,Gx=new R,Vx=new rt,ri=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=td.subVectors(n,t).cross(Gx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(td),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vx.getNormalMatrix(e),s=this.coplanarPoint(td).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Hx=0,ji=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=xo,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Td,this.blendDst=Ad,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=$r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=T0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sc,this.stencilZFail=sc,this.stencilZPass=sc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new De().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ri().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ie().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},oo=class extends ji{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Br,jo=new R,kr=new R,zr=new R,Gr=new ie,Qo=new ie,F0=new Et,Ll=new R,ea=new R,Dl=new R,Ep=new ie,nd=new ie,Rp=new ie,ma=class extends Vt{constructor(e=new oo){if(super(),this.isSprite=!0,this.type="Sprite",Br===void 0){Br=new It;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new pa(t,5);Br.setIndex([0,1,2,0,2,3]),Br.setAttribute("position",new ro(n,3,0,!1)),Br.setAttribute("uv",new ro(n,2,3,!1))}this.geometry=Br,this.material=e,this.center=new ie(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ke('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),kr.setFromMatrixScale(this.matrixWorld),F0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),zr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&kr.multiplyScalar(-zr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Nl(Ll.set(-.5,-.5,0),zr,o,kr,s,r),Nl(ea.set(.5,-.5,0),zr,o,kr,s,r),Nl(Dl.set(.5,.5,0),zr,o,kr,s,r),Ep.set(0,0),nd.set(1,0),Rp.set(1,1);let a=e.ray.intersectTriangle(Ll,ea,Dl,!1,jo);if(a===null&&(Nl(ea.set(-.5,.5,0),zr,o,kr,s,r),nd.set(0,1),a=e.ray.intersectTriangle(Ll,Dl,ea,!1,jo),a===null))return;let l=e.ray.origin.distanceTo(jo);l<e.near||l>e.far||t.push({distance:l,point:jo.clone(),uv:no.getInterpolation(jo,Ll,ea,Dl,Ep,nd,Rp,new ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Nl(i,e,t,n,s,r){Gr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Qo.x=r*Gr.x-s*Gr.y,Qo.y=s*Gr.x+r*Gr.y):Qo.copy(Gr),i.copy(e),i.x+=Qo.x,i.y+=Qo.y,i.applyMatrix4(F0)}var ds=new R,id=new R,Ul=new R,Fl=new R,ao=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ds)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ds.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ds.copy(this.origin).addScaledVector(this.direction,t),ds.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){id.copy(e).add(t).multiplyScalar(.5),Ul.copy(t).sub(e).normalize(),Fl.copy(this.origin).sub(id);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ul),a=Fl.dot(this.direction),l=-Fl.dot(Ul),c=Fl.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*l-a,h=o*a-l,p=r*u,d>=0)if(h>=-p)if(h<=p){let _=1/u;d*=_,h*=_,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(id).addScaledVector(Ul,h),f}intersectSphere(e,t){if(e.radius<0)return null;ds.subVectors(e.center,this.origin);let n=ds.dot(this.direction),s=ds.dot(ds)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ds)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,p=t.x-o.x,_=t.y-o.y,m=t.z-o.z,g=n.x-o.x,M=n.y-o.y,A=n.z-o.z,b=Math.abs(l),E=Math.abs(c),S=Math.abs(u),x,v,L,P,D,O,F,k,V,X,H,J;if(b>=E&&b>=S?(L=l,O=d,V=p,J=g,l>=0?(x=c,v=u,P=h,D=f,F=_,k=m,X=M,H=A):(x=u,v=c,P=f,D=h,F=m,k=_,X=A,H=M)):E>=S?(L=c,O=h,V=_,J=M,c>=0?(x=u,v=l,P=f,D=d,F=m,k=p,X=A,H=g):(x=l,v=u,P=d,D=f,F=p,k=m,X=g,H=A)):(L=u,O=f,V=m,J=A,u>=0?(x=l,v=c,P=d,D=h,F=p,k=_,X=g,H=M):(x=c,v=l,P=h,D=d,F=_,k=p,X=M,H=g)),L===0)return null;let z=x/L,Z=v/L,fe=1/L,be=P-z*O,We=D-Z*O,j=F-z*V,ge=k-Z*V,ne=X-z*J,ce=H-Z*J,ae=ne*ge-ce*j,Pe=be*ce-We*ne,Mt=j*We-ge*be;if(s){if(ae<0||Pe<0||Mt<0)return null}else if((ae<0||Pe<0||Mt<0)&&(ae>0||Pe>0||Mt>0))return null;let Xe=ae+Pe+Mt;if(Xe===0)return null;let et=fe*(ae*O+Pe*V+Mt*J);return(Xe>0?et<0:et>0)?null:this.at(et/Xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class extends ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Ed,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cp=new Et,sr=new ao,Ol=new ps,Pp=new R,Bl=new R,kl=new R,zl=new R,Ip=new R,Lp=new R,Dp=new R,Gl=new ie,Vl=new ie,Hl=new ie,sd=new kt,Wl=new kt,Np=new R,Xl=new R,Ve=class extends Vt{constructor(e=new It,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Wl.setScalar(0);for(let c=0,u=o.length;c<u;c++){let d=l[c];d!==0&&(sd.fromBufferAttribute(o[c],t),a?Wl.addScaledVector(sd,d):Wl.addScaledVector(sd.sub(n),d))}n.add(Wl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ol.copy(n.boundingSphere),Ol.applyMatrix4(r),sr.copy(e.ray).recast(e.near),!(Ol.containsPoint(sr.origin)===!1&&(sr.intersectSphere(Ol,Pp)===null||sr.origin.distanceToSquared(Pp)>(e.far-e.near)**2))&&(Cp.copy(r).invert(),sr.copy(e.ray).applyMatrix4(Cp),!(n.boundingBox!==null&&sr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,sr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],g=o[m.materialIndex],M=Math.max(m.start,f.start),A=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=M,E=A;b<E;b+=3){let S=a.getX(b),x=a.getX(b+1),v=a.getX(b+2);s=ql(this,g,e,n,c,u,d,S,x,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let M=a.getX(m),A=a.getX(m+1),b=a.getX(m+2);s=ql(this,o,e,n,c,u,d,M,A,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],g=o[m.materialIndex],M=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=M,E=A;b<E;b+=3){let S=b,x=b+1,v=b+2;s=ql(this,g,e,n,c,u,d,S,x,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let M=m,A=m+1,b=m+2;s=ql(this,o,e,n,c,u,d,M,A,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Wx(i,e,t,n,s,r,o,a){let l;if(e.side===mn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===es,a),l===null)return null;Xl.copy(a),Xl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Xl);return c<t.near||c>t.far?null:{distance:c,point:Xl.clone(),object:i}}function ql(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Bl),i.getVertexAttribute("position",l,kl),i.getVertexAttribute("position",c,zl);let u=Wx(i,e,t,n,Bl,kl,zl,Np);if(u){let d=new R;no.getBarycoord(Np,Bl,kl,zl,d),s&&(i.getVertexAttribute("uv",a,Gl),i.getVertexAttribute("uv",l,Vl),i.getVertexAttribute("uv",c,Hl),u.uv=new ie().addScaledVector(Gl,d.x).addScaledVector(Vl,d.y).addScaledVector(Hl,d.z)),r&&(i.getVertexAttribute("uv1",a,Gl),i.getVertexAttribute("uv1",l,Vl),i.getVertexAttribute("uv1",c,Hl),u.uv1=new ie().addScaledVector(Gl,d.x).addScaledVector(Vl,d.y).addScaledVector(Hl,d.z)),o&&(i.getVertexAttribute("normal",a,Ip),i.getVertexAttribute("normal",l,Lp),i.getVertexAttribute("normal",c,Dp),u.normal=new R().addScaledVector(Ip,d.x).addScaledVector(Lp,d.y).addScaledVector(Dp,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new R,materialIndex:0};no.getNormal(Bl,kl,zl,h.normal),u.face=h,u.barycoord=d}return u}var ga=class extends Fn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Qt,u=Qt,d,h){super(null,o,a,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ds=class extends pn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vr=new Et,Up=new Et,Yl=[],Fp=new Ki,Xx=new Et,ta=new Ve,na=new ps,lo=class extends Ve{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ds(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Xx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ki),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vr),Fp.copy(e.boundingBox).applyMatrix4(Vr),this.boundingBox.union(Fp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ps),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vr),na.copy(e.boundingSphere).applyMatrix4(Vr),this.boundingSphere.union(na)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ta.geometry=this.geometry,ta.material=this.material,ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),na.copy(this.boundingSphere),na.applyMatrix4(n),e.ray.intersectsSphere(na)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vr),Up.multiplyMatrices(n,Vr),ta.matrixWorld=Up,ta.raycast(e,Yl);for(let o=0,a=Yl.length;o<a;o++){let l=Yl[o];l.instanceId=r,l.object=this,t.push(l)}Yl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ga(new Float32Array(s*this.count),s,this.count,Xc,Xn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},rr=new ps,qx=new ie(.5,.5),$l=new R,Ns=class{constructor(e=new ri,t=new ri,n=new ri,s=new ri,r=new ri,o=new ri){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],_=r[9],m=r[10],g=r[11],M=r[12],A=r[13],b=r[14],E=r[15];if(s[0].setComponents(c-o,f-u,g-p,E-M).normalize(),s[1].setComponents(c+o,f+u,g+p,E+M).normalize(),s[2].setComponents(c+a,f+d,g+_,E+A).normalize(),s[3].setComponents(c-a,f-d,g-_,E-A).normalize(),n)s[4].setComponents(l,h,m,b).normalize(),s[5].setComponents(c-l,f-h,g-m,E-b).normalize();else if(s[4].setComponents(c-l,f-h,g-m,E-b).normalize(),t===xi)s[5].setComponents(c+l,f+h,g+m,E+b).normalize();else if(t===Zr)s[5].setComponents(l,h,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rr)}intersectsSprite(e){rr.center.set(0,0,0);let t=qx.distanceTo(e.center);return rr.radius=.7071067811865476+t,rr.applyMatrix4(e.matrixWorld),this.intersectsSphere(rr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if($l.x=s.normal.x>0?e.max.x:e.min.x,$l.y=s.normal.y>0?e.max.y:e.min.y,$l.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($l)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Op=new Et,_c=class i{constructor(){this.coordinateSystem=xi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Op.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ns),n[s].setFromProjectionMatrix(Op,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ns),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var vc=class extends ji{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bp=new Et,fd=new ao,Zl=new ps,Jl=new R,xa=class extends Vt{constructor(e=new It,t=new vc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zl.copy(n.boundingSphere),Zl.applyMatrix4(s),Zl.radius+=r,e.ray.intersectsSphere(Zl)===!1)return;Bp.copy(s).invert(),fd.copy(e.ray).applyMatrix4(Bp);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=h,_=f;p<_;p++){let m=c.getX(p);Jl.fromBufferAttribute(d,m),kp(Jl,m,l,s,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=h,_=f;p<_;p++)Jl.fromBufferAttribute(d,p),kp(Jl,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function kp(i,e,t,n,s,r,o){let a=fd.distanceSqToPoint(i);if(a<t){let l=new R;fd.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var _a=class extends Fn{constructor(e=[],t=vs,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},oi=class extends Fn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ms=class extends Fn{constructor(e,t,n=Ui,s,r,o,a=Qt,l=Qt,c,u=Zi,d=1){if(u!==Zi&&u!==ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},va=class extends ms{constructor(e,t=Ui,n=vs,s,r,o=Qt,a=Qt,l,c=Zi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ya=class extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pt=class i extends It{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(d,2));function p(_,m,g,M,A,b,E,S,x,v,L){let P=b/x,D=E/v,O=b/2,F=E/2,k=S/2,V=x+1,X=v+1,H=0,J=0,z=new R;for(let Z=0;Z<X;Z++){let fe=Z*D-F;for(let be=0;be<V;be++){let We=be*P-O;z[_]=We*M,z[m]=fe*A,z[g]=k,c.push(z.x,z.y,z.z),z[_]=0,z[m]=0,z[g]=S>0?1:-1,u.push(z.x,z.y,z.z),d.push(be/x),d.push(1-Z/v),H+=1}}for(let Z=0;Z<v;Z++)for(let fe=0;fe<x;fe++){let be=h+fe+V*Z,We=h+fe+V*(Z+1),j=h+(fe+1)+V*(Z+1),ge=h+(fe+1)+V*Z;l.push(be,We,ge),l.push(We,j,ge),J+=6}a.addGroup(f,J,L),f+=J,h+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var On=class i extends It{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new R,u=new ie;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(a,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},mt=class i extends It{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],p=0,_=[],m=n/2,g=0;M(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new it(d,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(f,2));function M(){let b=new R,E=new R,S=0,x=(t-e)/n;for(let v=0;v<=r;v++){let L=[],P=v/r,D=P*(t-e)+e;for(let O=0;O<=s;O++){let F=O/s,k=F*l+a,V=Math.sin(k),X=Math.cos(k);E.x=D*V,E.y=-P*n+m,E.z=D*X,d.push(E.x,E.y,E.z),b.set(V,x,X).normalize(),h.push(b.x,b.y,b.z),f.push(F,1-P),L.push(p++)}_.push(L)}for(let v=0;v<s;v++)for(let L=0;L<r;L++){let P=_[L][v],D=_[L+1][v],O=_[L+1][v+1],F=_[L][v+1];(e>0||L!==0)&&(u.push(P,D,F),S+=3),(t>0||L!==r-1)&&(u.push(D,O,F),S+=3)}c.addGroup(g,S,0),g+=S}function A(b){let E=p,S=new ie,x=new R,v=0,L=b===!0?e:t,P=b===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,m*P,0),h.push(0,P,0),f.push(.5,.5),p++;let D=p;for(let O=0;O<=s;O++){let k=O/s*l+a,V=Math.cos(k),X=Math.sin(k);x.x=L*X,x.y=m*P,x.z=L*V,d.push(x.x,x.y,x.z),h.push(0,P,0),S.x=V*.5+.5,S.y=X*.5*P+.5,f.push(S.x,S.y),p++}for(let O=0;O<s;O++){let F=E+O,k=D+O;b===!0?u.push(k,k+1,F):u.push(k+1,k,F),v+=3}c.addGroup(g,v,b===!0?1:2),g+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(o-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ie:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,s=[],r=[],o=[],a=new R,l=new Et;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(vt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(vt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},co=class extends ai{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ie){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yc=class extends co{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Jd(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,s(o,a,h,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var zp=new R,Gp=new R,rd=new Jd,od=new Jd,ad=new Jd,Di=class extends ai{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Gp.subVectors(s[0],s[1]).add(s[0]),c=Gp);let d=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(zp.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=zp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),rd.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,_,m),od.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,_,m),ad.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(rd.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),od.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),ad.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(rd.calc(l),od.calc(l),ad.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Vp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Yx(i,e){let t=1-i;return t*t*e}function $x(i,e){return 2*(1-i)*i*e}function Zx(i,e){return i*i*e}function oa(i,e,t,n){return Yx(i,e)+$x(i,t)+Zx(i,n)}function Jx(i,e){let t=1-i;return t*t*t*e}function Kx(i,e){let t=1-i;return 3*t*t*i*e}function jx(i,e){return 3*(1-i)*i*i*e}function Qx(i,e){return i*i*i*e}function aa(i,e,t,n,s){return Jx(i,e)+Kx(i,t)+jx(i,n)+Qx(i,s)}var Ma=class extends ai{constructor(e=new ie,t=new ie,n=new ie,s=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ie){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(aa(e,s.x,r.x,o.x,a.x),aa(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mc=class extends ai{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(aa(e,s.x,r.x,o.x,a.x),aa(e,s.y,r.y,o.y,a.y),aa(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sa=class extends ai{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sc=class extends ai{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends ai{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(oa(e,s.x,r.x,o.x),oa(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends ai{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(oa(e,s.x,r.x,o.x),oa(e,s.y,r.y,o.y),oa(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Vp(a,l.x,c.x,u.x,d.x),Vp(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ie().fromArray(s))}return this}},bc=Object.freeze({__proto__:null,ArcCurve:yc,CatmullRomCurve3:Di,CubicBezierCurve:Ma,CubicBezierCurve3:Mc,EllipseCurve:co,LineCurve:Sa,LineCurve3:Sc,QuadraticBezierCurve:ba,QuadraticBezierCurve3:wa,SplineCurve:Ta}),wc=class extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new bc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},lr=class extends wc{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Sa(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ba(this.currentPoint.clone(),new ie(e,t),new ie(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ma(this.currentPoint.clone(),new ie(e,t),new ie(n,s),new ie(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ta(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new co(e,t,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Us=class extends lr{constructor(e){super(e),this.uuid=ys(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new lr().fromJSON(s))}return this}};function e_(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=O0(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=r_(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let u=a,d=l;for(let h=t;h<s;h+=t){let f=i[h],p=i[h+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>d&&(d=p)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return Aa(r,o,t,a,l,c,0),o}function O0(i,e,t,n,s){let r;if(s===g_(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Hp(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Hp(o/n|0,i[o],i[o+1],r);return r&&uo(r,r.next)&&(Ra(r),r=r.next),r}function cr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(uo(t,t.next)||jt(t.prev,t,t.next)===0)){if(Ra(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Aa(i,e,t,n,s,r,o){if(!i)return;!o&&r&&u_(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?n_(i,n,s,r):t_(i)){e.push(l.i,i.i,c.i),Ra(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=i_(cr(i),e),Aa(i,e,t,n,s,r,2)):o===2&&s_(i,e,t,n,s,r):Aa(cr(i),e,t,n,s,r,1);break}}}function t_(i){let e=i.prev,t=i,n=i.next;if(jt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),d=Math.min(a,l,c),h=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=d&&p.y<=f&&ia(s,a,r,l,o,c,p.x,p.y)&&jt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function n_(i,e,t,n){let s=i.prev,r=i,o=i.next;if(jt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,d=r.y,h=o.y,f=Math.min(a,l,c),p=Math.min(u,d,h),_=Math.max(a,l,c),m=Math.max(u,d,h),g=pd(f,p,e,t,n),M=pd(_,m,e,t,n),A=i.prevZ,b=i.nextZ;for(;A&&A.z>=g&&b&&b.z<=M;){if(A.x>=f&&A.x<=_&&A.y>=p&&A.y<=m&&A!==s&&A!==o&&ia(a,u,l,d,c,h,A.x,A.y)&&jt(A.prev,A,A.next)>=0||(A=A.prevZ,b.x>=f&&b.x<=_&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&ia(a,u,l,d,c,h,b.x,b.y)&&jt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;A&&A.z>=g;){if(A.x>=f&&A.x<=_&&A.y>=p&&A.y<=m&&A!==s&&A!==o&&ia(a,u,l,d,c,h,A.x,A.y)&&jt(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;b&&b.z<=M;){if(b.x>=f&&b.x<=_&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&ia(a,u,l,d,c,h,b.x,b.y)&&jt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function i_(i,e){let t=i;do{let n=t.prev,s=t.next.next;!uo(n,s)&&k0(n,t,t.next,s)&&Ea(n,s)&&Ea(s,n)&&(e.push(n.i,t.i,s.i),Ra(t),Ra(t.next),t=i=s),t=t.next}while(t!==i);return cr(t)}function s_(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&f_(o,a)){let l=z0(o,a);o=cr(o,o.next),l=cr(l,l.next),Aa(o,e,t,n,s,r,0),Aa(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function r_(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=O0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(d_(c))}s.sort(o_);for(let r=0;r<s.length;r++)t=a_(s[r],t);return t}function o_(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function a_(i,e){let t=l_(i,e);if(!t)return e;let n=z0(t,i);return cr(n,n.next),cr(t,t.next)}function l_(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(uo(i,t))return t;do{if(uo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&B0(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Ea(t,i)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&c_(o,t)))&&(o=t,u=d)}t=t.next}while(t!==a);return o}function c_(i,e){return jt(i.prev,i,e.prev)<0&&jt(e.next,i,i.next)<0}function u_(i,e,t,n){let s=i;do s.z===0&&(s.z=pd(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,h_(s)}function h_(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function pd(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function d_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function B0(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ia(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&B0(i,e,t,n,s,r,o,a)}function f_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!p_(i,e)&&(Ea(i,e)&&Ea(e,i)&&m_(i,e)&&(jt(i.prev,i,e.prev)||jt(i,e.prev,e))||uo(i,e)&&jt(i.prev,i,i.next)>0&&jt(e.prev,e,e.next)>0)}function jt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function uo(i,e){return i.x===e.x&&i.y===e.y}function k0(i,e,t,n){let s=jl(jt(i,e,t)),r=jl(jt(i,e,n)),o=jl(jt(t,n,i)),a=jl(jt(t,n,e));return!!(s!==r&&o!==a||s===0&&Kl(i,t,e)||r===0&&Kl(i,n,e)||o===0&&Kl(t,i,n)||a===0&&Kl(t,e,n))}function Kl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function jl(i){return i>0?1:i<0?-1:0}function p_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&k0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ea(i,e){return jt(i.prev,i,i.next)<0?jt(i,e,i.next)>=0&&jt(i,i.prev,e)>=0:jt(i,e,i.prev)<0||jt(i,i.next,e)<0}function m_(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function z0(i,e){let t=md(i.i,i.x,i.y),n=md(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Hp(i,e,t,n){let s=md(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ra(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function md(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function g_(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var gd=class{static triangulate(e,t,n=2){return e_(e,t,n)}},or=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Wp(e),Xp(n,e);let o=e.length;t.forEach(Wp);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Xp(n,t[l]);let a=gd.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Wp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Xp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ur=class i extends It{constructor(e=new Us([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new it(s,3)),this.setAttribute("uv",new it(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:x_,A,b=!1,E,S,x,v;if(g){A=g.getSpacedPoints(u),b=!0,h=!1;let re=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(u,re),S=new R,x=new R,v=new R}h||(m=0,f=0,p=0,_=0);let L=a.extractPoints(c),P=L.shape,D=L.holes;!or.isClockWise(P)&&(P=P.reverse());for(let re=0,we=D.length;re<we;re++){let xe=D[re];or.isClockWise(xe)&&(D[re]=xe.reverse())}function F(re){let xe=10000000000000001e-36,Ue=re[0];for(let Re=1;Re<=re.length;Re++){let st=Re%re.length,qe=re[st],ft=qe.x-Ue.x,St=qe.y-Ue.y,bt=ft*ft+St*St,G=Math.max(Math.abs(qe.x),Math.abs(qe.y),Math.abs(Ue.x),Math.abs(Ue.y)),sn=xe*G*G;if(bt<=sn){re.splice(st,1),Re--;continue}Ue=qe}}F(P),D.forEach(F);let k=D.length,V=P;for(let re=0;re<k;re++){let we=D[re];P=P.concat(we)}function X(re,we,xe){return we||Ke("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(we,xe)}let H=P.length;function J(re,we,xe){let Ue,Re,st,qe=re.x-we.x,ft=re.y-we.y,St=xe.x-re.x,bt=xe.y-re.y,G=qe*qe+ft*ft,sn=qe*bt-ft*St;if(Math.abs(sn)>Number.EPSILON){let _t=Math.sqrt(G),Pt=Math.sqrt(St*St+bt*bt),ye=we.x-ft/_t,Gt=we.y+qe/_t,Je=xe.x-bt/Pt,tt=xe.y+St/Pt,C=((Je-ye)*bt-(tt-Gt)*St)/(qe*bt-ft*St);Ue=ye+qe*C-re.x,Re=Gt+ft*C-re.y;let w=Ue*Ue+Re*Re;if(w<=2)return new ie(Ue,Re);st=Math.sqrt(w/2)}else{let _t=!1;qe>Number.EPSILON?St>Number.EPSILON&&(_t=!0):qe<-Number.EPSILON?St<-Number.EPSILON&&(_t=!0):Math.sign(ft)===Math.sign(bt)&&(_t=!0),_t?(Ue=-ft,Re=qe,st=Math.sqrt(G)):(Ue=qe,Re=ft,st=Math.sqrt(G/2))}return new ie(Ue/st,Re/st)}let z=[];for(let re=0,we=V.length,xe=we-1,Ue=re+1;re<we;re++,xe++,Ue++)xe===we&&(xe=0),Ue===we&&(Ue=0),z[re]=J(V[re],V[xe],V[Ue]);let Z=[],fe,be=z.concat();for(let re=0,we=k;re<we;re++){let xe=D[re];fe=[];for(let Ue=0,Re=xe.length,st=Re-1,qe=Ue+1;Ue<Re;Ue++,st++,qe++)st===Re&&(st=0),qe===Re&&(qe=0),fe[Ue]=J(xe[Ue],xe[st],xe[qe]);Z.push(fe),be=be.concat(fe)}let We;if(m===0)We=or.triangulateShape(V,D);else{let re=[],we=[];for(let xe=0;xe<m;xe++){let Ue=xe/m,Re=f*Math.cos(Ue*Math.PI/2),st=p*Math.sin(Ue*Math.PI/2)+_;for(let qe=0,ft=V.length;qe<ft;qe++){let St=X(V[qe],z[qe],st);Pe(St.x,St.y,-Re),Ue===0&&re.push(St)}for(let qe=0,ft=k;qe<ft;qe++){let St=D[qe];fe=Z[qe];let bt=[];for(let G=0,sn=St.length;G<sn;G++){let _t=X(St[G],fe[G],st);Pe(_t.x,_t.y,-Re),Ue===0&&bt.push(_t)}Ue===0&&we.push(bt)}}We=or.triangulateShape(re,we)}let j=We.length,ge=p+_;for(let re=0;re<H;re++){let we=h?X(P[re],be[re],ge):P[re];b?(x.copy(E.normals[0]).multiplyScalar(we.x),S.copy(E.binormals[0]).multiplyScalar(we.y),v.copy(A[0]).add(x).add(S),Pe(v.x,v.y,v.z)):Pe(we.x,we.y,0)}for(let re=1;re<=u;re++)for(let we=0;we<H;we++){let xe=h?X(P[we],be[we],ge):P[we];b?(x.copy(E.normals[re]).multiplyScalar(xe.x),S.copy(E.binormals[re]).multiplyScalar(xe.y),v.copy(A[re]).add(x).add(S),Pe(v.x,v.y,v.z)):Pe(xe.x,xe.y,d/u*re)}for(let re=m-1;re>=0;re--){let we=re/m,xe=f*Math.cos(we*Math.PI/2),Ue=p*Math.sin(we*Math.PI/2)+_;for(let Re=0,st=V.length;Re<st;Re++){let qe=X(V[Re],z[Re],Ue);Pe(qe.x,qe.y,d+xe)}for(let Re=0,st=D.length;Re<st;Re++){let qe=D[Re];fe=Z[Re];for(let ft=0,St=qe.length;ft<St;ft++){let bt=X(qe[ft],fe[ft],Ue);b?Pe(bt.x,bt.y+A[u-1].y,A[u-1].x+xe):Pe(bt.x,bt.y,d+xe)}}}ne(),ce();function ne(){let re=s.length/3;if(h){let we=0,xe=H*we;for(let Ue=0;Ue<j;Ue++){let Re=We[Ue];Mt(Re[2]+xe,Re[1]+xe,Re[0]+xe)}we=u+m*2,xe=H*we;for(let Ue=0;Ue<j;Ue++){let Re=We[Ue];Mt(Re[0]+xe,Re[1]+xe,Re[2]+xe)}}else{for(let we=0;we<j;we++){let xe=We[we];Mt(xe[2],xe[1],xe[0])}for(let we=0;we<j;we++){let xe=We[we];Mt(xe[0]+H*u,xe[1]+H*u,xe[2]+H*u)}}n.addGroup(re,s.length/3-re,0)}function ce(){let re=s.length/3,we=0;ae(V,we),we+=V.length;for(let xe=0,Ue=D.length;xe<Ue;xe++){let Re=D[xe];ae(Re,we),we+=Re.length}n.addGroup(re,s.length/3-re,1)}function ae(re,we){let xe=re.length;for(;--xe>=0;){let Ue=xe,Re=xe-1;Re<0&&(Re=re.length-1);for(let st=0,qe=u+m*2;st<qe;st++){let ft=H*st,St=H*(st+1),bt=we+Ue+ft,G=we+Re+ft,sn=we+Re+St,_t=we+Ue+St;Xe(bt,G,sn,_t)}}}function Pe(re,we,xe){l.push(re),l.push(we),l.push(xe)}function Mt(re,we,xe){et(re),et(we),et(xe);let Ue=s.length/3,Re=M.generateTopUV(n,s,Ue-3,Ue-2,Ue-1);xt(Re[0]),xt(Re[1]),xt(Re[2])}function Xe(re,we,xe,Ue){et(re),et(we),et(Ue),et(we),et(xe),et(Ue);let Re=s.length/3,st=M.generateSideWallUV(n,s,Re-6,Re-3,Re-2,Re-1);xt(st[0]),xt(st[1]),xt(st[3]),xt(st[1]),xt(st[2]),xt(st[3])}function et(re){s.push(l[re*3+0]),s.push(l[re*3+1]),s.push(l[re*3+2])}function xt(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return __(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new bc[s.type]().fromJSON(s)),new i(n,e.options)}},x_={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new ie(r,o),new ie(a,l),new ie(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[s*3],f=e[s*3+1],p=e[s*3+2],_=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ie(o,1-l),new ie(c,1-d),new ie(h,1-p),new ie(_,1-g)]:[new ie(a,1-l),new ie(u,1-d),new ie(f,1-p),new ie(m,1-g)]}};function __(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ni=class i extends It{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=vt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,d=new R,h=new ie,f=new R,p=new R,_=new R,m=0,g=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,f.x=g*1,f.y=-m,f.z=g*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let M=0;M<=t;M++){let A=n+M*u*s,b=Math.sin(A),E=Math.cos(A);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*b,d.y=e[S].y,d.z=e[S].x*E,o.push(d.x,d.y,d.z),h.x=M/t,h.y=S/(e.length-1),a.push(h.x,h.y);let x=l[3*S+0]*b,v=l[3*S+1],L=l[3*S+0]*E;c.push(x,v,L)}}for(let M=0;M<t;M++)for(let A=0;A<e.length-1;A++){let b=A+M*e.length,E=b,S=b+e.length,x=b+e.length+1,v=b+1;r.push(E,S,v),r.push(x,v,S)}this.setIndex(r),this.setAttribute("position",new it(o,3)),this.setAttribute("uv",new it(a,2)),this.setAttribute("normal",new it(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var zt=class i extends It{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,d=e/a,h=t/l,f=[],p=[],_=[],m=[];for(let g=0;g<u;g++){let M=g*h-o;for(let A=0;A<c;A++){let b=A*d-r;p.push(b,-M,0),_.push(0,0,1),m.push(A/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){let A=M+c*g,b=M+c*(g+1),E=M+1+c*(g+1),S=M+1+c*g;f.push(A,b,S),f.push(b,E,S)}this.setIndex(f),this.setAttribute("position",new it(p,3)),this.setAttribute("normal",new it(_,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Wn=class i extends It{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new R,h=new R,f=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let M=[],A=g/n,b=o+A*a,E=e*Math.cos(b),S=Math.sqrt(e*e-E*E),x=0;g===0&&o===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let v=0;v<=t;v++){let L=v/t,P=s+L*r;d.x=-S*Math.cos(P),d.y=E,d.z=S*Math.sin(P),p.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),m.push(L+x,1-A),M.push(c++)}u.push(M)}for(let g=0;g<n;g++)for(let M=0;M<t;M++){let A=u[g][M+1],b=u[g][M],E=u[g+1][M],S=u[g+1][M+1];(g!==0||o>0)&&f.push(A,b,S),(g!==n-1||l<Math.PI)&&f.push(b,E,S)}this.setIndex(f),this.setAttribute("position",new it(p,3)),this.setAttribute("normal",new it(_,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var en=class i extends It{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new R,f=new R,p=new R;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let g=0;g<=s;g++){let M=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(M),f.y=(e+t*Math.cos(m))*Math.sin(M),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),p.subVectors(f,h).normalize(),u.push(p.x,p.y,p.z),d.push(g/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,M=(s+1)*(_-1)+m-1,A=(s+1)*(_-1)+m,b=(s+1)*_+m;l.push(g,M,b),l.push(M,A,b)}this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var gs=class i extends It{constructor(e=new wa(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new R,l=new R,c=new ie,u=new R,d=[],h=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new it(d,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(f,2));function _(){for(let A=0;A<t;A++)m(A);m(r===!1?t:0),M(),g()}function m(A){u=e.getPointAt(A/t,u);let b=o.normals[A],E=o.binormals[A];for(let S=0;S<=s;S++){let x=S/s*Math.PI*2,v=Math.sin(x),L=-Math.cos(x);l.x=L*b.x+v*E.x,l.y=L*b.y+v*E.y,l.z=L*b.z+v*E.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let A=1;A<=t;A++)for(let b=1;b<=s;b++){let E=(s+1)*(A-1)+(b-1),S=(s+1)*A+(b-1),x=(s+1)*A+b,v=(s+1)*(A-1)+b;p.push(E,S,v),p.push(S,x,v)}}function M(){for(let A=0;A<=t;A++)for(let b=0;b<=s;b++)c.x=A/t,c.y=b/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new bc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function xr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(qp(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(qp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Bn(i){let e={};for(let t=0;t<i.length;t++){let n=xr(i[t]);for(let s in n)e[s]=n[s]}return e}function qp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function v_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Kd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var _r={clone:xr,merge:Bn},y_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=y_,this.fragmentShader=M_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xr(e.uniforms),this.uniformsGroups=v_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new De().setHex(s.value);break;case"v2":this.uniforms[n].value=new ie().fromArray(s.value);break;case"v3":this.uniforms[n].value=new R().fromArray(s.value);break;case"v4":this.uniforms[n].value=new kt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Et().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Tc=class extends tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},He=class extends ji{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tu,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hr=class extends He{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return vt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return _i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){_i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ac=class extends ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=b0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ec=class extends ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Hr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ql(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Fs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rc=class extends Fs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ud,endingEnd:ud}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case hd:r=e,a=2*t-n;break;case dd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case hd:o=e,l=2*n-t;break;case dd:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),_=p*p,m=_*p,g=-h*m+2*h*_-h*p,M=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*p+1,A=(-1-f)*m+(1.5+f)*_+.5*p,b=f*m-f*_;for(let E=0;E!==a;++E)r[E]=g*o[u+E]+M*o[c+E]+A*o[l+E]+b*o[d+E];return r}},Cc=class extends Fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},Pc=class extends Fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ic=class extends Fs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-t)/(s-t),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}let h=a*2,f=e-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],g=f*h+p*2,M=d[g],A=d[g+1],b=e*h+p*2,E=u[b],S=u[b+1],x=b_(n,t,M,E,s);r[p]=G0(x,_,A,S,m)}return r}};function G0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function S_(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function b_(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=G0(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=S_(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var li=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hr(t,this.TimeBufferType),this.values=Hr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Hr(e.times,Array),values:Hr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ql(e.settings)&&(n.settings={inTangents:Hr(e.settings.inTangents,Array),outTangents:Hr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ic(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case la:t=this.InterpolantFactoryMethodDiscrete;break;case pc:t=this.InterpolantFactoryMethodLinear;break;case ic:t=this.InterpolantFactoryMethodSmooth;break;case cd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return la;case this.InterpolantFactoryMethodLinear:return pc;case this.InterpolantFactoryMethodSmooth:return ic;case this.InterpolantFactoryMethodBezier:return cd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ql(this.settings)&&(Yp(this.settings.inTangents,e),Yp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ql(this.settings)&&($p(this.settings.inTangents,e),$p(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ke("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ke("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&hx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ke("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ic,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let _=t[d+p];if(_!==t[h+p]||_!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ql(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function $p(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=pc;var Os=class extends li{constructor(e,t,n){super(e,t,n)}};Os.prototype.ValueTypeName="bool";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=la;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var Lc=class extends li{constructor(e,t,n,s){super(e,t,n,s)}};Lc.prototype.ValueTypeName="color";var Dc=class extends li{constructor(e,t,n,s){super(e,t,n,s)}};Dc.prototype.ValueTypeName="number";var Nc=class extends Fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)on.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ca=class extends li{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Nc(this.times,this.values,this.getValueSize(),e)}};Ca.prototype.ValueTypeName="quaternion";Ca.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends li{constructor(e,t,n){super(e,t,n)}};Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=la;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends li{constructor(e,t,n,s){super(e,t,n,s)}};Uc.prototype.ValueTypeName="vector";var rc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Zp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Zp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Zp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Fc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},V0=new Fc,ho=class{constructor(e){this.manager=e!==void 0?e:V0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ho.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wr=new WeakMap,Oc=class extends ho{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=rc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=Wr.get(o);d===void 0&&(d=[],Wr.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=Jr("img");function l(){u(),t&&t(this);let d=Wr.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}Wr.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),rc.remove(`image:${e}`);let h=Wr.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(d)}Wr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),rc.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Qi=class extends ho{constructor(e){super(e)}load(e,t,n,s){let r=new Fn,o=new Oc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},fo=class extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Pa=class extends fo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ld=new Et,Jp=new R,Kp=new R,Ia=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Jp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jp),Kp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ld.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ld,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Zr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(ld)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ec=new R,tc=new on,Yi=new R,La=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ec,tc,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ec,tc,Yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ec,tc,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ec,tc,Yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ls=new R,jp=new ie,Qp=new ie,Rn=class extends La{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z)}getViewSize(e,t){return this.getViewBounds(e,jp,Qp),t.subVectors(Qp,jp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xd=class extends Ia{constructor(){super(new Rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ar*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},dr=class extends fo{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new xd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},_d=class extends Ia{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0}},fr=class extends fo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new _d}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},po=class extends La{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Da=class extends It{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Xr=-90,qr=1,mo=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(Xr,qr,e,t);s.layers=this.layers,this.add(s);let r=new Rn(Xr,qr,e,t);r.layers=this.layers,this.add(r);let o=new Rn(Xr,qr,e,t);o.layers=this.layers,this.add(o);let a=new Rn(Xr,qr,e,t);a.layers=this.layers,this.add(a);let l=new Rn(Xr,qr,e,t);l.layers=this.layers,this.add(l);let c=new Rn(Xr,qr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===xi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Bc=class extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Na=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=w_.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function w_(){this._document.hidden===!1&&this.reset()}var jd="\\[\\]\\.:\\/",T_=new RegExp("["+jd+"]","g"),Qd="[^"+jd+"]",A_="[^"+jd.replace("\\.","")+"]",E_=/((?:WC+[\/:])*)/.source.replace("WC",Qd),R_=/(WCOD+)?/.source.replace("WCOD",A_),C_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qd),P_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qd),I_=new RegExp("^"+E_+R_+C_+P_+"$"),L_=["material","materials","bones","map"],nc=["__proto__","constructor","prototype"],vd=class{constructor(e,t,n){let s=n||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(T_,"")}static parseTrackName(e){let t=I_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);L_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(nc.includes(n)||nc.includes(t.objectIndex)||nc.includes(s)||nc.includes(r)){Ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=vd;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yb=new Float32Array(1);var e0=new Et,Ua=class{constructor(e,t,n=0,s=1/0){this.ray=new ao(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ke("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return e0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(e0),this}intersectObject(e,t=!0,n=[]){return yd(e,this,n,t),n.sort(t0),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)yd(e[s],this,n,t);return n.sort(t0),n}};function t0(i,e){return i.distance-e.distance}function yd(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)yd(r[o],e,t,!0)}}var Md=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function ef(i,e,t,n){let s=D_(n);switch(t){case zd:return i*e;case Xc:return i*e/s.components*s.byteLength;case qc:return i*e/s.components*s.byteLength;case zs:return i*e*2/s.components*s.byteLength;case Yc:return i*e*2/s.components*s.byteLength;case Gd:return i*e*3/s.components*s.byteLength;case Fi:return i*e*4/s.components*s.byteLength;case $c:return i*e*4/s.components*s.byteLength;case ka:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ga:case Va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jc:case jc:return Math.max(i,16)*Math.max(e,8)/4;case Zc:case Kc:return Math.max(i,8)*Math.max(e,8)/2;case Qc:case eu:case nu:case iu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case tu:case Ha:case su:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ru:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ou:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case au:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case lu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case cu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case uu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case hu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case du:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case pu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case mu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case gu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _u:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case vu:case yu:case Mu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Su:case bu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Wa:case wu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function D_(i){switch(i){case jn:case Fd:return{byteLength:1,components:1};case vo:case Od:case _n:return{byteLength:2,components:1};case Hc:case Wc:return{byteLength:2,components:4};case Ui:case Vc:case Xn:return{byteLength:4,components:1};case Bd:case kd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function um(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function G_(i){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let p=1;p<h.length;p++){let _=h[f],m=h[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++f,h[f]=m)}h.length=f+1;for(let p=0,_=h.length;p<_;p++){let m=h[p];i.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var V_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,H_=`#ifdef USE_ALPHAHASH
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
#endif`,W_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,X_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,q_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Y_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$_=`#ifdef USE_AOMAP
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
#endif`,Z_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,J_=`#ifdef USE_BATCHING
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
#endif`,K_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,j_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Q_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ev=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tv=`#ifdef USE_IRIDESCENCE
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
#endif`,nv=`#ifdef USE_BUMPMAP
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
#endif`,iv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ov=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,av=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,uv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hv=`#define PI 3.141592653589793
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
} // validated`,dv=`vec3 transformedNormal = objectNormal;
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
#endif`,fv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xv="gl_FragColor = linearToOutputTexel( gl_FragColor );",_v=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vv=`#ifdef USE_ENVMAP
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
#endif`,yv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mv=`#ifdef USE_ENVMAP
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
#endif`,Sv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bv=`#ifdef USE_ENVMAP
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
#endif`,wv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Av=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ev=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rv=`#ifdef USE_GRADIENTMAP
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
}`,Cv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dv=`#ifdef USE_ANISOTROPY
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
#endif`,Nv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bv=`PhysicalMaterial material;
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
#endif`,kv=`uniform sampler2D dfgLUT;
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
}`,zv=`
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
#endif`,Gv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$v=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kv=`#if defined( USE_POINTS_UV )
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
#endif`,jv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ey=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ty=`#if defined( USE_MORPHCOLORS )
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
#endif`,ny=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iy=`#ifdef USE_MORPHTARGETS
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
#endif`,sy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ry=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,oy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ay=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ly=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,uy=`#ifdef USE_NORMALMAP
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
#endif`,hy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,py=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,my=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_y=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,My=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,by=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ty=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ay=`float getShadowMask() {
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
}`,Ey=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ry=`#ifdef USE_SKINNING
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
#endif`,Cy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Py=`#ifdef USE_SKINNING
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
#endif`,Iy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ly=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ny=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Uy=`#ifdef USE_TRANSMISSION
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
#endif`,Fy=`#ifdef USE_TRANSMISSION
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
#endif`,Oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,By=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vy=`uniform sampler2D t2D;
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
}`,Hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wy=`uniform float backgroundBlurriness;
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
}`,Xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yy=`#include <common>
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
}`,$y=`#if DEPTH_PACKING == 3200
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
}`,Zy=`#define DISTANCE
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
}`,Jy=`#define DISTANCE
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
}`,Ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qy=`uniform float scale;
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
}`,eM=`uniform vec3 diffuse;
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
}`,tM=`#include <common>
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
}`,nM=`uniform vec3 diffuse;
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
}`,iM=`#define LAMBERT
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
}`,sM=`#define LAMBERT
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
}`,rM=`#define MATCAP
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
}`,oM=`#define MATCAP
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
}`,aM=`#define NORMAL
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
}`,lM=`#define NORMAL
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
}`,cM=`#define PHONG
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
}`,uM=`#define PHONG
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
}`,hM=`#define STANDARD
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
}`,dM=`#define STANDARD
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
}`,fM=`#define TOON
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
}`,pM=`#define TOON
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
}`,mM=`uniform float size;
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
}`,gM=`uniform vec3 diffuse;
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
}`,xM=`#include <common>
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
}`,_M=`uniform vec3 color;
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
}`,vM=`uniform float rotation;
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
}`,yM=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:V_,alphahash_pars_fragment:H_,alphamap_fragment:W_,alphamap_pars_fragment:X_,alphatest_fragment:q_,alphatest_pars_fragment:Y_,aomap_fragment:$_,aomap_pars_fragment:Z_,batching_pars_vertex:J_,batching_vertex:K_,begin_vertex:j_,beginnormal_vertex:Q_,bsdfs:ev,iridescence_fragment:tv,bumpmap_pars_fragment:nv,clipping_planes_fragment:iv,clipping_planes_pars_fragment:sv,clipping_planes_pars_vertex:rv,clipping_planes_vertex:ov,color_fragment:av,color_pars_fragment:lv,color_pars_vertex:cv,color_vertex:uv,common:hv,defaultnormal_vertex:dv,displacementmap_pars_vertex:fv,displacementmap_vertex:pv,emissivemap_fragment:mv,emissivemap_pars_fragment:gv,colorspace_fragment:xv,colorspace_pars_fragment:_v,envmap_fragment:vv,envmap_common_pars_fragment:yv,envmap_pars_fragment:Mv,envmap_pars_vertex:Sv,envmap_physical_pars_fragment:Dv,envmap_vertex:bv,fog_vertex:wv,fog_pars_vertex:Tv,fog_fragment:Av,fog_pars_fragment:Ev,gradientmap_pars_fragment:Rv,lightmap_pars_fragment:Cv,lights_lambert_fragment:Pv,lights_lambert_pars_fragment:Iv,lights_pars_begin:Lv,lights_toon_fragment:Nv,lights_toon_pars_fragment:Uv,lights_phong_fragment:Fv,lights_phong_pars_fragment:Ov,lights_physical_fragment:Bv,lights_physical_pars_fragment:kv,lights_fragment_begin:zv,lights_fragment_maps:Gv,lights_fragment_end:Vv,lightprobes_pars_fragment:Hv,logdepthbuf_fragment:Wv,logdepthbuf_pars_fragment:Xv,logdepthbuf_pars_vertex:qv,logdepthbuf_vertex:Yv,map_fragment:$v,map_pars_fragment:Zv,map_particle_fragment:Jv,map_particle_pars_fragment:Kv,metalnessmap_fragment:jv,metalnessmap_pars_fragment:Qv,morphinstance_vertex:ey,morphcolor_vertex:ty,morphnormal_vertex:ny,morphtarget_pars_vertex:iy,morphtarget_vertex:sy,normal_fragment_begin:ry,normal_fragment_maps:oy,normal_pars_fragment:ay,normal_pars_vertex:ly,normal_vertex:cy,normalmap_pars_fragment:uy,clearcoat_normal_fragment_begin:hy,clearcoat_normal_fragment_maps:dy,clearcoat_pars_fragment:fy,iridescence_pars_fragment:py,opaque_fragment:my,packing:gy,premultiplied_alpha_fragment:xy,project_vertex:_y,dithering_fragment:vy,dithering_pars_fragment:yy,roughnessmap_fragment:My,roughnessmap_pars_fragment:Sy,shadowmap_pars_fragment:by,shadowmap_pars_vertex:wy,shadowmap_vertex:Ty,shadowmask_pars_fragment:Ay,skinbase_vertex:Ey,skinning_pars_vertex:Ry,skinning_vertex:Cy,skinnormal_vertex:Py,specularmap_fragment:Iy,specularmap_pars_fragment:Ly,tonemapping_fragment:Dy,tonemapping_pars_fragment:Ny,transmission_fragment:Uy,transmission_pars_fragment:Fy,uv_pars_fragment:Oy,uv_pars_vertex:By,uv_vertex:ky,worldpos_vertex:zy,background_vert:Gy,background_frag:Vy,backgroundCube_vert:Hy,backgroundCube_frag:Wy,cube_vert:Xy,cube_frag:qy,depth_vert:Yy,depth_frag:$y,distance_vert:Zy,distance_frag:Jy,equirect_vert:Ky,equirect_frag:jy,linedashed_vert:Qy,linedashed_frag:eM,meshbasic_vert:tM,meshbasic_frag:nM,meshlambert_vert:iM,meshlambert_frag:sM,meshmatcap_vert:rM,meshmatcap_frag:oM,meshnormal_vert:aM,meshnormal_frag:lM,meshphong_vert:cM,meshphong_frag:uM,meshphysical_vert:hM,meshphysical_frag:dM,meshtoon_vert:fM,meshtoon_frag:pM,points_vert:mM,points_frag:gM,shadow_vert:xM,shadow_frag:_M,sprite_vert:vM,sprite_frag:yM},$a=class extends cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new _a(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pt(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:ci});r.uniforms.tEquirect.value=t;let o=new Ve(s,r),a=t.minFilter;return t.minFilter===mr&&(t.minFilter=Hn),new mo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Cu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new mo(1,10,null),this._boxMesh=new Ve(new pt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===vs||e.mapping===ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=W0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=H0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=W0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=H0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Pu(i,e,t){return new $a(i,{minFilter:mr,generateMipmaps:e,type:_n,colorSpace:ca,depthBuffer:t})}function So(i,e,t){return new tn({name:i,uniforms:e,vertexShader:gt.cube_vert,fragmentShader:t,side:mn,blending:ci,depthTest:!1,depthWrite:!1})}function H0(i){return So(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function W0(i){return So(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var MM=256,X0=256,SM=512,sf=class{constructor(e){this._cubeMapGenerator=new Cu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Xa(6/r),16),MM),a=Math.min(2*o,X0),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Pu(o,!1,!1),n.texture.minFilter=Hn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=bM());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===vs||e.mapping===ks?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Xa(s),X0),SM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Pu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function bM(){return So("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ne={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},ss={basic:{uniforms:Bn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Bn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Bn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Bn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Bn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new De(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Bn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Bn([Ne.points,Ne.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Bn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Bn([Ne.common,Ne.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Bn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Bn([Ne.sprite,Ne.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:Bn([Ne.common,Ne.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:Bn([Ne.lights,Ne.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};ss.physical={uniforms:Bn([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var Eu={r:0,b:0,g:0},wM=new Et,hm=new rt;hm.set(-1,0,0,0,1,0,0,0,1);function TM(i,e,t,n,s,r){let o=new De(0),a=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,p=null;function _(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let x=S.mapping;(x===vs||x===ks||x===Oa||x===Ba)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(E):S=e.get(S)}return S}function m(E){let S=E.background,x=f.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(E,x));let v=E.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==v){let L=S.image;if(!(L&&(S.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new sf(i)),x.renderTarget=p.fromTexture(S,v,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=v}return x.renderTarget.texture}function g(E){let S=!1,x=_(E);x===null?A(o,a):x&&x.isColor&&(A(x,1),S=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(E,S){let x=_(S);x&&x.isCubeTexture?(c===void 0&&(c=new Ve(new pt(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:xr(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,L,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wM.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hm),c.material.toneMapped=At.getTransfer(x.colorSpace)!==Ft,(u!==x||d!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ve(new zt(2,2),new tn({name:"BackgroundMaterial",uniforms:xr(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=At.getTransfer(x.colorSpace)!==Ft,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function A(E,S){E.getRGB(Eu,Kd(i)),t.buffers.color.setClear(Eu.r,Eu.g,Eu.b,S,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(E,S=1){o.set(E),a=S,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,A(o,a)},render:g,addToRenderList:M,dispose:b}}function AM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(D,O,F,k,V){let X=!1,H=d(D,k,F,O);r!==H&&(r=H,c(r.object)),X=f(D,k,F,V),X&&p(D,k,F,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,b(D,O,F,k),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function d(D,O,F,k){let V=k.wireframe===!0,X=n[O.id];X===void 0&&(X={},n[O.id]=X);let H=D.isInstancedMesh===!0?D.id:0,J=X[H];J===void 0&&(J={},X[H]=J);let z=J[F.id];z===void 0&&(z={},J[F.id]=z);let Z=z[V];return Z===void 0&&(Z=h(l()),z[V]=Z),Z}function h(D){let O=[],F=[],k=[];for(let V=0;V<t;V++)O[V]=0,F[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:F,attributeDivisors:k,object:D,attributes:{},index:null}}function f(D,O,F,k){let V=r.attributes,X=O.attributes,H=0,J=F.getAttributes();for(let z in J)if(J[z].location>=0){let fe=V[z],be=X[z];if(be===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(be=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(be=D.instanceColor)),fe===void 0||fe.attribute!==be||be&&fe.data!==be.data)return!0;H++}return r.attributesNum!==H||r.index!==k}function p(D,O,F,k){let V={},X=O.attributes,H=0,J=F.getAttributes();for(let z in J)if(J[z].location>=0){let fe=X[z];fe===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(fe=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(fe=D.instanceColor));let be={};be.attribute=fe,fe&&fe.data&&(be.data=fe.data),V[z]=be,H++}r.attributes=V,r.attributesNum=H,r.index=k}function _(){let D=r.newAttributes;for(let O=0,F=D.length;O<F;O++)D[O]=0}function m(D){g(D,0)}function g(D,O){let F=r.newAttributes,k=r.enabledAttributes,V=r.attributeDivisors;F[D]=1,k[D]===0&&(i.enableVertexAttribArray(D),k[D]=1),V[D]!==O&&(i.vertexAttribDivisor(D,O),V[D]=O)}function M(){let D=r.newAttributes,O=r.enabledAttributes;for(let F=0,k=O.length;F<k;F++)O[F]!==D[F]&&(i.disableVertexAttribArray(F),O[F]=0)}function A(D,O,F,k,V,X,H){H===!0?i.vertexAttribIPointer(D,O,F,V,X):i.vertexAttribPointer(D,O,F,k,V,X)}function b(D,O,F,k){_();let V=k.attributes,X=F.getAttributes(),H=O.defaultAttributeValues;for(let J in X){let z=X[J];if(z.location>=0){let Z=V[J];if(Z===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor)),Z!==void 0){let fe=Z.normalized,be=Z.itemSize,We=e.get(Z);if(We===void 0)continue;let j=We.buffer,ge=We.type,ne=We.bytesPerElement,ce=ge===i.INT||ge===i.UNSIGNED_INT||Z.gpuType===Vc;if(Z.isInterleavedBufferAttribute){let ae=Z.data,Pe=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,Mt=Z.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Xe=0;Xe<z.locationSize;Xe++)g(z.location+Xe,ae.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Xe=0;Xe<z.locationSize;Xe++)m(z.location+Xe);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Xe=0;Xe<z.locationSize;Xe++)A(z.location+Xe,be/z.locationSize,ge,fe,Pe*ne,(Mt+be/z.locationSize*Xe)*ne,ce)}else{if(Z.isInstancedBufferAttribute){for(let ae=0;ae<z.locationSize;ae++)g(z.location+ae,Z.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ae=0;ae<z.locationSize;ae++)m(z.location+ae);i.bindBuffer(i.ARRAY_BUFFER,j);for(let ae=0;ae<z.locationSize;ae++)A(z.location+ae,be/z.locationSize,ge,fe,be*ne,be/z.locationSize*ae*ne,ce)}}else if(H!==void 0){let fe=H[J];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(z.location,fe);break;case 3:i.vertexAttrib3fv(z.location,fe);break;case 4:i.vertexAttrib4fv(z.location,fe);break;default:i.vertexAttrib1fv(z.location,fe)}}}}M()}function E(){L();for(let D in n){let O=n[D];for(let F in O){let k=O[F];for(let V in k){let X=k[V];for(let H in X)u(X[H].object),delete X[H];delete k[V]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let O=n[D.id];for(let F in O){let k=O[F];for(let V in k){let X=k[V];for(let H in X)u(X[H].object),delete X[H];delete k[V]}}delete n[D.id]}function x(D){for(let O in n){let F=n[O];for(let k in F){let V=F[k];if(V[D.id]===void 0)continue;let X=V[D.id];for(let H in X)u(X[H].object),delete X[H];delete V[D.id]}}}function v(D){for(let O in n){let F=n[O],k=D.isInstancedMesh===!0?D.id:0,V=F[k];if(V!==void 0){for(let X in V){let H=V[X];for(let J in H)u(H[J].object),delete H[J];delete V[X]}delete F[k],Object.keys(F).length===0&&delete n[O]}}}function L(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:v,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function EM(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function RM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Fi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let v=x===_n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==jn&&x!==Xn&&!v&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(nt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:b,maxSamples:E,samples:S}}function CM(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ri,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let M=r?0:n,A=M*4,b=g.clippingState||null;l.value=b,b=u(p,h,A,f);for(let E=0;E!==A;++E)b[E]=t[E];g.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,p){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=f+_*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let A=0,b=f;A!==_;++A,b+=4)o.copy(d[A]).applyMatrix4(M,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var q0=256,PM=3,IM=20,dm=256,fm=16,LM=3,DM=new R,NM=new De,Mo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Cu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=DM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(NM));let m=new mo(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(q0,Xa(e))}_fromTexture(e,t){e.mapping===vs||e.mapping===ks?this._setSize(e.image.length===0?q0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Pu(e,!1,!1),n=Math.log2(e)-PM;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=UM(),this._integrationMaterial=FM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/fm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-LM)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(dm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=OM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function UM(){return So("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dm}u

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
	`)}function FM(){return So("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fm}},`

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
	`)}function OM(){return So("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${IM}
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
	`)}function BM(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Oa||f===Ba)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let _=new $a(p.height);return _.fromEquirectangularTexture(i,h),e.set(h,_),h.addEventListener("dispose",c),a(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===Oa||f===Ba,_=f===vs||f===ks;if(p||_){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Mo(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let M=h.image;return p&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new Mo(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,f){return f===Oa?h.mapping=vs:f===Ba&&(h.mapping=ks),h}function l(h){let f=0,p=6;for(let _=0;_<p;_++)h[_]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function kM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&_i("WebGLRenderer: "+n+" extension not supported."),s}}}function zM(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function d(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let M=_!==null?_.count:m.count-1,A=m.count>=65535?so:io,b=new A(Math.ceil(M/3)*6,1),E=b.array;if(_!==null){let x=_.array;g=_.version;for(let v=0,L=0;v<M;v+=3){let P=x[v+0],D=x[v+1],O=x[v+2];E[L++]=P,E[L++]=D,E[L++]=D,E[L++]=O,E[L++]=O,E[L++]=P}}else{g=m.version;for(let x=0,v=0;x<M;x+=3){let L=x+0,P=x+1,D=x+2;E[v++]=L,E[v++]=P,E[v++]=P,E[v++]=D,E[v++]=D,E[v++]=L}}b.version=g;let S=r.get(p);S&&e.remove(S),r.set(p,b)}function h(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function GM(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*o),t.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*o,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=h[m];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function VM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ke("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function HM(i,e,t){let n=new WeakMap,s=new kt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let L=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],A=0;f===!0&&(A=1),p===!0&&(A=2),_===!0&&(A=3);let b=a.attributes.position.count*A,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*E*4*d),x=new da(S,b,E,d);x.type=Xn,x.needsUpdate=!0;let v=A*4;for(let P=0;P<d;P++){let D=m[P],O=g[P],F=M[P],k=b*E*4*P;for(let V=0;V<D.count;V++){let X=V*v;f===!0&&(s.fromBufferAttribute(D,V),S[k+X+0]=s.x,S[k+X+1]=s.y,S[k+X+2]=s.z,S[k+X+3]=0),p===!0&&(s.fromBufferAttribute(O,V),S[k+X+4]=s.x,S[k+X+5]=s.y,S[k+X+6]=s.z,S[k+X+7]=0),_===!0&&(s.fromBufferAttribute(F,V),S[k+X+8]=s.x,S[k+X+9]=s.y,S[k+X+10]=s.z,S[k+X+11]=F.itemSize===4?s.w:1)}}h={count:d,texture:x,size:new ie(b,E)},n.set(a,h),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function WM(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var XM={[Rd]:"LINEAR_TONE_MAPPING",[Cd]:"REINHARD_TONE_MAPPING",[Pd]:"CINEON_TONE_MAPPING",[Fa]:"ACES_FILMIC_TONE_MAPPING",[Ld]:"AGX_TONE_MAPPING",[Dd]:"NEUTRAL_TONE_MAPPING",[Id]:"CUSTOM_TONE_MAPPING"};function qM(i,e,t,n,s,r){let o=new cn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new It;u.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new it([0,2,0,0,2,0],2));let d=new Tc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ve(u,d),f=new po(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,M=null,A=[],b=!1,E=performance.now();this.setSize=function(S,x){o.setSize(S,x),a!==null&&a.setSize(S,x),l!==null&&l.setSize(S,x);for(let v=0;v<A.length;v++){let L=A[v];L.setSize&&L.setSize(S,x)}},this.setEffects=function(S){A=S,b=A.length>0&&A[0].isRenderPass===!0;let x=o.width,v=o.height;A.length>0&&a===null&&(a=new cn(x,v,{type:_n,depthBuffer:!1,stencilBuffer:!1}),l=new cn(x,v,{type:_n,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&A.some(P=>P.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&c===null&&(c=new ms(x,v),r===!0&&(c.format=ns,c.type=gr)),o.dispose(),o.depthTexture=L?c:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let P=0;P<A.length;P++){let D=A[P];D.setSize&&D.setSize(x,v),L&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===ts&&A.length===0)return!1;if(M=x,x!==null){let v=x.width,L=x.height;(o.width!==v||o.height!==L)&&this.setSize(v,L)}return b===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=ts,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=g,m=!0;let x=performance.now(),v=(x-E)/1e3;E=x;let L=o,P=a;for(let D=0;D<A.length;D++){let O=A[D];O.enabled!==!1&&(O.render(S,P,L,v),O.needsSwap!==!1&&(L=P,P=P===a?l:a))}if(p!==S.outputColorSpace||_!==S.toneMapping){p=S.outputColorSpace,_=S.toneMapping,d.defines={},At.getTransfer(p)===Ft&&(d.defines.SRGB_TRANSFER="");let D=XM[_];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,S.setRenderTarget(M),S.render(h,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var pm=new Fn,mm=new ms(1,1),gm=new va(1),xm=new da,_m=new xc,vm=new _a,Y0=[],$0=[],Z0=new Float32Array(16),J0=new Float32Array(9),K0=new Float32Array(4);function bo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Y0[s];if(r===void 0&&(r=new Float32Array(s),Y0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function vn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function yn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Lu(i,e){let t=$0[e];t===void 0&&(t=new Int32Array(e),$0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function YM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function $M(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2fv(this.addr,e),yn(t,e)}}function ZM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;i.uniform3fv(this.addr,e),yn(t,e)}}function JM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4fv(this.addr,e),yn(t,e)}}function KM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),yn(t,e)}else{if(vn(t,n))return;K0.set(n),i.uniformMatrix2fv(this.addr,!1,K0),yn(t,n)}}function jM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),yn(t,e)}else{if(vn(t,n))return;J0.set(n),i.uniformMatrix3fv(this.addr,!1,J0),yn(t,n)}}function QM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),yn(t,e)}else{if(vn(t,n))return;Z0.set(n),i.uniformMatrix4fv(this.addr,!1,Z0),yn(t,n)}}function eS(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function tS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2iv(this.addr,e),yn(t,e)}}function nS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3iv(this.addr,e),yn(t,e)}}function iS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4iv(this.addr,e),yn(t,e)}}function sS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function rS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2uiv(this.addr,e),yn(t,e)}}function oS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3uiv(this.addr,e),yn(t,e)}}function aS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4uiv(this.addr,e),yn(t,e)}}function Du(i){return i.version===0&&(i.compareFunction=Wd,i.needsUpdate=!0),i}function lS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Du(mm):r=pm,t.setTexture2D(e||r,s)}function cS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||_m,s)}function uS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Du(gm):r=vm,t.setTextureCube(e||r,s)}function hS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||xm,s)}function dS(i){switch(i){case 5126:return YM;case 35664:return $M;case 35665:return ZM;case 35666:return JM;case 35674:return KM;case 35675:return jM;case 35676:return QM;case 5124:case 35670:return eS;case 35667:case 35671:return tS;case 35668:case 35672:return nS;case 35669:case 35673:return iS;case 5125:return sS;case 36294:return rS;case 36295:return oS;case 36296:return aS;case 35678:case 36198:case 36298:case 36306:case 35682:return lS;case 35679:case 36299:case 36307:return cS;case 35680:case 36300:case 36308:case 36293:return uS;case 36289:case 36303:case 36311:case 36292:return hS}}function fS(i,e){i.uniform1fv(this.addr,e)}function pS(i,e){let t=bo(e,this.size,2);i.uniform2fv(this.addr,t)}function mS(i,e){let t=bo(e,this.size,3);i.uniform3fv(this.addr,t)}function gS(i,e){let t=bo(e,this.size,4);i.uniform4fv(this.addr,t)}function xS(i,e){let t=bo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function _S(i,e){let t=bo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function vS(i,e){let t=bo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function yS(i,e){i.uniform1iv(this.addr,e)}function MS(i,e){i.uniform2iv(this.addr,e)}function SS(i,e){i.uniform3iv(this.addr,e)}function bS(i,e){i.uniform4iv(this.addr,e)}function wS(i,e){i.uniform1uiv(this.addr,e)}function TS(i,e){i.uniform2uiv(this.addr,e)}function AS(i,e){i.uniform3uiv(this.addr,e)}function ES(i,e){i.uniform4uiv(this.addr,e)}function RS(i,e,t){let n=this.cache,s=e.length,r=Lu(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Du(mm):o=pm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function CS(i,e,t){let n=this.cache,s=e.length,r=Lu(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||_m,r[o])}function PS(i,e,t){let n=this.cache,s=e.length,r=Lu(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Du(gm):o=vm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function IS(i,e,t){let n=this.cache,s=e.length,r=Lu(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||xm,r[o])}function LS(i){switch(i){case 5126:return fS;case 35664:return pS;case 35665:return mS;case 35666:return gS;case 35674:return xS;case 35675:return _S;case 35676:return vS;case 5124:case 35670:return yS;case 35667:case 35671:return MS;case 35668:case 35672:return SS;case 35669:case 35673:return bS;case 5125:return wS;case 36294:return TS;case 36295:return AS;case 36296:return ES;case 35678:case 36198:case 36298:case 36306:case 35682:return RS;case 35679:case 36299:case 36307:return CS;case 35680:case 36300:case 36308:case 36293:return PS;case 36289:case 36303:case 36311:case 36292:return IS}}var rf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dS(t.type)}},of=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=LS(t.type)}},af=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},tf=/(\w+)(\])?(\[|\.)?/g;function j0(i,e){i.seq.push(e),i.map[e.id]=e}function DS(i,e,t){let n=i.name,s=n.length;for(tf.lastIndex=0;;){let r=tf.exec(n),o=tf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){j0(t,c===void 0?new rf(a,i,e):new of(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new af(a),j0(t,d)),t=d}}}var yo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);DS(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Q0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var NS=37297,US=0;function FS(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var em=new rt;function OS(i){At._getMatrix(em,At.workingColorSpace,i);let e=`mat3( ${em.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(i)){case ua:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function tm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+FS(i.getShaderSource(e),a)}else return r}function BS(i,e){let t=OS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var kS={[Rd]:"Linear",[Cd]:"Reinhard",[Pd]:"Cineon",[Fa]:"ACESFilmic",[Ld]:"AgX",[Dd]:"Neutral",[Id]:"Custom"};function zS(i,e){let t=kS[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ru=new R;function GS(){At.getLuminanceCoefficients(Ru);let i=Ru.x.toFixed(4),e=Ru.y.toFixed(4),t=Ru.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function VS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function HS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function WS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ya(i){return i!==""}function nm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function im(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var XS=/^[ \t]*#include +<([\w\d./]+)>/gm;function lf(i){return i.replace(XS,qS)}function qS(i,e){let t=gt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return lf(t)}var YS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sm(i){return i.replace(YS,$S)}function $S(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rm(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var ZS={[pr]:"SHADOWMAP_TYPE_PCF",[go]:"SHADOWMAP_TYPE_VSM"};function JS(i){return ZS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var KS={[ks]:"ENVMAP_MODE_REFRACTION"};function jS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":KS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var QS={[Ed]:"ENVMAP_BLENDING_MULTIPLY",[y0]:"ENVMAP_BLENDING_MIX",[M0]:"ENVMAP_BLENDING_ADD"};function e1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":QS[i.combine]||"ENVMAP_BLENDING_NONE"}function t1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=JS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=jS(t),d=e1(t),h=VS(t),f=HS(r),p=s.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ya).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ya).join(`
`),m.length>0&&(m+=`
`)):(_=[rm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),m=[rm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ts?"#define TONE_MAPPING":"",t.toneMapping!==ts?gt.tonemapping_pars_fragment:"",t.toneMapping!==ts?zS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,BS("linearToOutputTexel",t.outputColorSpace),GS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ya).join(`
`)),o=lf(o),o=nm(o,t),o=im(o,t),a=lf(a),a=nm(a,t),a=im(a,t),o=sm(o),a=sm(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===qd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+_+o,A=g+m+a,b=Q0(s,s.VERTEX_SHADER,M),E=Q0(s,s.FRAGMENT_SHADER,A);s.attachShader(p,b),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(P){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(b)||"",F=s.getShaderInfoLog(E)||"",k=D.trim(),V=O.trim(),X=F.trim(),H=!0,J=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,b,E);else{let z=tm(s,b,"vertex"),Z=tm(s,E,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+z+`
`+Z)}else k!==""?nt("WebGLProgram: Program Info Log:",k):(V===""||X==="")&&(J=!1);J&&(P.diagnostics={runnable:H,programLog:k,vertexShader:{log:V,prefix:_},fragmentShader:{log:X,prefix:m}})}s.deleteShader(b),s.deleteShader(E),x=new yo(s,p),v=WS(s,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let v;this.getAttributes=function(){return v===void 0&&S(this),v};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,NS)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=US++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=E,this}var n1=0,cf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new uf(e),t.set(e,n)),n}},uf=class{constructor(e){this.id=n1++,this.code=e,this.usedTimes=0}};function i1(i){return i===zs||i===Ha||i===Wa}function s1(i,e,t,n,s,r){let o=new Qr,a=new cf,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,v,L,P,D,O){let F=P.fog,k=D.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=e.get(x.envMap||V,X),J=h[x.type],z=n.precision;x.precision!==null&&(z=n.getMaxPrecision(x.precision),z!==x.precision&&nt("WebGLProgram.getParameters:",x.precision,"not supported, using",z,"instead."));let Z=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,fe=Z!==void 0?Z.length:0,be=0;k.morphAttributes.position!==void 0&&(be=1),k.morphAttributes.normal!==void 0&&(be=2),k.morphAttributes.color!==void 0&&(be=3);let We,j,ge,ne;if(J){let me=ss[J];We=me.vertexShader,j=me.fragmentShader}else{We=x.vertexShader,j=x.fragmentShader;let me=a.getVertexShaderStage(x),ht=a.getFragmentShaderStage(x);a.update(x,me,ht),ge=me.id,ne=ht.id}let ce=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),Pe=D.isInstancedMesh===!0,Mt=D.isBatchedMesh===!0,Xe=!!x.map,et=!!x.matcap,xt=!!H,re=xt&&H.isPMREMTexture===!0,we=!!x.aoMap,xe=!!x.lightMap,Ue=!!x.bumpMap&&x.wireframe===!1,Re=!!x.normalMap,st=!!x.displacementMap,qe=!!x.emissiveMap,ft=!!x.metalnessMap,St=!!x.roughnessMap,bt=x.anisotropy>0,G=x.clearcoat>0,sn=x.diffuseRoughness>0,_t=x.dispersion>0,Pt=x.retroreflectivity>0,ye=x.iridescence>0,Gt=x.sheen>0,Je=x.transmission>0,tt=bt&&!!x.anisotropyMap,C=G&&!!x.clearcoatMap,w=G&&!!x.clearcoatNormalMap,W=G&&!!x.clearcoatRoughnessMap,de=sn&&!!x.diffuseRoughnessMap,se=ye&&!!x.iridescenceMap,Me=ye&&!!x.iridescenceThicknessMap,pe=Gt&&!!x.sheenColorMap,ee=Gt&&!!x.sheenRoughnessMap,te=!!x.specularMap,Te=!!x.specularColorMap,Fe=!!x.specularIntensityMap,U=Je&&!!x.transmissionMap,Q=Je&&!!x.thicknessMap,he=!!x.gradientMap,_e=!!x.alphaMap,Ce=x.alphaTest>0,Ie=!!x.alphaHash,Ye=!!x.extensions,ue=ts;x.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(ue=i.toneMapping);let ct=re?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,ze={shaderID:J,shaderType:x.type,shaderName:x.name,vertexShader:We,fragmentShader:j,defines:x.defines,customVertexShaderID:ge,customFragmentShaderID:ne,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:z,batching:Mt,batchingColor:Mt&&D._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&D.instanceColor!==null,instancingMorph:Pe&&D.morphTexture!==null,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Xe,matcap:et,envMap:xt,envMapMode:xt&&H.mapping,envMapPMREM:re,envMapMaxLod:re?ct.length-1:null,envMapSize:re?ct[0].width:null,aoMap:we,lightMap:xe,bumpMap:Ue,normalMap:Re,displacementMap:st,emissiveMap:qe,normalMapObjectSpace:Re&&x.normalMapType===w0,normalMapTangentSpace:Re&&x.normalMapType===Tu,packedNormalMap:Re&&x.normalMapType===Tu&&i1(x.normalMap.format),metalnessMap:ft,roughnessMap:St,anisotropy:bt,anisotropyMap:tt,clearcoat:G,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:W,diffuseRoughness:sn,diffuseRoughnessMap:de,dispersion:_t,retroreflection:Pt,iridescence:ye,iridescenceMap:se,iridescenceThicknessMap:Me,sheen:Gt,sheenColorMap:pe,sheenRoughnessMap:ee,specularMap:te,specularColorMap:Te,specularIntensityMap:Fe,transmission:Je,transmissionMap:U,thicknessMap:Q,gradientMap:he,opaque:x.transparent===!1&&x.blending===xo&&x.alphaToCoverage===!1,alphaMap:_e,alphaTest:Ce,alphaHash:Ie,combine:x.combine,mapUv:Xe&&f(x.map.channel),aoMapUv:we&&f(x.aoMap.channel),lightMapUv:xe&&f(x.lightMap.channel),bumpMapUv:Ue&&f(x.bumpMap.channel),normalMapUv:Re&&f(x.normalMap.channel),displacementMapUv:st&&f(x.displacementMap.channel),emissiveMapUv:qe&&f(x.emissiveMap.channel),metalnessMapUv:ft&&f(x.metalnessMap.channel),roughnessMapUv:St&&f(x.roughnessMap.channel),anisotropyMapUv:tt&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:se&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:ee&&f(x.sheenRoughnessMap.channel),specularMapUv:te&&f(x.specularMap.channel),specularColorMapUv:Te&&f(x.specularColorMap.channel),specularIntensityMapUv:Fe&&f(x.specularIntensityMap.channel),transmissionMapUv:U&&f(x.transmissionMap.channel),thicknessMapUv:Q&&f(x.thicknessMap.channel),alphaMapUv:_e&&f(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Re||bt),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!k.attributes.uv&&(Xe||_e),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&Re===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ae,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:be,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(me=>me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:Xe&&x.map.isVideoTexture===!0&&At.getTransfer(x.map.colorSpace)===Ft,decodeVideoTextureEmissive:qe&&x.emissiveMap.isVideoTexture===!0&&At.getTransfer(x.emissiveMap.colorSpace)===Ft,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Pn,flipSided:x.side===mn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ye&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&x.extensions.multiDraw===!0||Mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function _(x){let v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)v.push(L),v.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(m(v,x),g(v,x)),v.push(x.customProgramCacheKey),v.join()}function m(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapPMREM),x.push(v.envMapMaxLod),x.push(v.envMapSize),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.diffuseRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.numSunLights),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numSunLightShadows),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbeGrids),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function g(x,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function M(x){let v=h[x.type],L;if(v){let P=ss[v];L=_r.clone(P.uniforms)}else L=x.uniforms;return L}function A(x,v){let L=u.get(v);return L!==void 0?++L.usedTimes:(L=new t1(i,v,x,s),c.push(L),u.set(v,L)),L}function b(x){if(--x.usedTimes===0){let v=c.indexOf(x);c[v]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function E(x){a.remove(x)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:M,acquireProgram:A,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:S}}function r1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function o1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function om(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function am(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,p,_,m,g){let M=i[e];return M===void 0?(M={id:h.id,object:h,geometry:f,material:p,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:g},i[e]=M):(M.id=h.id,M.object=h,M.geometry=f,M.material=p,M.materialVariant=o(h),M.groupOrder=_,M.renderOrder=h.renderOrder,M.z=m,M.group=g),e++,M}function l(h,f,p,_,m,g,M){M.reversedDepth===!0&&(m=-m);let A=a(h,f,p,_,m,g);p.transmission>0?n.push(A):p.transparent===!0?s.push(A):t.push(A)}function c(h,f,p,_,m,g){let M=a(h,f,p,_,m,g);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):t.unshift(M)}function u(h,f){t.length>1&&t.sort(h||o1),n.length>1&&n.sort(f||om),s.length>1&&s.sort(f||om)}function d(){for(let h=e,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function a1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new am,i.set(n,[o])):s>=r.length?(o=new am,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function l1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new De};break;case"SpotLight":t={position:new R,direction:new R,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function c1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var u1=0;function h1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function d1(i){let e=new l1,t=c1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new R,r=new Et,o=new Et;function a(c){let u=0,d=0,h=0,f=0,p=0,_=0,m=0,g=0,M=0,A=0,b=0,E=0,S=0,x=0,v=0,L=0;c.sort(h1);for(let D=0,O=c.length;D<O;D++){let F=c[D],k=F.color,V=F.intensity,X=F.distance,H=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===zs?H=F.shadow.map.texture:H=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)u+=k.r*V,d+=k.g*V,h+=k.b*V;else if(F.isSunLight){let J=e.get(F);if(J.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let z=F.shadow,Z=t.get(F);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=H;let fe=z.getViewportCount();for(let be=0;be<fe;be++)n.sunShadowMatrix[_+be]=z.getMatrix(be),n.sunShadowCascade[_+be]=z._cascadeData[be];_+=fe,p++}n.sun[f]=J,f++}else if(F.isDirectionalLight){let J=e.get(F);if(J.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let z=F.shadow,Z=t.get(F);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=F.shadow.matrix,E++}n.directional[m]=J,m++}else if(F.isSpotLight){let J=e.get(F);J.position.setFromMatrixPosition(F.matrixWorld),J.color.copy(k).multiplyScalar(V),J.distance=X,J.coneCos=Math.cos(F.angle),J.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),J.decay=F.decay,n.spot[M]=J;let z=F.shadow;if(F.map&&(n.spotLightMap[v]=F.map,v++,z.updateMatrices(F),F.castShadow&&L++),n.spotLightMatrix[M]=z.matrix,F.castShadow){let Z=t.get(F);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,n.spotShadow[M]=Z,n.spotShadowMap[M]=H,x++}M++}else if(F.isRectAreaLight){let J=e.get(F);J.color.copy(k).multiplyScalar(V),J.halfWidth.set(F.width*.5,0,0),J.halfHeight.set(0,F.height*.5,0),n.rectArea[A]=J,A++}else if(F.isPointLight){let J=e.get(F);if(J.color.copy(F.color).multiplyScalar(F.intensity),J.distance=F.distance,J.decay=F.decay,F.castShadow){let z=F.shadow,Z=t.get(F);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,Z.shadowCameraNear=z.camera.near,Z.shadowCameraFar=z.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=F.shadow.matrix,S++}n.point[g]=J,g++}else if(F.isHemisphereLight){let J=e.get(F);J.skyColor.copy(F.color).multiplyScalar(V),J.groundColor.copy(F.groundColor).multiplyScalar(V),n.hemi[b]=J,b++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let P=n.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==M||P.rectAreaLength!==A||P.hemiLength!==b||P.numSunShadows!==p||P.numDirectionalShadows!==E||P.numPointShadows!==S||P.numSpotShadows!==x||P.numSpotMaps!==v)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=A,n.point.length=g,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+v-L,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=L,P.sunLength=f,P.directionalLength=m,P.pointLength=g,P.spotLength=M,P.rectAreaLength=A,P.hemiLength=b,P.numSunShadows=p,P.numDirectionalShadows=E,P.numPointShadows=S,P.numSpotShadows=x,P.numSpotMaps=v,n.version=u1++)}function l(c,u){let d=0,h=0,f=0,p=0,_=0,m=0,g=u.matrixWorldInverse;for(let M=0,A=c.length;M<A;M++){let b=c[M];if(b.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(g),d++}else if(b.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),h++}else if(b.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function lm(i){let e=new d1(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function f1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new lm(i),e.set(s,[a])):r>=o.length?(a=new lm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var p1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m1=`uniform sampler2D shadow_pass;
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
}`,g1=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],x1=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],cm=new Et,qa=new R,nf=new R;function _1(i,e,t){let n=new Ns,s=new ie,r=new ie,o=new kt,a=new Ac,l=new Ec,c={},u=t.maxTextureSize,d={[es]:mn,[mn]:es,[Pn]:Pn},h=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:p1,fragmentShader:m1}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new It;p.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ve(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pr;let g=this.type;this.render=function(S,x,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===s0&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=pr);let L=i.getRenderTarget(),P=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(ci),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=g!==this.type;F&&x.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(V=>V.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,V=S.length;k<V;k++){let X=S[k],H=X.shadow;if(H===void 0){nt("WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let J=H.getFrameExtents();s.multiply(J),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,H.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=z,H.map===null||F===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===go){if(X.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new cn(s.x,s.y,{format:zs,type:_n,minFilter:Hn,magFilter:Hn,generateMipmaps:!1}),H.map.texture.name=X.name+".shadowMap",H.map.depthTexture=new ms(s.x,s.y,Xn),H.map.depthTexture.name=X.name+".shadowMapDepth",H.map.depthTexture.format=Zi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Qt,H.map.depthTexture.magFilter=Qt}else X.isPointLight?(H.map=new $a(s.x),H.map.depthTexture=new va(s.x,Ui)):(H.map=new cn(s.x,s.y),H.map.depthTexture=new ms(s.x,s.y,Ui)),H.map.depthTexture.name=X.name+".shadowMap",H.map.depthTexture.format=Zi,this.type===pr?(H.map.depthTexture.compareFunction=z?Hd:Vd,H.map.depthTexture.minFilter=Hn,H.map.depthTexture.magFilter=Hn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Qt,H.map.depthTexture.magFilter=Qt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let Z=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();X.isPointLight!==!0&&H.updateMatrices(X,v);let fe=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:v.layers;for(let be=0;be<Z;be++){let We=H.getCamera(be);if(X.isPointLight){let j=H.camera,ge=H.matrix,ne=X.distance||j.far;ne!==j.far&&(j.far=ne,j.updateProjectionMatrix()),qa.setFromMatrixPosition(X.matrixWorld),j.position.copy(qa),nf.copy(j.position),nf.add(g1[be]),j.up.copy(x1[be]),j.lookAt(nf),j.updateMatrixWorld(),ge.makeTranslation(-qa.x,-qa.y,-qa.z),cm.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),H._frustum.setFromProjectionMatrix(cm,j.coordinateSystem,j.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,be),i.clear();else{be===0&&(i.setRenderTarget(H.map),i.clear());let j=H.getViewport(be);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),O.viewport(o)}n=H.getFrustum(be),b(x,v,We,X,fe,this.type)}H.isPointLightShadow!==!0&&this.type===go&&M(H,v),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(L,P,D)};function M(S,x){let v=e.update(_);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new cn(s.x,s.y,{format:zs,type:_n}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,v,h,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,v,f,_,null)}function A(S,x,v,L){let P=null,D=v.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)P=D;else if(P=v.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=P.uuid,F=x.uuid,k=c[O];k===void 0&&(k={},c[O]=k);let V=k[F];V===void 0&&(V=P.clone(),k[F]=V,x.addEventListener("dispose",E)),P=V}if(P.visible=x.visible,P.wireframe=x.wireframe,L===go?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:d[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,v.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let O=i.properties.get(P);O.light=v}return P}function b(S,x,v,L,P,D){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===go)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,S.matrixWorld);let k=e.update(S),V=S.material;if(Array.isArray(V)){let X=k.groups;for(let H=0,J=X.length;H<J;H++){let z=X[H],Z=V[z.materialIndex];if(Z&&Z.visible){let fe=A(S,Z,L,D);S.onBeforeShadow(i,S,x,v,k,fe,z),i.renderBufferDirect(v,null,k,fe,S,z),S.onAfterShadow(i,S,x,v,k,fe,z)}}}else if(V.visible){let X=A(S,V,L,D);S.onBeforeShadow(i,S,x,v,k,X,null),i.renderBufferDirect(v,null,k,X,S,null),S.onAfterShadow(i,S,x,v,k,X,null)}}let F=S.children;for(let k=0,V=F.length;k<V;k++)b(F[k],x,v,L,P,D)}function E(S){S.target.removeEventListener("dispose",E);for(let v in c){let L=c[v],P=S.target.uuid;P in L&&(L[P].dispose(),delete L[P])}}}function v1(i,e){function t(){let U=!1,Q=new kt,he=null,_e=new kt(0,0,0,0);return{setMask:function(Ce){he!==Ce&&!U&&(i.colorMask(Ce,Ce,Ce,Ce),he=Ce)},setLocked:function(Ce){U=Ce},setClear:function(Ce,Ie,Ye,ue,ct){ct===!0&&(Ce*=ue,Ie*=ue,Ye*=ue),Q.set(Ce,Ie,Ye,ue),_e.equals(Q)===!1&&(i.clearColor(Ce,Ie,Ye,ue),_e.copy(Q))},reset:function(){U=!1,he=null,_e.set(-1,0,0,0)}}}function n(){let U=!1,Q=!1,he=null,_e=null,Ce=null;return{setReversed:function(Ie){if(Q!==Ie){let Ye=e.get("EXT_clip_control");Ie?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),Q=Ie;let ue=Ce;Ce=null,this.setClear(ue)}},getReversed:function(){return Q},setTest:function(Ie){Ie?ae(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(Ie){he!==Ie&&!U&&(i.depthMask(Ie),he=Ie)},setFunc:function(Ie){if(Q&&(Ie=N0[Ie]),_e!==Ie){switch(Ie){case oc:i.depthFunc(i.NEVER);break;case ac:i.depthFunc(i.ALWAYS);break;case lc:i.depthFunc(i.LESS);break;case $r:i.depthFunc(i.LEQUAL);break;case cc:i.depthFunc(i.EQUAL);break;case uc:i.depthFunc(i.GEQUAL);break;case hc:i.depthFunc(i.GREATER);break;case dc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=Ie}},setLocked:function(Ie){U=Ie},setClear:function(Ie){Ce!==Ie&&(Ce=Ie,Q&&(Ie=1-Ie),i.clearDepth(Ie))},reset:function(){U=!1,he=null,_e=null,Ce=null,Q=!1}}}function s(){let U=!1,Q=null,he=null,_e=null,Ce=null,Ie=null,Ye=null,ue=null,ct=null;return{setTest:function(ze){U||(ze?ae(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(ze){Q!==ze&&!U&&(i.stencilMask(ze),Q=ze)},setFunc:function(ze,me,ht){(he!==ze||_e!==me||Ce!==ht)&&(i.stencilFunc(ze,me,ht),he=ze,_e=me,Ce=ht)},setOp:function(ze,me,ht){(Ie!==ze||Ye!==me||ue!==ht)&&(i.stencilOp(ze,me,ht),Ie=ze,Ye=me,ue=ht)},setLocked:function(ze){U=ze},setClear:function(ze){ct!==ze&&(i.clearStencil(ze),ct=ze)},reset:function(){U=!1,Q=null,he=null,_e=null,Ce=null,Ie=null,Ye=null,ue=null,ct=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],_=null,m=!1,g=null,M=null,A=null,b=null,E=null,S=null,x=null,v=new De(0,0,0),L=0,P=!1,D=null,O=null,F=null,k=null,V=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,J=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(z)[1]),H=J>=1):z.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),H=J>=2);let Z=null,fe={},be=i.getParameter(i.SCISSOR_BOX),We=i.getParameter(i.VIEWPORT),j=new kt().fromArray(be),ge=new kt().fromArray(We);function ne(U,Q,he,_e){let Ce=new Uint8Array(4),Ie=i.createTexture();i.bindTexture(U,Ie),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<he;Ye++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(Q+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Ie}let ce={};ce[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(i.DEPTH_TEST),o.setFunc($r),Re(!1),st(Sd),ae(i.CULL_FACE),xe(ci);function ae(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function Pe(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function Mt(U,Q){return U===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===Q&&h[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),h[i.DRAW_FRAMEBUFFER]=Q,h[i.READ_FRAMEBUFFER]=Q,!0):h[U]===Q?!1:(i.bindFramebuffer(U,Q),h[U]=Q,!0)}function Xe(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),h[U]||null}function et(U,Q){let he=p,_e=!1;if(U){he=f.get(Q),he===void 0&&(he=[],f.set(Q,he));let Ce=U.textures;if(he.length!==Ce.length||he[0]!==i.COLOR_ATTACHMENT0){for(let Ie=0,Ye=Ce.length;Ie<Ye;Ie++)he[Ie]=i.COLOR_ATTACHMENT0+Ie;he.length=Ce.length,_e=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,_e=!0);_e&&i.drawBuffers(he)}function xt(U){return _!==U?(i.useProgram(U),_=U,!0):!1}let re={[_s]:i.FUNC_ADD,[r0]:i.FUNC_SUBTRACT,[o0]:i.FUNC_REVERSE_SUBTRACT};re[a0]=i.MIN,re[l0]=i.MAX;let we={[zc]:i.ZERO,[_o]:i.ONE,[c0]:i.SRC_COLOR,[Td]:i.SRC_ALPHA,[m0]:i.SRC_ALPHA_SATURATE,[f0]:i.DST_COLOR,[h0]:i.DST_ALPHA,[u0]:i.ONE_MINUS_SRC_COLOR,[Ad]:i.ONE_MINUS_SRC_ALPHA,[p0]:i.ONE_MINUS_DST_COLOR,[d0]:i.ONE_MINUS_DST_ALPHA,[g0]:i.CONSTANT_COLOR,[x0]:i.ONE_MINUS_CONSTANT_COLOR,[_0]:i.CONSTANT_ALPHA,[v0]:i.ONE_MINUS_CONSTANT_ALPHA};function xe(U,Q,he,_e,Ce,Ie,Ye,ue,ct,ze){if(U===ci){m===!0&&(Pe(i.BLEND),m=!1);return}if(m===!1&&(ae(i.BLEND),m=!0),U!==kc){if(U!==g||ze!==P){if((M!==_s||E!==_s)&&(i.blendEquation(i.FUNC_ADD),M=_s,E=_s),ze)switch(U){case xo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xs:i.blendFunc(i.ONE,i.ONE);break;case bd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ke("WebGLState: Invalid blending: ",U);break}else switch(U){case xo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bd:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wd:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",U);break}A=null,b=null,S=null,x=null,v.set(0,0,0),L=0,g=U,P=ze}return}Ce=Ce||Q,Ie=Ie||he,Ye=Ye||_e,(Q!==M||Ce!==E)&&(i.blendEquationSeparate(re[Q],re[Ce]),M=Q,E=Ce),(he!==A||_e!==b||Ie!==S||Ye!==x)&&(i.blendFuncSeparate(we[he],we[_e],we[Ie],we[Ye]),A=he,b=_e,S=Ie,x=Ye),(ue.equals(v)===!1||ct!==L)&&(i.blendColor(ue.r,ue.g,ue.b,ct),v.copy(ue),L=ct),g=U,P=!1}function Ue(U,Q){U.side===Pn?Pe(i.CULL_FACE):ae(i.CULL_FACE);let he=U.side===mn;Q&&(he=!he),Re(he),U.blending===xo&&U.transparent===!1?xe(ci):xe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let _e=U.stencilWrite;a.setTest(_e),_e&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ft(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(U){D!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),D=U)}function st(U){U!==n0?(ae(i.CULL_FACE),U!==O&&(U===Sd?i.cullFace(i.BACK):U===i0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),O=U}function qe(U){U!==F&&(H&&i.lineWidth(U),F=U)}function ft(U,Q,he){U?(ae(i.POLYGON_OFFSET_FILL),(k!==Q||V!==he)&&(k=Q,V=he,o.getReversed()&&(Q=-Q,he=-he),i.polygonOffset(Q,he))):Pe(i.POLYGON_OFFSET_FILL)}function St(U){U?ae(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function bt(U){U===void 0&&(U=i.TEXTURE0+X-1),Z!==U&&(i.activeTexture(U),Z=U)}function G(U,Q,he){he===void 0&&(Z===null?he=i.TEXTURE0+X-1:he=Z);let _e=fe[he];_e===void 0&&(_e={type:void 0,texture:void 0},fe[he]=_e),(_e.type!==U||_e.texture!==Q)&&(Z!==he&&(i.activeTexture(he),Z=he),i.bindTexture(U,Q||ce[U]),_e.type=U,_e.texture=Q)}function sn(){let U=fe[Z];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function _t(){try{i.compressedTexImage2D(...arguments)}catch(U){Ke("WebGLState:",U)}}function Pt(){try{i.compressedTexImage3D(...arguments)}catch(U){Ke("WebGLState:",U)}}function ye(){try{i.texSubImage2D(...arguments)}catch(U){Ke("WebGLState:",U)}}function Gt(){try{i.texSubImage3D(...arguments)}catch(U){Ke("WebGLState:",U)}}function Je(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Ke("WebGLState:",U)}}function tt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Ke("WebGLState:",U)}}function C(){try{i.texStorage2D(...arguments)}catch(U){Ke("WebGLState:",U)}}function w(){try{i.texStorage3D(...arguments)}catch(U){Ke("WebGLState:",U)}}function W(){try{i.texImage2D(...arguments)}catch(U){Ke("WebGLState:",U)}}function de(){try{i.texImage3D(...arguments)}catch(U){Ke("WebGLState:",U)}}function se(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function Me(U,Q){d[U]!==Q&&(i.pixelStorei(U,Q),d[U]=Q)}function pe(U){j.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),j.copy(U))}function ee(U){ge.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ge.copy(U))}function te(U,Q){let he=c.get(Q);he===void 0&&(he=new WeakMap,c.set(Q,he));let _e=he.get(U);_e===void 0&&(_e=i.getUniformBlockIndex(Q,U.name),i.uniformBlockBinding(Q,_e,_e),he.set(U,_e))}function Te(U,Q,he){let Ce=c.get(Q).get(U);l[Ce]!==he&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ce,he),l[Ce]=he)}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},Z=null,fe={},h={},l={},f=new WeakMap,p=[],_=null,m=!1,g=null,M=null,A=null,b=null,E=null,S=null,x=null,v=new De(0,0,0),L=0,P=!1,D=null,O=null,F=null,k=null,V=null,j.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:Pe,bindFramebuffer:Mt,getBoundFramebuffer:Xe,drawBuffers:et,useProgram:xt,setBlending:xe,setMaterial:Ue,setFlipSided:Re,setCullFace:st,setLineWidth:qe,setPolygonOffset:ft,setScissorTest:St,activeTexture:bt,bindTexture:G,unbindTexture:sn,compressedTexImage2D:_t,compressedTexImage3D:Pt,texImage2D:W,texImage3D:de,pixelStorei:Me,getParameter:se,updateUBOMapping:te,uniformBlockBinding:Te,texStorage2D:C,texStorage3D:w,texSubImage2D:ye,texSubImage3D:Gt,compressedTexSubImage2D:Je,compressedTexSubImage3D:tt,scissor:pe,viewport:ee,reset:Fe}}function y1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return m?new OffscreenCanvas(C,w):Jr("canvas")}function M(C,w,W){let de=1,se=tt(C);if((se.width>W||se.height>W)&&(de=W/Math.max(se.width,se.height)),de<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Me=Math.floor(de*se.width),pe=Math.floor(de*se.height);h===void 0&&(h=g(Me,pe));let ee=w?g(Me,pe):h;return ee.width=Me,ee.height=pe,ee.getContext("2d").drawImage(C,0,0,Me,pe),nt("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Me+"x"+pe+")."),ee}else return"data"in C&&nt("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),C;return C}function A(C){return C.type===Xn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function b(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,w,W,de,se,Me=!1){if(C!==null){if(i[C]!==void 0)return i[C];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let pe;de&&(pe=e.get("EXT_texture_norm16"),pe||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=w;if(w===i.RED&&(W===i.FLOAT&&(ee=i.R32F),W===i.HALF_FLOAT&&(ee=i.R16F),W===i.UNSIGNED_BYTE&&(ee=i.R8),W===i.UNSIGNED_SHORT&&pe&&(ee=pe.R16_EXT),W===i.SHORT&&pe&&(ee=pe.R16_SNORM_EXT)),w===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.R8UI),W===i.UNSIGNED_SHORT&&(ee=i.R16UI),W===i.UNSIGNED_INT&&(ee=i.R32UI),W===i.BYTE&&(ee=i.R8I),W===i.SHORT&&(ee=i.R16I),W===i.INT&&(ee=i.R32I)),w===i.RG&&(W===i.FLOAT&&(ee=i.RG32F),W===i.HALF_FLOAT&&(ee=i.RG16F),W===i.UNSIGNED_BYTE&&(ee=i.RG8),W===i.UNSIGNED_SHORT&&pe&&(ee=pe.RG16_EXT),W===i.SHORT&&pe&&(ee=pe.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RG8UI),W===i.UNSIGNED_SHORT&&(ee=i.RG16UI),W===i.UNSIGNED_INT&&(ee=i.RG32UI),W===i.BYTE&&(ee=i.RG8I),W===i.SHORT&&(ee=i.RG16I),W===i.INT&&(ee=i.RG32I)),w===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),W===i.UNSIGNED_INT&&(ee=i.RGB32UI),W===i.BYTE&&(ee=i.RGB8I),W===i.SHORT&&(ee=i.RGB16I),W===i.INT&&(ee=i.RGB32I)),w===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),W===i.UNSIGNED_INT&&(ee=i.RGBA32UI),W===i.BYTE&&(ee=i.RGBA8I),W===i.SHORT&&(ee=i.RGBA16I),W===i.INT&&(ee=i.RGBA32I)),w===i.RGB&&(W===i.UNSIGNED_SHORT&&pe&&(ee=pe.RGB16_EXT),W===i.SHORT&&pe&&(ee=pe.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),w===i.RGBA){let te=Me?ua:At.getTransfer(se);W===i.FLOAT&&(ee=i.RGBA32F),W===i.HALF_FLOAT&&(ee=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ee=te===Ft?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&pe&&(ee=pe.RGBA16_EXT),W===i.SHORT&&pe&&(ee=pe.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function x(C,w){let W;return C?w===null||w===Ui||w===gr?W=i.DEPTH24_STENCIL8:w===Xn?W=i.DEPTH32F_STENCIL8:w===vo&&(W=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ui||w===gr?W=i.DEPTH_COMPONENT24:w===Xn?W=i.DEPTH_COMPONENT32F:w===vo&&(W=i.DEPTH_COMPONENT16),W}function v(C,w){return A(C)===!0||C.isFramebufferTexture&&C.minFilter!==Qt&&C.minFilter!==Hn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function L(C){let w=new WeakRef(C);n.get(C).__ref=w,p.add(w),_.register(C,w,w)}function P(C){let w=n.get(C).__ref;w!==void 0&&(p.delete(w),_.unregister(w))}function D(C){F(C.target)}function O(C){k(C.target)}function F(C){C.removeEventListener("dispose",D),P(C),X(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&d.delete(C)}function k(C){C.removeEventListener("dispose",O),P(C),J(C)}function V(){for(let C of p){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?k(w):F(w))}p.clear(),d.clear()}function X(C){let w=n.get(C);if(w.__webglInit===void 0)return;let W=C.source,de=f.get(W);if(de){let se=de[w.__cacheKey];se.usedTimes--,se.usedTimes===0&&H(C),Object.keys(de).length===0&&f.delete(W)}n.remove(C)}function H(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let W=C.source,de=f.get(W);delete de[w.__cacheKey],o.memory.textures--}function J(C){let w=n.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let W=C.depthTexture;if(W&&W.renderTarget===C&&F(W),C.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(w.__webglFramebuffer[se]))for(let Me=0;Me<w.__webglFramebuffer[se].length;Me++)i.deleteFramebuffer(w.__webglFramebuffer[se][Me]);else i.deleteFramebuffer(w.__webglFramebuffer[se]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[se])}else{if(Array.isArray(w.__webglFramebuffer))for(let se=0;se<w.__webglFramebuffer.length;se++)i.deleteFramebuffer(w.__webglFramebuffer[se]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let se=0;se<w.__webglColorRenderbuffer.length;se++)w.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[se]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let de=C.textures;for(let se=0,Me=de.length;se<Me;se++){let pe=n.get(de[se]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),o.memory.textures--),n.remove(de[se])}n.remove(C)}let z=0;function Z(){z=0}function fe(){return z}function be(C){z=C}function We(){let C=z;return C>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,C}function j(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function ge(C,w){let W=n.get(C);if(C.isVideoTexture&&Gt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let de=C.image;if(de===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(W,C,w);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+w)}function ne(C,w){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){xe(W,C,w);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+w)}function ce(C,w){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){xe(W,C,w);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+w)}function ae(C,w){let W=n.get(C);if(C.version>0&&W.__version!==C.version){Ue(W,C,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+w)}let Pe={[vi]:i.REPEAT,[$i]:i.CLAMP_TO_EDGE,[fc]:i.MIRRORED_REPEAT},Mt={[Qt]:i.NEAREST,[Gc]:i.NEAREST_MIPMAP_NEAREST,[Ud]:i.NEAREST_MIPMAP_LINEAR,[Hn]:i.LINEAR,[S0]:i.LINEAR_MIPMAP_NEAREST,[mr]:i.LINEAR_MIPMAP_LINEAR},Xe={[A0]:i.NEVER,[Wd]:i.ALWAYS,[E0]:i.LESS,[Vd]:i.LEQUAL,[R0]:i.EQUAL,[Hd]:i.GEQUAL,[C0]:i.GREATER,[P0]:i.NOTEQUAL};function et(C,w){let W=w.magFilter,de=w.minFilter;if(w.type===Xn&&w.format!==Zi&&w.format!==ns&&e.has("OES_texture_float_linear")===!1&&((W!==Qt||de!==Qt&&de!==Gc)&&_i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Qt,de=de!==Qt&&de!==Hn&&w.mipmaps.length>0?Gc:Qt),i.texParameteri(C,i.TEXTURE_WRAP_S,Pe[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Pe[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Pe[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Mt[W]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Mt[de]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Xe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Qt||w.minFilter!==Ud&&w.minFilter!==mr||w.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let se=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function xt(C,w){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",D),L(w));let de=w.source,se=f.get(de);se===void 0&&(se={},f.set(de,se));let Me=j(w);if(Me!==C.__cacheKey){se[Me]===void 0&&(se[Me]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),se[Me].usedTimes++;let pe=se[C.__cacheKey];pe!==void 0&&(se[C.__cacheKey].usedTimes--,pe.usedTimes===0&&H(w)),C.__cacheKey=Me,C.__webglTexture=se[Me].texture}return W}function re(C,w,W){return Math.floor(Math.floor(C/W)/w)}function we(C,w,W,de){let Me=C.updateRanges;if(Me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,W,de,w.data);else{Me.sort((Fe,U)=>Fe.start-U.start);let pe=0;for(let Fe=1;Fe<Me.length;Fe++){let U=Me[pe],Q=Me[Fe],he=U.start+U.count,_e=re(Q.start,w.width,4),Ce=re(U.start,w.width,4);Q.start<=he+1&&_e===Ce&&re(Q.start+Q.count-1,w.width,4)===_e?U.count=Math.max(U.count,Q.start+Q.count-U.start):(++pe,Me[pe]=Q)}Me.length=pe+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),Te=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Fe=0,U=Me.length;Fe<U;Fe++){let Q=Me[Fe],he=Math.floor(Q.start/4),_e=Math.ceil(Q.count/4),Ce=he%w.width,Ie=Math.floor(he/w.width),Ye=_e,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(i.TEXTURE_2D,0,Ce,Ie,Ye,ue,W,de,w.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}}function xe(C,w,W){let de=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(de=i.TEXTURE_3D);let se=xt(C,w),Me=w.source;t.bindTexture(de,C.__webglTexture,i.TEXTURE0+W);let pe=n.get(Me);if(Me.version!==pe.__version||se===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ue=At.getPrimaries(At.workingColorSpace),ct=w.colorSpace===Oi?null:At.getPrimaries(w.colorSpace),ze=w.colorSpace===Oi||ue===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let te=M(w.image,!1,s.maxTextureSize);te=Je(w,te);let Te=r.convert(w.format,w.colorSpace),Fe=r.convert(w.type),U=S(w.internalFormat,Te,Fe,w.normalized,w.colorSpace,w.isVideoTexture);et(de,w);let Q,he=w.mipmaps,_e=w.isVideoTexture!==!0,Ce=pe.__version===void 0||se===!0,Ie=Me.dataReady,Ye=v(w,te);if(w.isDepthTexture)U=x(w.format===ns,w.type),Ce&&(_e?t.texStorage2D(i.TEXTURE_2D,1,U,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,U,te.width,te.height,0,Te,Fe,null));else if(w.isDataTexture)if(he.length>0){_e&&Ce&&t.texStorage2D(i.TEXTURE_2D,Ye,U,he[0].width,he[0].height);for(let ue=0,ct=he.length;ue<ct;ue++)Q=he[ue],_e?Ie&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Q.width,Q.height,Te,Fe,Q.data):t.texImage2D(i.TEXTURE_2D,ue,U,Q.width,Q.height,0,Te,Fe,Q.data);w.generateMipmaps=!1}else _e?(Ce&&t.texStorage2D(i.TEXTURE_2D,Ye,U,te.width,te.height),Ie&&we(w,te,Te,Fe)):t.texImage2D(i.TEXTURE_2D,0,U,te.width,te.height,0,Te,Fe,te.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){_e&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,U,he[0].width,he[0].height,te.depth);for(let ue=0,ct=he.length;ue<ct;ue++)if(Q=he[ue],w.format!==Fi)if(Te!==null)if(_e){if(Ie)if(w.layerUpdates.size>0){let ze=ef(Q.width,Q.height,w.format,w.type);for(let me of w.layerUpdates){let ht=Q.data.subarray(me*ze/Q.data.BYTES_PER_ELEMENT,(me+1)*ze/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,me,Q.width,Q.height,1,Te,ht)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Q.width,Q.height,te.depth,Te,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,U,Q.width,Q.height,te.depth,0,Q.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?Ie&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Q.width,Q.height,te.depth,Te,Fe,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,U,Q.width,Q.height,te.depth,0,Te,Fe,Q.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{_e&&Ce&&t.texStorage2D(i.TEXTURE_2D,Ye,U,he[0].width,he[0].height);for(let ue=0,ct=he.length;ue<ct;ue++)Q=he[ue],w.format!==Fi?Te!==null?_e?Ie&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,Q.width,Q.height,Te,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,U,Q.width,Q.height,0,Q.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?Ie&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Q.width,Q.height,Te,Fe,Q.data):t.texImage2D(i.TEXTURE_2D,ue,U,Q.width,Q.height,0,Te,Fe,Q.data)}else if(w.isDataArrayTexture)if(_e){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,U,te.width,te.height,te.depth),Ie)if(w.layerUpdates.size>0){let ue=ef(te.width,te.height,w.format,w.type);for(let ct of w.layerUpdates){let ze=te.data.subarray(ct*ue/te.data.BYTES_PER_ELEMENT,(ct+1)*ue/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,te.width,te.height,1,Te,Fe,ze)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,Te,Fe,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,U,te.width,te.height,te.depth,0,Te,Fe,te.data);else if(w.isData3DTexture)_e?(Ce&&t.texStorage3D(i.TEXTURE_3D,Ye,U,te.width,te.height,te.depth),Ie&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,Te,Fe,te.data)):t.texImage3D(i.TEXTURE_3D,0,U,te.width,te.height,te.depth,0,Te,Fe,te.data);else if(w.isFramebufferTexture){if(Ce)if(_e)t.texStorage2D(i.TEXTURE_2D,Ye,U,te.width,te.height);else{let ue=te.width,ct=te.height;for(let ze=0;ze<Ye;ze++)t.texImage2D(i.TEXTURE_2D,ze,U,ue,ct,0,Te,Fe,null),ue>>=1,ct>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ue=i.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==ue){ue.appendChild(te),d.add(w),ue.onpaint=ht=>{let rn=ht.changedElements;for(let Lt of d)rn.includes(Lt.image)&&(Lt.needsUpdate=!0)},ue.requestPaint();return}let ct;try{ct=ue.getElementImageDefaultSize(te)}catch(ht){if(ht.name!=="InvalidStateError")throw ht;ue.requestPaint();return}let ze=Math.ceil(ct.width),me=Math.ceil(ct.height);if(ze===0||me===0)return;(Ce||C.__width!==ze||C.__height!==me)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ze,me,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=ze,C.__height=me),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,te,{width:ze,height:me}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(he.length>0){if(_e&&Ce){let ue=tt(he[0]);t.texStorage2D(i.TEXTURE_2D,Ye,U,ue.width,ue.height)}for(let ue=0,ct=he.length;ue<ct;ue++)Q=he[ue],_e?Ie&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Te,Fe,Q):t.texImage2D(i.TEXTURE_2D,ue,U,Te,Fe,Q);w.generateMipmaps=!1}else if(_e){if(Ce){let ue=tt(te);t.texStorage2D(i.TEXTURE_2D,Ye,U,ue.width,ue.height)}Ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,Fe,te)}else t.texImage2D(i.TEXTURE_2D,0,U,Te,Fe,te);A(w)&&w.mipmapsAutoUpdate===!0&&b(de),pe.__version=Me.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Ue(C,w,W){if(w.image.length!==6)return;let de=xt(C,w),se=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);let Me=n.get(se);if(se.version!==Me.__version||de===!0){t.activeTexture(i.TEXTURE0+W);let pe=At.getPrimaries(At.workingColorSpace),ee=w.colorSpace===Oi?null:At.getPrimaries(w.colorSpace),te=w.colorSpace===Oi||pe===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let Te=w.isCompressedTexture||w.image[0].isCompressedTexture,Fe=w.image[0]&&w.image[0].isDataTexture,U=[];for(let me=0;me<6;me++)!Te&&!Fe?U[me]=M(w.image[me],!0,s.maxCubemapSize):U[me]=Fe?w.image[me].image:w.image[me],U[me]=Je(w,U[me]);let Q=U[0],he=r.convert(w.format,w.colorSpace),_e=r.convert(w.type),Ce=S(w.internalFormat,he,_e,w.normalized,w.colorSpace),Ie=w.isVideoTexture!==!0,Ye=Me.__version===void 0||de===!0,ue=se.dataReady,ct=v(w,Q);et(i.TEXTURE_CUBE_MAP,w);let ze;if(w.isDepthTexture){if(Ce=x(w.format===ns,w.type),Ye)if(Ie)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ce,Q.width,Q.height);else for(let me=0;me<6;me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Ce,Q.width,Q.height,0,he,_e,null)}else if(Te){Ie&&Ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Ce,Q.width,Q.height);for(let me=0;me<6;me++){ze=U[me].mipmaps;for(let ht=0;ht<ze.length;ht++){let rn=ze[ht];w.format!==Fi?he!==null?Ie?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ht,0,0,rn.width,rn.height,he,rn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ht,Ce,rn.width,rn.height,0,rn.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ht,0,0,rn.width,rn.height,he,_e,rn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ht,Ce,rn.width,rn.height,0,he,_e,rn.data)}}}else{if(ze=w.mipmaps,Ie&&Ye){ze.length>0&&ct++;let me=tt(U[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Ce,me.width,me.height)}for(let me=0;me<6;me++)if(Fe){Ie?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,U[me].width,U[me].height,he,_e,U[me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Ce,U[me].width,U[me].height,0,he,_e,U[me].data);for(let ht=0;ht<ze.length;ht++){let Lt=ze[ht].image[me].image;Ie?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ht+1,0,0,Lt.width,Lt.height,he,_e,Lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ht+1,Ce,Lt.width,Lt.height,0,he,_e,Lt.data)}}else{Ie?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,he,_e,U[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Ce,he,_e,U[me]);for(let ht=0;ht<ze.length;ht++){let rn=ze[ht];Ie?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ht+1,0,0,he,_e,rn.image[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ht+1,Ce,he,_e,rn.image[me])}}}A(w)&&w.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),Me.__version=se.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Re(C,w,W,de,se,Me){let pe=r.convert(W.format,W.colorSpace),ee=r.convert(W.type),te=S(W.internalFormat,pe,ee,W.normalized,W.colorSpace),Te=n.get(w),Fe=n.get(W);if(Fe.__renderTarget=w,!Te.__hasExternalTextures){let U=Math.max(1,w.width>>Me),Q=Math.max(1,w.height>>Me);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,Me,te,U,Q,w.depth,0,pe,ee,null):t.texImage2D(se,Me,te,U,Q,0,pe,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ye(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,se,Fe.__webglTexture,0,Pt(w)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,se,Fe.__webglTexture,Me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function st(C,w,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){let de=w.depthTexture,se=de&&de.isDepthTexture?de.type:null,Me=x(w.stencilBuffer,se),pe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ye(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt(w),Me,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt(w),Me,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Me,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,C)}else{let de=w.textures;for(let se=0;se<de.length;se++){let Me=de[se],pe=r.convert(Me.format,Me.colorSpace),ee=r.convert(Me.type),te=S(Me.internalFormat,pe,ee,Me.normalized,Me.colorSpace);ye(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt(w),te,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt(w),te,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,te,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qe(C,w,W){let de=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(w.depthTexture);se.__renderTarget=w;let Me=de?w.depthTexture.image[0]:w.depthTexture.image;(!se.__webglTexture||Me.width!==w.width||Me.height!==w.height)&&(Me.width=w.width,Me.height=w.height,w.depthTexture.needsUpdate=!0),de?ae(w.depthTexture,0):ge(w.depthTexture,0);let pe=se.__webglTexture,ee=Pt(w),te=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,Te=w.depthTexture.format===ns?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Zi)ye(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,te,pe,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,Te,te,pe,0);else if(w.depthTexture.format===ns)ye(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,te,pe,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,Te,te,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ft(C){let w=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let de=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),de){let se=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,de.removeEventListener("dispose",se)};de.addEventListener("dispose",se),w.__depthDisposeCallback=se}w.__boundDepthTexture=de}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(W)for(let de=0;de<6;de++)qe(w.__webglFramebuffer[de],C,de);else C.texture.mipmaps.length>0?qe(w.__webglFramebuffer[0],C,0):qe(w.__webglFramebuffer,C,0);else if(W){w.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[de]),w.__webglDepthbuffer[de]===void 0)w.__webglDepthbuffer[de]=i.createRenderbuffer(),st(w.__webglDepthbuffer[de],C,!1);else{let se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=w.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,Me)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),st(w.__webglDepthbuffer,C,!1);else{let se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,Me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function St(C,w,W){let de=n.get(C);w!==void 0&&Re(de.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&ft(C)}function bt(C){let w=C.texture,W=n.get(C),de=n.get(w);C.addEventListener("dispose",O),L(C);let se=C.textures,Me=C.isWebGLCubeRenderTarget===!0,pe=se.length>1;if(pe||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=w.version,o.memory.textures++),Me){W.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(w.mipmaps.length>0){W.__webglFramebuffer[ee]=[];for(let te=0;te<w.mipmaps.length;te++)W.__webglFramebuffer[ee][te]=i.createFramebuffer()}else W.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(w.mipmaps.length>0){W.__webglFramebuffer=[];for(let ee=0;ee<w.mipmaps.length;ee++)W.__webglFramebuffer[ee]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(pe)for(let ee=0,te=se.length;ee<te;ee++){let Te=n.get(se[ee]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&ye(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ee=0;ee<se.length;ee++){let te=se[ee];W.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ee]);let Te=r.convert(te.format,te.colorSpace),Fe=r.convert(te.type),U=S(te.internalFormat,Te,Fe,te.normalized,te.colorSpace,C.isXRRenderTarget===!0),Q=Pt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,U,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,W.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),st(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Me){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),et(i.TEXTURE_CUBE_MAP,w);for(let ee=0;ee<6;ee++)if(w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)Re(W.__webglFramebuffer[ee][te],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else Re(W.__webglFramebuffer[ee],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);A(w)?b(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let ee=0,te=se.length;ee<te;ee++){let Te=se[ee],Fe=n.get(Te),U=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(U=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,Fe.__webglTexture),et(U,Te),Re(W.__webglFramebuffer,C,Te,i.COLOR_ATTACHMENT0+ee,U,0),A(Te)&&b(U)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ee=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,de.__webglTexture),et(ee,w),w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)Re(W.__webglFramebuffer[te],C,w,i.COLOR_ATTACHMENT0,ee,te);else Re(W.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,ee,0);A(w)?b(ee):w.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&ft(C)}function G(C){let w=C.textures;for(let W=0,de=w.length;W<de;W++){let se=w[W];if(A(se)&&se.mipmapsAutoUpdate===!0){let Me=E(C),pe=n.get(se).__webglTexture;t.bindTexture(Me,pe),b(Me),t.unbindTexture()}}}let sn=[];function _t(C){if(C.samples>0){if(ye(C)===!1){let w=C.textures,W=C.width,de=C.height,se=i.COLOR_BUFFER_BIT,Me=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(C),ee=w.length>1;if(ee)for(let Te=0;Te<w.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let Te=0;Te<w.length;Te++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[Te]);let Fe=n.get(w[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Fe,0)}i.blitFramebuffer(0,0,W,de,0,0,W,de,se,i.NEAREST),l===!0&&(sn.length=0,sn.push(i.COLOR_ATTACHMENT0+Te),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&sn.push(Me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,sn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let Te=0;Te<w.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,pe.__webglColorRenderbuffer[Te]);let Fe=n.get(w[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,Fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Pt(C){return Math.min(s.maxSamples,C.samples)}function ye(C){let w=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Gt(C){let w=o.render.frame;u.get(C)!==w&&(u.set(C,w),C.update())}function Je(C,w){let W=C.colorSpace,de=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==ca&&W!==Oi&&(At.getTransfer(W)===Ft?(de!==Fi||se!==jn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",W)),w}function tt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=We,this.resetTextureUnits=Z,this.getTextureUnits=fe,this.setTextureUnits=be,this.setTexture2D=ge,this.setTexture2DArray=ne,this.setTexture3D=ce,this.setTextureCube=ae,this.rebindTextures=St,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=ye,this.dispose=V}function M1(i,e){function t(n,s=Oi){let r,o=At.getTransfer(s);if(n===jn)return i.UNSIGNED_BYTE;if(n===Hc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fd)return i.BYTE;if(n===Od)return i.SHORT;if(n===vo)return i.UNSIGNED_SHORT;if(n===Vc)return i.INT;if(n===Ui)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===_n)return i.HALF_FLOAT;if(n===zd)return i.ALPHA;if(n===Gd)return i.RGB;if(n===Fi)return i.RGBA;if(n===Zi)return i.DEPTH_COMPONENT;if(n===ns)return i.DEPTH_STENCIL;if(n===Xc)return i.RED;if(n===qc)return i.RED_INTEGER;if(n===zs)return i.RG;if(n===Yc)return i.RG_INTEGER;if(n===$c)return i.RGBA_INTEGER;if(n===ka||n===za||n===Ga||n===Va)if(o===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zc||n===Jc||n===Kc||n===jc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qc||n===eu||n===tu||n===nu||n===iu||n===Ha||n===su)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qc||n===eu)return o===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===tu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===nu)return r.COMPRESSED_R11_EAC;if(n===iu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ha)return r.COMPRESSED_RG11_EAC;if(n===su)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ru||n===ou||n===au||n===lu||n===cu||n===uu||n===hu||n===du||n===fu||n===pu||n===mu||n===gu||n===xu||n===_u)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ru)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ou)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===au)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===du)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_u)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vu||n===yu||n===Mu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===vu)return o===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Mu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Su||n===bu||n===Wa||n===wu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Su)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var S1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b1=`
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

}`,hf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ya(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new tn({vertexShader:S1,fragmentShader:b1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ve(new zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},df=class extends Ji{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new hf,g={},M=t.getContextAttributes(),A=null,b=null,E=[],S=[],x=new ie,v=null,L=null,P=new Rn;P.viewport=new kt;let D=new Rn;D.viewport=new kt;let O=[P,D],F=new Bc,k=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ge=E[j];return ge===void 0&&(ge=new eo,E[j]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(j){let ge=E[j];return ge===void 0&&(ge=new eo,E[j]=ge),ge.getGripSpace()},this.getHand=function(j){let ge=E[j];return ge===void 0&&(ge=new eo,E[j]=ge),ge.getHandSpace()};function X(j){let ge=S.indexOf(j.inputSource);if(ge===-1)return;let ne=E[ge];ne!==void 0&&(ne.update(j.inputSource,j.frame,c||o),ne.dispatchEvent({type:j.type,data:j.inputSource}))}function H(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",J);for(let j=0;j<E.length;j++){let ge=S[j];ge!==null&&(S[j]=null,E[j].disconnect(ge))}k=null,V=null,m.reset();for(let j in g)delete g[j];if(e.setRenderTarget(A),f=null,h=null,d=null,s=null,b=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(x.width,x.height,!1),L!==null){let j=L.camera;j.fov=L.fov,j.zoom=L.zoom,j.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",H),s.addEventListener("inputsourceschange",J),M.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,ce=null,ae=null;M.depth&&(ae=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=M.stencil?ns:Zi,ce=M.stencil?gr:Ui);let Pe={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Pe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new cn(h.textureWidth,h.textureHeight,{format:Fi,type:jn,depthTexture:new ms(h.textureWidth,h.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ne={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new cn(f.framebufferWidth,f.framebufferHeight,{format:Fi,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),We.setContext(s),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(j){for(let ge=0;ge<j.removed.length;ge++){let ne=j.removed[ge],ce=S.indexOf(ne);ce>=0&&(S[ce]=null,E[ce].disconnect(ne))}for(let ge=0;ge<j.added.length;ge++){let ne=j.added[ge],ce=S.indexOf(ne);if(ce===-1){for(let Pe=0;Pe<E.length;Pe++)if(Pe>=S.length){S.push(ne),ce=Pe;break}else if(S[Pe]===null){S[Pe]=ne,ce=Pe;break}if(ce===-1)break}let ae=E[ce];ae&&ae.connect(ne)}}function z(j,ge){ge===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ge.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ge=j.near,ne=j.far;m.texture!==null&&(m.depthNear>0&&(ge=m.depthNear),m.depthFar>0&&(ne=m.depthFar)),F.near=D.near=P.near=ge,F.far=D.far=P.far=ne,(k!==F.near||V!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),k=F.near,V=F.far),F.layers.mask=j.layers.mask|6,P.layers.mask=F.layers.mask&-5,D.layers.mask=F.layers.mask&-3;let ce=j.parent,ae=F.cameras;z(F,ce);for(let Pe=0;Pe<ae.length;Pe++)z(ae[Pe],ce);F.projectionMatrix.copy(P.projectionMatrix),F.projectionMatrixInverse.copy(P.projectionMatrixInverse),L===null&&j.isPerspectiveCamera&&(L={camera:j,fov:j.fov,zoom:j.zoom}),Z(j,F,ce)};function Z(j,ge,ne){ne===null?j.matrix.copy(ge.matrixWorld):(j.matrix.copy(ne.matrixWorld),j.matrix.invert(),j.matrix.multiply(ge.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ge.projectionMatrix),j.projectionMatrixInverse.copy(ge.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ar*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(j){l=j,h!==null&&(h.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(j){return g[j]};let fe=null;function be(j,ge){if(u=ge.getViewerPose(c||o),p=ge,u!==null){let ne=u.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let ce=!1;ne.length!==F.cameras.length&&(F.cameras.length=0,ce=!0);for(let Xe=0;Xe<ne.length;Xe++){let et=ne[Xe],xt=null;if(f!==null)xt=f.getViewport(et);else{let we=d.getViewSubImage(h,et);xt=we.viewport,Xe===0&&(e.setRenderTargetTextures(b,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(b))}let re=O[Xe];re===void 0&&(re=new Rn,re.layers.enable(Xe),re.viewport=new kt,O[Xe]=re),re.matrix.fromArray(et.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(et.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(xt.x,xt.y,xt.width,xt.height),Xe===0&&(F.matrix.copy(re.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),ce===!0&&F.cameras.push(re)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Xe=d.getDepthInformation(ne[0]);Xe&&Xe.isValid&&Xe.texture&&m.init(Xe,s.renderState)}if(ae&&ae.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let Xe=0;Xe<ne.length;Xe++){let et=ne[Xe].camera;if(et){let xt=g[et];xt||(xt=new ya,g[et]=xt);let re=d.getCameraImage(et);xt.sourceTexture=re}}}}for(let ne=0;ne<E.length;ne++){let ce=S[ne],ae=E[ne];ce!==null&&ae!==void 0&&ae.update(ce,ge,c||o)}fe&&fe(j,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),p=null}let We=new um;We.setAnimationLoop(be),this.setAnimationLoop=function(j){fe=j},this.dispose=function(){}}},w1=new Et,ym=new rt;ym.set(-1,0,0,0,1,0,0,0,1);function T1(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Kd(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,A,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&f(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,M,A):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===mn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===mn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=e.get(g),A=M.envMap,b=M.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(w1.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ym),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,A){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=A*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===mn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let M=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function A1(i,e,t,n){let s={},r={};function o(M,A){let b=A.program;n.uniformBlockBinding(M,b,s[M.id])}function a(M,A){let b=s[M.id];b===void 0&&(p(M),b=l(M),s[M.id]=b,M.addEventListener("dispose",m));let E=A.program;n.updateUBOMapping(M,E);let S=e.render.frame;r[M.id]!==S&&(c(M),r[M.id]=S)}function l(M){let A=i.createBuffer(),b=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,b,E),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(M){let A=s[M.id],b=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let S=0,x=b.length;S<x;S++){let v=b[S];if(Array.isArray(v))for(let L=0,P=v.length;L<P;L++)u(v[L],S,L,E);else u(v,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,A,b,E){if(h(M,A,b,E)===!0){let S=M.__offset,x=M.value;if(Array.isArray(x)){let v=0;for(let L=0;L<x.length;L++){let P=x[L],D=_(P,!0);d(P,M.__data,v),v+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,M.__data)}}function d(M,A,b){typeof M=="number"||typeof M=="boolean"?A[b]=M:M.isMatrix3?(A[b]=M.elements[0],A[b+1]=M.elements[1],A[b+2]=M.elements[2],A[b+3]=0,A[b+4]=M.elements[3],A[b+5]=M.elements[4],A[b+6]=M.elements[5],A[b+7]=0,A[b+8]=M.elements[6],A[b+9]=M.elements[7],A[b+10]=M.elements[8],A[b+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-b),b):M.toArray(A,b)}function h(M,A,b,E){let S=M.value,x=A+"_"+b;if(Array.isArray(S)){E[x]===void 0&&(E[x]=[]);let v=E[x],L=!1;for(let P=0;P<S.length;P++)f(S[P],v,P)===!0&&(L=!0);return L}return f(S,E,x)}function f(M,A,b){if(A[b]===void 0)return typeof M=="number"||typeof M=="boolean"?A[b]=M:ArrayBuffer.isView(M)?A[b]=M.slice():A[b]=M.clone(),!0;{let E=A[b];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return A[b]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function p(M){let A=M.uniforms,b=0,E=16;for(let x=0,v=A.length;x<v;x++){let L=Array.isArray(A[x])?A[x]:[A[x]];for(let P=0,D=L.length;P<D;P++){let O=L[P],F=Array.isArray(O.value)?O.value:[O.value],k=Array.isArray(A[x])||Array.isArray(O.value),V=b;for(let H=0,J=F.length;H<J;H++){let z=F[H],Z=_(z,k),fe=b%E,be=fe%Z.boundary,We=fe+be;b+=be,We!==0&&E-We<Z.storage&&(b+=E-We),H===0&&(V=b),b+=Z.storage}let X=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new X((b-V)/Float32Array.BYTES_PER_ELEMENT),O.__offset=V}}let S=b%E;return S>0&&(b+=E-S),M.__size=b,M.__cache={},this}function _(M,A){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=16,b.storage=48):M.isMatrix4?(b.boundary=16,b.storage=64):M.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(b.boundary=16,b.storage=M.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(M){let A=M.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:g}}var E1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),is=null;function R1(){return is===null&&(is=new ga(E1,16,16,zs,_n),is.name="DFG_LUT",is.minFilter=Hn,is.magFilter=Hn,is.wrapS=$i,is.wrapT=$i,is.generateMipmaps=!1,is.needsUpdate=!0),is}var Iu=class{constructor(e={}){let{canvas:t=I0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=jn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=f,m=new Set([$c,Yc,qc]),g=new Set([jn,Ui,vo,gr,Hc,Wc]),M=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,x=[],v=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,D=!1,O=null,F=null,k=null,V=null;this._outputColorSpace=Ut;let X=0,H=0,J=null,z=-1,Z=null,fe=new kt,be=new kt,We=null,j=new De(0),ge=0,ne=t.width,ce=t.height,ae=1,Pe=null,Mt=null,Xe=new kt(0,0,ne,ce),et=new kt(0,0,ne,ce),xt=!1,re=new Ns,we=new _c,xe=!1,Ue=!1,Re=new Et,st=new R,qe=new kt,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},St=!1;function bt(){return J===null?ae:1}let G=n;function sn(T,B){return t.getContext(T,B)}let _t,Pt,ye,Gt,Je,tt,C,w,W,de,se,Me,pe,ee,te,Te,Fe,U,Q,he,_e,Ce,Ie;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",me,!1),G===null){let B="webgl2";if(G=sn(B,T),G===null)throw sn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(T){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Ke("WebGLRenderer: "+T.message),T}function Ye(){_t=new kM(G),_t.init(),_e=new M1(G,_t),Pt=new RM(G,_t,e,_e),ye=new v1(G,_t),Pt.reversedDepthBuffer&&h&&ye.buffers.depth.setReversed(!0),F=G.createFramebuffer(),k=G.createFramebuffer(),V=G.createFramebuffer(),Gt=new VM(G),Je=new r1,tt=new y1(G,_t,ye,Je,Pt,_e,Gt),C=new BM(P),w=new G_(G),Ce=new AM(G,w),W=new zM(G,w,Gt,Ce),de=new WM(G,W,w,Ce,Gt),U=new HM(G,Pt,tt),te=new CM(Je),se=new s1(P,C,_t,Pt,Ce,te),Me=new T1(P,Je),pe=new a1,ee=new f1(_t),Fe=new TM(P,C,ye,de,p,l),Te=new _1(P,de,Pt),Ie=new A1(G,Gt,Pt,ye),Q=new EM(G,_t,Gt),he=new GM(G,_t,Gt),Gt.programs=se.programs,P.capabilities=Pt,P.extensions=_t,P.properties=Je,P.renderLists=pe,P.shadowMap=Te,P.state=ye,P.info=Gt}_!==jn&&(L=new qM(_,t.width,t.height,a,s,r));let ue=new df(P,G);this.xr=ue,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let T=_t.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=_t.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(T){T===void 0||T===ae||(ae=T,this.setSize(ne,ce,!1))},this.getSize=function(T){return T.set(ne,ce)},this.setSize=function(T,B,$=!0){if(ue.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=T,ce=B,t.width=Math.floor(T*ae),t.height=Math.floor(B*ae),$===!0&&(t.style.width=T+"px",t.style.height=B+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(ne*ae,ce*ae).floor()},this.setDrawingBufferSize=function(T,B,$){ne=T,ce=B,ae=$,t.width=Math.floor(T*$),t.height=Math.floor(B*$),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(_===jn){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(fe)},this.getViewport=function(T){return T.copy(Xe)},this.setViewport=function(T,B,$,q){T.isVector4?Xe.set(T.x,T.y,T.z,T.w):Xe.set(T,B,$,q),ye.viewport(fe.copy(Xe).multiplyScalar(bt()).round())},this.getScissor=function(T){return T.copy(et)},this.setScissor=function(T,B,$,q){T.isVector4?et.set(T.x,T.y,T.z,T.w):et.set(T,B,$,q),ye.scissor(be.copy(et).multiplyScalar(bt()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(T){ye.setScissorTest(xt=T)},this.setOpaqueSort=function(T){Pe=T},this.setTransparentSort=function(T){Mt=T},this.getClearColor=function(T){return T.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,$=!0){let q=0;if(T){let Y=!1;if(J!==null){let Ae=J.texture.format;Y=m.has(Ae)}if(Y){let Ae=J.texture.type,Oe=g.has(Ae),Ee=Fe.getClearColor(),ve=Fe.getClearAlpha(),Ze=Ee.r,je=Ee.g,yt=Ee.b;Oe?(M[0]=Ze,M[1]=je,M[2]=yt,M[3]=ve,G.clearBufferuiv(G.COLOR,0,M)):(A[0]=Ze,A[1]=je,A[2]=yt,A[3]=ve,G.clearBufferiv(G.COLOR,0,A))}else q|=G.COLOR_BUFFER_BIT}B&&(q|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(q|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&G.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),O=T},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",me,!1),L!==null&&L.dispose(),Fe.dispose(),pe.dispose(),ee.dispose(),tt.dispose(),Je.dispose(),C.dispose(),de.dispose(),W.dispose(),Ce.dispose(),Ie.dispose(),se.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",bs),ue.removeEventListener("sessionend",qs),Ei.stop()};function ct(T){T.preventDefault(),ha("WebGLRenderer: Context Lost."),D=!0}function ze(){ha("WebGLRenderer: Context Restored."),D=!1;let T=Gt.autoReset,B=Te.enabled,$=Te.autoUpdate,q=Te.needsUpdate,Y=Te.type;Ye(),Gt.autoReset=T,Te.enabled=B,Te.autoUpdate=$,Te.needsUpdate=q,Te.type=Y}function me(T){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ht(T){let B=T.target;B.removeEventListener("dispose",ht),rn(B)}function rn(T){Lt(T),Je.remove(T)}function Lt(T){let B=Je.get(T).programs;B!==void 0&&(B.forEach(function($){se.releaseProgram($)}),(T.isShaderMaterial||T.isNodeMaterial)&&se.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,$,q,Y,Ae){B===null&&(B=ft);let Oe=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Ee=xh(T,B,$,q,Y);ye.setMaterial(q,Oe);let ve=$.index,Ze=1;if(q.wireframe===!0){if(ve=W.getWireframeAttribute($),ve===void 0)return;Ze=2}let je=$.drawRange,yt=$.attributes.position,Be=je.start*Ze,ut=(je.start+je.count)*Ze;Ae!==null&&(Be=Math.max(Be,Ae.start*Ze),ut=Math.min(ut,(Ae.start+Ae.count)*Ze)),ve!==null?(Be=Math.max(Be,0),ut=Math.min(ut,ve.count)):yt!=null&&(Be=Math.max(Be,0),ut=Math.min(ut,yt.count));let Zt=ut-Be;if(Zt<0||Zt===1/0)return;Ce.setup(Y,q,Ee,$,ve);let Dt,Nt=Q;if(ve!==null&&(Dt=w.get(ve),Nt=he,Nt.setIndex(Dt)),Y.isMesh)q.wireframe===!0?(ye.setLineWidth(q.wireframeLinewidth*bt()),Nt.setMode(G.LINES)):Nt.setMode(G.TRIANGLES);else if(Y.isLine){let un=q.linewidth;un===void 0&&(un=1),ye.setLineWidth(un*bt()),Y.isLineSegments?Nt.setMode(G.LINES):Y.isLineLoop?Nt.setMode(G.LINE_LOOP):Nt.setMode(G.LINE_STRIP)}else Y.isPoints?Nt.setMode(G.POINTS):Y.isSprite&&Nt.setMode(G.TRIANGLES);if(Y.isBatchedMesh)if(_t.get("WEBGL_multi_draw"))Nt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let un=Y._multiDrawStarts,ke=Y._multiDrawCounts,wn=Y._multiDrawCount,wt=ve?w.get(ve).bytesPerElement:1,hi=Je.get(q).currentProgram.getUniforms();for(let Tn=0;Tn<wn;Tn++)hi.setValue(G,"_gl_DrawID",Tn),Nt.render(un[Tn]/wt,ke[Tn])}else if(Y.isInstancedMesh)Nt.renderInstances(Be,Zt,Y.count);else if($.isInstancedBufferGeometry){let un=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,ke=Math.min($.instanceCount,un);Nt.renderInstances(Be,Zt,ke)}else Nt.render(Be,Zt)};function bn(T,B,$,q){O!==null&&T.isNodeMaterial&&O.setObject(q,T),xe===!0&&te.setState(T,$,!1),T.transparent===!0&&T.side===Pn&&T.forceSinglePass===!1?(T.side=mn,T.needsUpdate=!0,ws(T,B,q),T.side=es,T.needsUpdate=!0,ws(T,B,q),T.side=Pn):ws(T,B,q)}this.compile=function(T,B,$=null){$===null&&($=T),O!==null&&O.renderStart(T,B,$),S=ee.get($),S.init(B),v.push(S),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),T!==$&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),Ue=this.localClippingEnabled,xe=te.init(this.clippingPlanes,Ue),xe===!0&&te.setGlobalState(this.clippingPlanes,B),O!==null&&Te.render(S.state.shadowsArray,$,B);let q=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Ae=Y.material;if(Ae)if(Array.isArray(Ae))for(let Oe=0;Oe<Ae.length;Oe++){let Ee=Ae[Oe];bn(Ee,$,B,Y),q.add(Ee)}else bn(Ae,$,B,Y),q.add(Ae)}),S=v.pop(),O!==null&&O.renderEnd(),q},this.compileAsync=function(T,B,$=null){let q=this.compile(T,B,$);return new Promise(Y=>{function Ae(){if(q.forEach(function(Oe){let ve=Je.get(Oe).currentProgram;(ve===void 0||ve.isReady())&&q.delete(Oe)}),q.size===0){Y(T);return}setTimeout(Ae,10)}_t.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let kn=null;function Ai(T){kn&&kn(T)}function bs(){Ei.stop()}function qs(){Ei.start()}let Ei=new um;Ei.setAnimationLoop(Ai),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(T){kn=T,ue.setAnimationLoop(T),T===null?Ei.stop():Ei.start()},ue.addEventListener("sessionstart",bs),ue.addEventListener("sessionend",qs),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(T,B);let $=ue.enabled===!0&&ue.isPresenting===!0,q=L!==null&&(J===null||$)&&L.begin(P,J);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(B),B=ue.getCamera()),T.isScene===!0&&T.onBeforeRender(P,T,B,J),S=ee.get(T,v.length),S.init(B),S.state.textureUnits=tt.getTextureUnits(),v.push(S),Re.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?we.setFromArrayCamera(B):re.setFromProjectionMatrix(Re,xi,B.reversedDepth),Ue=this.localClippingEnabled,xe=te.init(this.clippingPlanes,Ue),E=pe.get(T,x.length),E.init(),x.push(E),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Oe=P.xr.getDepthSensingMesh();Oe!==null&&Fo(Oe,B,-1/0,P.sortObjects)}Fo(T,B,0,P.sortObjects),E.finish(),O!==null&&O.updateLights(S.state.lightsArray),P.sortObjects===!0&&E.sort(Pe,Mt),St=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,St&&Fe.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),xe===!0&&te.beginShadows();let Y=S.state.shadowsArray;if(Te.render(Y,T,B),xe===!0&&te.endShadows(),(q&&L.hasRenderPass())===!1){let Oe=E.opaque,Ee=E.transmissive;if(S.setupLights(),B.isArrayCamera){let ve=B.cameras;if(Ee.length>0)for(let Ze=0,je=ve.length;Ze<je;Ze++){let yt=ve[Ze];ol(Oe,Ee,T,yt)}St&&Fe.render(T);for(let Ze=0,je=ve.length;Ze<je;Ze++){let yt=ve[Ze];Ys(E,T,yt,yt.viewport)}}else Ee.length>0&&ol(Oe,Ee,T,B),St&&Fe.render(T),Ys(E,T,B)}J!==null&&H===0&&(tt.updateMultisampleRenderTarget(J),tt.updateRenderTargetMipmap(J)),q&&L.end(P),T.isScene===!0&&T.onAfterRender(P,T,B),Ce.resetDefaultState(),z=-1,Z=null,v.pop(),v.length>0?(S=v[v.length-1],tt.setTextureUnits(S.state.textureUnits),xe===!0&&te.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,O!==null&&O.renderEnd()};function Fo(T,B,$,q){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Oe=B.isArrayCamera?we:re;if(!T.frustumCulled||T.intersectsFrustum(Oe)){q&&qe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Re);let Ee=de.update(T),ve=T.material;ve.visible&&E.push(T,Ee,ve,$,qe.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){let Oe=B.isArrayCamera?we:re;if(!T.frustumCulled||T.intersectsFrustum(Oe)){let Ee=de.update(T),ve=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),qe.copy(T.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),qe.copy(Ee.boundingSphere.center)),qe.applyMatrix4(T.matrixWorld).applyMatrix4(Re)),Array.isArray(ve)){let Ze=Ee.groups;for(let je=0,yt=Ze.length;je<yt;je++){let Be=Ze[je],ut=ve[Be.materialIndex];ut&&ut.visible&&E.push(T,Ee,ut,$,qe.z,Be,B)}}else ve.visible&&E.push(T,Ee,ve,$,qe.z,null,B)}}}let Ae=T.children;for(let Oe=0,Ee=Ae.length;Oe<Ee;Oe++)Fo(Ae[Oe],B,$,q)}function Ys(T,B,$,q){let{opaque:Y,transmissive:Ae,transparent:Oe}=T;S.setupLightsView($),xe===!0&&te.setGlobalState(P.clippingPlanes,$),q&&ye.viewport(fe.copy(q)),Y.length>0&&$s(Y,B,$),Ae.length>0&&$s(Ae,B,$),Oe.length>0&&$s(Oe,B,$),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function ol(T,B,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[q.id]===void 0){let Be=_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[q.id]=new cn(1,1,{generateMipmaps:!0,type:Be?_n:jn,minFilter:mr,samples:Math.max(4,Pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let Ae=S.state.transmissionRenderTarget[q.id],Oe=q.viewport||fe;Ae.setSize(Oe.z*P.transmissionResolutionScale,Oe.w*P.transmissionResolutionScale);let Ee=P.getRenderTarget(),ve=P.getActiveCubeFace(),Ze=P.getActiveMipmapLevel();P.setRenderTarget(Ae),P.getClearColor(j),ge=P.getClearAlpha(),ge<1&&P.setClearColor(16777215,.5),P.clear(),St&&Fe.render($);let je=P.toneMapping;P.toneMapping=ts;let yt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),S.setupLightsView(q),xe===!0&&te.setGlobalState(P.clippingPlanes,q),$s(T,$,q),tt.updateMultisampleRenderTarget(Ae),tt.updateRenderTargetMipmap(Ae),_t.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let ut=0,Zt=B.length;ut<Zt;ut++){let Dt=B[ut],{object:Nt,geometry:un,material:ke,group:wn}=Dt;if(ke.side===Pn&&Nt.layers.test(q.layers)){let wt=ke.side;ke.side=mn,ke.needsUpdate=!0,Oo(Nt,$,q,un,ke,wn),ke.side=wt,ke.needsUpdate=!0,Be=!0}}Be===!0&&(tt.updateMultisampleRenderTarget(Ae),tt.updateRenderTargetMipmap(Ae))}P.setRenderTarget(Ee,ve,Ze),P.setClearColor(j,ge),yt!==void 0&&(q.viewport=yt),P.toneMapping=je}function $s(T,B,$){let q=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,Ae=T.length;Y<Ae;Y++){let Oe=T[Y],{object:Ee,geometry:ve,group:Ze}=Oe,je=Oe.material;je.allowOverride===!0&&q!==null&&(je=q),Ee.layers.test($.layers)&&Oo(Ee,B,$,ve,je,Ze)}}function Oo(T,B,$,q,Y,Ae){O!==null&&Y.isNodeMaterial&&O.setObject(T,Y),T.onBeforeRender(P,B,$,q,Y,Ae),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(P,B,$,q,T,Ae),Y.transparent===!0&&Y.side===Pn&&Y.forceSinglePass===!1?(Y.side=mn,Y.needsUpdate=!0,P.renderBufferDirect($,B,q,Y,T,Ae),Y.side=es,Y.needsUpdate=!0,P.renderBufferDirect($,B,q,Y,T,Ae),Y.side=Pn):P.renderBufferDirect($,B,q,Y,T,Ae),T.onAfterRender(P,B,$,q,Y,Ae)}function En(T){let B=0;for(let $ of T)$.texture!==null&&B++;return B}function ws(T,B,$){B.isScene!==!0&&(B=ft);let q=Je.get(T),Y=S.state.lights,Ae=S.state.shadowsArray,Oe=Y.state.version,Ee=se.getParameters(T,Y.state,Ae,B,$,S.state.lightProbeGridArray),ve=se.getProgramCacheKey(Ee),Ze=q.programs;q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,q.fog=B.fog;let je=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;q.envMap=C.get(T.envMap||q.environment,je),q.envMapRotation=q.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Ze===void 0&&(T.addEventListener("dispose",ht),Ze=new Map,q.programs=Ze,q.programVariants=new Map);let yt=Ze.get(ve);if(yt!==void 0){if(q.currentProgram===yt&&q.lightsStateVersion===Oe)return Bo(T,Ee),yt}else Ee.uniforms=se.getUniforms(T),O!==null&&T.isNodeMaterial&&O.build(T,$,Ee),T.onBeforeCompile(Ee,P),yt=se.acquireProgram(Ee,ve),Ze.set(ve,yt),q.uniforms=Ee.uniforms;let Be=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Be.clippingPlanes=te.uniform),Bo(T,Ee),q.needsLights=ko(T),q.lightsStateVersion=Oe,q.needsLights&&(Be.ambientLightColor.value=Y.state.ambient,Be.sunLights.value=Y.state.sun,Be.sunLightShadows.value=Y.state.sunShadow,Be.directionalLights.value=Y.state.directional,Be.directionalLightShadows.value=Y.state.directionalShadow,Be.spotLights.value=Y.state.spot,Be.spotLightShadows.value=Y.state.spotShadow,Be.rectAreaLights.value=Y.state.rectArea,Be.ltc_1.value=Y.state.rectAreaLTC1,Be.ltc_2.value=Y.state.rectAreaLTC2,Be.pointLights.value=Y.state.point,Be.pointLightShadows.value=Y.state.pointShadow,Be.hemisphereLights.value=Y.state.hemi,Be.sunShadowMatrix.value=Y.state.sunShadowMatrix,Be.sunShadowCascade.value=Y.state.sunShadowCascade,Be.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Be.spotLightMatrix.value=Y.state.spotLightMatrix,Be.spotLightMap.value=Y.state.spotLightMap,Be.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=En(S.state.lightProbeGridArray),q.currentProgram=yt,q.uniformsList=null,yt}function gh(T,B,$,q,Y){let Ae=Je.get(T),Oe=Ae.currentProgram.id+","+q+","+Y,Ee=Ae.programVariants.get(Oe);return Ee===void 0?(Ee=ws(T,B,$),Ae.programVariants.set(Oe,Ee)):(Ae.currentProgram=Ee,Ae.uniformsList=null,Ae.outputColorSpace=q,Ae.toneMapping=Y),Ee}function al(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=yo.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Bo(T,B){let $=Je.get(T);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function xh(T,B,$,q,Y){B.isScene!==!0&&(B=ft),tt.resetTextureUnits();let Ae=B.fog,Oe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?B.environment:null,Ee=J===null?P.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:At.workingColorSpace,ve=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ze=C.get(q.envMap||Oe,ve),je=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,yt=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Be=!!$.morphAttributes.position,ut=!!$.morphAttributes.normal,Zt=!!$.morphAttributes.color,Dt=ts;q.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Dt=P.toneMapping);let Nt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,un=Nt!==void 0?Nt.length:0,ke=Je.get(q),wn=S.state.lights;if(xe===!0&&(Ue===!0||T!==Z)){let Bt=T===Z&&q.id===z;te.setState(q,T,Bt)}let wt=!1,hi=!1;q.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==wn.state.version||Y.isBatchedMesh&&ke.batching===!1||!Y.isBatchedMesh&&ke.batching===!0||Y.isBatchedMesh&&ke.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&ke.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&ke.instancing===!1||!Y.isInstancedMesh&&ke.instancing===!0||Y.isSkinnedMesh&&ke.skinning===!1||!Y.isSkinnedMesh&&ke.skinning===!0||Y.isInstancedMesh&&ke.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ke.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&ke.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&ke.instancingMorph===!1&&Y.morphTexture!==null||ke.envMap!==Ze||q.fog===!0&&ke.fog!==Ae||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==te.numPlanes||ke.numIntersection!==te.numIntersection)||ke.vertexAlphas!==je||ke.vertexTangents!==yt||ke.morphTargets!==Be||ke.morphNormals!==ut||ke.morphColors!==Zt||ke.morphTargetsCount!==un||ke.numLightProbeGrids!==En(S.state.lightProbeGridArray)?wt=!0:(ke.outputColorSpace!==Ee||ke.toneMapping!==Dt)&&(hi=!0):(wt=!0,ke.__version=q.version);let Tn=ke.currentProgram;(wt===!0||hi===!0)&&(Tn=hi===!0?gh(q,B,Y,Ee,Dt):ws(q,B,Y),O&&q.isNodeMaterial&&O.onUpdateProgram(q,Tn,ke));let Zs=!1,Ri=!1,Wi=!1,Tt=Tn.getUniforms(),hn=ke.uniforms;if(ye.useProgram(Tn.program)&&(Zs=!0,Ri=!0,Wi=!0),q.id!==z&&(z=q.id,Ri=!0),Zs||Z!==T){ye.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Tt.setValue(G,"projectionMatrix",T.projectionMatrix),Tt.setValue(G,"viewMatrix",T.matrixWorldInverse);let an=Tt.map.cameraPosition;an!==void 0&&an.setValue(G,st.setFromMatrixPosition(T.matrixWorld)),Pt.logarithmicDepthBuffer&&Tt.setValue(G,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Tt.setValue(G,"isOrthographic",T.isOrthographicCamera===!0),Z!==T&&(Z=T,Ri=!0,Wi=!0)}if(ke.needsLights&&(wn.state.sunShadowMap.length>0&&Tt.setValue(G,"sunShadowMap",wn.state.sunShadowMap,tt),wn.state.directionalShadowMap.length>0&&Tt.setValue(G,"directionalShadowMap",wn.state.directionalShadowMap,tt),wn.state.spotShadowMap.length>0&&Tt.setValue(G,"spotShadowMap",wn.state.spotShadowMap,tt),wn.state.pointShadowMap.length>0&&Tt.setValue(G,"pointShadowMap",wn.state.pointShadowMap,tt)),Y.isSkinnedMesh){Tt.setOptional(G,Y,"bindMatrix"),Tt.setOptional(G,Y,"bindMatrixInverse");let Bt=Y.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),Tt.setValue(G,"boneTexture",Bt.boneTexture,tt))}Y.isBatchedMesh&&(Tt.setOptional(G,Y,"batchingTexture"),Tt.setValue(G,"batchingTexture",Y._matricesTexture,tt),Tt.setOptional(G,Y,"batchingIdTexture"),Tt.setValue(G,"batchingIdTexture",Y._indirectTexture,tt),Tt.setOptional(G,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Tt.setValue(G,"batchingColorTexture",Y._colorsTexture,tt));let dn=$.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&U.update(Y,$,Tn),(Ri||ke.receiveShadow!==Y.receiveShadow)&&(ke.receiveShadow=Y.receiveShadow,Tt.setValue(G,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&B.environment!==null&&(hn.envMapIntensity.value=B.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=R1()),Ri){if(Tt.setValue(G,"toneMappingExposure",P.toneMappingExposure),ke.needsLights&&_h(hn,Wi),Ae&&q.fog===!0&&Me.refreshFogUniforms(hn,Ae),Me.refreshMaterialUniforms(hn,q,ae,ce,S.state.transmissionRenderTarget[T.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Bt=b,an=0;for(let Yn of S.state.lightProbeGridArray)Yn.texture!==null&&(Bt.textures[an]=Yn.texture,Bt.min[an]=Yn.boundingBox.min,Bt.max[an]=Yn.boundingBox.max,Bt.resolution[an]=Yn.resolution,Bt.intensity[an]=Yn.intensity,an++);for(let Yn in Bt)Bt[Yn].length=an;hn.probesSH.value=Bt.textures,hn.probesMin.value=Bt.min,hn.probesMax.value=Bt.max,hn.probesResolution.value=Bt.resolution,hn.probesIntensity.value=Bt.intensity}yo.upload(G,al(ke),hn,tt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(yo.upload(G,al(ke),hn,tt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Tt.setValue(G,"center",Y.center),Tt.setValue(G,"modelViewMatrix",Y.modelViewMatrix),Tt.setValue(G,"normalMatrix",Y.normalMatrix),Tt.setValue(G,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let Bt=q.uniformsGroups;for(let an=0,Yn=Bt.length;an<Yn;an++){let ll=Bt[an];Ie.update(ll,Tn),Ie.bind(ll,Tn)}}return Tn}function _h(T,B){T.ambientLightColor.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function ko(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(T,B,$){let q=Je.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Je.get(T.texture).__webglTexture=B,Je.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){let $=Je.get(T);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,$=0){J=T,X=B,H=$;let q=null,Y=!1,Ae=!1;if(T){let Ee=Je.get(T);if(Ee.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(G.FRAMEBUFFER,Ee.__webglFramebuffer),fe.copy(T.viewport),be.copy(T.scissor),We=T.scissorTest,ye.viewport(fe),ye.scissor(be),ye.setScissorTest(We),z=-1;return}else if(Ee.__webglFramebuffer===void 0)tt.setupRenderTarget(T);else if(Ee.__hasExternalTextures)tt.rebindTextures(T,Je.get(T.texture).__webglTexture,Je.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let je=T.depthTexture;if(Ee.__boundDepthTexture!==je){if(je!==null&&Je.has(je)&&(T.width!==je.image.width||T.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(T)}}let ve=T.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(Ae=!0);let Ze=Je.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ze[B])?q=Ze[B][$]:q=Ze[B],Y=!0):T.samples>0&&tt.useMultisampledRTT(T)===!1?q=Je.get(T).__webglMultisampledFramebuffer:Array.isArray(Ze)?q=Ze[$]:q=Ze,fe.copy(T.viewport),be.copy(T.scissor),We=T.scissorTest}else fe.copy(Xe).multiplyScalar(ae).round(),be.copy(et).multiplyScalar(ae).round(),We=xt;if($!==0&&(q=F),ye.bindFramebuffer(G.FRAMEBUFFER,q)&&ye.drawBuffers(T,q),ye.viewport(fe),ye.scissor(be),ye.setScissorTest(We),Y){let Ee=Je.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ee.__webglTexture,$)}else if(Ae){let Ee=B;for(let ve=0;ve<T.textures.length;ve++){let Ze=Je.get(T.textures[ve]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+ve,Ze.__webglTexture,$,Ee)}}else if(T!==null&&$!==0){let Ee=Je.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ee.__webglTexture,$)}z=-1};function Ts(T){let B=Je.get(T);return(B.__readFormat!==T.format||B.__readType!==T.type)&&(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=Pt.textureFormatReadable(T.format),B.__typeReadable=Pt.textureTypeReadable(T.type)),B}this.readRenderTargetPixels=function(T,B,$,q,Y,Ae,Oe,Ee=0){if(!(T&&T.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Je.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Oe!==void 0&&(ve=ve[Oe]),Array.isArray(ve)&&(ve=ve[0]),ve){let Ze=ye.getBoundFramebuffer(G.READ_FRAMEBUFFER);ye.bindFramebuffer(G.READ_FRAMEBUFFER,ve);try{let je=T.textures[Ee],yt=je.format,Be=je.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ee);let ut=Ts(je);if(ut.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ut.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-q&&$>=0&&$<=T.height-Y&&G.readPixels(B,$,q,Y,_e.convert(yt),_e.convert(Be),Ae)}finally{ye.bindFramebuffer(G.READ_FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(T,B,$,q,Y,Ae,Oe,Ee=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Je.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Oe!==void 0&&(ve=ve[Oe]),Array.isArray(ve)&&(ve=ve[0]),ve)if(B>=0&&B<=T.width-q&&$>=0&&$<=T.height-Y){let Ze=ye.getBoundFramebuffer(G.READ_FRAMEBUFFER);ye.bindFramebuffer(G.READ_FRAMEBUFFER,ve);let je=T.textures[Ee],yt=je.format,Be=je.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ee);let ut=Ts(je);if(ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Zt),G.bufferData(G.PIXEL_PACK_BUFFER,Ae.byteLength,G.STREAM_READ),G.readPixels(B,$,q,Y,_e.convert(yt),_e.convert(Be),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),ye.bindFramebuffer(G.READ_FRAMEBUFFER,Ze);let Dt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await D0(G,Dt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Zt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ae),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Zt),G.deleteSync(Dt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,$=0){let q=Math.pow(2,-$),Y=Math.floor(T.image.width*q),Ae=Math.floor(T.image.height*q),Oe=B!==null?B.x:0,Ee=B!==null?B.y:0;tt.setTexture2D(T,0),ye.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,$,0,0,Oe,Ee,Y,Ae),ye.unbindTexture()},this.copyTextureToTexture=function(T,B,$=null,q=null,Y=0,Ae=0){let Oe,Ee,ve,Ze,je,yt,Be,ut,Zt,Dt=T.isCompressedTexture?T.mipmaps[Ae]:T.image;if($!==null)Oe=$.max.x-$.min.x,Ee=$.max.y-$.min.y,ve=$.isBox3?$.max.z-$.min.z:1,Ze=$.min.x,je=$.min.y,yt=$.isBox3?$.min.z:0;else{let Tt=Math.pow(2,-Y);Oe=Math.floor(T.width*Tt),Ee=Math.floor(T.height*Tt),T.isDataArrayTexture?ve=Dt.depth:T.isData3DTexture?ve=Math.floor(Dt.depth*Tt):ve=1,Ze=0,je=0,yt=0}q!==null?(Be=q.x,ut=q.y,Zt=q.z):(Be=0,ut=0,Zt=0);let Nt=_e.convert(B.format),un=_e.convert(B.type),ke;B.isData3DTexture?(tt.setTexture3D(B,0),ke=G.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(tt.setTexture2DArray(B,0),ke=G.TEXTURE_2D_ARRAY):(tt.setTexture2D(B,0),ke=G.TEXTURE_2D),ye.activeTexture(G.TEXTURE0),ye.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,B.flipY),ye.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ye.pixelStorei(G.UNPACK_ALIGNMENT,B.unpackAlignment);let wn=ye.getParameter(G.UNPACK_ROW_LENGTH),wt=ye.getParameter(G.UNPACK_IMAGE_HEIGHT),hi=ye.getParameter(G.UNPACK_SKIP_PIXELS),Tn=ye.getParameter(G.UNPACK_SKIP_ROWS),Zs=ye.getParameter(G.UNPACK_SKIP_IMAGES);ye.pixelStorei(G.UNPACK_ROW_LENGTH,Dt.width),ye.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Dt.height),ye.pixelStorei(G.UNPACK_SKIP_PIXELS,Ze),ye.pixelStorei(G.UNPACK_SKIP_ROWS,je),ye.pixelStorei(G.UNPACK_SKIP_IMAGES,yt);let Ri=T.isDataArrayTexture||T.isData3DTexture,Wi=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){let Tt=Je.get(T),hn=Je.get(B),dn=Je.get(Tt.__renderTarget),Bt=Je.get(hn.__renderTarget);ye.bindFramebuffer(G.READ_FRAMEBUFFER,dn.__webglFramebuffer),ye.bindFramebuffer(G.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let an=0;an<ve;an++)Ri&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Je.get(T).__webglTexture,Y,yt+an),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Je.get(B).__webglTexture,Ae,Zt+an)),G.blitFramebuffer(Ze,je,Ze+Oe,je+Ee,Be,ut,Be+Oe,ut+Ee,G.DEPTH_BUFFER_BIT,G.NEAREST);ye.bindFramebuffer(G.READ_FRAMEBUFFER,null),ye.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Y!==0||T.isRenderTargetTexture||Je.has(T)){let Tt=Je.get(T),hn=Je.get(B);ye.bindFramebuffer(G.READ_FRAMEBUFFER,k),ye.bindFramebuffer(G.DRAW_FRAMEBUFFER,V);for(let dn=0;dn<ve;dn++)Ri?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Tt.__webglTexture,Y,yt+dn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Tt.__webglTexture,Y),Wi?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,hn.__webglTexture,Ae,Zt+dn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,hn.__webglTexture,Ae),Y!==0?G.blitFramebuffer(Ze,je,Ze+Oe,je+Ee,Be,ut,Be+Oe,ut+Ee,G.COLOR_BUFFER_BIT,G.NEAREST):Wi?G.copyTexSubImage3D(ke,Ae,Be,ut,Zt+dn,Ze,je,Oe,Ee):G.copyTexSubImage2D(ke,Ae,Be,ut,Ze,je,Oe,Ee);ye.bindFramebuffer(G.READ_FRAMEBUFFER,null),ye.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Wi?T.isDataTexture||T.isData3DTexture?G.texSubImage3D(ke,Ae,Be,ut,Zt,Oe,Ee,ve,Nt,un,Dt.data):B.isCompressedArrayTexture?G.compressedTexSubImage3D(ke,Ae,Be,ut,Zt,Dt.width,Dt.height,ve,Nt,Dt.data):G.texSubImage3D(ke,Ae,Be,ut,Zt,Oe,Ee,ve,Nt,un,Dt):T.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ae,Be,ut,Oe,Ee,Nt,un,Dt.data):T.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ae,Be,ut,Dt.width,Dt.height,Nt,Dt.data):G.texSubImage2D(G.TEXTURE_2D,Ae,Be,ut,Oe,Ee,Nt,un,Dt);ye.pixelStorei(G.UNPACK_ROW_LENGTH,wn),ye.pixelStorei(G.UNPACK_IMAGE_HEIGHT,wt),ye.pixelStorei(G.UNPACK_SKIP_PIXELS,hi),ye.pixelStorei(G.UNPACK_SKIP_ROWS,Tn),ye.pixelStorei(G.UNPACK_SKIP_IMAGES,Zs),Ae===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&G.generateMipmap(ke),ye.unbindTexture()},this.initRenderTarget=function(T){Je.get(T).__webglFramebuffer===void 0&&tt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?tt.setTextureCube(T,0):T.isData3DTexture?tt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?tt.setTexture2DArray(T,0):tt.setTexture2D(T,0),ye.unbindTexture()},this.resetState=function(){X=0,H=0,J=null,ye.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};function Mm(i,e,{base:t,glow:n,lamp:s,art:r=1,length:o=8}){return new tn({blending:ci,uniforms:{uHalf:{value:new ie(i/2,e/2)},uLen:{value:o},uArt:{value:r},uBase:{value:new De(t)},uGlow:{value:new De(n)},uLamp:{value:new De(s)}},vertexShader:`varying vec3 vP, vEye;
      void main(){ vP = position; vEye = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec3 vP, vEye;
      uniform vec2 uHalf; uniform float uLen, uArt; uniform vec3 uBase, uGlow, uLamp;
      const float WALL = 0.5, SIDE = 0.42, RISE = 0.3, BAY = 1.9;
      float box(vec2 p, vec2 b, float e){ vec2 d = abs(p) - b; return 1.0 - smoothstep(-e, e, max(d.x, d.y)); }
      float line(float x, float w, float e){ return 1.0 - smoothstep(w, w + e, abs(x)); }
      void main(){
        vec3 d = normalize(vP - vEye);
        d.z = min(d.z, -1e-3);
        vec3 a = max(abs(d), 1e-4);
        float far = WALL / a.z;
        float tx = (uHalf.x - vP.x * sign(d.x)) / a.x, ty = (uHalf.y - vP.y * sign(d.y)) / a.y;
        vec3 c;
        if (min(tx, ty) < far) {
          // the thickness of the wall: dark on our side, catching the light on the far edge
          bool side = tx < ty;
          vec3 q = vP + d * min(tx, ty);
          float u = -q.z / WALL;
          float lit = side ? 0.2 : (d.y < 0.0 ? 0.32 : 0.07);
          c = uBase * 0.22 + uGlow * lit * (0.1 + 0.9 * u * u) * (side ? 0.65 + 0.35 * smoothstep(uHalf.y, -uHalf.y, q.y) : 1.0);
          c *= 1.0 - 0.6 * line(u - 0.42, 0.018, 0.02);               // the rebate the door closes against
          c += uGlow * 0.08 * smoothstep(0.8, 1.0, u);                // bright arris
        } else {
          float hx = uHalf.x + SIDE, top = uHalf.y + RISE, end = WALL + uLen;
          tx = (hx - vP.x * sign(d.x)) / a.x;
          ty = d.y < 0.0 ? (uHalf.y + vP.y) / a.y : (top - vP.y) / a.y;
          float tz = end / a.z, t = min(tz, min(tx, ty));
          vec3 q = vP + d * t;
          float u = -q.z - WALL, k = clamp(u / uLen, 0.0, 1.0), e = 0.006 + 0.0025 * length(q - vEye);
          float cell = mod(u, BAY) - BAY * 0.5;
          float near = 0.02 + 0.95 * k * k;                           // light falls off from the far end
          float corner;
          if (t == tz) {
            // far wall, with a tall lit opening in it
            float g = length((q.xy - vec2(0.0, -0.1)) * vec2(1.1, 0.62));
            c = uBase * 0.8 + uGlow * (0.75 * exp(-g * g * 2.2));
            c = mix(c, uGlow * 1.25, box(q.xy - vec2(0.0, -0.3), vec2(0.42, uHalf.y - 0.3), e));
            corner = min(hx - abs(q.x), top - q.y);
          } else if (tx < ty) {
            c = uBase * (0.35 + near) + uGlow * 0.3 * k * k;
            float y = q.y + uHalf.y;
            c *= 1.0 - 0.3 * (1.0 - smoothstep(0.85 - e, 0.85 + e, y));                           // darker lower wall
            c += (uBase * 0.8 + uGlow * 0.12) * line(y - 0.87, 0.018, e) * (0.4 + k);             // its rail
            c *= 1.0 - 0.55 * line(abs(cell) - BAY * 0.5, 0.07, e);                               // piers between bays
            vec2 f = vec2(cell, q.y - 0.18);
            float pool = exp(-dot(f * vec2(1.25, 1.1) - vec2(0.0, 0.32), f * vec2(1.25, 1.1) - vec2(0.0, 0.32)) * 3.2);
            c += uLamp * pool * 0.34 * uArt;
            c = mix(c, uLamp * 0.42 * (0.6 + f.y), box(f, vec2(0.46, 0.4), e) * uArt);            // frame
            c = mix(c, uBase * 1.1 + uLamp * 0.16 * (0.7 + f.y), box(f, vec2(0.38, 0.32), e) * uArt);
            c += uLamp * 0.9 * box(f - vec2(0.0, 0.52), vec2(0.2, 0.014), e) * uArt;              // picture lamp
            corner = min(y, top - q.y);
          } else if (d.y < 0.0) {
            // polished floor: boards, the far light stretched towards us, lamp pools at the walls
            float board = line(mod(q.x + 10.0, 0.22) - 0.11, 0.004, e);
            c = uBase * (0.3 + near * 0.7) * (1.0 - 0.45 * board * (1.0 - k));
            c += uGlow * exp(-q.x * q.x * 5.5) * (0.12 + 0.75 * k);
            c += uLamp * uArt * 0.2 * exp(-cell * cell * 5.0) * smoothstep(0.35, hx, abs(q.x));
            c += uGlow * 0.16 * (1.0 - smoothstep(0.0, 0.5, u)) * step(abs(q.x), uHalf.x);
            corner = hx - abs(q.x);
          } else {
            c = uBase * (0.16 + 0.6 * k) + uGlow * 0.22 * k * k;
            c *= 1.0 - 0.6 * line(abs(cell) - BAY * 0.5, 0.09, e);                                // ceiling ribs
            corner = hx - abs(q.x);
          }
          c *= 0.45 + 0.55 * smoothstep(0.0, 0.42, corner);           // corners gather shade
          c = mix(c, uGlow * 0.5, 0.3 * k);                           // haze with distance
        }
        gl_FragColor = vec4(c, 0.0);                                  // 0: keep these colours, no tone mapping
      }`})}function Sm(i,e,t,n){let s=(r,o,a,l,c,u)=>{let d=new Ve(new pt(r,o,a),n);d.position.set(l,c,u),d.castShadow=d.receiveShadow=!0,i.add(d)};for(let r of[-1,1])s(.07,t,.2,r*(e/2+.035),t/2,.08),s(.13,t+.07,.36,r*(e/2+.135),(t+.07)/2,.12),s(.17,.26,.42,r*(e/2+.135),.13,.13);s(e+.14,.07,.2,0,t+.035,.08),s(e+.4,.13,.36,0,t+.135,.12),s(e+.52,.05,.46,0,t+.225,.14),s(e,.035,.34,0,.0175,.15)}var Za=new R;function yi(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Za.copy(e),Za[n]=0,Za.normalize();let c=.5*o/(o+a),u=1-Za.angleTo(i)/l;return Math.sign(Za[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Mi=class i extends pt{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new R,c=new R,u=new R(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,_=new R,m=.5/o;for(let g=0,M=0;g<d.length;g+=3,M+=2)switch(l.fromArray(d,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[g+0]=u.x*Math.sign(l.x)+c.x*r,d[g+1]=u.y*Math.sign(l.y)+c.y*r,d[g+2]=u.z*Math.sign(l.z)+c.z*r,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/p)){case 0:_.set(1,0,0),f[M+0]=yi(_,c,"z","y",r,n),f[M+1]=1-yi(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),f[M+0]=1-yi(_,c,"z","y",r,n),f[M+1]=1-yi(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),f[M+0]=1-yi(_,c,"x","z",r,e),f[M+1]=yi(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[M+0]=1-yi(_,c,"x","z",r,e),f[M+1]=1-yi(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[M+0]=1-yi(_,c,"x","y",r,e),f[M+1]=1-yi(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),f[M+0]=yi(_,c,"x","y",r,e),f[M+1]=1-yi(_,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Gs(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new It;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let d=i[u],h=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,d=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+u);u+=i[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=bm(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let _=0;_<o[u].length;++_)f.push(o[u][_][h]);let p=bm(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function bm(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?Xn:u.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new pn(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let h=0,f=u.count;h<f;h++)for(let p=0;p<t;p++){let _=u.getComponent(h,p);a.setComponent(h+d,p,_)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var C1=new Float64Array(1),_T=new Int32Array(C1.buffer);var wo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Bi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},P1=new po(-1,1,1,-1,0,1),ff=class extends It{constructor(){super(),this.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new it([0,2,0,0,2,0],2))}},I1=new ff,To=class{constructor(e){this._mesh=new Ve(I1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,P1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Ao=class extends Bi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof tn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=_r.clone(e.uniforms),this.material=new tn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new To(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ja=class extends Bi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Nu=class extends Bi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Uu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ie);this._width=n.width,this._height=n.height,t=new cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_n}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ao(wo),this.copyPass.material.blending=ci,this.timer=new Na}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ja!==void 0&&(o instanceof Ja?n=!0:o instanceof Nu&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Fu=class extends Bi{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new De}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var wm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new De(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Eo=class i extends Bi{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ie(e.x,e.y):new ie(256,256),this.clearColor=new De(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new cn(r,o,{type:_n,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new cn(r,o,{type:_n,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let h=new cn(r,o,{type:_n,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),o=Math.round(o/2)}let a=wm;this.highPassUniforms=_r.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new tn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ie(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=_r.clone(wo.uniforms),this.blendMaterial=new tn({uniforms:this.copyUniforms,vertexShader:wo.vertexShader,fragmentShader:wo.fragmentShader,premultipliedAlpha:!0,blending:xs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new De,this._oldClearAlpha=1,this._basic=new Ot,this._fsQuad=new To(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ie(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new tn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ie(.5,.5)},direction:{value:new ie(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new tn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Eo.BlurDirectionX=new ie(1,0);Eo.BlurDirectionY=new ie(0,1);var Ro={transparent:!0,depthWrite:!1,blending:kc,blendEquation:_s,blendSrc:_o,blendDst:_o,blendSrcAlpha:zc,blendDstAlpha:_o},Tm=`
  uniform vec3 uA, uU, uV, uC; uniform float uMouth;
  vec3 place(vec2 uv, float z) { float h = uMouth + z * (1.0 - uMouth); return uA + z * uC + uv.x * h * uU + uv.y * h * uV; }`;function pf({noise:i,color:e,power:t,falloff:n=3,core:s=0,mouth:r=.03,soft:o=[.6,.2],haze:a=.7,streaks:l=.5,steps:c=8,radius:u,floorY:d,inner:h=0}){let f={uA:{value:new R},uU:{value:new R},uV:{value:new R},uC:{value:new R},uInv:{value:new rt},uMouth:{value:r},uTime:{value:0},uPower:{value:t},uColor:{value:new De(e)},uFalloff:{value:n},uCore:{value:s},uSoft:{value:o},uHaze:{value:a},uStreaks:{value:l},uNoise:{value:i},uR:{value:u},uFloor:{value:d}},p=new It;p.setAttribute("position",new it([-1,-1,0,1,-1,0,1,1,0,-1,1,0,-1,-1,1,1,-1,1,1,1,1,-1,1,1],3)),p.setIndex([0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,3,7,6,3,6,2,0,4,7,0,7,3,1,2,6,1,6,5]);let _=new tn({...Ro,defines:h?{STEPS:c,INNER:h.toFixed(3)}:{STEPS:c},depthTest:!h,uniforms:f,vertexShader:`${Tm}
      varying vec3 vW;
      void main() { vW = place(position.xy, position.z); gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,fragmentShader:`
      uniform vec3 uA, uColor; uniform mat3 uInv; uniform vec2 uSoft; uniform sampler2D uNoise;
      uniform float uMouth, uTime, uPower, uFalloff, uCore, uHaze, uStreaks, uR, uFloor;
      varying vec3 vW;
      // keep the part of the ray where n + d * s <= 0
      void cut(float n, float d, inout vec2 s) {
        if (abs(d) < 1e-6) { if (n > 0.0) s.y = -1.0; return; }
        float t = -n / d;
        if (d > 0.0) s.y = min(s.y, t); else s.x = max(s.x, t);
      }
      void main() {
        vec3 ro = cameraPosition, rd = normalize(vW - ro);
        vec3 o = uInv * (ro - uA), d = uInv * rd;
        float k = 1.0 - uMouth;
        vec2 s = vec2(0.0, 1e4);
        cut(o.x - uMouth - k * o.z, d.x - k * d.z, s); cut(-o.x - uMouth - k * o.z, -d.x - k * d.z, s);
        cut(o.y - uMouth - k * o.z, d.y - k * d.z, s); cut(-o.y - uMouth - k * o.z, -d.y - k * d.z, s);
        cut(-o.z, -d.z, s); cut(o.z - 1.0, d.z, s);
        cut(uFloor - ro.y, -rd.y, s);
        // the round wall ends the light too
        float a = dot(rd.xz, rd.xz), b = dot(ro.xz, rd.xz), c = dot(ro.xz, ro.xz) - uR * uR;
        s.y = min(s.y, (-b + sqrt(max(0.0, b * b - a * c))) / max(a, 1e-5));
        #ifdef INNER
          float ci = dot(ro.xz, ro.xz) - INNER * INNER, di = b * b - a * ci;
          if (di > 0.0 && b < 0.0) s.y = min(s.y, (-b - sqrt(di)) / max(a, 1e-5));
        #endif
        if (s.y <= s.x) discard;
        float ds = (s.y - s.x) / float(STEPS);
        float jit = fract(52.9829189 * fract(dot(gl_FragCoord.xy + 5.588238 * floor(mod(uTime * 60.0, 64.0)), vec2(0.06711056, 0.00583715))));
        float sum = 0.0;
        for (int i = 0; i < STEPS; i++) {
          float t = s.x + ds * (float(i) + jit);
          vec3 q = o + d * t, p = ro + rd * t;
          vec2 uv = q.xy / (uMouth + k * q.z);
          float w = mix(uSoft.x, uSoft.y, q.z);
          vec2 e2 = smoothstep(vec2(1.0), vec2(1.0 - w), abs(uv));
          // round at the lens, square at the screen
          float edge = mix(smoothstep(1.0, 0.1, length(uv)), e2.x * e2.y, smoothstep(0.02, 0.4, q.z));
          // thins out again just before it lands, so what it lands on stays readable
          float dens = (exp(-uFalloff * q.z) + uCore * exp(-14.0 * q.z)) * (1.0 - 0.88 * smoothstep(0.45, 0.95, q.z));
          float n = texture2D(uNoise, p.xz * 0.21 + vec2(p.y * 0.37 + uTime * 0.011, uTime * -0.007 - p.y * 0.18)).r;
          float r = texture2D(uNoise, uv * 0.22 + vec2(uTime * 0.006, 0.31)).g;
          sum += edge * dens * mix(1.0, n * n * 3.2, uHaze) * mix(1.0, r * r * 3.4, uStreaks);
        }
        gl_FragColor = vec4(uColor * (sum * ds * uPower), 0.0);
      }`}),m=new Ve(p,_);m.frustumCulled=!1;let g=new rt;function M(A,b,E=1.06){f.uA.value.copy(A),f.uU.value.copy(b[1]).add(b[2]).sub(b[0]).sub(b[3]).multiplyScalar(.25*E),f.uV.value.copy(b[0]).add(b[1]).sub(b[2]).sub(b[3]).multiplyScalar(.25*E),f.uC.value.copy(b[0]).add(b[1]).add(b[2]).add(b[3]).multiplyScalar(.25).sub(A);let S=f.uU.value,x=f.uV.value,v=f.uC.value;g.set(S.x,x.x,v.x,S.y,x.y,v.y,S.z,x.z,v.z),_.side=g.determinant()>0!=!!h?es:mn,f.uInv.value.copy(g).invert()}return{mesh:m,uniforms:f,material:_,set:M}}function Am(i,e,t,n){let s=[],r=[];for(let m=0;m<e;m++)s.push(Math.pow(t(),.75),t(),t()),r.push(t(),t()*6.283);let o=new It;o.setAttribute("position",new it(s,3)),o.setAttribute("extra",new it(r,2));let{uA:a,uU:l,uV:c,uC:u,uMouth:d,uTime:h,uColor:f}=i.uniforms,p=new tn({...Ro,uniforms:{uA:a,uU:l,uV:c,uC:u,uMouth:d,uTime:h,uColor:f,uPx:{value:800},uSize:{value:n},uGain:{value:1}},vertexShader:`${Tm}
      attribute vec2 extra; uniform float uTime, uPx, uSize; varying float vB;
      void main() {
        float z = 0.05 + 0.9 * fract(position.x + uTime * 0.0035 * (0.4 + extra.x));
        vec2 uv = fract(position.yz + vec2(sin(uTime * 0.11 + extra.y) * 0.05, uTime * 0.006 + cos(uTime * 0.09 + extra.y) * 0.04)) * 2.0 - 1.0;
        vec2 e = smoothstep(vec2(1.0), vec2(0.6), abs(uv));
        vec4 mv = viewMatrix * vec4(place(uv * 0.92, z), 1.0);
        float big = step(0.94, extra.x);                         // a few motes drift out of focus
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(uSize * mix(0.5 + extra.x, 4.5, big) * uPx / -mv.z, 1.0, 16.0);
        float twinkle = 0.55 + 0.45 * sin(uTime * (0.5 + extra.x * 1.3) + extra.y * 3.0);
        vB = e.x * e.y * (0.1 + 1.1 * exp(-3.2 * z)) * twinkle * mix(1.0, 0.13, big);
      }`,fragmentShader:`
      uniform vec3 uColor; uniform float uGain; varying float vB;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        gl_FragColor = vec4(uColor * (vB * uGain * smoothstep(1.0, 0.15, d)), 0.0);
      }`}),_=new xa(o,p);return _.frustumCulled=!1,_}var Em=[{px:1,bloom:!0},{px:.8,bloom:!0},{px:.66,bloom:!1}];function Rm(i,e,t,{small:n,vignette:s=.62,onLevel:r=()=>{},onResize:o=()=>{}}){let a=Math.min(devicePixelRatio,2);i.setPixelRatio(a);let l=new Uu(i,new cn(4,4,{type:_n,samples:n||a>1.4?2:4}));l.addPass(new Fu(e,t));let c=new Eo(new ie(256,256),.35,.55,.85);Object.assign(c.blendMaterial,Ro),l.addPass(c);let u=new Ao({uniforms:{tDiffuse:{value:null},uTime:{value:0},uVig:{value:s},uGrain:{value:.026}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime, uVig, uGrain; varying vec2 vUv;
      float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      void main(){
        vec4 c = texture2D(tDiffuse, vUv);
        vec2 q = (vUv - 0.5) * vec2(1.0, 0.9);
        vec3 raw = max(c.rgb, 0.0) * (1.0 - uVig * smoothstep(0.26, 0.78, length(q)));
        vec3 room = raw;
        #ifdef TONE_MAPPING
          room = toneMapping(raw);
        #endif
        gl_FragColor = vec4(mix(min(raw, 1.0), room, clamp(c.a, 0.0, 1.0)), 1.0);
        #include <colorspace_fragment>
        float lum = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));
        float g = h(gl_FragCoord.xy + fract(uTime) * 517.0) + h(gl_FragCoord.xy * 0.71 + fract(uTime * 1.3) * 311.0) - 1.0;
        gl_FragColor.rgb += g * uGrain * (1.0 - 0.75 * lum);
      }`});l.addPass(u);let d=new URLSearchParams(location.search).get("quality"),h=d?Rt.clamp(+d||0,0,2):0,f=4,p=4,_=0,m={sum:0,n:0,hold:0,first:0,done:!1},g=()=>{_=0,m.sum=m.n=m.hold=0};function M(E=f,S=p){f=E,p=S;let x=Math.min(a,Math.sqrt(45e5/(E*S))),v=Math.max(x*Em[h].px,Math.min(x,.8));i.setPixelRatio(v),i.setSize(E,S,!1),l.setPixelRatio(v),l.setSize(E,S),c.setSize(E*v/2,S*v/2),o(E,S,S*v)}function A(E){h=E,c.enabled=Em[E].bloom,r(E),M()}function b(E,S){if(d||m.done||E>1500||(m.hold||(m.hold=S+1500),S<m.hold)||(m.sum+=E,m.n++,m.n<45&&(m.sum<2e3||m.n<4)))return;let x=m.sum/m.n;m.sum=m.n=0,h===2?(m.done=!0,x>m.first*.85&&A(0)):x>21&&(h===0&&(m.first=x),A(h+1),m.hold=S+1e3)}return{get level(){return h},resize:M,start(E,S){f=E,p=S,A(h)},compile(){i.setRenderTarget(l.readBuffer);let E=i.compileAsync(e,t).catch(()=>{});return i.setRenderTarget(null),E},render(E){if(u.uniforms.uTime.value=E%1e4/1e3,l.render(),document.querySelector("dialog[open]")){g();return}_&&b(E-_,E),_=E},pause:g}}function Ka(i,e=16777215,t=!0,n=null){let s=new Ot({map:i,color:e,fog:t,blending:ci});return s.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.a = 0.0;`),n?.(r)},s.customProgramCacheKey=()=>n?`screen-${n.name}`:"screen",s}function Cm(){if(!matchMedia("(pointer: coarse)").matches)return()=>!0;let i=0,e=16.7,t=!1;return n=>{let s=n-i;return i=n,s>0&&s<50&&(e+=(s-e)*.05),e>=10?!0:(t=!t,t)}}function Yt(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ht(i,e,t,n,s){let r=new Float32Array(i*i),o=Yt(s),a=new Int32Array(i),l=new Int32Array(i),c=new Float64Array(i),u=new Float64Array(i),d=1,h=0;for(let f=0;f<n;f++){let p=Math.min(i/2,e<<f),_=Math.min(i/2,t<<f),m=new Float32Array(p*_),g=new Float32Array(p*_);for(let M=0;M<m.length;M++){let A=o()*Math.PI*2;m[M]=Math.cos(A),g[M]=Math.sin(A)}for(let M=0;M<i;M++){let A=M/i*p,b=Math.floor(A),E=A-b;a[M]=b,l[M]=(b+1)%p,c[M]=E,u[M]=E*E*E*(E*(E*6-15)+10)}for(let M=0;M<i;M++){let A=M/i*_,b=Math.floor(A),E=A-b,S=(b+1)%_,x=E*E*E*(E*(E*6-15)+10),v=b*p,L=S*p,P=E-1,D=M*i;for(let O=0;O<i;O++){let F=a[O],k=l[O],V=c[O],X=u[O],H=v+F,J=v+k,z=L+F,Z=L+k,fe=m[H]*V+g[H]*E,be=m[J]*(V-1)+g[J]*E,We=m[z]*V+g[z]*P,j=m[Z]*(V-1)+g[Z]*P,ge=fe+(be-fe)*X;r[D+O]+=(ge+(We+(j-We)*X-ge)*x)*d}}h+=d,d*=.5}for(let f=0;f<r.length;f++)r[f]=r[f]/h*1.6;return r}function qt(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new oi(s);return r.colorSpace=n?Ut:Oi,r.anisotropy=8,r}function ki(i,e,t,n){let s=qt(i,i,r=>{let o=r.createImageData(i,i),a=o.data,l=[0,0,0];for(let c=0,u=0;c<i*i;c++,u+=4)e(c,l),a[u]=l[0],a[u+1]=l[1],a[u+2]=l[2],a[u+3]=255;r.putImageData(o,0,0),n?.(r,i)},t);return s.wrapS=s.wrapT=vi,s}var Qn=i=>i<0?0:i>1?1:i;function Pm(i){let e=Ht(i,3,3,4,101),t=Ht(i,4,14,3,102),n=Ht(i,48,48,2,103),s=r=>(o,a)=>{let l=Yt(104);for(let c=0;c<5;c++){let u=l()*a,d=l()*a,h=l()*6.28;o.strokeStyle=`rgba(0,30,0,${r})`,o.lineWidth=.8*(a/512),o.beginPath(),o.moveTo(u,d);for(let f=0;f<14;f++)h+=(l()-.5)*1.1,u+=Math.cos(h)*a*.02,d+=Math.sin(h)*a*.02,o.lineTo(u,d);o.stroke()}};return{map:ki(i,(r,o)=>{let a=150+e[r]*62+t[r]*26+n[r]*14;o[0]=a*.97,o[1]=a,o[2]=a*1.05},!0,s(.35)),surf:ki(i,(r,o)=>{let a=n[r]>.42?-.35:0;o[0]=255*Qn(.5+t[r]*.3+e[r]*.22+n[r]*.12+a),o[1]=255*Qn(.9+e[r]*.12-t[r]*.06),o[2]=255},!1,s(.6))}}function Im(i){let e=Ht(i,3,3,4,111),t=Ht(i,9,9,3,112),n=Ht(i,64,64,2,113),s=Yt(114),r=(o,a)=>(l,c)=>{l.strokeStyle=o,l.lineWidth=a*(c/512),l.beginPath(),l.moveTo(0,c/2),l.lineTo(c,c/2),l.moveTo(c/2,0),l.lineTo(c/2,c),l.stroke()};return{map:ki(i,(o,a)=>{let l=128+e[o]*58+t[o]*26+n[o]*16+(s()-.5)*12;a[0]=l*1.01,a[1]=l,a[2]=l*.98},!0,r("rgba(14,14,16,.7)",2.4)),surf:ki(i,(o,a)=>{let l=Qn(.5+e[o]*.9+t[o]*.35);a[0]=255*Qn(.55+t[o]*.16+n[o]*.14),a[1]=255*Qn(.42+l*.42+n[o]*.1),a[2]=255},!1,r("rgba(20,240,0,.8)",3))}}function vr(i){let e=Ht(i,2,4,3,121),t=Ht(i,3,64,3,122),n=Ht(i,8,128,1,123),s=Ht(i,4,4,3,124),r=new Float32Array(i*i);for(let o=0;o<r.length;o++){let a=Math.floor(o/i)/i;r[o]=.5+.5*Math.sin((a*9+e[o]*1.5)*Math.PI*2)}return{map:ki(i,(o,a)=>{let l=Qn(.42+r[o]*.3+t[o]*.4+s[o]*.12-(n[o]>.3?.18:0));a[0]=48+l*84,a[1]=33+l*60,a[2]=24+l*42},!0),surf:ki(i,(o,a)=>{a[0]=255*Qn(.6+t[o]*.35-(n[o]>.3?.35:0)),a[1]=255*Qn(.55+s[o]*.34-r[o]*.12+(n[o]>.3?.18:0)),a[2]=255},!1)}}function Ou(i){let e=Ht(i,2,128,2,131),t=Ht(i,4,4,3,132),n=Ht(i,6,200,1,133),s=r=>(o,a)=>{let l=Yt(134);for(let c=0;c<95;c++){let u=l()*a,d=l()*a,h=l()<.16,f=(l()-.5)*(h?2.4:.9),p=a*(h?.04+l()*.12:.05+l()*.3);o.strokeStyle=r?`rgba(255,252,244,${h?.5:.06+l()*.16})`:`rgba(${h?0:60},${h?40:90},0,${h?.8:.25})`,o.lineWidth=(h?1.3:.7)*(a/512),o.beginPath(),o.moveTo(u,d),o.lineTo(u+Math.cos(f)*p,d+Math.sin(f)*p),o.stroke()}};return{map:ki(i,(r,o)=>{let a=190+e[r]*20+n[r]*12-Math.max(0,t[r])*60;o[0]=a,o[1]=a,o[2]=a*.99},!0,s(!0)),surf:ki(i,(r,o)=>{o[0]=255*Qn(.6+e[r]*.2+n[r]*.1),o[1]=255*Qn(.56+t[r]*.42+e[r]*.14),o[2]=255},!1,s(!1))}}function Bu(i){let e=Ht(i,40,40,2,141),t=Ht(i,3,3,3,142);return{surf:ki(i,(n,s)=>{let r=1-Math.min(1,Math.abs(e[n])*2.4);s[0]=255*Qn(.85-r*.6),s[1]=255*Qn(.62+t[n]*.4+r*.14),s[2]=255},!1)}}function Lm(i){let e=Ht(i,2,i/2,1,151),t=Ht(i,2,2,3,152);return ki(i,(n,s)=>{let r=.8+e[n]*.28+t[n]*.16;s[0]=224*r,s[1]=209*r,s[2]=180*r},!0)}function Dm(i){let e=Ht(i,4,4,4,161),t=Ht(i,9,9,3,162);return ki(i,(n,s)=>{s[0]=255*Qn(.5+e[n]*.75),s[1]=255*Qn(.5+t[n]*.8),s[2]=0},!1)}function ku(i){let n=Yt(171),s=Array.from({length:240},()=>[n()*96,n()*512,60+n()*300,n()]),r=i.length>9?62:66,o=(h,f,p=0)=>{h.fillStyle=f,h.font=`800 ${r}px "Big Shoulders", "Arial Narrow", sans-serif`,h.textAlign="center",h.textBaseline="middle",h.letterSpacing="5px",h.fillText(i.toUpperCase(),512/2,96/2+3+p)},a=(h,f,p)=>{for(let _ of[30,482])h.fillStyle=f,h.beginPath(),h.arc(_,96/2,9,0,7),h.fill(),h.strokeStyle=p,h.lineWidth=2.5,h.beginPath(),h.moveTo(_-6,96/2-4),h.lineTo(_+6,96/2+4),h.stroke()},l=h=>{let f=h.createLinearGradient(0,0,512,96);f.addColorStop(0,"#a88a4e"),f.addColorStop(.45,"#c2a566"),f.addColorStop(1,"#977b45"),h.fillStyle=f,h.fillRect(0,0,512,96),s.forEach(([p,_,m,g])=>{h.fillStyle=g>.5?"rgba(214,190,134,.10)":"rgba(38,28,10,.13)",h.fillRect(_-m/2,p,m,1)}),h.strokeStyle="rgba(34,24,8,.65)",h.lineWidth=3,h.strokeRect(9,9,494,78),o(h,"rgba(255,238,190,.6)",2),o(h,"#0b0703"),a(h,"#8d7748","#2a1f0c")},c=h=>{h.fillStyle="rgb(170,100,255)",h.fillRect(0,0,512,96),s.forEach(([f,p,_,m])=>{h.fillStyle=`rgba(${m>.5?190:150},${m>.5?85:135},255,.4)`,h.fillRect(p-_/2,f,_,1)}),h.strokeStyle="rgb(70,170,255)",h.lineWidth=3,h.strokeRect(9,9,494,78),o(h,"rgb(110,240,0)"),a(h,"rgb(230,90,255)","rgb(60,200,255)")},u=qt(512,96,l),d=qt(512,96,c,!1);return document.fonts?.ready.then(()=>{l(u.image.getContext("2d")),c(d.image.getContext("2d")),u.needsUpdate=d.needsUpdate=!0}),{map:u,surf:d}}var zu=8;function Nm(i){let e=["#2c261d","#1f2833","#3a2122","#222e27","#40341f","#2b2436","#473a2a","#1a252d"],t=Yt(181),n=i/zu;return qt(i,i,s=>{e.forEach((r,o)=>{let a=o*n;s.fillStyle=r,s.fillRect(a,0,n,i);let l=s.createLinearGradient(a,0,a+n,0);l.addColorStop(0,"rgba(0,0,0,.5)"),l.addColorStop(.3,"rgba(255,240,215,.10)"),l.addColorStop(.7,"rgba(0,0,0,0)"),l.addColorStop(1,"rgba(0,0,0,.55)"),s.fillStyle=l,s.fillRect(a,0,n,i);for(let h=0;h<160;h++)s.fillStyle=`rgba(${t()<.5?"0,0,0":"235,215,180"},${t()*.1})`,s.fillRect(a+t()*n,t()*i,1+t()*3,1+t()*12);let c=`rgba(176,146,88,${.35+t()*.3})`,u=2+Math.floor(t()*4);for(let h=0;h<u;h++){let f=i*(.1+h/Math.max(1,u-1)*.8);s.fillStyle="rgba(0,0,0,.45)",s.fillRect(a,f+3*i/512,n,5*i/512),s.fillStyle=c,s.fillRect(a+1,f,n-2,2*i/512)}o%3!==1&&(s.fillStyle="rgba(0,0,0,.35)",s.fillRect(a+n*.12,i*.24,n*.76,i*.16),s.strokeStyle=c,s.lineWidth=1.2,s.strokeRect(a+n*.16,i*.25,n*.68,i*.14));let d=s.createLinearGradient(0,0,0,i);d.addColorStop(0,"rgba(210,190,150,.22)"),d.addColorStop(.03,"rgba(0,0,0,0)"),d.addColorStop(.97,"rgba(0,0,0,0)"),d.addColorStop(1,"rgba(0,0,0,.5)"),s.fillStyle=d,s.fillRect(a,0,n,i)})})}function ja(i,e=256){return qt(e,e,t=>{for(let[n,s,r,o]of i){let a=t.createRadialGradient(n*e,s*e,0,n*e,s*e,r*e);a.addColorStop(0,`rgba(0,0,0,${o})`),a.addColorStop(.45,`rgba(0,0,0,${o*.45})`),a.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=a,t.fillRect(0,0,e,e)}})}var L1={},Vs=(i,e)=>L1[i]??=e(),D1={brass:()=>new He({color:11569736,roughness:.36,metalness:.92,bumpMap:Vs("steel",()=>Ou(256)).surf,bumpScale:.15}),darkBrass:()=>new He({color:5915942,roughness:.5,metalness:.85}),oak:()=>{let i=Vs("wood",()=>vr(256));return new He({color:10849656,map:i.map,bumpMap:i.surf,bumpScale:1,roughnessMap:i.surf,roughness:1})},pine:()=>{let i=Vs("wood",()=>vr(256));return new He({color:new De(15913636).multiplyScalar(2.4),map:i.map,bumpMap:i.surf,bumpScale:1.4,roughness:.85,emissive:1839626})},pineDark:()=>{let i=gn("pine").clone();return i.color.multiplyScalar(.74),i.emissive.set(1182470),i},iron:()=>new He({color:2434858,roughness:.55,metalness:.7}),stone:()=>new He({color:1776932,roughness:.34,metalness:.15}),hide:()=>{let i=Vs("leather",()=>Bu(256)).surf;return new He({color:5054742,bumpMap:i,bumpScale:.8,roughness:.52})}},gn=i=>Vs(`m-${i}`,D1[i]);function Mn(){let i=new Map;return{add:(n,s,r=0,o=0,a=0,l=0,c=0,u=0)=>{let d=s.index?s.toNonIndexed():s;for(let h of Object.keys(d.attributes))["position","normal","uv","color"].includes(h)||d.deleteAttribute(h);return l&&d.rotateX(l),c&&d.rotateY(c),u&&d.rotateZ(u),d.translate(r,o,a),i.has(n)||i.set(n,[]),i.get(n).push(d),d},done:()=>{let n=new Cn;return i.forEach((s,r)=>{let o=new Ve(Gs(s),r);o.castShadow=o.receiveShadow=!0,n.add(o)}),n}}}var rs=(i,e,t=40,n=8)=>new gs(new Di(i.map(s=>new R(...s))),t,e,n),N1=Vs("cats",()=>fetch("models/cats.bin").then(i=>{if(!i.ok)throw new Error("cats");return i.arrayBuffer()}).then(i=>{let e=new DataView(i),t=[],n=0;for(let s=0;s<4;s++){let r=e.getUint32(n,!0),o=e.getUint32(n+4,!0);n+=8;let a=new Int16Array(i,n,r*3);n+=r*6+(4-r*6%4)%4;let l=new Uint16Array(i,n,o);n+=o*2+(o%2?2:0);let c=new It;c.setAttribute("position",new pn(Float32Array.from(a,u=>u/5e4),3)),c.setAttribute("uv",new pn(new Float32Array(r*2),2)),c.setIndex(new pn(l,1)),c.computeVertexNormals(),t.push(c)}return{sitting:{skin:t[0],fur:t[2]},lying:{skin:t[1],fur:t[3]}}})),Bm={sitting:{at:[0,.358,.043],yaw:0,pitch:0,roll:0},lying:{at:[-.15,.146,.062],yaw:-.12,pitch:.2,roll:.07}},Um={wrapped:[[.03,.03,-.13],[.09,.022,-.115],[.115,.018,-.03],[.095,.016,.055],[.045,.016,.098],[0,.02,.105]],hanging:[[.2,.075,-.012],[.262,.06,-.006],[.284,.034,.045],[.278,-.02,.095],[.272,-.11,.105],[.27,-.2,.105],[.262,-.27,.108],[.235,-.31,.112]],sill:[[0,.04,-.13],[-.03,.022,-.16],[-.1,.016,-.17],[-.19,.008,-.16],[-.222,-.03,-.155],[-.224,-.11,-.15],[-.222,-.2,-.145],[-.224,-.26,-.13],[-.226,-.285,-.1]]},U1={lamp:{sheenColor:16766115,sheen:.95,bloom:.09,roughness:.92,rim:16766115,rimGain:.1,rimEdge:2.6},moon:{sheenColor:12112127,sheen:.9,bloom:.22,roughness:.93,rim:12112127,rimGain:.1,rimEdge:3}},mf=globalThis.matchMedia?.("(pointer: coarse)").matches?3:4,F1=()=>Vs("strands",()=>{let i=qt(256,256,(e,t)=>{let n=Yt(31);e.fillStyle="#6a6a6a",e.fillRect(0,0,t,t);for(let s=0;s<5200;s++){let r=n()*t,o=n()*t,a=10+n()*22,l=(n()-.5)*7,c=Math.round(255*n());e.strokeStyle=`rgba(${c},${c},${c},.75)`,e.lineWidth=.7+n()*1;for(let[u,d]of[[0,0],[t,0],[-t,0],[0,-t]])e.beginPath(),e.moveTo(r+u,o+d),e.quadraticCurveTo(r+u+l*.2,o+d+a/2,r+u+l,o+d+a),e.stroke()}},!1);return i.wrapS=i.wrapT=vi,i.anisotropy=4,i}),O1=`
attribute vec4 aLife;      // how much each point follows the head, an ear (sign: which), the ribs, the tail
attribute vec2 aFur;       // length of the coat here, and whether it lies down the body instead of along it
uniform float uBreath, uHead, uShells;
uniform vec2 uEar, uTail;
uniform vec3 uChest, uNeck, uEarAt, uSway, uCurl, uFlow;
varying vec3 vFurP, vFurN; varying float vShell; varying vec2 vFurL;
#ifdef FUR_SHELL
attribute float aShell;
#endif
void live(inout vec3 p, inout vec3 n) {
  p += (p - uChest) * vec3(0.7, 1.0, 1.0) * uBreath * aLife.z;
  float flick = aLife.y > 0.0 ? uEar.x : uEar.y;
  if (abs(aLife.y * flick) > 0.0001) {
    float a = -flick * aLife.y, s = sin(a), c = cos(a);
    vec3 at = vec3(uNeck.x + sign(aLife.y) * uEarAt.x, uNeck.y + uEarAt.y, uNeck.z + uEarAt.z), q = p - at;
    p = at + vec3(q.x * c - q.y * s, q.x * s + q.y * c, q.z - abs(a) * q.y * 0.5);
  }
  float a = uHead * aLife.x, s = sin(a), c = cos(a);
  vec3 q = p - uNeck; p = uNeck + vec3(q.x * c + q.z * s, q.y, q.z * c - q.x * s);
  n = vec3(n.x * c + n.z * s, n.y, n.z * c - n.x * s);
  float l = aLife.w;
  p += uSway * l * l * (sin(uTail.x - l * 2.4) + 0.25 * sin(uTail.x * 2.0 - l * 5.0)) + uCurl * l * l * l * l * (0.5 + 0.5 * sin(uTail.x - 2.6));
}`,B1=`
uniform sampler2D tStrand;
uniform vec3 uRim; uniform float uRimEdge;
varying vec3 vFurP, vFurN; varying float vShell; varying vec2 vFurL;
float strand(vec3 p, vec3 n) {
  vec3 w = pow(abs(n), vec3(6.0)); w /= w.x + w.y + w.z; p *= 6.5;
  float down = texture2D(tStrand, p.zy).r * w.x + texture2D(tStrand, p.xz).r * w.y + texture2D(tStrand, p.xy).r * w.z;
  #ifdef FUR_ALONG_X
  return mix(texture2D(tStrand, p.zy).r * w.x + texture2D(tStrand, p.zx).r * w.y + texture2D(tStrand, p.yx).r * w.z, down, vFurL.y);
  #else
  return down;
  #endif
}`;function Fm(i,e,t){let n=Gs([i,e].map(f=>{let p=new It;return p.setAttribute("position",f.attributes.position),p.setAttribute("normal",f.attributes.normal),p.setIndex(f.index),p})),s=n.attributes.position,r=i.attributes.position.count,o=new Float32Array(s.count*4),a=new Float32Array(s.count*2),l=Bm[t],c=new Et().makeRotationFromEuler(new Kn(l.pitch,l.yaw,l.roll,"YXZ")).invert(),u=new R(...l.at),d=new R,h=Rt.smoothstep;for(let f=0;f<s.count;f++){if(f>=r){let b=e.attributes.along.array[f-r];o[f*4+3]=b,a[f*2]=.0085*h(b,.02,.2),a[f*2+1]=h(b,.25,.4);continue}d.fromBufferAttribute(s,f);let p=d.y,_=d.distanceTo(u);d.sub(u).applyMatrix4(c);let m=h(d.y,.03,.05)*h(Math.abs(d.x),.008,.018),g=1-h(_-Math.max(0,d.y)*.8,.05,.088);o[f*4]=g,o[f*4+1]=m*Math.sign(d.x),o[f*4+2]=h(p,.02,.09)*(1-Math.min(1,g*1.6))*(1-m);let M=Math.hypot(Math.abs(d.x)-.0212,d.y-.0055,(d.z-.045)*.7),A=Math.hypot(d.x,d.y+.008,d.z-.06);a[f*2+1]=Math.max(h(g,.4,.9),(1-h(p,.005,.045))*(1-h(d.x,.12,.16))),a[f*2]=Rt.lerp(.0075*(.35+.65*h(p,.01,.06)),.0042,g)*(1-.35*m)*h(M,.0125,.024)*h(A,.007,.02)}return n.setAttribute("aLife",new pn(o,4)),n.setAttribute("aFur",new pn(a,2)),n}function Om(i,e=56,t=12){let n=rs(i,1,e,t),s=n.attributes.position,r=n.parameters.path,o=[],a=new R,l=new R;for(let c=0;c<s.count;c++){let u=Math.floor(c/(t+1))/e,d=Math.min(1,(1-u)/.035);o.push(u);let h=Rt.lerp(.0205,.0125,Rt.smoothstep(u,0,.3))*(1-.3*u)*Math.sqrt(Math.max(4e-4,1-(1-d)**2));r.getPointAt(u,a),l.fromBufferAttribute(s,c).sub(a).multiplyScalar(h).add(a),s.setXYZ(c,l.x,l.y,l.z)}return n.setAttribute("along",new it(o,1)),n}var k1={sill:{sway:[0,0,.03],curl:[-.02,.05,.012],period:9,head:.105,from:0},hanging:{sway:[.04,0,0],curl:[-.012,.03,0],period:12,head:.07,from:2.1},wrapped:{sway:[0,0,0],curl:[0,0,0],period:10,head:0,from:0}};function km({pose:i="sitting",tail:e="wrapped",bronze:t=!1,light:n="lamp"}={}){let s=new Cn,r=new Cn,o=Bm[i],a=k1[e],l=U1[n];s.add(r);let c={uBreath:{value:0},uHead:{value:0},uEar:{value:new ie},uTail:{value:new ie(a.from,0)},uChest:{value:new R(...i==="sitting"?[0,.03,-.03]:[.08,0,-.01])},uNeck:{value:new R(...o.at)},uEarAt:{value:new R(.03,.034,-.006)},uSway:{value:new R(...a.sway)},uCurl:{value:new R(...a.curl)},uFlow:{value:new R(...i==="sitting"?[0,-.9,-.2]:[.8,-.4,0])},uRim:{value:new De(l.rim).multiplyScalar(l.rimGain)},uRimEdge:{value:l.rimEdge},tStrand:{value:t?null:F1()}},u=x=>{let v=new hr({color:1315092,roughness:l.roughness,sheen:l.sheen,sheenRoughness:.65,sheenColor:new De(l.sheenColor).multiplyScalar(l.bloom),specularIntensity:.5});return v.defines={...v.defines,...x&&{FUR_SHELL:""},...i==="lying"&&{FUR_ALONG_X:""}},x&&(v.transparent=!0,v.depthWrite=!1),v.onBeforeCompile=L=>{Object.assign(L.uniforms,c),L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>${O1}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
          vec3 furAt = position; vFurP = position; vFurN = normal; vFurL = aFur; vShell = 0.0;
          #ifdef FUR_SHELL
          vShell = aShell; furAt += (normal + uFlow * aShell) * aFur.x * aShell;
          #endif
          live(furAt, objectNormal);`).replace("#include <begin_vertex>","vec3 transformed = furAt;"),L.fragmentShader=L.fragmentShader.replace("#include <common>",`#include <common>${B1}`).replace("#include <color_fragment>",`#include <color_fragment>
          float hairs = strand(vFurP, normalize(vFurN));
          diffuseColor.rgb *= 0.55 + 0.9 * hairs;
          #ifdef FUR_SHELL
          // wider steps when the strands are too small to see, so she never shimmers
          float soft = 0.16 + 0.3 * smoothstep(0.0004, 0.003, length(fwidth(vFurP)));
          diffuseColor.a = smoothstep(-soft, soft, hairs - 0.12 - vShell * 0.62) * (1.0 - 0.45 * vShell) * smoothstep(0.0, 0.0016, vFurL.x);
          if (diffuseColor.a < 0.02) discard;
          #endif`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
          { vec3 px = dFdx(vViewPosition), py = dFdy(vViewPosition), r1 = cross(py, normal), r2 = cross(normal, px);
            float det = dot(px, r1); vec2 dh = vec2(dFdx(hairs), dFdy(hairs)) * 0.0011;
            normal = normalize(abs(det) * normal + sign(det) * (dh.x * r1 + dh.y * r2)); }`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
          material.sheenColor *= 0.25 + 2.6 * hairs * hairs;`).replace("#include <opaque_fragment>",`
          float furEdge = pow(1.0 - clamp(dot(normalize(vNormal), normalize(vViewPosition)), 0.0, 1.0), uRimEdge);
          outgoingLight += uRim * furEdge * (0.35 + 1.1 * hairs) * (0.7 + 0.6 * vShell);
          #include <opaque_fragment>`)},v.customProgramCacheKey=()=>`fur${i}${x}`,v},d=new Cn,h=[];if(d.position.set(...o.at),d.rotation.set(o.pitch,o.yaw,o.roll,"YXZ"),!t){let x=new Ot({map:Vs("iris",()=>qt(64,64,(D,O)=>{let F=D.createRadialGradient(O/2,O/2,3,O/2,O/2,O/2);F.addColorStop(0,"#ffe08a"),F.addColorStop(.5,"#f2a33a"),F.addColorStop(.85,"#8a4a10"),F.addColorStop(1,"#1a0c04"),D.fillStyle=F,D.fillRect(0,0,O,O),D.fillStyle="#050302",D.beginPath(),D.ellipse(O/2,O/2,O*.13,O*.36,0,0,7),D.fill(),D.fillStyle="rgba(255,255,255,.9)",D.beginPath(),D.arc(O*.62,O*.34,3.4,0,7),D.fill()}))});for(let D of[-1,1]){let O=new Ve(new On(.0108,24),x);O.position.set(D*.0212,.0055,.0452),O.rotation.set(-.08,D*.38,D*.12),O.scale.y=.86,d.add(O),h.push(O)}let v=new Ve(new Wn(.0052,10,8),new He({color:3810082,roughness:.4}));v.position.set(0,-.0075,.0598),v.scale.set(1.1,.7,.6),d.add(v);let L=Mn(),P=new Ot({color:5919568});for(let D of[-1,1])for(let O=0;O<3;O++)L.add(P,rs([[D*.013,-.014-O*.003,.054],[D*.034,-.012-O*.006,.055],[D*.056,-.017-O*.01,.046]],42e-5,8,3));d.add(L.done())}r.add(d);let f=new He({color:t?14726236:13145660,roughness:.3,metalness:.95,emissive:3810312}),p=Mn();if(i==="sitting")p.add(f,new en(t?.047:.0445,t?.006:.0038,10,40),0,.3,.026,Math.PI/2+.24),t&&(p.add(f,new en(.056,.0042,8,40),0,.28,.027,Math.PI/2+.26),p.add(f,new en(.0085,.0017,8,20),.047,.388,.036,0,.4)),p.add(f,new mt(.009,.009,.003,20),0,.284,.079,Math.PI/2-.3);else{let x=new R(-.874,.404,.269),v=new R(-.1,.113,.022),L=new R(-.3,-1,.7).projectOnPlane(x).normalize();p.add(f,new en(.0505,.0036,10,40).applyQuaternion(new on().setFromUnitVectors(new R(0,0,1),x)),...v.toArray()),p.add(f,new mt(.0095,.0095,.003,20).applyQuaternion(new on().setFromUnitVectors(new R(0,1,0),new R(-.35,.1,.93).normalize())),...v.addScaledVector(L,.062).toArray())}r.add(p.done()),r.traverse(x=>{x.isMesh&&!x.material.isMeshBasicMaterial&&(x.castShadow=!0,x.receiveShadow=!t)}),r.visible=!1;let _=N1.then(x=>{let v=Fm(x[i].skin,Om(Um[e]),i),L=new Ve(v,t?new He({color:7031334,roughness:.38,metalness:.88}):u(!1));if(L.castShadow=L.receiveShadow=!0,r.add(L),!t){let P=Fm(x[i].fur,Om(Um[e],32,8),i),D=new Da;D.setIndex(P.index);for(let F of Object.keys(P.attributes))D.setAttribute(F,P.attributes[F]);D.setAttribute("aShell",new Ds(Float32Array.from({length:mf},(F,k)=>(k+1)/mf),1)),D.instanceCount=mf;let O=new Ve(D,u(!0));O.receiveShadow=!0,r.add(O)}return r.visible=!0,L}).catch(()=>null),m=0,g=0,M=a.from,A=2,b=!1,E=3+Math.random()*4,S=1;return{group:s,ready:_,pet(x){g=x/1e3+3.2},step(x){let v=x/1e3,L=Math.min(.1,Math.max(0,v-m)),P=g>v;m=v,c.uBreath.value=.02*Math.sin(v*1.4+a.from),M=(M+L*(Math.PI*2/a.period)*(P?2.2:1))%(Math.PI*2),c.uTail.value.x=M;let D=a.head*(.65*Math.sin(v*.23+a.from)+.35*Math.sin(v*.61));c.uHead.value=D,d.rotation.y=o.yaw+D;let O=(v-E)/.42;O>1&&(E=v+5+Math.random()*5,S=Math.random()<.5?0:1);let F=O>0&&O<1?.5*Math.sin(O*Math.PI)*Math.abs(Math.cos(O*Math.PI*1.5)):0;c.uEar.value.set(S?F:0,S?0:F);let k=1;if(P)k=1-Math.min(1,Rt.smoothstep(g-v,0,.5)*Rt.smoothstep(3.2-(g-v),0,.6))*.93;else if(v>A){let V=(v-A)/(b?1.8:.24);k=V<1?Rt.smoothstep(Math.abs(V*2-1),0,b?.8:1):1,V>1&&(A=v+2.5+Math.random()*4,b=Math.random()<.3)}h.forEach(V=>{V.scale.y=.86*Math.max(.05,k)})},hold({ear:x=0,open:v=1}={}){c.uEar.value.set(x,0),h.forEach(L=>{L.scale.y=.86*Math.max(.05,v)})}}}function zm(){let i=Mn(),e=new Cn,t=gn("brass");i.add(gn("oak"),new Ni([[0,0],[.085,0],[.088,.012],[.07,.022],[.03,.032],[.016,.05],[0,.05]].map(c=>new ie(...c)),40)),i.add(t,new mt(.008,.011,.05,16),0,.07,0),i.add(t,new en(.131,.0045,8,64,Math.PI*1.06),0,.222,0,0,0,-Math.PI/2-.41-.095),e.add(i.done());let n=new Qi().load("img/globe.webp");n.colorSpace=Ut,n.anisotropy=4;let s=new Cn;s.position.y=.222,s.rotation.z=-.41;let r=new Ve(new Wn(.12,48,32),new He({map:n,roughness:.42,metalness:.05,emissive:16777215,emissiveMap:n,emissiveIntensity:.12}));r.castShadow=r.receiveShadow=!0,r.rotation.y=-3.4;let o=Mn();for(let c of[-1,1])o.add(t,new mt(.005,.005,.02,12),0,c*.127,0);let a=(c,u,d)=>{let h=Rt.degToRad(c+180),f=Rt.degToRad(u);return new R(-Math.cos(h)*Math.cos(f),Math.sin(f),Math.sin(h)*Math.cos(f)).multiplyScalar(d)},l=new Ve(new Wn(.0052,12,10),new He({color:14169899,roughness:.3,emissive:4852230}));return l.position.copy(a(103.8,1.3,.123)),r.add(l),s.add(r,o.done()),e.add(s),{group:e,ball:r}}function Gm(){let i=Mn(),e=new He({color:9187106,roughness:.45}),t=new He({color:1583164,roughness:.42}),n=new He({color:14209732,roughness:.5}),s=(u,d)=>{let h=new Us;return h.moveTo(-u,-d),h.lineTo(u*.72,-d),h.quadraticCurveTo(u*.95,-d*.7,u*1.06,0),h.quadraticCurveTo(u*.95,d*.7,u*.72,d),h.lineTo(-u,d),h.closePath(),h},r=(u,d,h,f,p)=>i.add(u,new ur(s(d,h),{depth:f,bevelEnabled:!1,curveSegments:10}),0,p,0,-Math.PI/2);r(e,.186,.026,.014,.05),r(t,.194,.0295,.026,.064),r(n,.194,.0298,.0022,.09);let o=u=>qt(128,32,(d,h,f)=>{d.fillStyle=u?"#e6e6e6":"#999",d.fillRect(0,0,h,f);for(let p=6;p<h-6;p+=9)d.fillStyle=u?"rgba(0,0,0,.42)":"#111",d.fillRect(p,3,3,f-6),d.fillStyle=u?"rgba(255,255,255,.5)":"#fff",d.fillRect(p+4,3,3,f-6);d.strokeStyle=u?"rgba(0,0,0,.6)":"#333",d.lineWidth=3,d.strokeRect(1,1,h-2,f-2)},u),a=new He({vertexColors:!0,roughness:.62,map:o(!0),bumpMap:o(!1),bumpScale:.8}),l=Yt(8),c=["#c8662c","#2f6f73","#d9b46a","#355a92","#a63a32","#cfc8ba","#41724e"].map(u=>new De(u));for(let u=0;u<8;u++)for(let d=0;d<4;d++)for(let h=0;h<3+(u%3===1?1:0)-(u>6?1:0);h++){let f=new pt(.0305,.0118,.0128).toNonIndexed(),p=c[Math.floor(l()*c.length)],_=[];for(let m=0;m<f.attributes.position.count;m++)_.push(p.r,p.g,p.b);f.setAttribute("color",new it(_,3)),i.add(a,f,-.098+u*.0318,.0985+h*.0123,-.0202+d*.0135)}i.add(n,new pt(.022,.062,.05),-.15,.122,0),i.add(n,new pt(.018,.009,.066),-.149,.157,0),i.add(t,new pt(.0225,.007,.0505),-.1498,.145,0),i.add(e,new pt(.016,.032,.02),-.176,.118,0),i.add(gn("darkBrass"),new mt(.0012,.0012,.03,6),-.15,.176,0),i.add(gn("oak"),new pt(.3,.018,.075),0,.009,0);for(let u of[-.09,.09])i.add(gn("brass"),new mt(.005,.007,.036,12),u,.035,0);return i.done()}function Vm(i){let e=Mn(),t=gn("pine"),n=(c,u,d,h,f,p)=>{let _=Math.cos(f),m=Math.sin(f),g=(v,L,P,D,O=t)=>{v.rotateY(f),e.add(O,v,u+L*_+D*m,d+P,h-L*m+D*_)},M=Yt(p),A=c/5,b=c*.03,E=(v,L,P)=>new Mi(v,L,P,1,c*.006),S=(v,L)=>{let P=v.attributes.position,D=v.attributes.normal,O=v.attributes.uv,F=M(),k=M();for(let V=0;V<O.count;V++){let X=[P.getX(V),P.getY(V),P.getZ(V)],H=[0,1,2].filter(J=>J!==L).sort((J,z)=>Math.abs(D.getComponent(V,J))-Math.abs(D.getComponent(V,z)))[0];O.setXY(V,F+X[L]*1.4,k+X[H]*1.6)}return v},x=gn("pineDark");g(new pt(c*.86,c*.94,c*.86),0,c/2,0,gn("iron"));for(let v=0;v<5;v++)for(let L of[-1,1])g(S(E(c*.86,A*.9,b),0),0,A*(v+.5),L*c*.45,x),g(S(E(b,A*.9,c*.86),2),L*c*.45,A*(v+.5),0,x);for(let v of[-1,1])for(let L of[.065,.935])g(S(E(c*.86,c*.12,c*.05),0),0,c*L,v*c*.478),g(S(E(c*.05,c*.12,c*.86),2),v*c*.478,c*L,0);for(let v of[-1,1])for(let L of[-1,1])g(S(E(c*.1,c,c*.1),1),v*c*.462,c/2,L*c*.462);for(let v=0;v<5;v++)g(S(E(c*1.03,c*.036,A*.92),0),0,c,-c/2+A*(v+.5))};n(.56,0,0,0,.32,5),n(.35,.05,.575,-.02,-.18,9);let s=e.done(),r=(c,u)=>qt(256,128,d=>{d.fillStyle="rgba(246,232,204,.95)",d.textAlign="center",d.font='800 58px "Big Shoulders", sans-serif',d.fillText(c.toUpperCase(),128,62,236),d.font='600 21px "Big Shoulders", sans-serif',d.fillText(u,128,98,236),d.fillRect(20,74,216,3),d.globalCompositeOperation="destination-out";let h=Yt(c.length);for(let f=0;f<260;f++)d.globalAlpha=h()*.6,d.fillRect(h()*256,h()*128,1+h()*5,1+h()*2)}),o=(c,u,d)=>new Ve(new zt(d,d*.5),new He({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,roughness:1,emissive:16777215,emissiveIntensity:.16,emissiveMap:r(c,u),map:r(c,u)})),a=o(i[0],"THIS SIDE UP",.36),l=o(i[1]||i[0],"HANDLE WITH CARE",.22);return a.position.set(Math.sin(.32)*.2635,.28,Math.cos(.32)*.2635),a.rotation.y=.32,l.position.set(.05+Math.sin(-.18)*.166,.75,-.02+Math.cos(-.18)*.166),l.rotation.y=-.18,s.add(a,l),s}var Gu=(i,e,t,n=!0)=>{let s=qt(64,32,r=>{r.fillStyle=t,r.fillRect(0,0,64,32);for(let o=-1;o<5;o++)for(let a of[0,1]){let l=o*16+a*8;r.save(),r.translate(l+8,a?23:9),r.rotate(a?-.62:.62),r.fillStyle=e,r.beginPath(),r.ellipse(0,0,12,5.4,0,0,7),r.fill(),r.fillStyle=i;for(let c of[-2.6,0,2.6])r.fillRect(-8,c-.6,16,1.2);r.restore()}},n);return s.wrapS=s.wrapT=1e3,s};function Hm(){let i=Mn(),e=new He({side:Pn,roughness:.75,color:16777215,emissive:1839622,map:qt(512,256,(r,o,a)=>{let l=Yt(3);r.fillStyle="#d9c08a",r.fillRect(0,0,o,a);for(let c=0;c<260;c++)r.fillStyle=`rgba(${l()>.5?"255,238,190":"120,86,40"},${.05+l()*.16})`,r.fillRect(l()*o,0,1+l()*5,a);for(let c=1;c<15;c++)r.fillStyle="rgba(92,62,28,.55)",r.fillRect(0,c/15*a,o,1.6),r.fillStyle="rgba(255,240,200,.35)",r.fillRect(0,c/15*a+2,o,1.2)}),bumpScale:1.6,bumpMap:qt(512,256,(r,o,a)=>{let l=Yt(5);r.fillStyle="#777",r.fillRect(0,0,o,a);for(let c=0;c<o;c+=4)r.fillStyle=`rgba(255,255,255,${.1+l()*.35})`,r.fillRect(c,0,2,a),r.fillStyle=`rgba(0,0,0,${.2+l()*.35})`,r.fillRect(c+3,0,1,a);for(let c=1;c<16;c++){let u=c/16*a;r.fillStyle="rgba(255,255,255,.6)",r.fillRect(0,u-2,o,3),r.fillStyle="rgba(0,0,0,.6)",r.fillRect(0,u+1,o,2);for(let d=c%2?0:4;d<o;d+=8)r.fillStyle="rgba(0,0,0,.45)",r.fillRect(d,u-2,3,3)}},!1)});i.add(e,new mt(.004,.2,.15,64,6,!0),0,.075,0);let t=Gu("#c79a5a","#8f6630","#2c1a0a"),n=Gu("#fff","#999","#222",!1);t.repeat.set(26,1),n.repeat.set(26,1),i.add(new He({map:t,bumpMap:n,bumpScale:1.5,roughness:.7}),new en(.2,.0056,8,72),0,0,0,Math.PI/2);let s=new He({color:10893898,roughness:.6,side:Pn});return i.add(s,rs([[-.13,.045,.02],[-.09,-.05,.08],[-.02,-.1,.1],[.06,-.06,.08],[.13,.045,.02]],.004,30,5)),i.done()}function Wm(i=4){let e=Mn(),t=Yt(i),n={value:0};e.add(gn("stone"),new Ni([[0,0],[.13,0],[.17,.05],[.19,.27],[.2,.3],[.18,.3],[.17,.26],[0,.25]].map(o=>new ie(...o)),40)),e.add(gn("brass"),new en(.186,.006,8,48),0,.22,0,Math.PI/2),e.add(new He({color:1182728,roughness:1}),new On(.172,24),0,.262,0,-Math.PI/2);let s=new He({color:5209418,roughness:.55,side:Pn,emissive:264709}),r=new He({color:4872756,roughness:.8});s.onBeforeCompile=o=>{o.uniforms.uT=n,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float lift = max(0.0, position.y - 0.4); transformed.x += lift * 0.02 * sin(uT * 0.7 + position.z * 5.0); transformed.z += lift * 0.016 * sin(uT * 0.9 + position.x * 6.0);`)};for(let o=0;o<11;o++){let a=o*2.4+t()*.5,l=.55+t()*.75,c=.14+t()*.24,u=[Math.cos(a)*c,.26+l,Math.sin(a)*c];e.add(r,rs([[Math.cos(a)*.03,.25,Math.sin(a)*.03],[Math.cos(a)*c*.35,.25+l*.6,Math.sin(a)*c*.35],u],.0055,12,6));let d=13,h=.22+t()*.1,f=.55+t()*.5;for(let p=0;p<d;p++){let _=(p/(d-1)-.5)*3.5,m=h*(.72+.28*Math.cos(_)),g=.017,M=[],A=[0,.35,.7,1].map(E=>[Math.sin(_)*m*E,Math.cos(_)*m*E,-.35*m*E*E,g*(E===0?.25:E===1?.02:E<.5?1:.75)]);for(let E=0;E<3;E++){let[S,x,v,L]=A[E],[P,D,O,F]=A[E+1],k=Math.cos(_),V=Math.sin(_);for(let X of[-1,1]){let H=[S,x,v],J=[P,D,O],z=[P+k*F*X,D-V*F*X,O+F*.6],Z=[S+k*L*X,x-V*L*X,v+L*.6];M.push(...(X>0?[H,z,J,H,Z,z]:[H,J,z,H,z,Z]).flat())}}let b=new It;b.setAttribute("position",new it(M,3)),b.setAttribute("uv",new it(new Float32Array(M.length/3*2),2)),b.computeVertexNormals(),b.rotateX(f),b.rotateY(Math.PI/2-a),b.translate(...u),e.add(s,b)}}return{group:e.done(),step:o=>{n.value=o/1e3%3600}}}function Xm(i){let t=qt(512,512,p=>{let g=(v,L,P)=>{p.strokeStyle=L,p.lineWidth=P,p.beginPath(),p.arc(256,256,v,0,7),p.stroke()};p.fillStyle="#3a1512",p.beginPath(),p.arc(256,256,252,0,7),p.fill(),g(242,"#b98a45",5),g(228,"#16202f",16),g(214,"#b98a45",3),p.fillStyle="#c9a05c";for(let v=0;v<72;v++){let L=v/72*Math.PI*2;p.save(),p.translate(256+Math.cos(L)*228,256+Math.sin(L)*228),p.rotate(L+Math.PI/4);let P=v%6?3:7;p.fillRect(-P/2,-P/2,P,P),p.restore()}p.fillStyle="#1b2a3c",p.beginPath(),p.arc(256,256,190,0,7),p.fill(),g(190,"#b98a45",3),g(140,"rgba(201,160,92,.45)",1.5);let M=(v,L,P,D,O,F)=>{for(let k=0;k<v;k++){let V=L+k/v*Math.PI*2,X=[256+Math.sin(V)*P,256-Math.cos(V)*P];[[1,O],[-1,F]].forEach(([H,J])=>{p.fillStyle=J,p.beginPath(),p.moveTo(256,256),p.lineTo(...X),p.lineTo(256+Math.sin(V+H*Math.PI/v)*D,256-Math.cos(V+H*Math.PI/v)*D),p.fill()})}};M(8,Math.PI/8,134,40,"#6d2a20","#4a1a16"),M(4,Math.PI/4,160,46,"#9a7236","#5d4420"),M(4,0,184,42,"#ecd9a8","#b98a45"),p.fillStyle="#3a1512",p.beginPath(),p.arc(256,256,13,0,7),p.fill(),g(13,"#ecd9a8",3),p.fillStyle="#ecd9a8",p.font='900 44px "Big Shoulders", sans-serif',p.textAlign="center",p.textBaseline="middle",["N","E","S","W"].forEach((v,L)=>{let P=L*Math.PI/2;p.fillText(v,256+Math.sin(P)*204,256-Math.cos(P)*204)});let A=p.getImageData(0,0,512,512),b=p.createImageData(512,512),E=Yt(21),S=A.data,x=b.data;for(let v=0;v<512;v+=3)for(let L=0;L<512;L+=2){let P=Math.min(511,Math.max(0,L+Math.round((E()-.5)*2.2))),D=Math.min(511,Math.max(0,v+Math.round((E()-.5)*2.2))),O=(D*512+P)*4,F=.54+E()*.3,k=(S[O]*.3+S[O+1]*.55+S[O+2]*.15)*.3;for(let V=0;V<3;V++)for(let X=0;X<2;X++){if(v+V>=512)continue;let H=((v+V)*512+L+X)*4,J=F*(V===2?.7:1);for(let z=0;z<3;z++)x[H+z]=(S[O+z]*.7+k)*J;x[H+3]=255}}p.putImageData(b,0,0)}),n=qt(128,128,p=>{let _=Yt(8);for(let m=0;m<128;m+=8)for(let g=0;g<128;g+=8){let M=90+_()*70,A=m/8%2?4:0;p.fillStyle="#1c1c1c",p.fillRect(g,m,8,8),p.fillStyle=`rgb(${M},${M},${M})`,p.beginPath(),p.ellipse(g+4,m+4,(g+A)%16?3.8:3,3.4,0,0,7),p.fill(),p.fillStyle="rgba(255,255,255,.5)",p.fillRect(g+2,m+2,3,2)}},!1);n.wrapS=n.wrapT=1e3,n.repeat.set(14,14);let s=.014,r=.03,o=i-r,a=new Ve(new On(o,96).rotateX(-Math.PI/2),new He({map:t,bumpMap:n,bumpScale:2.2,roughness:.94}));a.position.y=s;let l=Gu("#7d4c2c","#4a2013","#120705"),c=Gu("#fff","#999","#111",!1);l.repeat.set(58,2),c.repeat.set(58,2);let u=new Ve(new en(o+r/2,r*.62,10,160).rotateX(Math.PI/2).scale(1,.5,1),new He({map:l,bumpMap:c,bumpScale:2,roughness:.92}));u.position.y=.0085,a.receiveShadow=u.receiveShadow=!0;let d=i*2.3,h=new Ve(new zt(d,d).rotateX(-Math.PI/2),new Ot({transparent:!0,depthWrite:!1,map:qt(256,256,(p,_)=>{let m=i/d*_,g=p.createRadialGradient(_/2,_/2,m*.9,_/2,_/2,m*1.13);g.addColorStop(0,"rgba(0,0,0,.9)"),g.addColorStop(.45,"rgba(0,0,0,.8)"),g.addColorStop(.62,"rgba(0,0,0,.38)"),g.addColorStop(1,"rgba(0,0,0,0)"),p.fillStyle=g,p.fillRect(0,0,_,_)})}));h.position.set(.012,.003,.02),h.renderOrder=-1;let f=new Cn;return f.add(h,a,u),f}var gf={},Si=(i,e)=>gf[i]??=new He(e),z1=()=>Si("tin",{color:4869456,roughness:.55,metalness:.75}),Qa=()=>Si("paper",{color:10128496,roughness:.95}),Vu=()=>Si("rubber",{color:789518,roughness:.85}),Wu=()=>Si("dullBrass",{color:7164976,roughness:.52,metalness:.85}),os=i=>(i.traverse(e=>{e.isMesh&&(e.castShadow=!1)}),i),Hu=(i,e=32)=>new Ni(i.map(t=>new ie(...t)),e);function xf(i,e=i,t=.75){let n=new Ve(new zt(i,e).rotateX(-Math.PI/2),new Ot({map:gf.ground??=ja([[.5,.5,.5,.8],[.5,.5,.32,.7]],128),transparent:!0,opacity:t,depthWrite:!1}));return n.position.y=.005,n.renderOrder=-1,n}function qm(){let i=Mn(),e=Yt(31),t=0,n=(r,o,a,l,c=0,u=0)=>{i.add(z1(),Hu([[0,0],[r-.004,0],[r,.004],[r,.02],[r+.004,.021],[r+.004,.036],[r-.004,.041],[r*.72,.041],[r*.7,.037],[0,.037]],40),o,a,l,c,0,u)};for(let r=0;r<6;r++){let o=r<4?.17:.125,a=(e()-.5)*.025,l=(e()-.5)*.025;n(o,a,t,l),r%2&&i.add(Qa(),new mt(o+.0048,o+.0048,.012,10,1,!0,.3+r*.2,.5),a,t+.029,l),t+=.0425}n(.17,.215,.165,.05,0,-1.32);let s=os(i.done());return s.add(xf(.8)),s}function Ym(i,e,t){let n=Mn(),s=.15,r=[];for(let l=0;l<=90;l++){let c=l*.22,u=s+.014*Math.sin(l*.37);r.push([e[0]+Math.cos(c)*u,.012+.0095*(c/6.283),e[1]+Math.sin(c)*u])}n.add(Vu(),rs(r,.0085,260,5)),n.add(Vu(),rs([...i.in.map(([l,c])=>[l,.01,c]),r[0]],.0085,60,5)),n.add(Vu(),rs([r.at(-1),...i.out.map(([l,c])=>[l,.01,c]),[t[0]*.985,.05,t[2]*.985],[t[0]*.985,t[1]-.05,t[2]*.985]],.0085,90,5));let o=os(n.done()),a=xf(.62,.62,.6);return a.position.set(e[0],.005,e[1]),o.add(a),o}function $m(i){let e=Mn();e.add(gn("iron"),new Mi(.12,.12,.035,2,.006),0,0,.018),e.add(Vu(),new mt(.022,.026,.045,14),0,0,.055,Math.PI/2),e.add(Wu(),new mt(.014,.014,i,10),0,i/2+.05,.022);for(let t=.4;t<i;t+=.75)e.add(gn("iron"),new pt(.07,.022,.016),0,t,.018);return os(e.done())}function Zm(i,e,t){let n=Mn(),s=t-e;n.add(Wu(),new en(i,.014,6,60,s),0,0,0,Math.PI/2,-e);let r=Math.round(s*i/.85);for(let o=0;o<=r;o++){let a=e+s*o/r,l=o%3===0;n.add(gn("iron"),l?new Mi(.05,.085,.085,2,.006):new pt(.03,.06,.02),Math.cos(a)*i,0,Math.sin(a)*i,0,-a)}return os(n.done())}function _f(i,e,t){let n=Mn(),s=.022,r=Si("frame",{color:1839884,roughness:.6});for(let c of[-1,1])n.add(r,new pt(e+s*2,s,.03),0,c*(t+s)/2,.015),n.add(r,new pt(s,t,.03),c*(e+s)/2,0,.015);let o=os(n.done()),a=new Qi().load(i);a.colorSpace=Ut,a.anisotropy=4;let l=new Ve(new zt(e,t),new He({map:a,color:12103840,roughness:.95,emissive:16777215,emissiveMap:a,emissiveIntensity:.035}));return l.position.z=.008,o.add(l),o}function Jm(i){let e=i.length,t=512,n=128,s=102,r=new Cn;if(!e)return{group:r,fill(){}};let o,a=qt(t,n,M=>{o=M,M.fillStyle="#d2cab8",M.fillRect(0,0,t,n);for(let A=0;A<5;A++)M.fillStyle="#23201c",M.fillRect(A*s+13,13,s-26,76)}),l=new He({map:a,color:11117206,roughness:.7,emissive:16777215,emissiveMap:a,emissiveIntensity:.05}),c=Mn(),u=Si("tape",{color:9272408,roughness:.9,transparent:!0,opacity:.82}),d=Si("pin",{color:10122292,roughness:.35,metalness:.9}),h=new Ot({transparent:!0,depthWrite:!1,map:qt(64,64,(M,A)=>{M.filter="blur(5px)",M.fillStyle="rgba(0,0,0,.85)",M.fillRect(11,11,A-22,A-22)})}),f=[.045,-.075,.07,-.03,.085],p=[-4.2,3.4,-3.1,5.6,-5],_=[0,.235,.44,.7,.925],m=(M,A,b,E,S,x,v,L)=>{let P=x*Math.PI/180,D=v/2-.012,O=b-Math.sin(P)*D,F=E+Math.cos(P)*D,k=A.parameters.width;c.add(h,new zt(k*1.42,v*1.36),b+.012,E-.016,S-.004,0,0,P),c.add(M,A,b,E,S,0,0,P),L?c.add(u,new zt(.075,.026),O,F+.006,S+.002,0,0,P+.12):(c.add(d,new mt(.0085,.0085,.003,12),O,F,S+.004,Math.PI/2),c.add(d,new Wn(.0055,10,6),O,F,S+.007))},g=_[e-1]/2;return i.forEach((M,A)=>{let b=new zt(.18,.226),E=b.attributes.uv;for(let S=0;S<4;S++)E.setX(S,(A+E.getX(S))*s/t);m(l,b,_[A]-g,f[A],.008+A*.0012,p[A],.226,A%2===0)}),m(Qa(),new zt(.13,.13),-g-.2,-.05,.008,5.2,.13,!1),m(Qa(),new zt(.12,.14),g+.19,-.04,.008,-3.6,.14,!0),r.add(os(c.done())),{group:r,fill(){i.forEach((M,A)=>{let b=new Image;b.onload=()=>{let E=s-26,S=76,x=Math.max(E/b.width,S/b.height),v=A*s+13;o.save(),o.beginPath(),o.rect(v,13,E,S),o.clip(),o.filter="sepia(.35) brightness(.85)",o.drawImage(b,v+(E-b.width*x)/2,13+(S-b.height*x)*.3,b.width*x,b.height*x),o.restore(),a.needsUpdate=!0},b.src=M})}}}function Km(){let i=Mn(),e=gn("oak"),t=.46,n=Si("mug",{color:3228234,roughness:.4});i.add(e,new mt(.17,.16,.032,32),0,t,0);for(let r=0;r<4;r++){let o=r*Math.PI/2+.6,a=Math.cos(o),l=Math.sin(o);i.add(e,rs([[a*.11,t-.01,l*.11],[a*.165,0,l*.165]],.013,1,8))}i.add(e,new en(.142,.008,6,28),0,.17,0,Math.PI/2),i.add(n,Hu([[0,.006],[.03,0],[.036,.006],[.037,.085],[.034,.085],[.033,.012],[0,.012]],24),.075,t+.016,.02),i.add(n,new en(.022,.0055,8,16,Math.PI),.075,t+.06,.056,0,-Math.PI/2,-Math.PI/2),i.add(Si("coffee",{color:1707270,roughness:.15}),new On(.0335,20),.075,t+.088,.02,-Math.PI/2),i.add(gn("hide"),new pt(.2,.006,.14),-.055,t+.02,0,0,.35),i.add(Qa(),new pt(.092,.012,.13),-.1,t+.028,.0165,0,.35,.05),i.add(Qa(),new pt(.092,.01,.13),-.01,t+.027,-.0165,0,.35,-.04),i.add(gn("iron"),new mt(.0035,.0035,.13,6),-.01,t+.036,-.01,Math.PI/2,.9);let s=os(i.done());return s.add(xf(.62)),s}function vf(){let i=Mn(),e=gn("iron");return i.add(e,new Mi(.012,.19,.13,2,.004),0,.095,0),i.add(e,new pt(.1,.008,.13),.05,.004,0),i.add(Wu(),new Wn(.032,20,14),.045,.04,0),os(i.done())}function jm(){let i=Mn(),e=Si("blueprint",{color:2769494,roughness:.9,side:2}),t=(n,s,r,o,a,l,c)=>{let u=new mt(r,r,s,20,1,!0);i.add(n,u,o,a,l,0,c,Math.PI/2);for(let d of[.45,.75])i.add(n,new mt(r*d,r*d,s*.996,16,1,!0),o,a,l,0,c,Math.PI/2);i.add(gn("hide"),new mt(r+.0015,r+.0015,.008,20,1,!0),o,a,l,0,c,Math.PI/2)};return t(e,.34,.024,0,.024,.03,.08),t(Si("tracing",{color:10128496,roughness:.95,side:2}),.3,.02,.01,.02,-.025,-.05),os(i.done())}function Qm(){let i=Mn(),e=Wu();i.add(e,Hu([[0,0],[.055,0],[.055,.006],[.045,.014],[.012,.02],[0,.02]]),0,0,0),i.add(e,rs([[0,.015,0],[0,.14,-.01],[.004,.235,.01],[.02,.265,.045]],.0048,24,8)),i.add(Si("shade",{color:1915440,roughness:.35,metalness:.3,side:2}),Hu([[.012,.045],[.022,.04],[.052,0]],28),.022,.222,.05);let t=os(i.done()),n=new Ve(new Wn(.014,12,8),new Ot({color:new De(1.5,.95,.5)}));n.position.set(.022,.228,.05),t.add(n);let s=gf.glow??=qt(64,64,(a,l)=>{let c=a.createRadialGradient(l/2,l/2,0,l/2,l/2,l/2);c.addColorStop(0,"#ffb465"),c.addColorStop(.4,"#7a4a1e"),c.addColorStop(1,"#000"),a.fillStyle=c,a.fillRect(0,0,l,l)}),r=(a,l,c)=>{let u=new Ve(new zt(a,l),new Ot({map:s,transparent:!0,opacity:c,blending:xs,depthWrite:!1,fog:!1}));return t.add(u),u},o=r(.34,.28,.5);return o.rotation.x=-Math.PI/2,o.position.set(.02,.003,.05),r(.42,.42,.22).position.set(.02,.13,-.13),t}var G1=()=>new Promise((i,e)=>{let t=indexedDB.open("portfolio-editor",1);t.onupgradeneeded=()=>t.result.createObjectStore("kv"),t.onsuccess=()=>i(t.result),t.onerror=()=>e(t.error)});async function V1(i,e){let t=await G1();try{return await new Promise((n,s)=>{let r=t.transaction("kv",i),o=e(r.objectStore("kv"));r.oncomplete=()=>n(o?.result),r.onerror=r.onabort=()=>s(r.error)})}finally{t.close()}}var H1=i=>V1("readonly",e=>e.get(i));async function eg(){let i=await H1("draft");if(!i)return null;let e=new Map(Object.entries(i.files).map(([n,s])=>[n,URL.createObjectURL(s)])),t=n=>typeof n=="string"?e.get(n)??n:Array.isArray(n)?n.map(t):n&&typeof n=="object"?Object.fromEntries(Object.entries(n).map(([s,r])=>[s,t(r)])):n;return t(i.content)}var yf=!1;async function W1(){let i=!1;try{new URLSearchParams(location.search).has("preview")&&sessionStorage.setItem("draft","1"),i=!!sessionStorage.getItem("draft")}catch{}if(i){let t=await eg().catch(()=>null);if(t)return yf=!0,t}let e=()=>fetch("content.json",{cache:"no-cache"}).then(t=>{if(!t.ok)throw new Error(`content.json: ${t.status}`);return t.json()});return e().catch(e)}var Hs;try{Hs=await W1()}catch(i){throw document.documentElement.classList.remove("is3d","plain-open"),document.documentElement.classList.add("no3d"),i}var zi=Hs.projects.filter(i=>i.slides.length),dA=Hs.artworks.filter(i=>i.src),fA=Hs.contact,pA=Hs.gallery.commissions,Xu=[{id:"experience",label:"Experiences"}],Ms=Hs.books.map(i=>({...i,shelf:"experience"})).sort((i,e)=>i.title.localeCompare(e.title,"en",{sensitivity:"base"}));var qu=(i,e)=>e.split(".").reduce((t,n)=>t?.[n],i);function tg(i,e){let t=(r,o,a)=>{let l=i.createElement(r);return o!=null&&(l.textContent=o),a&&(l.className=a),l},n=(r,o,a)=>{let l=i.querySelector(`[data-list="${r}"]`);l&&l.replaceChildren(...o.map(a))};i.querySelectorAll("[data-text]").forEach(r=>{let o=String(qu(e,r.dataset.text)??"");r.replaceChildren(...o.split(`
`).flatMap((a,l)=>l?[i.createElement("br"),a]:[a]))}),i.querySelectorAll("[data-if]").forEach(r=>{let o=qu(e,r.dataset.if);r.hidden=Array.isArray(o)?!o.length:!o}),i.querySelectorAll("[data-href]").forEach(r=>{let o=r.dataset.href;r.setAttribute("href",o==="mail"?`mailto:${e.contact.email}`:o==="commission"?`mailto:${e.contact.email}?subject=Art%20commission`:qu(e,o)||"#")}),i.querySelectorAll("[data-meta]").forEach(r=>r.setAttribute("content",qu(e,r.dataset.meta))),n("facts",e.about.facts,r=>{let o=t("div");return o.append(t("dt",r.label),t("dd",r.value)),o}),n("exposure",e.exposure.items,r=>{let o=t("li"),a=t("div");return a.append(t("h3",r.title),t("p",r.text)),o.append(t("span",r.when,"t-when"),a),o}),n("highlights",e.highlights.items,r=>{let o=t("article");return o.append(t("h3",r.title),t("p",r.text)),o}),n("reels",e.projects.filter(r=>r.slides.length),r=>{let o=t("button"),a=t("i");return o.type="button",o.dataset.project=r.id,o.setAttribute("aria-pressed","false"),a.setAttribute("style",`--c:${r.color}`),o.append(a,r.short||r.name),o});let s=e.artworks.filter(r=>r.src);n("thumbs",s.length>1?[s[0],s.at(-1)]:s,r=>{let o=t("img");for(let[a,l]of Object.entries({src:r.src,alt:r.alt||r.title,loading:"lazy",width:r.w,height:r.h}))o.setAttribute(a,l);return o})}tg(document,Hs);if(yf){let i=document.createElement("div");i.className="draft-bar",i.append("Preview: only you can see this. ");let e=document.createElement("button");e.type="button",e.textContent="See the live site",e.addEventListener("click",()=>{sessionStorage.removeItem("draft"),location.href=location.pathname}),i.append(e),document.body.append(i)}var X1=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Singapore",hourCycle:"h23",day:"2-digit",month:"2-digit",year:"2-digit",weekday:"long",hour:"2-digit",minute:"2-digit"});function q1(i=new Date){let e=Object.fromEntries(X1.formatToParts(i).map(t=>[t.type,t.value]));return[`${e.day}/${e.month}/${e.year}`,e.weekday.toUpperCase(),`${e.hour}:${e.minute}`]}var as=512,Ws=288,ng=["Date","Day","Singapore time"];function Y1(i,e,t){i.fillStyle="#0a0f17",i.fillRect(0,0,as,Ws);let n=i.createRadialGradient(as/2,Ws*.5,20,as/2,Ws*.5,as*.62);n.addColorStop(0,"rgba(242,163,58,.16)"),n.addColorStop(1,"rgba(242,163,58,0)"),i.fillStyle=n,i.fillRect(0,0,as,Ws),i.textAlign="center",i.textBaseline="middle";let s=176,r=()=>{i.font=`700 ${s}px "Big Shoulders", "Arial Narrow", sans-serif`};for(r();i.measureText(e).width>as*.84;)s-=4,r();i.shadowColor="rgba(255,170,80,.55)",i.shadowBlur=16,i.fillStyle="#ffd49a",i.fillText(e,as/2,Ws*.44),i.shadowBlur=0,i.font='500 27px "Plex", sans-serif',i.fillStyle="rgba(255,212,154,.72)",i.fillText(t,as/2,Ws*.85),i.fillStyle="rgba(0,0,0,.14)";for(let o=0;o<Ws;o+=4)i.fillRect(0,o,as,1)}function ig(){let i=ng.map(()=>Object.assign(document.createElement("canvas"),{width:as,height:Ws})),e=i.map(r=>{let o=new oi(r);return o.colorSpace=Ut,o.anisotropy=8,o}),t=[],n=-1,s=()=>q1().forEach((r,o)=>{t[o]!==r&&(t[o]=r,Y1(i[o].getContext("2d"),r,ng[o]),e[o].needsUpdate=!0)});return s(),document.fonts?.ready.then(()=>{t=[],s()}),{textures:e,step(){let r=Math.floor(Date.now()/6e4);r!==n&&(n=r,s())}}}function rg(i,e,t="image/jpeg"){let n=document.createElement("canvas");n.width=n.height=i;let s=n.getContext("2d"),r=s.createImageData(i,i),o=r.data,a=[0,0,0];for(let l=0,c=0;l<i*i;l++,c+=4)e(l,a),o[c]=a[0],o[c+1]=a[1],o[c+2]=a[2],o[c+3]=255;return s.putImageData(r,0,0),`url(${n.toDataURL(t,.86)})`}function sg(i,e,t){let n=new Float32Array(i*i);for(let s=0;s<n.length;s++)n[s]=e(s%i,Math.floor(s/i),s);return rg(i,(s,r)=>{let o=s%i,a=Math.floor(s/i),l=n[s]-n[(a+i-1)%i*i+(o+i-1)%i];r[0]=r[1]=r[2]=128+l*t})}function og(i){let t=Ht(256,6,64,2,301),n=Ht(256,64,6,2,302),s=Ht(256,36,36,2,303),r=Ht(256,3,3,3,304),o=sg(256,(f,p,_)=>{let g=(Math.floor(f/4)+Math.floor(p/4)&1)===0,M=Math.sin(((g?p:f)%4+.5)/4*Math.PI),A=Math.sin(((g?f:p)%4+.5)/4*Math.PI);return M*(.55+.45*A)*(.8+(g?t[_]:n[_])*.9)},62),a=sg(256,(f,p,_)=>Math.min(1,Math.abs(s[_])*2.6)*(.75+r[_]*.5),105),l=128,c=Ht(l,2,l/2,1,305),u=Ht(l,2,2,3,306),d=f=>rg(l,(p,_)=>{let m=f?p%l*l+Math.floor(p/l):p,g=.86+c[m]*.34+u[p]*.1;_[0]=236*g,_[1]=221*g,_[2]=190*g}),h=(f,p)=>i.style.setProperty(f,p);h("--linen",o),h("--hide",a),h("--stack-h",d(!1)),h("--stack-v",d(!0)),h("--walnut",`url(${vr(256).map.image.toDataURL("image/jpeg",.84)})`)}var Zu=document.documentElement,ju=matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<600,Co=matchMedia("(orientation: portrait)"),el=matchMedia("(orientation: landscape) and (max-height: 500px) and (pointer: coarse)"),lg=!1,Mf=()=>ju&&!lg&&document.fullscreenEnabled&&typeof screen.orientation?.lock=="function",cg="upright",Qu=!1;try{Qu=!!sessionStorage.getItem(cg)}catch{}function ug(){Qu=!0;try{sessionStorage.setItem(cg,"1")}catch{}}var ti=null,Sf=null,Ju=(()=>{try{return window!==parent&&typeof parent.closeOver=="function"}catch{return!1}})(),Po=!1;async function hg(){try{await Zu.requestFullscreen({navigationUI:"hide"}),Po=!0,await screen.orientation.lock("landscape")}catch{return lg=!0,dg(),!1}return Co.matches&&await Promise.race([new Promise(i=>Co.addEventListener("change",i,{once:!0})),new Promise(i=>setTimeout(i,900))]),!Co.matches}function dg(){Po=!1;let i=(Ju?parent:window).document;i.fullscreenElement&&i.exitFullscreen().catch(()=>{})}document.addEventListener("fullscreenchange",()=>{document.fullscreenElement||!Po||(Po=!1,setTimeout(()=>{!document.hidden&&(ti||!document.querySelector(".leaving"))&&ug()},300))});var ei,Ku;function Yu(){ei?.classList.remove("on");let i=Ku;Ku=null,i?.()}function eh(){return!ju||Qu||!Co.matches||Zu.classList.contains("plain-open")?Promise.resolve():(ei||(ei=document.createElement("div"),ei.className="turn",ei.setAttribute("role","dialog"),ei.setAttribute("aria-labelledby","turn-title"),ei.innerHTML=`
      <svg viewBox="0 0 120 120" aria-hidden="true"><rect x="38" y="16" width="44" height="88" rx="8"/><path d="M54 95h12"/></svg>
      <h2 id="turn-title">Turn your phone sideways</h2>
      <p></p>
      <button type="button" class="btn btn-solid" data-turn-now>Turn it for me</button>
      <button type="button" class="btn btn-line" data-stay>Stay upright</button>`,document.body.append(ei),ei.querySelector("[data-turn-now]").addEventListener("click",async i=>{await hg()?Yu():(i.target.hidden=!0,ei.querySelector("p").textContent=ag)}),ei.querySelector("[data-stay]").addEventListener("click",()=>{ug(),Yu()}),Co.addEventListener("change",()=>{Co.matches||Yu()})),ei.querySelector("[data-turn-now]").hidden=!Mf(),ei.querySelector("p").textContent=Mf()?"This room is built wide.":ag,ei.classList.add("on"),new Promise(i=>{let e=Ku;Ku=()=>{e?.(),i()}}))}var ag="This room is built wide. If nothing happens when you turn it, switch off rotation lock.";async function fg(){!ju||Qu||Mf()&&await hg()||await eh()}var $u=i=>i.pathname.split("/").pop()||"index.html";function th(i,e){let t=new URL(i,location.href);if(Ju){parent.closeOver(t.hash);return}if(!Po||!document.fullscreenElement){location.href=i;return}Sf=e,ti=document.createElement("iframe"),ti.className="over",ti.allow="fullscreen",ti.title=$u(t)==="art.html"?"Art gallery":"The room",ti.src=i,ti.addEventListener("load",()=>ti?.contentWindow.focus()),document.body.append(ti),history.pushState({over:!0},"")}var pg=()=>!!ti;window.closeOver=(i="")=>{ti&&(ti.remove(),ti=null,history.state?.over&&history.replaceState(null,""),Sf?.(),Sf=null,i&&i!=="#fall-end"&&(location.hash=i))};addEventListener("popstate",()=>{ti&&!history.state?.over&&window.closeOver()});document.addEventListener("click",i=>{let e=i.target.closest?.("a[href]");if(!e||i.defaultPrevented||i.metaKey||i.ctrlKey||i.shiftKey||e.hasAttribute("download"))return;let t=new URL(e.href);if(t.origin!==location.origin){Ju&&t.protocol.startsWith("http")&&(e.target="_top");return}!["index.html","art.html"].includes($u(t))||$u(t)===$u(location)||(Ju||Po&&document.fullscreenElement)&&(i.preventDefault(),th(e.href))});ju&&addEventListener("hashchange",()=>{Zu.classList.contains("plain-open")?(Yu(),dg()):Zu.classList.contains("falling")&&eh()});var Io=Xu[0].id,Ss=Ms.filter(i=>i.shelf===Io),ih=!1,Rf=()=>el.matches?Math.min(innerWidth*.3,(innerHeight-78)/1.42):innerWidth<700?Math.min(160,(innerWidth-48)/2):Math.min(420,innerWidth*.23,(innerHeight-230)/1.42),mg=["#2b2723","#3a2f26","#22303a","#3b3a33","#2e2a36","#40291f","#26352c","#333"],lt,Mr,ui,Gi,$1,Mg,oh,Sn,sh,lh,Sg,tl,ni,bi,Vi,nn="row",qn=0,Tf=null,Do=[],$t=0,wi={x:-8,y:-24},nl=new Map;function Cf(i){let e=t=>{let n=Math.sin((i+1)*91.7+t*12.9)*43758.5;return n-Math.floor(n)};return{h:1+e(1)*.14,t:.15+e(2)*.09}}var Pf=i=>(Xu.find(e=>e.id===i.shelf)?.label||"").replace(/s$/,"");function ot(i,e,t){let n=document.createElement(i);return e&&(n.className=e),t!=null&&(n.textContent=t),n}function bg(i,e="face front"){let t=ot("div",e);if(t.style.setProperty("--c",i.color),i.cover){let n=ot("img");n.src=i.cover,n.alt="",n.draggable=!1,t.append(n)}else t.append(ot("span","kind",Pf(i)),ot("strong","",i.title),ot("span","yr",i.year));return t}function gg(i,e){let t=Cf(e),n=ot("div","b3");n.style.setProperty("--c",i.color),n.style.setProperty("--hk",t.h),n.style.setProperty("--tk",t.t);let s=ot("div","face spine");return s.append(ot("span","st",i.title),ot("span","sy",i.year)),n.classList.add(Math.abs(e)%2?"hide":"linen"),n.append(bg(i),ot("div","face back"),s,ot("div","face edge"),ot("div","face top")),n}function xg(i,e){let t=Cf(e),n=ot("div","refl"),s=ot("div","contact");n.setAttribute("aria-hidden","true");for(let r of[n,s])r.style.setProperty("--c",i.color),r.style.setProperty("--tk",t.t);return n.append(ot("span","sy",i.year)),[n,s]}function Z1(){lt=ot("dialog","library"),og(lt),lt.setAttribute("aria-label","Certificates and events"),lt.innerHTML=`
    <div class="lib-lamp" aria-hidden="true"></div>
    <div class="lib-top">
      <button class="lib-back" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>Back to the well</span></button>
      <span class="lib-hint" aria-hidden="true"></span>
      <button class="icon-btn lib-close" type="button" aria-label="Close the library"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    </div>
    <div class="lib-tabs" role="tablist" aria-label="Shelves"></div>
    <div class="lib-rail" aria-hidden="true"><div class="rail-in"></div></div>
    <div class="lib-row" role="listbox" aria-label="Books" tabindex="0"><div class="row-in"></div></div>
    <div class="lib-foot">
      <span class="lib-cur"></span>
      <div><button type="button" class="lib-act" data-act="open">Open book</button><button type="button" class="lib-act" data-act="details">Details</button></div>
    </div>
    <div class="lib-detail">
      <div class="tome-wrap"><div class="tome"></div><button type="button" class="open-pill">Open book</button></div>
      <div class="lib-panel">
        <p class="lab"></p>
        <h2></h2>
        <p class="note"></p>
        <p class="drag-tip">Drag the book to turn it over.</p>
      </div>
      <div class="lib-tools" hidden>
        <button class="icon-btn" type="button" data-turn="-1" aria-label="Previous page"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
        <span class="lib-count"></span>
        <button class="icon-btn" type="button" data-turn="1" aria-label="Next page"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
        <button class="icon-btn hi" type="button" aria-pressed="false" aria-label="Highlighter"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4l6 6-9 9H5v-6z M4 21h7"/></svg></button>
        <button class="icon-btn" type="button" data-shut aria-label="Close the book"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      </div>
    </div>
    <button type="button" class="lib-zoom" hidden aria-label="Close the picture"><img alt=""><span></span></button>`,document.body.appendChild(lt),Vi=lt.querySelector(".lib-zoom"),Vi.addEventListener("click",wf),Mr=lt.querySelector(".rail-in"),Gi=lt.querySelector(".lib-row"),ui=lt.querySelector(".row-in"),$1=lt.querySelector(".lib-foot"),Mg=lt.querySelector(".lib-cur"),oh=lt.querySelector(".lib-detail"),Sn=lt.querySelector(".tome"),sh=lt.querySelector(".lib-panel"),lh=lt.querySelector(".lib-tools"),Sg=lt.querySelector(".lib-count"),tl=lt.querySelector(".hi"),Xu.forEach(s=>{let r=ot("button","lib-tab",s.label);r.type="button",r.dataset.shelf=s.id,r.setAttribute("role","tab"),r.addEventListener("click",()=>{Ag(s.id),yr(0)}),lt.querySelector(".lib-tabs").append(r)}),Tg(),lt.querySelector(".lib-close").addEventListener("click",()=>lt.close()),lt.querySelector(".lib-back").addEventListener("click",yg),lt.querySelectorAll(".lib-act").forEach(s=>s.addEventListener("click",()=>{s.dataset.act==="open"?Af():No("details")})),lt.querySelector(".open-pill").addEventListener("click",ah),lt.querySelectorAll("[data-turn]").forEach(s=>s.addEventListener("click",()=>il(+s.dataset.turn))),lt.querySelector("[data-shut]").addEventListener("click",Rg),tl.addEventListener("click",()=>{let s=tl.getAttribute("aria-pressed")!=="true";tl.setAttribute("aria-pressed",s),oh.classList.toggle("hi-on",s)}),lt.addEventListener("cancel",s=>{Vi.hidden?nn!=="row"&&(s.preventDefault(),yg()):(s.preventDefault(),wf())}),lt.addEventListener("close",()=>{clearTimeout(uh),wf(),document.documentElement.classList.remove("viewer-open");let s=Tf;Tf=null,s&&s()}),lt.addEventListener("keydown",s=>{Vi.hidden&&(nn==="row"?(s.key==="ArrowRight"&&(s.preventDefault(),yr(qn+1)),s.key==="ArrowLeft"&&(s.preventDefault(),yr(qn-1)),s.key==="Enter"&&s.target===Gi&&(s.preventDefault(),Af())):nn==="open"?(s.key==="ArrowRight"&&(s.preventDefault(),il(1)),s.key==="ArrowLeft"&&(s.preventDefault(),il(-1))):s.key==="Enter"&&s.target===lt&&ah())});let i=0,e=0;Gi.addEventListener("wheel",s=>{s.preventDefault(),i+=Math.abs(s.deltaX)>Math.abs(s.deltaY)?s.deltaX:s.deltaY;let r=performance.now();Math.abs(i)>60&&r-e>140&&(yr(qn+Math.sign(i)),i=0,e=r)},{passive:!1}),Gi.addEventListener("pointermove",s=>{s.pointerType==="mouse"&&ui.querySelector(".slot.active")?.style.setProperty("--foil",`${Math.round(15+s.clientX/innerWidth*70)}%`)});let t=0,n=!1;Gi.addEventListener("pointerdown",s=>{n=!0,ih=!1,t=s.clientX}),addEventListener("pointermove",s=>{if(!n||nn!=="row")return;let r=s.clientX-t;Math.abs(r)>60&&(yr(qn-Math.sign(r)),t=s.clientX,ih=!0)}),addEventListener("pointerup",()=>{n=!1,setTimeout(()=>{ih=!1},0)}),nb(),addEventListener("resize",()=>{lt.open&&(If(),Eg())})}var J1=[["hat",/vietnam/i,.46,512/452],["ship",/maritime|logistics|supply|shipping/i,.34,512/284],["belt",/taekwondo|karate|judo|belt/i,.27,512/341],["trophy",/place|competition|award|champion/i,.44,415/512],["globe",/asean|diplomacy|international/i,.62,361/512],["brushes",/portfolio|design|art\b/i,.46,212/512]],_g={cat:"Bastet",hat:"Vietnam",ship:"Logistics",belt:"Martial arts",trophy:"Awards",globe:"World",brushes:"Portfolio"},wg=i=>{let e=ot("div","lip",i);return e.setAttribute("aria-hidden","true"),e},bf="",K1=512/257,j1=512/205;function Q1(){if(!bf){let e=document.createElement("canvas"),t=e.getContext("2d"),n=s=>{let r=Math.sin(s*127.1)*43758.5;return r-Math.floor(r)};e.width=1024,e.height=256,t.filter="blur(1.6px)";for(let s=0,r=1;s<1024;r++){let o=Math.min(1024-s,22+n(r)*26),a=170+n(r+50)*70,l=[14,28,205,150,350][Math.floor(n(r+90)*5)];if(n(r+200)>.12){let c=t.createLinearGradient(s,0,s+o,0);c.addColorStop(0,`hsl(${l} 26% 4%)`),c.addColorStop(.45,`hsl(${l} 26% ${11+n(r+7)*5}%)`),c.addColorStop(1,`hsl(${l} 26% 4%)`),t.fillStyle=c,t.fillRect(s+1,256-a,o-2,a),t.fillStyle="rgba(190,150,86,.22)",t.fillRect(s+3,256-a+16,o-6,2),t.fillRect(s+3,226,o-6,2)}s+=o}bf=`url(${e.toDataURL("image/webp",.8)})`}let i=ot("div","behind");return i.style.backgroundImage=bf,i.setAttribute("aria-hidden","true"),i}function nh(i,e,t){let n=ot("div","slot prop");return n.setAttribute("aria-hidden","true"),n.dataset.w=e*t,n.style.setProperty("--ph-k",e),n.append(...["","mirror"].map(s=>{let r=ot("img",s);return r.src=`img/keep/${i}.webp`,r.alt="",r.draggable=!1,r}),ot("div","contact")),i==="cat"&&(n.classList.add("cat"),n.firstChild.classList.add("rest"),n.firstChild.after(...["ear","shut"].map(s=>{let r=ot("img",s);return r.src=`img/keep/cat-${s}.webp`,r.alt="",r.draggable=!1,r}))),_g[i]&&n.append(wg(_g[i])),n}function Tg(){Mr.replaceChildren(),ui.replaceChildren(),Gi.querySelectorAll(".plank, .behind").forEach(t=>t.remove());let i=[...J1];Ss.length&&ui.append(nh("cat",.8,277/512)),Ss.forEach((t,n)=>{let s=ot("button","rail-t",t.title);s.type="button",s.tabIndex=-1,s.addEventListener("click",()=>yr(n)),Mr.append(s);let r=ot("div","slot");r.setAttribute("role","option"),r.setAttribute("aria-label",`${t.title}, ${t.year}`),r.append(...xg(t,n),gg(t,n)),t.title[0]!==Ss[n-1]?.title[0]&&r.append(wg(t.title[0].toUpperCase())),r.addEventListener("click",()=>{ih||(n===qn?Af():yr(n))}),ui.append(r);let o=i.findIndex(([,a])=>a.test(t.title));if(o>=0){let[a,,l,c]=i.splice(o,1)[0];ui.append(nh(a,l,c))}else n%5===2&&ui.append(n%2?nh("stack2",.23,j1):nh("stack1",.31,K1))});let e=t=>{let n=ot("div","slot filler");n.setAttribute("aria-hidden","true"),n.dataset.k=t;let s={title:"",year:"",color:mg[Math.abs(t)%mg.length]};return n.append(...xg(s,20+t),gg(s,20+t)),n};for(let t=1;t<=9;t++)ui.prepend(e(-t)),ui.append(e(t));Gi.prepend(Q1(),ot("div","plank")),lt.querySelectorAll(".lib-tab").forEach(t=>t.setAttribute("aria-selected",t.dataset.shelf===Io))}function Ag(i){i===Io&&ui.children.length||(Io=i,Ss=Ms.filter(e=>e.shelf===Io),qn=0,Tg())}function If(){let i=el.matches?(innerHeight-100)*.72:Rf()*1.05*1.42,e=i/1.42;lt.style.setProperty("--W",`${e}px`),lt.style.setProperty("--H",`${i}px`);let t=4,n=0,s=0,r=[],o=0;[...ui.children].forEach(u=>{let d=u.classList.contains("prop"),h=!d&&!u.classList.contains("filler"),f=h?o++:20+ +(u.dataset.k||0),p=Cf(f),_=h&&f===qn,m=d?i*u.dataset.w+26:_?e+34:e*p.t;u.style.width=`${m}px`,u.classList.toggle("active",_),h&&u.setAttribute("aria-selected",_),_&&(s=n+m/2),r.push(n+m/2),n+=m+t});let a=Math.max(e*1.15,Gi.clientWidth*.27);[...ui.children].forEach((u,d)=>{let h=(r[d]-s)/a;u.style.setProperty("--lit",(1/(1+Math.pow(Math.abs(h),2.6))).toFixed(3)),u.style.setProperty("--side",Math.max(-1,Math.min(1,h*1.6)).toFixed(3))}),Gi.querySelector(".behind").style.transform=`translateX(${-s*.35-40}px)`,ui.style.transform=`translateX(${Gi.clientWidth/2-s}px)`;let l=Mr.children[qn];Mr.style.transform=`translateX(${Mr.parentElement.clientWidth/2-(l.offsetLeft+l.offsetWidth/2)}px)`,[...Mr.children].forEach((u,d)=>u.classList.toggle("on",d===qn));let c=Ss[qn];c&&(Mg.textContent=`${c.title} \xB7 ${c.year}`,lt.style.setProperty("--tint",c.color))}function yr(i){qn=Math.max(0,Math.min(Ss.length-1,i)),If()}function eb(i){let e=[{kind:"cover"},{kind:"inside"}];(i.certs||[]).forEach(t=>e.push({kind:"photo",items:[t]}));for(let t=0;t<i.photos.length;t++){let n=i.photos[t],s=i.photos[t+1];n.wide&&s?.wide?(e.push({kind:"photo",items:[n,s]}),t++):e.push({kind:"photo",items:[n]})}if(e.length===2)for(let t=1;t<=4;t++)e.push({kind:"empty",n:t});return e.length%2&&e.push({kind:"end"}),e}function vg(i,e,t){if(e.kind==="cover")return bg(i,"pg cover");let n=ot("div",`pg ${t}`);if(n.style.setProperty("--c",i.color),e.kind==="inside")n.classList.add("inside"),n.append(ot("span","kind",Pf(i)),ot("strong","",i.title),ot("p","",i.note),ot("span","yr",i.year));else if(e.kind==="photo"){n.classList.add("paper");for(let s of e.items){let r=ot("figure"),o=ot("img");o.src=s.src,o.alt=s.caption||i.title,o.draggable=!1,r.append(o,ot("figcaption","cap",s.caption||"")),n.append(r)}}else if(e.kind==="empty"){n.classList.add("paper");let s=ot("div","slot");s.append(ot("span","",`Photo ${e.n}`),ot("small","",`img/books/${i.id}/${e.n}.webp`)),n.append(s,ot("p","cap","Caption for this photo"))}else n.classList.add("end");return n}function tb(){let i=Ss[qn],e=eb(i);Sn.replaceChildren(),Sn.style.setProperty("--c",i.color);let t=ot("div","board"),n=ot("div","tspine");n.append(ot("span","st",i.title)),Sn.classList.toggle("hide",qn%2===1),Sn.append(t,n,ot("div","wad fore"),ot("div","wad head"),ot("div","wad tail")),Do=[];for(let s=0;s<e.length;s+=2){let r=ot("div","leaf");r.append(vg(i,e[s],"r"),vg(i,e[s+1],"l")),r.lastChild.classList.add("backside");let o=ot("div","shade");r.append(o),Sn.append(r),Do.push(r)}$t=0,nl=new Map,ni=ot("canvas","ink"),Sn.append(ni),bi=ni.getContext("2d"),Eg(),Lo()}function Eg(){if(!ni)return;let i=Rf(),e=i*1.42;lt.style.setProperty("--pw",`${i}px`),lt.style.setProperty("--ph",`${e}px`),ni.width=i*2*devicePixelRatio,ni.height=e*devicePixelRatio,Df()}function Lo(i=-1,e=0){let t=Do.length,n=$t===0&&i<0?13:0;Do.forEach((r,o)=>{let a=o<$t?-180:0,l=(o<$t?o*.6:(t-o)*.6)+n;o===i&&(a=e,l=t*.6+2),r.style.transform=`translateZ(${l}px) rotateY(${a}deg)`,r.style.setProperty("--s",Math.abs(Math.sin(a*Math.PI/180)).toFixed(3)),r.classList.toggle("moving",o===i)});let s=$t>0||i>=0;Sn.classList.toggle("is-open",s),Sn.style.setProperty("--shift",s?"0px":"calc(var(--pw) * -0.5)"),Sg.textContent=$t===0?"Cover":$t>=t?"Back cover":`Pages ${$t*2-1}\u2013${$t*2} of ${t*2-2}`,lt.querySelector('[data-turn="-1"]').disabled=$t===0,lt.querySelector('[data-turn="1"]').disabled=$t>=t-1,Df()}function ch(){Sn.style.setProperty("--rx",`${nn==="open"?4:wi.x}deg`),Sn.style.setProperty("--ry",`${nn==="open"?0:wi.y}deg`),Sn.style.setProperty("--foil",`${Math.round(62+wi.y*1.3+wi.x*.6)}%`)}var Lf=!1,uh=0;function Af(){nn==="row"&&(No("details"),Lf=!0,uh=setTimeout(ah,380))}function ah(){nn==="row"&&No("details"),nn="open",lt.dataset.view="open",lh.hidden=!1,ch(),Nf(),$t===0&&setTimeout(()=>il(1),260),lt.querySelector('[data-turn="1"]').focus({preventScroll:!0})}function Rg(){$t=0,tl.setAttribute("aria-pressed","false"),oh.classList.remove("hi-on"),Lo(),nn="details",lt.dataset.view="details",lh.hidden=!0,wi={x:-8,y:-24},ch(),Nf(),Lf&&(uh=setTimeout(()=>No("row"),420))}function il(i){let e=$t+i;e<0||e>Do.length-1||($t=e,Lo())}function nb(){let i=null;Sn.addEventListener("pointerdown",t=>{if(nn==="open"&&oh.classList.contains("hi-on")){sb(t);return}let n=Sn.getBoundingClientRect();i={pic:t.target.closest?.("figure img"),x:t.clientX,y:t.clientY,sx:wi.x,sy:wi.y,right:t.clientX>n.left+n.width/2,a:0,live:!1},Sn.setPointerCapture(t.pointerId)}),Sn.addEventListener("pointermove",t=>{if(rh){rb(t);return}if(!i)return;let n=t.clientX-i.x,s=t.clientY-i.y;if(nn==="details"){wi.y=i.sy+n*.5,wi.x=Math.max(-50,Math.min(50,i.sx-s*.3)),ch();return}let r=Rf();i.right&&$t<Do.length-1?(i.a=Math.max(-180,Math.min(0,n/(r*1.6)*180)),i.live=!0,Lo($t,i.a)):!i.right&&$t>0&&(i.a=Math.max(-180,Math.min(0,-180+n/(r*1.6)*180)),i.live=!0,Lo($t-1,i.a))});let e=()=>{if(rh){rh=!1;return}i&&(nn==="open"?i.live?(i.right&&i.a<-60?$t++:!i.right&&i.a>-120&&$t--,Lo()):i.pic?ib(i.pic):il(i.right?1:-1):nn==="details"&&Math.abs(wi.y-i.sy)<3&&Math.abs(wi.x-i.sx)<3&&ah(),i=null)};Sn.addEventListener("pointerup",e),Sn.addEventListener("pointercancel",e)}function ib(i){Vi.querySelector("img").src=i.src,Vi.querySelector("img").alt=i.alt,Vi.querySelector("span").textContent=i.alt,Vi.hidden=!1,Vi.focus({preventScroll:!0})}function wf(){Vi&&(Vi.hidden=!0)}var rh=!1,Ef=null;function Cg(i){let e=ni.getBoundingClientRect();return[(i.clientX-e.left)/e.width,(i.clientY-e.top)/e.height]}function sb(i){rh=!0,Sn.setPointerCapture(i.pointerId),Ef=[Cg(i)],nl.has($t)||nl.set($t,[]),nl.get($t).push(Ef)}function rb(i){Ef.push(Cg(i)),Df()}function Df(){if(!bi)return;bi.clearRect(0,0,ni.width,ni.height);let i=nl.get($t)||[];bi.globalCompositeOperation="multiply",bi.strokeStyle="rgba(255, 214, 10, 0.55)",bi.lineCap="round",bi.lineJoin="round",bi.lineWidth=ni.height*.03,i.forEach(e=>{bi.beginPath(),e.forEach(([t,n],s)=>s?bi.lineTo(t*ni.width,n*ni.height):bi.moveTo(t*ni.width,n*ni.height)),bi.stroke()})}function No(i){if(clearTimeout(uh),Lf=!1,i==="details"&&nn==="row"){tb();let e=Ss[qn];sh.querySelector(".lab").textContent=`${Pf(e)} \xB7 ${e.year}`,sh.querySelector("h2").textContent=e.title,sh.querySelector(".note").textContent=e.note,wi={x:-8,y:-24}}nn=i,lt.dataset.view=i,lh.hidden=i!=="open",ch(),Nf(),i==="row"&&(If(),Gi.focus({preventScroll:!0}))}function Nf(){lt.querySelector(".lib-back span").textContent=nn==="row"?"Back to the well":nn==="details"?"Back to the shelf":"Close the book",lt.querySelector(".lib-hint").textContent=nn==="row"?"Scroll, drag or use the arrow keys to look along the shelf. Click the front book to open it.":nn==="details"?"Click the book to open it, or drag to turn it over.":"Click a picture to see it full size. Drag a page or use the arrows to turn it."}function yg(){if(nn==="open"){Rg();return}if(nn==="details"){No("row");return}lt.close()}function Uf(i,{closed:e}={}){lt||Z1(),Tf=e||null;let t=Ms.find(s=>s.id===i);Ag(t?t.shelf:Io);let n=Ss.findIndex(s=>s.id===i);qn=n<0?0:n,nn="row",document.documentElement.classList.add("viewer-open"),lt.showModal(),No("row")}var Kt,rl,Pg,Ig,Lg,Dg,Ff,Of,dh,Hi=null,Xs=0,Bf=null,hh=null;function ob(){Kt=document.createElement("dialog"),Kt.className="viewer",Kt.setAttribute("aria-labelledby","viewer-title"),Kt.innerHTML=`
    <div class="viewer-head">
      <div><h2 id="viewer-title"></h2><p class="viewer-sub"></p></div>
      <button class="icon-btn viewer-close" type="button" aria-label="Close">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
    </div>
    <div class="viewer-tabs" role="group" aria-label="Projects"></div>
    <figure class="viewer-fig">
      <img alt="" decoding="async">
      <figcaption><p class="viewer-result"></p><span class="viewer-cap"></span><span class="viewer-count"></span></figcaption>
    </figure>
    <div class="viewer-nav">
      <button class="icon-btn viewer-prev" type="button" aria-label="Previous slide">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>
      </button>
      <button class="icon-btn viewer-next" type="button" aria-label="Next slide">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>
      </button>
    </div>`,document.body.appendChild(Kt),rl=Kt.querySelector("img"),Pg=Kt.querySelector(".viewer-cap"),Ig=Kt.querySelector(".viewer-count"),Lg=Kt.querySelector("h2"),Dg=Kt.querySelector(".viewer-sub"),Ff=Kt.querySelector(".viewer-result"),Of=Kt.querySelector(".viewer-prev"),dh=Kt.querySelector(".viewer-next");let i=Kt.querySelector(".viewer-tabs");zi.forEach(t=>{let n=document.createElement("button");n.type="button",n.textContent=t.name,n.dataset.id=t.id,n.addEventListener("click",()=>Ug(t.id,0)),i.appendChild(n)}),Kt.querySelector(".viewer-close").addEventListener("click",()=>Kt.close()),Of.addEventListener("click",()=>sl(-1)),dh.addEventListener("click",()=>sl(1)),Kt.addEventListener("click",t=>{t.target===Kt&&Kt.close()}),Kt.addEventListener("keydown",t=>{t.key==="ArrowRight"&&(t.preventDefault(),sl(1)),t.key==="ArrowLeft"&&(t.preventDefault(),sl(-1))});let e=null;rl.addEventListener("pointerdown",t=>{e=t.clientX}),rl.addEventListener("pointerup",t=>{if(e===null)return;let n=t.clientX-e;e=null,Math.abs(n)>40&&sl(n<0?1:-1)}),Kt.addEventListener("close",()=>{document.documentElement.classList.remove("viewer-open");let t=Bf;Bf=null,t&&t(),hh&&hh.focus&&hh.focus({preventScroll:!0})})}function Ng(){let i=Hi.slides[Xs];rl.src=i.src,rl.alt=i.alt||i.caption,Pg.textContent=i.caption,Ig.textContent=`${Xs+1} of ${Hi.slides.length}`,Of.disabled=Xs===0,dh.disabled=Xs===Hi.slides.length-1;let e=Hi.slides[Xs+1];if(e){let t=new Image;t.src=e.src}}function sl(i){let e=Xs+i;e<0||e>=Hi.slides.length||(Xs=e,Ng())}function Ug(i,e){Hi=zi.find(t=>t.id===i),Xs=Math.max(0,Math.min(e,Hi.slides.length-1)),Lg.textContent=Hi.name,Dg.textContent=Hi.module,Ff.textContent=Hi.result||"",Ff.hidden=!Hi.result,Kt.querySelectorAll(".viewer-tabs button").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.id===i))),Ng()}function fh(i,e=0,{closed:t}={}){Kt||ob(),zi.some(n=>n.id===i)&&(Ug(i,e),Bf=t||null,hh=document.activeElement,document.documentElement.classList.add("viewer-open"),Kt.showModal(),dh.focus({preventScroll:!0}))}var Og=.185,ab=12,lb=document.getElementById("project-list");for(let i of zi){let e=document.createElement("article");e.className="project",e.innerHTML=`
    <button class="project-media" type="button"><img loading="lazy"></button>
    <div>
      <h3></h3>
      <p class="module"></p>
      <p></p>
      <p class="project-result"></p>
      <button class="btn btn-line" type="button"></button>
    </div>`;let t=i.slides.length,n=t===1?"slide":`${t} slides`,[s,r,o,a]=e.querySelectorAll("h3, p");s.textContent=i.name,r.textContent=i.module,o.textContent=i.summary,a.textContent=i.result||"",a.hidden=!i.result,Object.assign(e.querySelector("img"),{src:i.slides[0].src,alt:i.slides[0].alt||i.slides[0].caption}),e.querySelector(".project-media").setAttribute("aria-label",`Open the ${n} of ${i.name}`),e.querySelector(".btn").textContent=`See the ${n}`,e.querySelectorAll("button").forEach(l=>l.addEventListener("click",()=>fh(i.id))),lb.appendChild(e)}var Fg=document.querySelector(".nav"),mh=document.getElementById("fall");function Bg(){if(document.documentElement.classList.contains("is3d")){Fg.classList.add("solid");return}let e=mh.offsetTop+mh.offsetHeight-innerHeight;Fg.classList.toggle("solid",document.documentElement.classList.contains("no3d")?scrollY>40:scrollY>e-10)}addEventListener("scroll",Bg,{passive:!0});Bg();var Ti=document.querySelector(".stage");document.querySelectorAll(".hero .mask").forEach((i,e)=>i.style.setProperty("--i",e));document.documentElement.classList.contains("no3d")||cb();function cb(){let l=Rt.degToRad(212),c=-Math.PI/2-.4,u=document.getElementById("well"),d=new Iu({canvas:u,antialias:!1,powerPreference:"high-performance"});d.outputColorSpace=Ut,d.toneMapping=Fa,d.toneMappingExposure=1.2,d.shadowMap.enabled=!0,d.shadowMap.type=pr;let h=Math.min(innerWidth,innerHeight)<600,f=matchMedia("(prefers-reduced-motion: reduce)").matches,p=h?256:512,_=new to;_.background=new De(329483),_.fog=new fa(395793,.05);let m=new Rn(55,1,.05,140);_.environment=db(d),_.environmentIntensity=.55,_.add(new Pa(4018293,1708555,.85));let g=66,M=Pm(p);M.map.repeat.set(12,19),M.surf.repeat.set(12,19);let A=new Ve(new mt(6.5+.06,6.5+.06,g,96,1,!0),new He({color:8225678,map:M.map,bumpMap:M.surf,bumpScale:1.5,roughnessMap:M.surf,roughness:1,side:mn}));A.position.y=-54+g/2-.5,A.receiveShadow=!0,_.add(A);function b(y,I,N){let K=document.createElement("canvas");K.width=y,K.height=I,N(K.getContext("2d"),y,I);let oe=new oi(K);return oe.colorSpace=Ut,oe}let E=new R(-1.45,-54,.8),S=new R(2.25,-54,.5),x={a0:-2.97,a1:-1.05,h:4.6},v=document.createElement("canvas");v.width=512,v.height=256;let L=new oi(v);L.colorSpace=Ut;let P={uStrip:{value:L},uGlow:{value:1},uPJ:{value:new ie(E.x,E.z)},uShelf:{value:new ie(S.x,S.z)}},D=Im(p);D.map.repeat.set(4,4),D.surf.repeat.set(4,4);let O=new He({color:7301732,map:D.map,bumpMap:D.surf,bumpScale:.3,roughnessMap:D.surf,roughness:1,metalness:0});O.onBeforeCompile=y=>{Object.assign(y.uniforms,P),y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vFl;`).replace("#include <project_vertex>",`#include <project_vertex>
vFl = (modelMatrix * vec4(transformed, 1.0)).xyz;`),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vFl; uniform sampler2D uStrip; uniform vec2 uPJ, uShelf; uniform float uGlow;`).replace("#include <map_fragment>",`#include <map_fragment>
        // light dies where the floor meets the wall
        diffuseColor.rgb *= mix(0.3, 1.0, smoothstep(${6.5.toFixed(2)}, ${(6.5-1.1).toFixed(2)}, length(vFl.xz)));
        // shadows are crisp at the feet of things and soften with distance from them
        float away = min(distance(vFl.xz, uPJ), distance(vFl.xz, uShelf) - 0.4);
        float penumbra = mix(0.5, 3.2, smoothstep(0.3, 2.2, away));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        // worn smooth around the projector and under the screens
        float worn = smoothstep(5.2, 1.2, distance(vFl.xz, uPJ + vec2(0.4, -1.8)));
        roughnessFactor = mix(roughnessFactor, roughnessFactor * 0.55, worn);`).replace("#include <lights_fragment_begin>",gt.lights_fragment_begin.replace("spotLightShadow.shadowRadius","spotLightShadow.shadowRadius * penumbra")).replace("#include <opaque_fragment>",`
        vec3 eye = normalize(vFl - cameraPosition);
        vec3 up = normalize(mix(vec3(0.0, 1.0, 0.0), inverseTransformDirection(normal, viewMatrix), 0.22));
        vec3 rr = reflect(eye, up);
        float fa = dot(rr.xz, rr.xz), fb = dot(vFl.xz, rr.xz), fc = dot(vFl.xz, vFl.xz) - ${(6.5*6.5).toFixed(2)};
        float ft = (-fb + sqrt(max(0.0, fb * fb - fa * fc))) / max(fa, 1e-5);
        vec3 hit = vFl + rr * ft;
        vec2 suv = vec2((atan(hit.z, hit.x) - (${x.a0.toFixed(3)})) / ${(x.a1-x.a0).toFixed(3)}, (hit.y - (${(-54).toFixed(1)})) / ${x.h.toFixed(1)});
        vec2 inS = smoothstep(vec2(0.0), vec2(0.04), suv) * smoothstep(vec2(1.0), vec2(0.96), suv);
        vec3 mirrored = textureLod(uStrip, suv, clamp(1.4 + roughnessFactor * 3.4 + ft * 0.16, 0.0, 6.0)).rgb;
        float fres = 0.04 + 0.96 * pow(1.0 - max(0.0, dot(-eye, up)), 5.0);
        outgoingLight += mirrored * (inS.x * inS.y * fres * uGlow * 1.15 * (1.0 - 0.8 * roughnessFactor));
        #include <opaque_fragment>`)};let F=new Ve(new On(6.5+.1,96),O);F.receiveShadow=!0,F.rotation.x=-Math.PI/2,F.position.y=-54,_.add(F);{let I=Math.PI/2-l+.13,N=new Ve(new mt(6.5-.02,6.5-.02,.16,96,1,!0,I,Math.PI*2-.13*2),new He({color:1316635,roughness:.5,metalness:.6,side:mn}));N.position.y=-54+.08,_.add(N)}let k=new dr(16758906,80,12,.5,1,1.6);k.position.set(E.x-2.5,-54+5.4,E.z-1.5),k.target.position.copy(E).add(new R(.35,.3,.2)),k.castShadow=!0,k.shadow.mapSize.set(h?1024:2048,h?1024:2048),k.shadow.camera.near=2,k.shadow.camera.far=13,k.shadow.bias=-4e-4,k.shadow.normalBias=.02,k.shadow.radius=4,k.shadow.autoUpdate=!1,k.shadow.needsUpdate=!0,_.add(k,k.target);let V=b(256,512,(y,I,N)=>{let K=y.createLinearGradient(0,0,0,N);K.addColorStop(0,"#0a1830"),K.addColorStop(.45,"#143c5c"),K.addColorStop(.8,"#1f6777"),K.addColorStop(1,"#123743"),y.fillStyle=K,y.fillRect(0,0,I,N),y.fillStyle="rgba(3,10,20,.42)",y.beginPath(),y.moveTo(0,0),y.lineTo(I*.36,N*.3),y.lineTo(I*.36,N*.72),y.lineTo(0,N),y.fill(),y.fillStyle="rgba(3,10,20,.28)",y.beginPath(),y.moveTo(I,0),y.lineTo(I*.68,N*.3),y.lineTo(I*.68,N*.72),y.lineTo(I,N),y.fill();let oe=y.createRadialGradient(I*.52,N*.46,0,I*.52,N*.46,N*.42);oe.addColorStop(0,"rgba(176,226,236,.75)"),oe.addColorStop(.35,"rgba(96,170,196,.32)"),oe.addColorStop(1,"rgba(60,130,160,0)"),y.fillStyle=oe,y.fillRect(0,0,I,N);let le=y.createLinearGradient(0,N*.72,0,N);le.addColorStop(0,"rgba(150,214,224,.38)"),le.addColorStop(1,"rgba(150,214,224,0)"),y.fillStyle=le,y.beginPath(),y.moveTo(I*.36,N*.72),y.lineTo(I*.68,N*.72),y.lineTo(I,N),y.lineTo(0,N),y.fill()}),X=new Vt,H=1.35,J=2.6,z=new Ve(new zt(H,J),Mm(H,J,{base:1788520,glow:8177368,lamp:16756838}));z.position.y=J/2,X.add(z);let Z=new He({color:2303788,roughness:.55,metalness:.5});Sm(X,H,J,Z);let fe=new Vt;{let{map:y,surf:I}=ku("Art gallery"),N=new He({map:y,bumpMap:I,bumpScale:1.6,roughnessMap:I,roughness:1,metalnessMap:I,metalness:.7,emissive:16767392,emissiveMap:y,emissiveIntensity:.55}),K=new He({color:9072704,roughness:.45,metalness:.9}),oe=new Ve(new pt(1.36,.255,.035),[K,K,K,K,N,K]);fe.add(oe);let le=new Ve(new mt(.035,.035,.8,20,1,!1,Math.PI,Math.PI),Z);le.rotation.z=Math.PI/2,le.position.set(0,.2,.14),fe.add(le);let Le=new Ve(new pt(.72,.012,.03),new Ot({color:new De(1.1,.72,.38)}));Le.position.set(0,.186,.14),fe.add(Le);for(let Se of[-.28,.28]){let Qe=new Ve(new pt(.014,.014,.15),Z);Qe.position.set(Se,.2,.07),fe.add(Qe)}fe.position.set(0,J+.43,.09),X.add(fe)}let be=new R(Math.cos(l),0,Math.sin(l));X.position.copy(be).multiplyScalar(6.5-.02).setY(-54),X.lookAt(0,-54,0),_.add(X),X.updateMatrixWorld(!0);let We=new dr(7320790,95,16,.42,.6,1.5);We.position.copy(be).multiplyScalar(6.5+3).setY(-54+4.3),We.target.position.copy(be).multiplyScalar(6.5-2.5).setY(-54),We.map=b(256,256,(y,I)=>{y.fillStyle="#000",y.fillRect(0,0,I,I),y.filter="blur(7px)",y.fillStyle="#fff",y.fillRect(I*.27,I*.1,I*.46,I*.84)}),_.add(We,We.target);let j=new fr(5216184,2.4,4.5,1.8);j.position.copy(be).multiplyScalar(6.5-.7).setY(-54+1.5),_.add(j);let ge=[],ne=Math.floor((54-1.6)/1.55);for(let y=0;y<ne;y++){let I=-52.38+y*1.55,N=y%2*.5;for(let K=0;K<16;K++){let oe=(K+N)/16*Math.PI*2;if(y<2){let le=Math.atan2(Math.sin(oe-l),Math.cos(oe-l));if(Math.abs(le)<.3)continue}ge.push({ring:y,a:oe,y:I})}}let ce=[];zi.forEach(y=>y.slides.forEach((I,N)=>ce.push({project:y.id,slide:N,src:I.src})));let ae=Yt(7),Pe=new Map,Xe=ge.filter(y=>y.ring<2).map(y=>({s:y,d:Math.abs(Math.atan2(Math.sin(y.a-c),Math.cos(y.a-c)))})).sort((y,I)=>y.d-I.d).map(y=>y.s),et=zi.map(y=>ce.filter(I=>I.project===y.id)),xt=[];for(let y=0;xt.length<ce.length;y++)et.forEach(I=>{I[y]&&xt.push(I[y])});let re=ge.filter(y=>y.ring>=3),we=ce.length>24?xt.slice(0,24):ce;for(let y=0;y<2;y++)we.forEach(I=>{for(let N=0;N<40;N++){let K=re[Math.floor(ae()*re.length)];if(Pe.has(K))continue;let oe=!1;for(let[le,Le]of Pe)if(Le.src===I.src&&Math.abs(le.y-K.y)<12){oe=!0;break}if(!oe){Pe.set(K,I);break}}});let xe=new Vt,Ue=(y,I,N=0)=>{let K=6.5-N;y.position.set(Math.cos(I.a)*K,I.y,Math.sin(I.a)*K),y.lookAt(0,I.y,0)},Re=new lo(new pt(1.9+.1,1.07+.1,.06),new He({color:724240,roughness:.42,metalness:.4}),ge.length);ge.forEach((y,I)=>{Ue(xe,y,.03),xe.updateMatrix(),Re.setMatrixAt(I,xe.matrix)}),_.add(Re);let st=[],qe=[[],[],[],[]],ft=y=>Math.atan2(Math.sin(y.a+Math.PI/2),Math.cos(y.a+Math.PI/2)),St=ge.filter(y=>y.ring===2).sort((y,I)=>Math.abs(ft(y))-Math.abs(ft(I))).slice(0,3).sort((y,I)=>ft(y)-ft(I));ge.forEach(y=>{if(!Pe.has(y)&&y.ring>=2){let I=Math.floor(ae()*4);St.includes(y)||qe[I].push(y)}}),qe.forEach((y,I)=>{let N=b(256,512,(oe,le,Le)=>vb(oe,le,Le,Yt(31+I)));N.wrapT=vi,N.repeat.set(1,.5),N.offset.y=I*.27,st.push(N);let K=new lo(new zt(1.9,1.07),Ka(N),y.length);y.forEach((oe,le)=>{Ue(xe,oe,.065),xe.updateMatrix(),K.setMatrixAt(le,xe.matrix)}),_.add(K)});let bt=15392714,G=9406066,sn=new De(.96,.92,.84),_t=new Qi,Pt=new Map,ye=[],Gt=new zt(1.9,1.07),Je=[];for(let[y,I]of Pe){if(!Pt.has(I.src)){let K=_t.load(I.src,()=>Me());K.colorSpace=Ut,K.anisotropy=Math.min(8,d.capabilities.getMaxAnisotropy()),Pt.set(I.src,K),ye.push(new Promise(oe=>{let le=new Image;le.onload=le.onerror=oe,le.src=I.src}))}let N=new Ve(Gt,Ka(Pt.get(I.src),bt));Ue(N,y,.065),N.userData=I,_.add(N),Je.push(N)}let tt=ig();St.forEach((y,I)=>{let N=new Ve(Gt,Ka(tt.textures[I]));Ue(N,y,.065),_.add(N)});let C=y=>{if(!Pt.has(y)){let I=_t.load(y,()=>Me());I.colorSpace=Ut,I.anisotropy=8,Pt.set(y,I)}return Pt.get(y)},w=Xe.map((y,I)=>{let N=new Ve(Gt,Ka(st[I%4],bt));return Ue(N,y,.065),N.userData={},N.base=N.position.clone(),N.pop=0,_.add(N),N}),W={corners:[0,1,2,3].map(()=>new R),glow:new R};function de(){let y=[];if(w.forEach(at=>{if(!at.userData.src)return;let Ct=new R(at.base.x,0,at.base.z).normalize(),Wt=new R(-Ct.z,0,Ct.x);for(let An of[-1,1])for(let pi of[-1,1])y.push(at.base.clone().addScaledVector(Wt,An*1.9*.54).add(new R(0,pi*1.07*.56,0)))}),!y.length)return;let I=E.clone().setY(-54+1.4),N=y.reduce((at,Ct)=>at.add(Ct.clone().sub(I).normalize()),new R).normalize(),K=new R().crossVectors(N,new R(0,1,0)).normalize(),oe=new R().crossVectors(K,N),le=9,Le=-9,Se=9,Qe=-9,$e=0;y.forEach(at=>{let Ct=at.clone().sub(I),Wt=Ct.dot(N),An=Ct.dot(K)/Wt,pi=Ct.dot(oe)/Wt;le=Math.min(le,An),Le=Math.max(Le,An),Se=Math.min(Se,pi),Qe=Math.max(Qe,pi),$e=Math.max($e,Wt)}),[[le,Qe],[Le,Qe],[Le,Se],[le,Se]].forEach(([at,Ct],Wt)=>W.corners[Wt].copy(I).addScaledVector(N,$e).addScaledVector(K,at*$e).addScaledVector(oe,Ct*$e));let Ge=y.reduce((at,Ct)=>at.add(Ct),new R).divideScalar(y.length);W.glow.set(Ge.x,0,Ge.z).setLength(6.5-2.1).setY(Ge.y)}function se(y){w.forEach((I,N)=>{let K=N<6?y[N]:null;I.material.map=K?C(K.src):st[N%4],I.userData=K||{}}),de(),Me()}function Me(){let y=v.getContext("2d"),I=v.width,N=v.height;y.fillStyle="#000",y.fillRect(0,0,I,N);let K=(oe,le,Le,Se,Qe)=>{let $e=Se/6.5/(x.a1-x.a0)*I,Ge=(le-x.a0)/(x.a1-x.a0)*I;y.drawImage(oe,Ge-$e/2,N-(Le+Qe/2)/x.h*N,$e,Qe/x.h*N)};K(V.image,l-Math.PI*2,J/2,H,J),w.forEach((oe,le)=>{let Le=oe.material.map.image;le<6&&oe.userData.src&&Le?.width&&K(Le,Math.atan2(oe.base.z,oe.base.x),oe.base.y- -54,1.9,1.07)}),L.needsUpdate=!0}se(xt);let pe=fb(E,p,_.environment);_.add(pe.group);let ee={corners:W.corners.map(y=>y.clone())},te=[0,1,2,3].map(()=>new R),Te=[[-1,1],[1,1],[1,-1],[-1,-1]],Fe=0,U=0,Q=new fr(15131872,2.4,2.8,1.6);Q.position.copy(E).add(new R(.7,1.5,1.3)),_.add(Q);let he=14,_e=new fr(16760704,he,8.5,1.6);_e.position.copy(W.glow),_.add(_e);let Ce=Dm(256),Ie=.4,Ye=pf({noise:Ce,color:16760184,power:Ie,falloff:3.4,core:6,mouth:.022,soft:[.8,.16],haze:.72,streaks:.6,steps:h?6:9,radius:6.5-.02,floorY:-54});_.add(Ye.mesh);let ue=pf({noise:Ce,color:6271180,power:.1,falloff:1.2,mouth:.02,soft:[.5,.45],haze:.8,streaks:.7,steps:h?4:5,radius:6.5-.05,floorY:-54});ue.set(We.position,[[-1,1],[1,1],[1,0],[-1,0]].map(([y,I])=>X.localToWorld(new R(y*H/2,I*J,0)).sub(We.position).multiplyScalar(1.75).add(We.position)),1.1),_.add(ue.mesh);let ct=Am(Ye,h?170:380,Yt(41),.013);ct.material.uniforms.uGain.value=1.4,_.add(ct);let ze=new ma(new oo({...Ro,fog:!1,color:new De(16760954).multiplyScalar(2.2),map:b(128,128,(y,I)=>{y.fillStyle="#000",y.fillRect(0,0,I,I);let N=y.createRadialGradient(I/2,I/2,0,I/2,I/2,I/2);N.addColorStop(0,"#fff"),N.addColorStop(.12,"#9a8a72"),N.addColorStop(.4,"#1d1710"),N.addColorStop(1,"#000"),y.fillStyle=N,y.fillRect(0,0,I,I)})}));ze.scale.setScalar(.62),_.add(ze);let me=new Vt,ht=vr(p),rn=new He({color:9273464,map:ht.map,bumpMap:ht.surf,bumpScale:1.4,roughnessMap:ht.surf,roughness:1,metalness:0}),Lt=1.7,bn=2.32,kn=.36,Ai=[.3,.95,1.6,2.28];{let y=Yt(17),I=[],N=(K,oe,le,Le,Se,Qe)=>{let $e=new pt(K,oe,le),Ge=$e.attributes.uv;[[le,oe],[le,oe],[K,le],[K,le],[K,oe],[K,oe]].forEach(([Ct,Wt],An)=>{let pi=y(),mi=y();for(let Xi=An*4;Xi<An*4+4;Xi++){let dt=Ge.getX(Xi)*Ct,xn=Ge.getY(Xi)*Wt;Ge.setXY(Xi,pi+(Wt>Ct?xn:dt)*.75,mi+(Wt>Ct?dt:xn)*1.1)}}),$e.translate(Le,Se,Qe),I.push($e)};N(.05,bn,kn,-Lt/2,bn/2,0),N(.05,bn,kn,Lt/2,bn/2,0),N(Lt,bn,.02,0,bn/2,-kn/2),N(Lt+.08,.13,kn+.04,0,.065,.005),N(Lt+.06,.02,kn+.03,0,.14,.005),N(Lt+.1,.035,kn+.06,0,bn+.012,.01),N(Lt+.07,.03,kn+.035,0,bn-.02,.006);for(let K of[-Lt/2,Lt/2])N(.07,bn-.18,.02,K,bn/2+.05,kn/2+.005);Ai.forEach(K=>N(Lt+.02,.04,kn,0,K,0)),me.add(new Ve(Gs(I),rn))}let bs=[],qs=Bu(256).surf;qs.repeat.set(1.5,5);let Ei=qs.clone();Ei.repeat.set(9,4);let Fo=Lm(128),Ys=new He({color:13616820,map:Fo,roughness:.95}),ol=new He({map:Nm(p),bumpMap:Ei,bumpScale:.8,roughnessMap:Ei,roughness:1,vertexColors:!0}),$s=[],Oo=[],En=Yt(99),ws=(y,I,N)=>{let K=new pt(y,I,N,6,1,1),oe=K.attributes.position,le=K.attributes.normal,Le=Math.min(.02,y*.2);for(let Se=0;Se<oe.count;Se++){if(oe.getZ(Se)<N/2-1e-4)continue;let Qe=oe.getX(Se)*2/y;if(oe.setZ(Se,N/2-Le*Qe*Qe),le.getZ(Se)>.5){let $e=4*Le*Qe/y,Ge=Math.hypot($e,1);le.setXYZ(Se,$e/Ge,0,1/Ge)}}return K},gh=(y,I)=>{let{start:N,count:K}=y.groups[I],oe=new It,le=y.index.array.slice(N,N+K);for(let Le of["position","normal","uv"]){let Se=y.attributes[Le],Qe=new Float32Array(K*Se.itemSize);le.forEach(($e,Ge)=>{for(let at=0;at<Se.itemSize;at++)Qe[Ge*Se.itemSize+at]=Se.array[$e*Se.itemSize+at]}),oe.setAttribute(Le,new it(Qe,Se.itemSize))}return oe},al=(y,I,N)=>{let K=ws(y,I,.25),oe=Math.floor(En()*zu),le=.6+En()*.5;for(let Le=0;Le<6;Le++){let Se=gh(K,Le),Qe=Le<2||Le===4;if(Qe){let $e=Se.attributes.uv;for(let Ge=0;Ge<$e.count;Ge++)$e.setX(Ge,(oe+(Le===4?.03+$e.getX(Ge)*.94:.4+$e.getX(Ge)*.2))/zu);Se.setAttribute("color",new it(new Float32Array($e.count*3).fill(le),3))}(Qe?$s:Oo).push(Se.applyMatrix4(N))}},Bo=(y,I,N,K,oe)=>{let le=N,Le=null;for(let Se of I){let Qe=Math.tan(Se.lean);if(Le){let Ct=Math.min(Le.h,Se.h),Wt=Math.tan(Le.lean);le=Math.max(le,le+Ct*(Qe-Wt))}if(le+Se.t+Math.max(0,-Qe*Se.h)>K)break;let $e=Math.cos(Se.lean),Ge=Math.sin(Se.lean),at=new R(le+Se.t/2*$e-Se.h/2*Ge,Ai[y]+.021+Se.h/2*$e+Se.t/2*Math.abs(Ge),Se.z);oe(Se,at,new Kn(0,Se.turn,Se.lean)),le+=Se.t/$e+.003,Le=Se}return le},xh=new Et,_h=new R(1,1,1),ko=(y,I,N)=>al(y.t,y.h,xh.compose(I,new on().setFromEuler(N),_h)),Ts=y=>({h:.33+En()*.2,t:.032+En()*.05,lean:y,turn:(En()-.5)*.06,z:.005+En()*.03}),T=(y,I)=>{let N=[Ts(I),Ts(I)];for(;N.length<y;){let K=En()<.45?.012*(En()-.5):(En()-.35)*.2;for(let oe=1+Math.floor(En()*4);oe>0&&N.length<y;oe--)N.push(Ts(K+(En()-.5)*.015))}return N},B=(y,I)=>{let{map:N,surf:K}=ku(y),oe=new He({map:N,bumpMap:K,bumpScale:1.6,roughnessMap:K,roughness:1,metalnessMap:K,metalness:.7,emissive:16769712,emissiveMap:N,emissiveIntensity:.34}),le=new He({color:7166002,roughness:.45,metalness:.9}),Le=new Ve(new pt(.5,.094,.01),[le,le,le,le,oe,le]);Le.position.set(0,I,kn/2+.02),me.add(Le)};B("Experiences",Ai[3]-.062),B("Projects",Ai[1]-.062);let $=[.012,.05,.044,-.01,-.012,.035,.04,.01],q=[],Y=null,Ae=Math.ceil(Ms.length/2),Oe=Lt-.07;[2,1].forEach((y,I)=>{let N=Ms.slice(I*Ae,(I+1)*Ae).map((Se,Qe)=>{let $e=I*Ae+Qe;return{b:Se,h:.42+$e*37%7*.016,t:.084+$e*13%4*.012,lean:$[$e%$.length],turn:($e*29%5-2)*.012,z:.018+$e*17%4*.007}}),K=N.reduce((Se,Qe)=>Se+Qe.t+.012,0),oe=I===1&&K<Oe-.54?.54:0,le=I===0&&K<Oe-.36?.36:0;if(K>Oe-.06){let Se=(Oe-.06-N.length*.005)/N.reduce((Qe,$e)=>Qe+$e.t,0);N.forEach(Qe=>{Qe.t*=Se,Qe.lean=.012})}let Le=Bo(y,[...N,...T(30,N.at(-1)?.lean??.02)],-Lt/2+.035,Lt/2-.035-oe-le,(Se,Qe,$e)=>{if(!Se.b){ko(Se,Qe,$e);return}let Ge={bumpMap:qs,bumpScale:.7,roughnessMap:qs,roughness:.95},at=new He({map:ub(Se.b),...Ge}),Ct=new He({map:hb(Se.b),...Ge}),Wt=new He({color:new De(Se.b.color).multiplyScalar(.6),...Ge}),An=new Ve(ws(Se.t,Se.h,.28),[Ct,Wt,Ys,Ys,at,Ys]);An.position.copy(Qe),An.rotation.copy($e),An.userData={book:Se.b.id,slot:Qe.clone(),rot:$e.clone(),pop:0},me.add(An),bs.push(An)});if(le&&q.push([vf(),Le+.01,Ai[y]+.021,.03],[Qm(),Math.max(Le+.17,Lt/2-.2),Ai[y]+.021,.02]),oe){q.push([vf(),Le+.01,Ai[y]+.021,0]);let Se=Ai[y]+.021,Qe=Math.min(Lt/2-.25,Le+.3);for(let $e=0;$e<4;$e++){let Ge=Ts(0);Ge.h=.36+En()*.06,ko(Ge,new R(Qe+(En()-.5)*.03,Se+Ge.t/2,Ge.z),new Kn(0,(En()-.5)*.12,Math.PI/2,"YXZ")),Se+=Ge.t+.001}Y={x:Qe,y:Se}}});let Ee=zi.slice(0,ab);Ee.length<=3&&Bo(0,Array.from({length:7},(y,I)=>Ts(-.02-.012*I)),Lt/2-.4,Lt/2-.03,ko),me.add(new Ve(Gs($s),ol),new Ve(Gs(Oo),Ys)),me.position.copy(S),me.rotation.y=-1.05,_.add(me),me.traverse(y=>{y.isMesh&&(y.castShadow=!0,y.receiveShadow=!0)});{let y=qt(256,128,(N,K,oe)=>{N.filter="blur(13px)",N.fillStyle="rgba(0,0,0,.95)",N.fillRect(K*.12,oe*.26,K*.76,oe*.48)}),I=new Ve(new zt(Lt*1.34,kn*2.5),new Ot({map:y,transparent:!0,depthWrite:!1}));I.rotation.x=-Math.PI/2,I.position.y=.006,I.renderOrder=-1,me.add(I)}me.updateMatrixWorld(!0);let ve=new dr(16758902,26,7,.56,.9,1.5);ve.position.copy(me.position).add(new R(-1.9,3.3,1.5)),ve.target.position.copy(me.position).setY(-54+1.05),ve.castShadow=!0,ve.shadow.mapSize.set(1024,1024),ve.shadow.bias=-5e-4,ve.shadow.normalBias=.012,ve.shadow.radius=3,ve.shadow.autoUpdate=!1,ve.shadow.needsUpdate=!0,_.add(ve,ve.target);let Ze=[],je=(y,I,N,K)=>{let oe=new Ve(new pt(...I));oe.position.set(...N),oe.visible=!1,oe.userData.toy=K,y.add(oe),Ze.push(oe)},yt=(y,I,N,K,oe=1,le=0,Le=.8)=>{if(y.position.set(I,-54,N),y.rotation.y=K,y.scale.setScalar(oe),_.add(y),!le)return;let Se=new Ve(new zt(le,le),new Ot({map:ja([[.5,.5,.5,Le],[.5,.5,.3,Le]]),transparent:!0,depthWrite:!1}));Se.rotation.x=-Math.PI/2,Se.position.set(I,-54+.007,N),Se.renderOrder=-1,_.add(Se)},Be=km({pose:"lying",tail:"hanging"});Be.group.position.set(.4,bn+.031,.075),Be.group.scale.setScalar(1.3),me.add(Be.group),je(me,[.68,.32,.3],[.4,bn+.17,.08],()=>Be.pet(performance.now()));let ut=zm(),Zt=ut.ball.rotation.y;ut.group.position.set(-.56,bn+.03,.02),ut.group.rotation.y=.55,ut.group.scale.setScalar(1.1),me.add(ut.group);let Dt=-1e9;if(je(me,[.3,.4,.3],[-.56,bn+.23,.02],()=>{performance.now()-Dt>3e3&&(Dt=performance.now())}),Y){let y=Gm();y.position.set(Y.x,Y.y,.03),y.rotation.y=.1,me.add(y)}yt(Xm(1.15),.3,-.45,0);let Nt=Vm(["Singapore","Da Nang"]),un=Hm();un.position.set(.05,.945,-.02),un.rotation.set(.05,.4,-.06),Nt.add(un),yt(Nt,1.6,-3.1,-.3,.95,1.4);let ke=Wm();yt(ke.group,Math.cos(l-.2)*(6.5-.75),Math.sin(l-.2)*(6.5-.75),.6,.95,.9),q.push([jm(),-.2,bn+.031,.02]),q.forEach(([y,I,N,K])=>{y.position.set(I,N,K),me.add(y)});let wn=(y,I,N,K)=>(y.position.set(I,-54,N),y.rotation.y=K,_.add(y),y),wt=(y,I,N,K)=>(y.position.set(Math.cos(I)*(6.5-K),-54+N,Math.sin(I)*(6.5-K)),y.lookAt(0,-54+N,0),_.add(y),y);wn(qm(),-2.52,.3,2.4),wn(Km(),-3.2,-1.15,.4);let hi=Rt.degToRad(223.5),Tn=.94;wt($m(4.6),hi,.36,.01);let Zs=Ym({in:[[-2.7,1.85],[-3.35,1.2],[-3.2,.5]],out:[[-3.45,-.5],[-3.75,-1.7],[-4.2,-2.8],[-4.4,-3.8]]},[-3.2,0],[Math.cos(hi)*6.5,.36,Math.sin(hi)*6.5]);Zs.position.y=-54,_.add(Zs);let Ri=Zm(6.5-.03,hi,Rt.degToRad(312));Ri.position.y=-54+Tn,_.add(Ri),wt(_f("img/map-sea.webp",.42,.56),Rt.degToRad(228),1.82,.015),wt(_f("img/map-world.webp",.72,.414),Rt.degToRad(234.3),1.82,.02);let Wi=y=>/vietnam|batam|asean|maritime|logistics/i.test(y.title)?0:1,Tt=Jm(Ms.filter(y=>y.photos?.length).sort((y,I)=>Wi(y)-Wi(I)).slice(0,5).map(y=>y.photos[0].src));wt(Tt.group,Rt.degToRad(279.6),.6,.045);function hn(y){let I=(y-Dt)/4200;I<1.1&&(ut.ball.rotation.y=Zt+(f?0:Math.PI*6*(1-Math.pow(1-Math.min(1,I),3)))),f||(Be.step(y),ke.step(y))}let dn=null;function Bt(y){if(Es.off(),dn)return;_.attach(y);let I={pos:y.position.clone(),quat:y.quaternion.clone()},N={pos:m.position.clone().add(new R(0,-.05,-1.1).applyQuaternion(m.quaternion)),quat:m.quaternion.clone().multiply(new on().setFromAxisAngle(new R(0,1,0),-Math.PI/2))};dn={m:y,from:I,to:N,t0:performance.now(),dur:f?1:700,back:!1}}function an(y){if(bs.forEach(oe=>{if(dn?.m===oe||oe.parent!==me)return;let le=Ln===oe?1:0;Math.abs(le-oe.userData.pop)<.002||(oe.userData.pop+=(le-oe.userData.pop)*(1-Math.exp(-.016/.08)),ve.shadow.needsUpdate=!0,oe.position.z=oe.userData.slot.z+.12*oe.userData.pop)}),!dn)return;ve.shadow.needsUpdate=!0;let I=dn,N=Math.min(1,(performance.now()-I.t0)/I.dur),K=I.back?Uo(N):1-Math.pow(1-N,3);I.m.position.lerpVectors(I.from.pos,I.to.pos,K),I.m.quaternion.slerpQuaternions(I.from.quat,I.to.quat,K),!(N<1)&&(dn=null,I.back?(me.attach(I.m),I.m.position.copy(I.m.userData.slot),I.m.rotation.copy(I.m.userData.rot),I.m.userData.pop=1):Uf(I.m.userData.book,{closed:()=>{dn={m:I.m,from:I.to,to:I.from,t0:performance.now(),dur:f?1:550,back:!0}}}))}document.querySelector("[data-shelf]").addEventListener("click",()=>{Es.off(),Uf(null)});let Yn=Math.min(.4,1.14/Math.max(1,Ee.length-1)),ll=Yn>.37?0:Math.asin(Math.min(.97,.105/Yn))+.06,di=Ee.map((y,I)=>{let N=xb(y.color,y.reel,pe.steel,_.environment),K=new R(-Lt/2+.3+I*Yn,Ai[0]+.02+.194,.09).applyMatrix4(me.matrixWorld);return N.position.copy(K),Object.assign(N.userData,{project:y.id,home:K,homeQ:null}),_.add(N),N}),zg=[.42,.36,.3];di.forEach((y,I)=>{y.quaternion.copy(me.quaternion),y.rotateY(Math.max(zg[I]??.3,ll)),y.rotateX(-.08),y.userData.homeQ=y.quaternion.clone()});let In=null,Sr=null,zo=document.querySelector(".landing-hint"),Gg=document.querySelectorAll("[data-project]"),fi=pe.reels[0],vh=new on().setFromAxisAngle(new R(0,1,0),Math.PI/2),Gf=1.12,Vf=.32,Go=new R(0,0,1).transformDirection(me.matrixWorld),Vo=new R(0,1,0),br=new Vt;for(;fi.children.length;)br.add(fi.children[0]);fi.add(br);let yh=y=>y.set(-1,0,0).transformDirection(fi.matrixWorld),Mh=y=>fi.getWorldQuaternion(y).multiply(vh),Vg=pe.glass.material.color.clone(),zn={motor:1,lamp:1,bump:0},Hg=pe.head.position.y,cl=y=>y*y*y*(y*(6*y-15)+10),Ho=y=>Math.min(1,Math.max(0,y)),Hf=new R,Wf=new R,Wo=new R,Js=new on,Xo=new R,ul=new on,Sh=new R(0,0,1);function hl(y,{goal:I,size:N,leave:K,arrive:oe,dur:le,delay:Le=0,roll:Se=0}){y.parent!==_&&_.attach(y),y.userData.fly={p0:y.position.clone(),q0:y.quaternion.clone(),s0:y.scale.x,goal:I,size:N,leave:K,arrive:oe,roll:Se,t0:performance.now()+Le,dur:f?1:le}}function Xf(y,I){let N=y.userData.fly,K=Ho((I-N.t0)/N.dur),oe=cl(K),le=1-oe;return N.goal(Wo,Js),Hf.copy(N.p0).add(N.leave),Wf.copy(Wo).add(N.arrive),y.position.set(0,0,0).addScaledVector(N.p0,le*le*le).addScaledVector(Hf,3*le*le*oe).addScaledVector(Wf,3*le*oe*oe).addScaledVector(Wo,oe*oe*oe),y.quaternion.slerpQuaternions(N.q0,Js,cl(Ho(K*1.15))),N.roll&&y.quaternion.multiply(ul.setFromAxisAngle(Sh,N.roll*Math.PI*2*oe)),y.scale.setScalar(N.s0+(N.size-N.s0)*oe),K===1&&(y.userData.fly=null),K===1}let qf=y=>(I,N)=>{I.copy(y.userData.home),N.copy(y.userData.homeQ)},bh=()=>Go.clone().multiplyScalar(.5).addScaledVector(Vo,.12);function dl(y){if(Sr||In===y)return;Es.off(),pe.group.updateMatrixWorld(!0);let I=yh(new R),N=I.clone().multiplyScalar(.55);hl(br,{goal:(le,Le)=>{le.copy(y.userData.home),Le.copy(y.userData.homeQ).multiply(ul.copy(vh).invert())},size:Og/.2,dur:1150,delay:In?0:60,leave:In?Go.clone().multiplyScalar(.4):N.clone().addScaledVector(Vo,-.1),arrive:bh()}),In&&(In.userData.tail.visible=!0,hl(In,{goal:qf(In),size:1,dur:1150,leave:N.clone().addScaledVector(Vo,-.05),arrive:bh(),roll:1}),In=null),pe.leader.visible=!1,fi.getWorldPosition(Wo);let K=Ho(y.position.distanceTo(Wo)/3),oe=y.position.distanceTo(y.userData.home)<.3;hl(y,{goal:(le,Le)=>{fi.getWorldPosition(le).addScaledVector(yh(Xo),Vf),Mh(Le)},size:Gf*pe.group.scale.x,dur:520+680*K,leave:oe?Go.clone().multiplyScalar(.7).addScaledVector(Vo,.45):new R(0,.12,0),arrive:I.clone().multiplyScalar(.35).addScaledVector(Vo,.4*K),roll:oe?-1:0}),Sr={tape:y,stage:"fly",t0:0},zo.textContent="Loading the reel\u2026",zo.classList.add("status")}function Wg(y){hl(y,{goal:qf(y),size:1,dur:800,leave:new R(0,.1,0),arrive:bh()})}let Yf=0;function Xg(y){let I=Math.min(.05,(y-Yf)/1e3);Yf=y;let N=Sr;br.userData.fly&&Xf(br,y),di.forEach(Ge=>{if(Ge.userData.fly){Xf(Ge,y)&&N?.tape===Ge&&(N.stage="seat",N.t0=y);return}if(Ge===In||N?.tape===Ge)return;if(ln?.tape===Ge){ln.moved&&qg(Ge,I);return}let at=Ge.userData,Ct=Ln===Ge?1:0;at.out=(at.out||0)+(Ct-(at.out||0))*(1-Math.exp(-I/.11)),Math.abs(at.out-Ct)<.001&&(at.out=Ct),Ge.position.copy(at.home).addScaledVector(Go,.11*at.out),Ge.quaternion.copy(at.homeQ).multiply(ul.setFromAxisAngle(Sh,-.22*at.out))});let K=!!N;zn.motor+=((K?0:1)-zn.motor)*(1-Math.exp(-I/(K?.16:.5))),zn.lamp+=((K?.12:1)-zn.lamp)*(1-Math.exp(-I/(K?.2:.28))),zn.bump=Math.max(0,zn.bump-I);let oe=.45-zn.bump;if(pe.head.position.y=Hg-(zn.bump>0?.012*Math.exp(-oe*11)*Math.cos(oe*46):0),!N||N.stage==="fly")return;let le=zi.find(Ge=>Ge.id===N.tape.userData.project);if(N.stage==="seat"){let Ge=f?1:Ho((y-N.t0-70)/260),at=Ge*Ge*(2.2-1.2*Ge);if(fi.getWorldPosition(N.tape.position).addScaledVector(yh(Xo),Vf*(1-at)),Mh(N.tape.quaternion),Ge<1)return;fi.attach(N.tape),N.tape.position.set(0,0,0),N.tape.quaternion.copy(vh),N.tape.scale.setScalar(Gf),N.tape.userData.tail.visible=!1,f||(zn.bump=.45);let Ct=pe.leader;Ct.material.color.set(le.color),Ct.geometry.setDrawRange(0,0),Ct.visible=!0,N.stage="thread",N.t0=y;return}let Le=f?1:Ho((y-N.t0-120)/420),Se=cl(Le),Qe=pe.leader.geometry,$e=Qe.index.count;Qe.setDrawRange(0,Math.floor($e*Se/36)*36),fi.rotation.x-=(Se-(N.paid||0))*2.1,N.paid=Se,!(Le<1)&&(Sr=null,In=N.tape,se(le.slides.map((Ge,at)=>({project:le.id,slide:at,src:Ge.src}))),f||(Fe=.28),zo.classList.add("status"),zo.textContent=`Now playing: ${le.name}. Click a screen to read it.`,Gg.forEach(Ge=>Ge.setAttribute("aria-pressed",String(Ge.dataset.project===le.id))))}function qg(y,I){let N=1-Math.exp(-I/.055);Xo.copy(ln.at).sub(y.position),y.position.addScaledVector(Xo,N),ln.near=(ln.near||0)+(($f(ln.at)<220?1:0)-(ln.near||0))*(1-Math.exp(-I/.13)),Mh(Js),Js.slerpQuaternions(y.userData.homeQ,Js,cl(ln.near)*.85),Js.multiply(ul.setFromAxisAngle(Sh,Rt.clamp(-Xo.dot(Go)*.8,-.5,.5))),y.quaternion.slerp(Js,1-Math.exp(-I/.09))}function $f(y){let I=fi.getWorldPosition(new R).project(m),N=y.clone().project(m);return Math.hypot((I.x-N.x)*innerWidth/2,(I.y-N.y)*innerHeight/2)}let Yg=new Ot({color:9064984});for(let y=2;y<ne;y+=4){let I=new Ve(new en(6.47,.014,4,120),Yg);I.rotation.x=Math.PI/2,I.position.y=-54+1.62+y*1.55+1.55/2,_.add(I)}let $g=-1.2,Zf=-54+1.72,Zg=Math.PI*3,fl=()=>innerWidth<innerHeight;function Jg(y,I){let N=Rt.smoothstep(y,0,.84),K=Rt.smoothstep(y,.78,1),oe=Math.PI/2+Zg*(1-Uo(N)),le=Rt.lerp(2.1,fl()?6:4.3,N),Le=Rt.lerp($g,Zf+1.4,_b(N))-1.05*K,Se=Rt.lerp(Rt.lerp(-1.05,-.42,N),fl()?-.16:-.09,K),Qe=fl()?0:-.04*K,$e=oe+Math.PI+Qe;return I.pos.set(Math.cos(oe)*le,Le,Math.sin(oe)*le),I.dir.set(Math.cos($e)*Math.cos(Se),Math.sin(Se),Math.sin($e)*Math.cos(Se)),I.roll=Math.sin(N*Math.PI)*.16*(1-K),I.fov=fl()?Rt.lerp(68,88,K):55,I}let $n={pos:new R,dir:new R,roll:0},Gn=0,Zn=-1,qo=0,Jn=null,Kg=new R(0,0,-1),Jf=new on,pl={x:0,y:0},wr={x:0,y:0};f||addEventListener("pointermove",y=>{y.pointerType==="mouse"&&(pl.x=y.clientX/innerWidth*2-1,pl.y=y.clientY/innerHeight*2-1)},{passive:!0});let Kf=new R,jf=new R;function jg(y){let I=Rt.smoothstep(Zn,.94,1)*(Jn?0:1);if(!ln&&!Dn&&!dn){let N=1-Math.exp(-y/.45);wr.x+=(pl.x*I-wr.x)*N,wr.y+=(pl.y*I-wr.y)*N}Kf.set(-$n.dir.z,0,$n.dir.x).normalize(),m.position.copy($n.pos).addScaledVector(Kf,wr.x*.16),m.position.y-=wr.y*.07,jf.copy($n.pos).addScaledVector($n.dir,7),m.lookAt(jf),Jf.setFromAxisAngle(Kg,$n.roll),m.quaternion.multiply(Jf)}let Tr=null,Qg=4600;function wh(){Tr||Gn>0||(Tr={t0:performance.now()},document.documentElement.classList.add("falling"))}let Th=!1;async function Ah(){Th||Tr||Gn>0||(Th=!0,await fg(),Th=!1,wh())}let Ks=null,Qf=2400;function ep(){Ks||Jn||Gn===0||(Tr=null,Ks={t0:performance.now(),from:Gn},f&&(Ks.t0-=Qf,Zn=0))}document.querySelector("[data-rise]").addEventListener("click",ep),document.querySelector(".brand").addEventListener("click",ep);function ml(){if(Ks){let y=Math.min(1,(performance.now()-Ks.t0)/Qf);Gn=Ks.from*(1-Uo(y)),y===1&&(Ks=null,Gn=0,document.documentElement.classList.remove("falling"))}Tr&&(Gn=Math.min(1,(performance.now()-Tr.t0)/Qg))}document.querySelector("[data-start]")?.addEventListener("click",Ah),u.addEventListener("click",()=>{Gn===0&&Ah()}),addEventListener("wheel",y=>{Gn===0&&scrollY<4&&y.deltaY>0&&(y.preventDefault(),wh())},{passive:!1}),addEventListener("keydown",y=>{Gn===0&&scrollY<4&&["ArrowDown","PageDown"," "].includes(y.key)&&y.target===document.body&&(y.preventDefault(),wh())});let gl=null;addEventListener("touchstart",y=>{gl=y.touches[0].clientY},{passive:!0}),addEventListener("touchmove",y=>{Gn===0&&scrollY<4&&gl!=null&&gl-y.touches[0].clientY>30&&(Ah(),gl=null)},{passive:!0});let Ar=Rm(d,_,m,{small:h,onLevel(y){Ye.material.defines.STEPS=y===0&&!h?9:y<2?6:4,Ye.material.needsUpdate=!0},onResize(y,I,N){m.aspect=y/I,m.fov=y<I?68:55,m.updateProjectionMatrix(),ct.material.uniforms.uPx.value=N/2/Math.tan(Rt.degToRad(m.fov/2))}});function ex(){Ti.clientWidth&&(Ar.resize(Ti.clientWidth,Ti.clientHeight),ml())}addEventListener("resize",ex),Ar.start(Ti.clientWidth||innerWidth,Ti.clientHeight||innerHeight),ml();let Eh=document.querySelector(".hero"),As=document.querySelector(".landing"),js=document.querySelector(".pull-pill"),Rh=!1,Es=(()=>{let y=document.querySelector(".guide"),I=document.querySelector("[data-guide]"),[N,K,oe,le]=y.querySelectorAll(".guide-path > path"),Le=y.querySelector(".g-reel"),Se=[...y.querySelectorAll("p")],Qe=matchMedia("(hover: none)").matches;Qe&&(zo.textContent="Tap a film to play it, or tap any lit screen."),Qe&&Se.forEach(Jt=>{Jt.firstChild.textContent=Jt.firstChild.textContent.replace(/^(Click|Drag)/,"Tap"),Jt.dataset.at==="reel"&&(Jt.lastChild.textContent=" to play that project")});let $e=!1,Ge=!1,at=0,Ct=0;try{Ge=!!localStorage.getItem("guide")}catch{}let Wt=Jt=>{Jt!==$e&&($e=Jt,Jt?at=performance.now():clearTimeout(Ct),y.classList.toggle("on",Jt),As.classList.toggle("guided",Jt),I.classList.toggle("open",Jt),I.lastElementChild.textContent=Jt?"Hide instructions":"Show instructions",!Jt&&Rh&&(I.classList.remove("pulse"),I.offsetWidth,I.classList.add("pulse")))};I.addEventListener("click",()=>{clearTimeout(Ct),Wt(!$e)});let An=w.slice(0,6).reduce((Jt,er,Yo)=>er.base.y<w[Jt].base.y-.1||Math.abs(er.base.y-w[Jt].base.y)<.1&&Math.abs(er.base.x+.4)<Math.abs(w[Jt].base.x+.4)?Yo:Jt,0),pi=new R,mi=Jt=>(pi.copy(Jt).project(m),[(pi.x*.5+.5)*Ti.clientWidth,(.5-pi.y*.5)*Ti.clientHeight]),Xi=new R,dt=X.localToWorld(new R(0,J*.5,0)),xn=new R;return{off(){Wt(!1)},arrive(){if(!Ge){Ge=!0;try{localStorage.setItem("guide","1")}catch{}Wt(!0),Ct=setTimeout(()=>Wt(!1),8e3)}},leave(){Wt(!1)},step(Jt){if(!$e)return;let er=Ti.clientWidth,Yo=er>820||el.matches,Ml=mi(di[0]?.userData.home??S),Sl=mi(fi.getWorldPosition(xn)),ox={reel:[(Ml[0]+Sl[0])/2,Math.max(Ml[1],Sl[1])-26],screen:mi(pi.copy(w[An].base).setY(w[An].base.y-.6634)),book:mi((bs[5]??bs.at(-1)??me).getWorldPosition(Xi)),door:mi(dt)};if(Se.forEach(Rs=>{let[Fh,lx]=ox[Rs.dataset.at],hp=Fh>60&&Fh<er-40&&(Yo||Rs.dataset.at==="screen");if(Rs.hidden=!hp,hp){let dp=Rs.offsetWidth/2+12;Rs.style.transform=`translate(${Rt.clamp(Fh,dp,er-dp)}px, ${lx}px) translate(-50%, 0)`}}),y.classList.toggle("narrow",!Yo),!Yo)return;let Lh=[Ml[0]-46,Ml[1]-6],Dh=[Sl[0]+74,Sl[1]+20],ax=`M${Lh} C${Lh[0]-210},${Lh[1]-120} ${Dh[0]+250},${Dh[1]+70} ${Dh}`;[N,K,oe].forEach(Rs=>Rs.setAttribute("d",ax));let Nh=N.getTotalLength(),bl=N.getPointAtLength(Nh),lp=N.getPointAtLength(Nh-12);le.setAttribute("transform",`translate(${bl.x} ${bl.y}) rotate(${Rt.radToDeg(Math.atan2(bl.y-lp.y,bl.x-lp.x))})`);let Uh=f?.5:(Jt-at)/3400%1,cp=Uo(Math.min(1,Uh/.72)),up=N.getPointAtLength(Nh*cp);Le.setAttribute("transform",`translate(${up.x} ${up.y}) rotate(${-cp*540})`),Le.style.opacity=f?1:Math.min(1,Uh*9,(1-Uh)*7)}}})();function tx(y){let I=1-Rt.smoothstep(y,.02,.12);Eh.style.opacity=I,Eh.style.transform=`translateY(${(1-I)*-30}px)`,Eh.style.visibility=I<.01?"hidden":"";let N=y>.95;N!==Rh&&(Rh=N,As.classList.toggle("on",N),N&&!As.dataset.seen&&(As.dataset.seen="1",Tt.fill()),N?Es.arrive():Es.leave(),As.setAttribute("aria-hidden",String(!N)),As.querySelectorAll("a,button").forEach(K=>N?K.removeAttribute("tabindex"):K.setAttribute("tabindex","-1")))}As.querySelectorAll("a,button").forEach(y=>y.setAttribute("tabindex","-1")),As.querySelectorAll("[data-project]").forEach(y=>y.addEventListener("click",()=>{let I=di.find(N=>N.userData.project===y.dataset.project);!I||In===I?fh(y.dataset.project):dl(I)}));let tp=y=>{for(;y;){if(di.includes(y))return y;y=y.parent}return null},xl=new Ua,_l=new ie,Ln=null,Dn=null,Qs=null;function nx(y,I,N){let K=null,oe=26;return di.forEach(le=>{let Le=le.getWorldPosition(new R).project(m),Se=Math.hypot((Le.x*.5+.5)*N.width-y,(.5-Le.y*.5)*N.height-I);Se<oe&&(oe=Se,K=le)}),K}function Ch(y,I,N=!1){let K=u.getBoundingClientRect();_l.set((y-K.left)/K.width*2-1,-((I-K.top)/K.height)*2+1),xl.setFromCamera(_l,m);let le=xl.intersectObjects([...Je,...w,z,fe.children[0],...di,...bs,...Ze],!0).find(Le=>Le.distance<16&&(Le.object===z||Le.object===fe.children[0]||Le.object.userData.src||Le.object.userData.book||Le.object.userData.toy||tp(Le.object)));return le?le.object===fe.children[0]?z:tp(le.object)||le.object:N?nx(y-K.left,I-K.top,K):null}let ln=null,np=new ri,ip=new R;u.addEventListener("pointermove",y=>{if(ln){if(!ln.moved&&Math.hypot(y.clientX-ln.x,y.clientY-ln.y)>6&&(ln.moved=!0),ln.moved){let I=u.getBoundingClientRect();_l.set((y.clientX-I.left)/I.width*2-1,-((y.clientY-I.top)/I.height)*2+1),xl.setFromCamera(_l,m),xl.ray.intersectPlane(np,ip)&&ln.at.copy(ip)}return}Dn||Jn||(Ln=Ch(y.clientX,y.clientY),u.style.cursor=Ln?di.includes(Ln)?"grab":"pointer":"",js.classList.toggle("on",!!Ln&&!Ln.userData.toy&&y.pointerType==="mouse"),js.textContent=Ln===z?"Enter the art hallway":di.includes(Ln)?`Drag onto the projector: ${zi.find(I=>I.id===Ln.userData.project).name}`:Ln?.userData.book?`Open: ${Ms.find(I=>I.id===Ln.userData.book).title}`:"Open this slide",js.style.left=y.clientX+"px",js.style.top=y.clientY+"px")}),u.addEventListener("pointerleave",()=>{js.classList.remove("on"),Ln=null}),u.addEventListener("pointerdown",y=>{if(Qs={x:y.clientX,y:y.clientY},Dn||Jn||Sr)return;let I=Ch(y.clientX,y.clientY,y.pointerType==="touch");if(I&&di.includes(I)&&I!==In){ln={tape:I,x:y.clientX,y:y.clientY,moved:!1,at:I.position.clone()};let N=new R;m.getWorldDirection(N),np.setFromNormalAndCoplanarPoint(N.negate(),I.position),I.userData.fly=null,u.setPointerCapture(y.pointerId),u.style.cursor="grabbing",js.classList.remove("on")}}),u.addEventListener("pointerup",y=>{if(ln){let N=ln;if(ln=null,Qs=null,u.style.cursor="",!N.moved){dl(N.tape);return}$f(N.at)<220?dl(N.tape):Wg(N.tape);return}if(!Qs||Math.hypot(y.clientX-Qs.x,y.clientY-Qs.y)>8){Qs=null;return}if(Qs=null,Dn||Jn)return;let I=Ch(y.clientX,y.clientY);I&&(js.classList.remove("on"),I===z?op():di.includes(I)?dl(I):I.userData.toy?I.userData.toy():I.userData.book?Bt(I):ix(I))});let sp=new on,rp=new on;function ix(y){Es.off();let I={pos:y.position.clone(),quat:y.quaternion.clone(),scale:y.scale.x},N=1.5,K=2*Math.tan(Rt.degToRad(m.fov/2))*N,oe=Math.min(K*.62/1.07,K*m.aspect*.8/1.9),le={pos:m.position.clone().add(new R(0,0,-N).applyQuaternion(m.quaternion)),quat:m.quaternion.clone(),scale:oe};y.renderOrder=10,y.material.depthTest=!1,y.material.transparent=!0,Dn={mesh:y,from:I,to:le,t0:performance.now(),dur:620,back:!1},Dn.done=()=>{fh(y.userData.project,y.userData.slide,{closed:()=>{Dn={mesh:y,from:le,to:I,t0:performance.now(),dur:480,back:!0}}})}}function sx(y){if(!Dn)return;let{mesh:I,from:N,to:K}=Dn,oe=Math.min(1,(y-Dn.t0)/Dn.dur),le=Dn.back?Uo(oe):1-Math.pow(1-oe,3);if(I.position.lerpVectors(N.pos,K.pos,le),sp.copy(N.quat),rp.copy(K.quat),I.quaternion.slerpQuaternions(sp,rp,le),I.scale.setScalar(Rt.lerp(N.scale,K.scale,le)),I.material.color.setHex(bt).lerp(new De(16777215),Dn.back?1-le:le),oe===1){let Le=Dn;Dn=null,Le.back?(I.renderOrder=0,I.material.depthTest=!0,I.material.transparent=!1,I.material.color.setHex(bt)):Le.done()}}function Ph(){if(d.getContext().isContextLost()){location.href="index.html#fall-end",location.reload();return}Jn=null,Ti.classList.remove("leaving")}function op(){Es.off();let y={pos:$n.pos.clone(),dir:$n.dir.clone()},I=X.position.clone().setY(Zf),N=I.clone().sub(y.pos).normalize();Jn={start:y,target:I,look:N,t0:performance.now(),dur:1100},Ti.classList.add("leaving"),setTimeout(()=>th("art.html",Ph),950)}document.querySelectorAll("[data-door]").forEach(y=>y.addEventListener("click",I=>{I.metaKey||I.ctrlKey||I.shiftKey||(I.preventDefault(),Zn>.9?op():(Ti.classList.add("leaving"),setTimeout(()=>th("art.html",Ph),600)))})),addEventListener("pageshow",y=>{y.persisted&&Ph()});let vl=performance.now(),ap=0,yl=0,Er={pos:new R,dir:new R,roll:0,fov:55},rx=Cm();function Ih(y){if(!rx(y)){requestAnimationFrame(Ih);return}let I=Math.min(.05,(y-vl)/1e3),N=Math.min(.25,(y-vl)/1e3);vl=y;let K=scrollY<mh.offsetTop+mh.offsetHeight;if(yl=document.querySelector("dialog.library[open]")?yl||y:0,K&&!document.hidden&&!pg()&&!(yl&&y-yl>700)){ml();let le=Zn<0?Gn:Zn;Zn=Zn<0?Gn:Zn+(Gn-Zn)*(1-Math.exp(-N/.5));let Le=Math.abs(Zn-le)/Math.max(I,.001);if(qo+=(Le-qo)*Math.min(1,I*6),Jn){let dt=Math.min(1,(y-Jn.t0)/Jn.dur),xn=Uo(dt);$n.pos.lerpVectors(Jn.start.pos,Jn.target,xn*.9),$n.dir.lerpVectors(Jn.start.dir,Jn.look,Math.min(1,xn*1.6)).normalize(),$n.roll=0}else Jg(Zn,Er),$n.pos.copy(Er.pos),$n.dir.copy(Er.dir),$n.roll=Er.roll,Math.abs(m.fov-Er.fov)>.01&&(m.fov=Er.fov,m.updateProjectionMatrix());jg(I),tx(Zn);let Se=.02+qo*1.6;st.forEach((dt,xn)=>{dt.offset.y=(dt.offset.y+I*Se*(.8+xn*.15))%1});let Qe=1.4+qo*40+(In?2:0);pe.reels.forEach(dt=>{dt.rotation.x-=I*Qe*zn.motor}),ap++;let $e=y/1e3;pe.leds[0].material.color.setHex(Math.sin($e*3.1)>0?16726832:3803912),pe.leds[1].material.color.setHex(In||Math.sin($e*.9)>0?15901498:3810824),pe.leds[2].material.color.setHex(In?3461208:731666),pe.leds.forEach(dt=>dt.material.color.multiplyScalar(4)),Fe=Math.max(0,Fe-I);let Ge=Math.min(pe.levels.length,Math.round(1+qo*60+(In?2:0)+Math.abs(Math.sin($e*7))*1.5+Fe*12));pe.levels.forEach((dt,xn)=>dt.material.color.setHex(xn<Ge?dt.userData.on:1382428).multiplyScalar(xn<Ge?2.4:1));let at=Ln&&Ln.userData.src?Ln:null,Ct=W.corners;at&&(at.updateMatrixWorld(),Te.forEach(([dt,xn],Jt)=>at.localToWorld(te[Jt].set(dt*1.9*.53,xn*1.07*.54,.01))),Ct=te);let Wt=1-Math.exp(-I/.1);ee.corners.forEach((dt,xn)=>dt.lerp(Ct[xn],Wt));let An=pb(pe,ee,I);Ye.set(zf,ee.corners,1.14-.09*U),Ye.uniforms.uSoft.value[1]=.24-.09*U;let mi=(Fe>0?.35+Math.random()*.4:f?1:1-.035*(.5+.5*Math.sin(pe.reels[0].rotation.x*5))-.03*(.5+.5*Math.sin($e*23.1)*Math.sin($e*7.7)))*zn.lamp;U+=((at?1:0)-U)*Wt,Ye.uniforms.uPower.value=Ie*mi*(.72+.98*U),Ye.uniforms.uFalloff.value=2.1+.4*U,_e.intensity=he*mi,_e.position.lerp(W.glow,Wt),P.uGlow.value=mi,ze.position.copy(zf),ze.material.opacity=zn.lamp,pe.glass.material.color.copy(Vg).multiplyScalar(.15+.85*zn.lamp),ze.scale.setScalar(.62*(.94+.06*mi)),Ye.uniforms.uTime.value=ue.uniforms.uTime.value=$e%1e4;let Xi=Sr||ln||Fe>0||zn.bump>0||br.userData.fly||di.some(dt=>dt.userData.fly||dt.userData.out>0&&dt.userData.out<1);Xi&&(ve.shadow.needsUpdate=!0),(Xi||An||Ar.level===0&&Zn>.6&&ap%2===0)&&(k.shadow.needsUpdate=!0),w.forEach(dt=>{if(Dn?.mesh===dt)return;dt.pop+=((at===dt?1:0)-dt.pop)*(1-Math.exp(-I/.1)),dt.position.set(dt.base.x*(1-.012*dt.pop),dt.base.y,dt.base.z*(1-.012*dt.pop)),dt.scale.setScalar(1+.16*dt.pop);let xn=!at||at===dt;dt.material.color.setHex(Fe>0?G:xn?bt:G),xn&&dt.userData.src&&dt.material.color.lerp(sn,dt.pop),dt.userData.src&&dt.material.color.multiplyScalar(.3+.7*zn.lamp)}),Xg(y),Es.step(y),tt.step(),hn(y),an(y),sx(y),Ar.render(y)}else Ar.pause();requestAnimationFrame(Ih)}location.hash==="#fall-end"&&(history.replaceState(null,"",location.pathname),Gn=1,Zn=1,document.documentElement.classList.add("falling"),eh()),ye.push(Be.ready.then(()=>(ve.shadow.needsUpdate=!0,Ar.compile()))),Promise.race([Promise.all(ye),new Promise(y=>setTimeout(y,4e3))]).then(()=>{ml(),requestAnimationFrame(y=>{vl=y,Ih(y),Ti.classList.add("ready")})})}function ub(i){let n=document.createElement("canvas");n.width=128,n.height=512;let s=n.getContext("2d"),r=()=>{let a=Yt(i.title.length*97+i.title.charCodeAt(0));s.fillStyle=i.color,s.fillRect(0,0,128,512),s.fillStyle="rgba(22,15,9,.44)",s.fillRect(0,0,128,512);for(let d=0;d<420;d++)s.fillStyle=`rgba(${a()<.55?"0,0,0":"240,220,185"},${a()*.07})`,s.fillRect(a()*128,a()*512,1+a()*3,2+a()*16);let l=s.createLinearGradient(0,0,128,0);l.addColorStop(0,"rgba(0,0,0,.6)"),l.addColorStop(.16,"rgba(0,0,0,.12)"),l.addColorStop(.42,"rgba(255,238,210,.14)"),l.addColorStop(.8,"rgba(0,0,0,.12)"),l.addColorStop(1,"rgba(0,0,0,.6)"),s.fillStyle=l,s.fillRect(0,0,128,512);for(let d of[34,58,446,470])s.fillStyle="rgba(0,0,0,.4)",s.fillRect(0,d+4,128,4),s.fillStyle="rgba(201,170,108,.75)",s.fillRect(4,d,120,2.5);s.save(),s.translate(128*.62,434),s.rotate(-Math.PI/2),s.font='700 42px "Big Shoulders", "Arial Narrow", sans-serif',s.letterSpacing="1px";let c=i.title.toUpperCase();for(;s.measureText(c).width>360&&c.length>4;)c=c.slice(0,-2);c!==i.title.toUpperCase()&&(c=c.trim()+"\u2026"),s.fillStyle="rgba(0,0,0,.55)",s.fillText(c,1.5,2),s.fillStyle="#ecdcb8",s.fillText(c,0,0),s.restore(),s.fillStyle="#d3b980",s.font='500 23px "Plex", sans-serif',s.textAlign="center",s.fillText(i.year,128/2,498),s.textAlign="left";let u=s.createLinearGradient(0,0,0,512);u.addColorStop(0,"rgba(220,196,150,.3)"),u.addColorStop(.025,"rgba(0,0,0,0)"),u.addColorStop(.97,"rgba(0,0,0,0)"),u.addColorStop(1,"rgba(0,0,0,.55)"),s.fillStyle=u,s.fillRect(0,0,128,512)};r();let o=new oi(n);return o.colorSpace=Ut,o.anisotropy=8,document.fonts?.ready.then(()=>{r(),o.needsUpdate=!0}),o}function hb(i){let e=document.createElement("canvas");e.width=512,e.height=400;let t=e.getContext("2d"),n=()=>{t.fillStyle=i.color,t.fillRect(0,0,512,400),t.fillStyle="rgba(22,15,9,.36)",t.fillRect(0,0,512,400);let r=t.createRadialGradient(256,180,60,256,200,340);r.addColorStop(0,"rgba(255,238,210,.12)"),r.addColorStop(.5,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(0,0,0,.45)"),t.fillStyle=r,t.fillRect(0,0,512,400),t.strokeStyle="rgba(201,170,108,.7)",t.lineWidth=3,t.strokeRect(24,24,464,352),t.lineWidth=1,t.strokeRect(32,32,448,336),t.fillStyle="#ecdcb8",t.font='800 44px "Big Shoulders", "Arial Narrow", sans-serif';let o=i.title.toUpperCase().split(" "),a="",l=120;for(let c of o)t.measureText(a+c).width>400&&(t.fillText(a.trim(),56,l),l+=48,a=""),a+=c+" ";t.fillText(a.trim(),56,l),t.fillStyle="#d3b980",t.font='500 24px "Plex", sans-serif',t.fillText(i.year,56,338)};n();let s=new oi(e);return s.colorSpace=Ut,i.cover&&new Qi().load(i.cover,r=>{s.image=r.image,s.needsUpdate=!0}),document.fonts?.ready.then(()=>{i.cover||(n(),s.needsUpdate=!0)}),s}function db(i){let e=new to;e.background=new De(263690);let t=(a,l,c,u,d,h,f=6)=>{let p=new Ve(new zt(a,l),new Ot({color:new De(c).multiplyScalar(u)}));p.position.set(Math.cos(d)*f,h,Math.sin(d)*f),p.lookAt(0,h*.4,0),e.add(p)},n=-Math.PI/2-.4;for(let[a,l]of[[-.42,.7],[0,.7],[.42,.7],[-.42,2.3],[0,2.3],[.42,2.3]])t(2,1.1,16767398,3.2,n+a,l);t(1.4,2.6,5809860,3,212*Math.PI/180,.4),t(3,1.2,16757354,1.5,Math.PI*.62,5,4),t(7,.7,3823734,.9,Math.PI*.95,2.2);let s=new Ve(new On(6,24),new Ot({color:1839883}));s.rotation.x=-Math.PI/2,s.position.y=-1.2,e.add(s);let r=new Mo(i),o=r.fromScene(e,.03).texture;return r.dispose(),o}function ph(i,e=new Set){i.updateMatrixWorld(!0);let t=i.matrixWorld.clone().invert(),n=new Map,s=[];(function r(o){if(!e.has(o)){if(o.isMesh){let a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();a.applyMatrix4(new Et().multiplyMatrices(t,o.matrixWorld)),n.has(o.material)||n.set(o.material,[]),n.get(o.material).push(a),s.push(o)}o.children.forEach(r)}})(i),s.forEach(r=>{r.removeFromParent(),r.geometry.dispose()}),n.forEach((r,o)=>i.add(new Ve(Gs(r),o)))}function fb(i,e,t){let n=new Vt,s=Ou(e),r=ne=>new He({map:s.map,bumpMap:s.surf,roughnessMap:s.surf,bumpScale:.3,envMap:t,envMapIntensity:1.5,...ne}),o=r({color:5858156,roughness:.85,metalness:.9}),a=r({color:4871261,roughness:.75,metalness:.85}),l=r({color:1908771,roughness:.95,metalness:.65}),c=new He({color:723724,roughness:.92,metalness:0}),u=r({color:9409689,roughness:.62,metalness:1,bumpScale:.2}),d=r({color:8094346,roughness:.7,metalness:.95}),h=(ne,ce,ae,Pe,Mt,Xe)=>{let et=new Ve(ce,ae);return et.position.set(Pe,Mt,Xe),ne.add(et),et},f=(ne,ce,ae,Pe,Mt=n)=>{let Xe=ne.distanceTo(ce),et=h(Mt,new mt(ae,ae,Xe,12),Pe,(ne.x+ce.x)/2,(ne.y+ce.y)/2,(ne.z+ce.z)/2);return et.quaternion.setFromUnitVectors(new R(0,1,0),ce.clone().sub(ne).normalize()),et},p=.62;h(n,new mt(.16,.18,.035,32),l,0,p,0),h(n,new mt(.19,.19,.012,32),u,0,p-.022,0),h(n,new mt(.028,.028,.32,16),u,0,p-.18,0),h(n,new mt(.05,.05,.06,16),l,0,p-.3,0);let _=h(n,new pt(.1,.012,.012),u,.06,p-.3,0);h(_,new mt(.012,.012,.03,10),c,.05,.015,0);for(let ne=0;ne<3;ne++){let ce=ne/3*Math.PI*2+.5,ae=new R(Math.cos(ce)*.04,p-.3,Math.sin(ce)*.04),Pe=new R(Math.cos(ce)*.22,.2,Math.sin(ce)*.22),Mt=new R(Math.cos(ce)*.4,.02,Math.sin(ce)*.4);f(ae,Pe,.016,l),f(Pe,Mt,.011,u),h(n,new mt(.02,.02,.03,12),u,Pe.x,Pe.y,Pe.z),h(n,new Wn(.024,12,8),c,Mt.x,.02,Mt.z),f(new R(0,p-.42,0),ae.clone().lerp(Pe,.55),.006,u)}let m=new Vt;m.position.y=p+.015,n.add(m);let g=.34,M=.62,A=.44,b=h(m,new Mi(A,g*.72,M,4,.035),o,0,g*.36,0);h(m,new Mi(A-.03,g*.32,M-.05,4,.04),a,0,g*.84,-.01),h(m,new pt(A+.006,.012,M+.006),u,0,g*.72,0);for(let ne of[-1,1])h(m,new pt(.008,g*.6,.012),u,ne*(A/2+.002),g*.37,M/2-.03);let E=h(m,new en(.09,.012,10,24,Math.PI),l,0,g+0,-.06);E.rotation.y=Math.PI/2;for(let ne of[-.15,.03])h(m,new mt(.018,.022,.02,12),u,0,g,ne);for(let ne of[-1,1]){h(m,new pt(.01,.13,.26),l,ne*(A/2+.002),g*.38,-.08);for(let ce=0;ce<8;ce++)h(m,new pt(.014,.006,.24),u,ne*(A/2+.004),g*.38-.052+ce*.015,-.08)}for(let[ne,ce]of[[.13,.03],[.2,.022]]){let ae=h(m,new mt(ce,ce,.03,24),l,-A/2-.016,g*.42,ne);ae.rotation.z=Math.PI/2;let Pe=h(m,new mt(ce*.55,ce*.55,.034,16),u,-A/2-.018,g*.42,ne);Pe.rotation.z=Math.PI/2}let S=h(m,new mt(.004,.006,.04,8),u,-A/2-.02,g*.2,.17);S.rotation.z=Math.PI/2+.4;let x=h(m,new zt(.16,.045),new He({map:gb(),color:12102026,roughness:.42,metalness:.8}),-A/2-.003,g*.18,-.08);x.rotation.y=-Math.PI/2;let v=g*.55,L=[[0,0],[.09,0],[.09,.02],[.078,.03],[.078,.1],[.082,.1],[.082,.16],[.074,.165],[.074,.23],[.09,.25],[.094,.28],[.07,.28]].map(([ne,ce])=>new ie(ne,ce)),P=h(m,new Ni(L,40),l,0,v,M/2-.01);P.rotation.x=Math.PI/2;let D=h(m,new mt(.085,.085,.055,64,1,!0),new He({color:1711135,roughness:.5,metalness:.7,map:mb()}),0,v,M/2+.12);D.rotation.x=Math.PI/2;for(let ne of[.02,.2]){let ce=h(m,new en(.08,.004,8,40),u,0,v,M/2+ne)}h(m,new On(.068,32),new hr({color:791576,roughness:.05,metalness:.2,clearcoat:1,clearcoatRoughness:.05}),0,v,M/2+.262);let O=h(m,new On(.05,32),new Ot({color:new De(16769716).multiplyScalar(4)}),0,v,M/2+.264),F=h(m,new zt(.24,.1),new Ot({color:new De(16757596).multiplyScalar(.9),transparent:!0,opacity:.5,blending:xs,depthWrite:!1}),A/2+.006,g*.38,-.08);F.rotation.y=Math.PI/2;let k=[],V=new He({color:2759954,roughness:.35,metalness:.2});for(let[ne,ce]of[[.17,.2],[-.2,.22]]){f(new R(-.04,g-.01,ne),new R(-.06,g+.24,ne),.012,u,m),h(m,new mt(.02,.02,.03,12),l,-.04,g+.005,ne);let ae=new Vt;ae.position.set(-.07,g+.24+ce-.12,ne),m.add(ae);let Pe=kg(ce);for(let et of[.02,-.02]){let xt=h(ae,Pe,d,et,0,0);xt.rotation.y=Math.PI/2}let Mt=h(ae,new mt(ce*.74,ce*.74,.03,48),V,0,0,0);Mt.rotation.z=Math.PI/2;let Xe=h(ae,new mt(.03,.03,.06,16),l,0,0,0);Xe.rotation.z=Math.PI/2,k.push(ae)}let X,H=[[-.07,g+.02,.08],[-.07,g+.02,-.1]];H.forEach(([ne,ce,ae])=>{let Pe=h(m,new mt(.022,.022,.04,16),u,ne,ce,ae);Pe.rotation.z=Math.PI/2}),[[.17,.2,0],[-.2,.22,1]].forEach(([ne,ce,ae])=>{let Pe=g+.24+ce-.12,Mt=[new R(0,Pe-ce*.74,ne+(ae?.04:-.04)),new R(0,(Pe+H[ae][1])/2,(ne+H[ae][2])/2),new R(0,H[ae][1]+.022,H[ae][2])],Xe=h(m,new gs(new Di(Mt),16,.004,4),V,-.07,0,0);Xe.scale.x=2.5,ae||(X=h(m,new gs(new Di(Mt),40,.0052,6),new He({roughness:.35,metalness:.1}),-.07,0,0),X.scale.x=2.7,X.visible=!1)});let J=new gs(new Di([new R(.12,p+.08,-.32),new R(.18,p-.05,-.42),new R(.22,.04,-.55),new R(.5,.012,-.8),new R(1.1,.012,-.9)]),48,.009,6);h(n,J,c,0,0,0);let z=-M/2-.004;h(m,new Mi(.32,.18,.016,2,.006),u,0,.17,z+.004),h(m,new pt(.3,.16,.01),new He({color:460810,roughness:.25,metalness:.3}),0,.17,z-.002);let Z=[16726832,15901498,3461208].map((ne,ce)=>(h(m,new en(.017,.004,8,20),u,-.09+ce*.05,.215,z-.008),h(m,new Wn(.013,16,10),new Ot({color:ne}),-.09+ce*.05,.215,z-.008))),fe=[];for(let ne=0;ne<7;ne++){let ce=ne<4?3461208:ne<6?15901498:16726832,ae=h(m,new pt(.026,.014,.006),new Ot({color:ce}),-.105+ne*.035,.13,z-.008);ae.userData.on=ce,fe.push(ae)}k.forEach(ne=>ph(ne)),ph(m,new Set([...k,...Z,...fe,O,F,X])),ph(n,new Set([m])),n.traverse(ne=>{ne.isMesh&&ne!==O&&ne!==F&&(ne.castShadow=!0,ne.receiveShadow=!0)}),n.position.copy(i),n.scale.setScalar(1.15);let be=1.7,We=[[.5,.5,.46,.5]];for(let ne=0;ne<3;ne++){let ce=ne/3*Math.PI*2+.5;We.push([.5+Math.cos(ce)*.4/be,.5+Math.sin(ce)*.4/be,.075,.95],[.5+Math.cos(ce)*.4/be,.5+Math.sin(ce)*.4/be,.03,.9])}let j=new Ve(new zt(be,be),new Ot({map:ja(We),transparent:!0,depthWrite:!1}));j.rotation.x=-Math.PI/2,j.position.y=.005,j.renderOrder=-1,n.add(j);let ge=(p+.015+g*.55)*1.15;return{group:n,head:m,glass:O,reels:k,leds:Z,levels:fe,lensY:ge,leader:X,steel:s}}var zf=new R,kf=new R;function pb(i,e,t){let{group:n,head:s,glass:r,lensY:o}=i;e.target=kf.set(0,0,0),e.corners.forEach(f=>kf.add(f)),kf.multiplyScalar(.25);let a=e.target.x-n.position.x,l=e.target.z-n.position.z,c=Math.atan2(a,l),u=-Math.atan2(e.target.y-(n.position.y+o),Math.hypot(a,l)),d=1-Math.exp(-t/.12),h=Math.atan2(Math.sin(c-n.rotation.y),Math.cos(c-n.rotation.y));return n.rotation.y+=h*d,s.rotation.x+=(u-s.rotation.x)*d,n.updateMatrixWorld(!0),r.getWorldPosition(zf),Math.abs(h)>.002||Math.abs(u-s.rotation.x)>.002}function mb(){let i=qt(256,32,(e,t,n)=>{e.fillStyle="#9a9a9a",e.fillRect(0,0,t,n);for(let s=0;s<t;s+=4)e.fillStyle="#3a3a3a",e.fillRect(s,0,2,n);e.fillStyle="#d0d0d0",e.fillRect(0,0,t,3),e.fillRect(0,n-3,t,3)});return i.wrapS=vi,i.repeat.set(4,1),i}function gb(){return qt(256,72,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#e9cf8f"),n.addColorStop(1,"#a8823f"),i.fillStyle=n,i.fillRect(0,0,e,t),i.strokeStyle="#5a4318",i.lineWidth=3,i.strokeRect(5,5,e-10,t-10),i.fillStyle="#2a1c08",i.font='700 34px "Big Shoulders", "Arial Narrow", sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText("LUMEN 16",e/2,t/2+2)})}function kg(i,e=.3){let t=new Us;t.absarc(0,0,i,0,Math.PI*2,!1);for(let s=0;s<5;s++){let r=s/5*Math.PI*2+.18,o=r+Math.PI*2/5-.36,a=new lr;a.absarc(0,0,i*.86,r,o,!1),a.absarc(0,0,i*e,o,r,!0),t.holes.push(a)}let n=new ur(t,{depth:.006,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:1,curveSegments:40});return n.translate(0,0,-.003),n}function xb(i,[e,t],n,s){let r=new Vt,o=Og,a=.042,l=z=>new He({map:n.map,roughnessMap:n.surf,envMap:s,envMapIntensity:1.5,...z}),c=l({color:11844288,roughness:.62,metalness:.68}),u=l({color:11120050,roughness:.5,metalness:1}),d=new He({color:new De(i).multiplyScalar(.8),roughness:.3,metalness:.25,envMap:s,envMapIntensity:1.2,emissive:i,emissiveIntensity:.07}),h=new He({color:7030054,roughness:.36,metalness:.2,envMap:s,side:Pn}),f=new He({color:526602,roughness:.8}),p=(z,Z,fe,be,We,j=!1)=>{let ge=new Ve(z,Z);return ge.position.set(fe,be,We),j&&(ge.rotation.x=Math.PI/2),r.add(ge),ge},_=[],m=13,g=o*.3,M=o*.8;for(let z=0;z<=m*2;z++)_.push(new ie(g+(M-g)*z/(m*2),a-.009-z%2*.0022));let A=_.map(z=>new ie(z.x,-z.y)).reverse();p(new Ni([...A,..._,A[0]],56),h,0,0,0,!0);let b=kg(o,.64);for(let z of[-1,1]){p(b,c,0,0,z*a),p(new en(o,.0078,10,72),d,0,0,z*a),p(new mt(o*.645,o*.665,.006,56),u,0,0,z*(a+.006),!0);for(let Z=0;Z<5;Z++){let fe=Z/5*Math.PI*2;p(new Wn(.0058,10,6),u,Math.cos(fe)*o*.9,Math.sin(fe)*o*.9,z*(a+.004))}p(new en(.0165,.0042,8,28),u,0,0,z*(a+.0105)),p(new On(.0155,24),f,0,0,z*(a+.0112)).rotation.y=z<0?Math.PI:0}let E=document.createElement("canvas");E.width=E.height=256;let S=E.getContext("2d"),x=new oi(E);x.colorSpace=Ut,x.anisotropy=8;let v=()=>{S.fillStyle=i,S.fillRect(0,0,256,256),S.fillStyle="#0d1116",S.beginPath(),S.arc(128,128,119,0,Math.PI*2),S.fill(),S.strokeStyle=i,S.globalAlpha=.5,S.lineWidth=2,S.beginPath(),S.arc(128,128,107,0,Math.PI*2),S.stroke(),S.globalAlpha=1,S.textAlign="center",S.fillStyle="#ede6d8",S.font='800 72px "Big Shoulders", "Arial Narrow", sans-serif',S.fillText(e,128,99,176),S.fillStyle=i,S.font='600 29px "Plex", sans-serif',t.split(" ").slice(0,2).forEach((z,Z)=>S.fillText(z,128,177+Z*29,124)),x.needsUpdate=!0};v(),document.fonts?.ready.then(v);let L=new He({map:x,roughness:.55,metalness:.1,emissive:16777215,emissiveMap:x,emissiveIntensity:.16});for(let z of[-1,1])p(new On(o*.63,56),L,0,0,z*(a+.0094)).rotation.y=z<0?Math.PI:0;ph(r);let P=new Di([[-.02,-.146],[.05,-.155],[.12,-.166],[.19,-.172],[.235,-.15],[.225,-.118],[.2,-.122]].map(([z,Z])=>new R(z,Z,0))),D=40,O=.056,F=[],k=[],V=[];P.getSpacedPoints(D).forEach((z,Z)=>{F.push(z.x,z.y,-O/2,z.x,z.y,O/2),k.push(Z/2,0,Z/2,1),Z<D&&V.push(Z*2,Z*2+1,Z*2+2,Z*2+1,Z*2+3,Z*2+2)});let X=new It;X.setAttribute("position",new it(F,3)),X.setAttribute("uv",new it(k,2)),X.setIndex(V),X.computeVertexNormals();let H=qt(32,128,z=>{z.fillStyle="#fff",z.fillRect(0,0,32,128),z.fillStyle="#000",z.fillRect(9,8,14,14),z.fillRect(9,106,14,14)});H.wrapS=vi;let J=new Ve(X,new He({color:5913120,roughness:.3,metalness:.2,envMap:s,side:Pn,alphaMap:H,alphaTest:.5}));return r.add(J),r.traverse(z=>{z.isMesh&&(z.castShadow=!0,z.receiveShadow=!0)}),r.userData.tail=J,r}function Uo(i){return i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2}function _b(i){return i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2}function vb(i,e,t,n){i.fillStyle="#0a0e13",i.fillRect(0,0,e,t);let s=10;for(;s<t-10;){let r=n(),o=n()<.25;if(i.fillStyle=o?"rgba(242,163,58,0.11)":"rgba(150,175,200,0.075)",r<.25)i.fillRect(14,s,e*(.35+n()*.4),14),s+=26;else if(r<.55){for(let a=0;a<3;a++)i.fillRect(14,s+a*9,e*(.5+n()*.4),4);s+=34}else if(r<.8){let a=(e-40)/3;for(let l=0;l<3;l++)i.fillRect(14+l*(a+6),s,a,46);s+=58}else i.fillRect(14,s,e-28,70),s+=82}}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
