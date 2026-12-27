var f0=0,Td=1,p0=2;var vr=1,m0=2,xo=3,ns=0,pn=1,In=2,Bi=0,_o=1,Ms=2,Ad=3,Ed=4,Oc=5;var Ss=100,g0=101,x0=102,_0=103,v0=104,Bc=200,vo=201,y0=202,M0=203,Rd=204,Cd=205,S0=206,b0=207,w0=208,T0=209,A0=210,E0=211,R0=212,C0=213,P0=214,sc=0,rc=1,oc=2,Jr=3,ac=4,lc=5,cc=6,uc=7,Pd=0,I0=1,L0=2,is=0,Id=1,Ld=2,Dd=3,Pa=4,Nd=5,Ud=6,Fd=7;var Od=300,bs=301,Hs=302,Ia=303,La=304,Mi=1e3,Ki=1001,hc=1002,tn=1003,kc=1004;var Bd=1005;var Wn=1006,D0=1007;var yr=1008;var jn=1009,kd=1010,zd=1011,yo=1012,zc=1013,ki=1014,qn=1015,Ln=1016,Gc=1017,Vc=1018,Mr=1020,Gd=35902,Vd=35899,Hd=1021,Wd=1022,zi=1023,ji=1026,ss=1027,Hc=1028,Wc=1029,Ws=1030,Xc=1031;var qc=1033,Da=33776,Na=33777,Ua=33778,Fa=33779,Yc=35840,$c=35841,Zc=35842,Jc=35843,Kc=36196,jc=37492,Qc=37496,eu=37488,tu=37489,Oa=37490,nu=37491,iu=37808,su=37809,ru=37810,ou=37811,au=37812,lu=37813,cu=37814,uu=37815,hu=37816,du=37817,fu=37818,pu=37819,mu=37820,gu=37821,xu=36492,_u=36494,vu=36495,yu=36283,Mu=36284,Ba=36285,Su=36286;var ia=2300,dc=2301,tc=2302,dd=2303,fd=2400,pd=2401,md=2402;var N0=3200;var bu=0,U0=1,Gi="",Ft="srgb",sa="srgb-linear",ra="linear",Ot="srgb";var nc=7680;var F0=519,O0=512,B0=513,k0=514,Xd=515,z0=516,G0=517,qd=518,Yd=519,$d=35044;var Zd="300 es",vi=2e3,Kr=2001;function Cx(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Px={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Px.Float16Array=Float16Array);function Ix(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function V0(){let i=jr("canvas");return i.style.display="block",i}var wp={},Qr=null;function oa(...i){let e="THREE."+i.shift();Qr?Qr("log",e,...i):console.log(e,...i)}function H0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function it(...i){i=H0(i);let e="THREE."+i.shift();if(Qr)Qr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Qe(...i){i=H0(i);let e="THREE."+i.shift();if(Qr)Qr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function yi(...i){let e=i.join(" ");e in wp||(wp[e]=!0,it(...i))}function W0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var X0={[sc]:sc,[oc]:cc,[ac]:ac,[Jr]:lc,[rc]:rc,[cc]:oc,[uc]:uc,[lc]:Jr},Qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tp=1234567,Qo=Math.PI/180,dr=180/Math.PI;function ws(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[t&63|128]+Fn[t>>8&255]+"-"+Fn[t>>16&255]+Fn[t>>24&255]+Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]).toLowerCase()}function _t(i,e,t){return Math.max(e,Math.min(t,i))}function Jd(i,e){return(i%e+e)%e}function Lx(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Dx(i,e,t){return i!==e?(t-i)/(e-i):0}function ea(i,e,t){return(1-t)*i+t*e}function Nx(i,e,t,n){return ea(i,e,1-Math.exp(-t*n))}function Ux(i,e=1){return e-Math.abs(Jd(i,e*2)-e)}function Fx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ox(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Bx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function kx(i,e){return i+Math.random()*(e-i)}function zx(i){return i*(.5-Math.random())}function Gx(i){i!==void 0&&(Tp=i);let e=Tp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vx(i){return i*Qo}function Hx(i){return i*dr}function Wx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Xx(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ka(i){return Math.pow(2,Math.floor(Math.log2(i)))}function qx(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),h=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*d,l*h,a*c);break;case"YZY":i.set(l*h,a*u,l*d,a*c);break;case"ZXZ":i.set(l*d,l*h,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*u,a*c);break;default:it("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=wu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function jd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=wu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Tt={DEG2RAD:Qo,RAD2DEG:dr,generateUUID:ws,clamp:_t,euclideanModulo:Jd,mapLinear:Lx,inverseLerp:Dx,lerp:ea,damp:Nx,pingpong:Ux,smoothstep:Fx,smootherstep:Ox,randInt:Bx,randFloat:kx,randFloatSpread:zx,seededRandom:Gx,degToRad:Vx,radToDeg:Hx,isPowerOfTwo:Wx,ceilPowerOfTwo:Xx,floorPowerOfTwo:ka,setQuaternionFromProperEuler:qx,normalize:jd,denormalize:Kd},se=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(d!==_||l!==h||c!==f||u!==p){let m=l*h+c*f+u*p+d*_;m<0&&(h=-h,f=-f,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let M=Math.acos(m),T=Math.sin(M);g=Math.sin(g*M)/T,a=Math.sin(a*M)/T,l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+_*a}else{l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+_*a;let M=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=M,c*=M,u*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[o],h=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+u*d+l*f-c*h,e[t+1]=l*p+u*h+c*d-a*f,e[t+2]=c*p+u*f+a*h-l*d,e[t+3]=u*p-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),d=a(r/2),h=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ap.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ap.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zh.copy(this).projectOnVector(e),this.sub(zh)}reflect(e){return this.sub(zh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zh=new C,Ap=new ln,rt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],_=s[0],m=s[3],g=s[6],M=s[1],T=s[4],S=s[7],E=s[2],b=s[5],x=s[8];return r[0]=o*_+a*M+l*E,r[3]=o*m+a*T+l*b,r[6]=o*g+a*S+l*x,r[1]=c*_+u*M+d*E,r[4]=c*m+u*T+d*b,r[7]=c*g+u*S+d*x,r[2]=h*_+f*M+p*E,r[5]=h*m+f*T+p*b,r[8]=h*g+f*S+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,p=t*d+n*h+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=d*_,e[1]=(s*c-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=h*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gh.makeScale(e,t)),this}rotate(e){return yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gh.makeRotation(-e)),this}translate(e,t){return yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gh=new rt,Ep=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rp=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yx(){let i={enabled:!0,workingColorSpace:sa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ot&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ot&&(s.r=Zr(s.r),s.g=Zr(s.g),s.b=Zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gi?ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sa]:{primaries:e,whitePoint:n,transfer:ra,toXYZ:Ep,fromXYZ:Rp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:Ot,toXYZ:Ep,fromXYZ:Rp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var Et=Yx();function xs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Pr,fc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Pr===void 0&&(Pr=jr("canvas")),Pr.width=e.width,Pr.height=e.height;let s=Pr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=jr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=xs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(xs(t[n]/255)*255):t[n]=xs(t[n]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$x=0,eo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=ws(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Vh(s[o].image)):r.push(Vh(s[o]))}else r=Vh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Vh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}var Zx=0,Hh=new C,An=class i extends Qi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ki,s=Ki,r=Wn,o=yr,a=zi,l=jn,c=i.DEFAULT_ANISOTROPY,u=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zx++}),this.uuid=ws(),this.name="",this.source=new eo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hh).x}get height(){return this.source.getSize(Hh).y}get depth(){return this.source.getSize(Hh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Od)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mi:e.x=e.x-Math.floor(e.x);break;case Ki:e.x=e.x<0?0:1;break;case hc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mi:e.y=e.y-Math.floor(e.y);break;case Ki:e.y=e.y<0?0:1;break;case hc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Od;An.DEFAULT_ANISOTROPY=1;var Gt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=_t(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,S=(f+1)/2,E=(g+1)/2,b=(u+h)/4,x=(d+_)/4,v=(p+m)/4;return T>S&&T>E?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=x/n):S>E?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=v/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=v/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(d-_)/M,this.z=(h-u)/M,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pc=class extends Qi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Gt(0,0,e,t),this.scissorTest=!1,this.viewport=new Gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new eo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends pc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},aa=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var mc=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Rt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,u,d,h,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,d,h,f,p,_,m)}set(e,t,n,s,r,o,a,l,c,u,d,h,f,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ir.setFromMatrixColumn(e,0).length(),r=1/Ir.setFromMatrixColumn(e,1).length(),o=1/Ir.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,f=o*d,p=a*u,_=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=h-_*c,t[9]=-a*l,t[2]=_-h*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,p=c*u,_=c*d;t[0]=h+_*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=_+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,p=c*u,_=c*d;t[0]=h-_*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,p=a*u,_=a*d;t[0]=l*u,t[4]=p*c-f,t[8]=h*c+_,t[1]=l*d,t[5]=_*c+h,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=_-h*d,t[8]=p*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+p,t[10]=h-_*d}else if(e.order==="XZY"){let h=o*l,f=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+_,t[5]=o*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jx,e,Kx)}lookAt(e,t,n){let s=this.elements;return ri.subVectors(e,t),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),Ls.crossVectors(n,ri),Ls.lengthSq()===0&&(Math.abs(n.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),Ls.crossVectors(n,ri)),Ls.normalize(),Sl.crossVectors(ri,Ls),s[0]=Ls.x,s[4]=Sl.x,s[8]=ri.x,s[1]=Ls.y,s[5]=Sl.y,s[9]=ri.y,s[2]=Ls.z,s[6]=Sl.z,s[10]=ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],_=n[6],m=n[10],g=n[14],M=n[3],T=n[7],S=n[11],E=n[15],b=s[0],x=s[4],v=s[8],D=s[12],R=s[1],L=s[5],U=s[9],N=s[13],B=s[2],V=s[6],W=s[10],H=s[14],$=s[3],k=s[7],K=s[11],pe=s[15];return r[0]=o*b+a*R+l*B+c*$,r[4]=o*x+a*L+l*V+c*k,r[8]=o*v+a*U+l*W+c*K,r[12]=o*D+a*N+l*H+c*pe,r[1]=u*b+d*R+h*B+f*$,r[5]=u*x+d*L+h*V+f*k,r[9]=u*v+d*U+h*W+f*K,r[13]=u*D+d*N+h*H+f*pe,r[2]=p*b+_*R+m*B+g*$,r[6]=p*x+_*L+m*V+g*k,r[10]=p*v+_*U+m*W+g*K,r[14]=p*D+_*N+m*H+g*pe,r[3]=M*b+T*R+S*B+E*$,r[7]=M*x+T*L+S*V+E*k,r[11]=M*v+T*U+S*W+E*K,r[15]=M*D+T*N+S*H+E*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],_=e[7],m=e[11],g=e[15],M=l*f-c*h,T=a*f-c*d,S=a*h-l*d,E=o*f-c*u,b=o*h-l*u,x=o*d-a*u;return t*(_*M-m*T+g*S)-n*(p*M-m*E+g*b)+s*(p*T-_*E+g*x)-r*(p*S-_*b+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],_=e[13],m=e[14],g=e[15],M=t*a-n*o,T=t*l-s*o,S=t*c-r*o,E=n*l-s*a,b=n*c-r*a,x=s*c-r*l,v=u*_-d*p,D=u*m-h*p,R=u*g-f*p,L=d*m-h*_,U=d*g-f*_,N=h*g-f*m,B=M*N-T*U+S*L+E*R-b*D+x*v;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/B;return e[0]=(a*N-l*U+c*L)*V,e[1]=(s*U-n*N-r*L)*V,e[2]=(_*x-m*b+g*E)*V,e[3]=(h*b-d*x-f*E)*V,e[4]=(l*R-o*N-c*D)*V,e[5]=(t*N-s*R+r*D)*V,e[6]=(m*S-p*x-g*T)*V,e[7]=(u*x-h*S+f*T)*V,e[8]=(o*U-a*R+c*v)*V,e[9]=(n*R-t*U-r*v)*V,e[10]=(p*b-_*S+g*M)*V,e[11]=(d*S-u*b-f*M)*V,e[12]=(a*D-o*L-l*v)*V,e[13]=(t*L-n*D+s*v)*V,e[14]=(_*T-p*E-m*M)*V,e[15]=(u*E-d*T+h*M)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,p=r*d,_=o*u,m=o*d,g=a*d,M=l*c,T=l*u,S=l*d,E=n.x,b=n.y,x=n.z;return s[0]=(1-(_+g))*E,s[1]=(f+S)*E,s[2]=(p-T)*E,s[3]=0,s[4]=(f-S)*b,s[5]=(1-(h+g))*b,s[6]=(m+M)*b,s[7]=0,s[8]=(p+T)*x,s[9]=(m-M)*x,s[10]=(1-(h+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ir.set(s[0],s[1],s[2]).length(),a=Ir.set(s[4],s[5],s[6]).length(),l=Ir.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Li.copy(this);let c=1/o,u=1/a,d=1/l;return Li.elements[0]*=c,Li.elements[1]*=c,Li.elements[2]*=c,Li.elements[4]*=u,Li.elements[5]*=u,Li.elements[6]*=u,Li.elements[8]*=d,Li.elements[9]*=d,Li.elements[10]*=d,t.setFromRotationMatrix(Li),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=vi,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===vi)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Kr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=vi,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===vi)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Kr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ir=new C,Li=new Rt,Jx=new C(0,0,0),Kx=new C(1,1,1),Ls=new C,Sl=new C,ri=new C,Cp=new Rt,Pp=new ln,Kn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(_t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pp.setFromEuler(this),this.setFromQuaternion(Pp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var to=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jx=0,Ip=new C,Lr=new ln,ds=new Rt,bl=new C,Ho=new C,Qx=new C,e_=new ln,Lp=new C(1,0,0),Dp=new C(0,1,0),Np=new C(0,0,1),Up={type:"added"},t_={type:"removed"},Dr={type:"childadded",child:null},Wh={type:"childremoved",child:null},Xh=!0,qh=!0,Vt=class i extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jx++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new Kn,n=new ln,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Rt},normalMatrix:{value:new rt}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=Xh,this.matrixWorldAutoUpdate=qh,this.matrixWorldNeedsUpdate=!1,this.layers=new to,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.multiply(Lr),this}rotateOnWorldAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.premultiply(Lr),this}rotateX(e){return this.rotateOnAxis(Lp,e)}rotateY(e){return this.rotateOnAxis(Dp,e)}rotateZ(e){return this.rotateOnAxis(Np,e)}translateOnAxis(e,t){return Ip.copy(e).applyQuaternion(this.quaternion),this.position.add(Ip.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lp,e)}translateY(e){return this.translateOnAxis(Dp,e)}translateZ(e){return this.translateOnAxis(Np,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?bl.copy(e):bl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(Ho,bl,this.up):ds.lookAt(bl,Ho,this.up),this.quaternion.setFromRotationMatrix(ds),s&&(ds.extractRotation(s.matrixWorld),Lr.setFromRotationMatrix(ds),this.quaternion.premultiply(Lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Up),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(t_),Wh.child=e,this.dispatchEvent(Wh),Wh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ds.multiply(e.parent.matrixWorld)),e.applyMatrix4(ds),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Up),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,e,Qx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,e_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qh=e}};Vt.DEFAULT_UP=new C(0,1,0);var Pn=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},n_={type:"move"},no=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(n_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},q0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},or={h:0,s:0,l:0};function Yh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Et.workingColorSpace){return this.r=e,this.g=t,this.b=n,Et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Et.workingColorSpace){if(e=Jd(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Yh(o,r,e+1/3),this.g=Yh(o,r,e),this.b=Yh(o,r,e-1/3)}return Et.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=q0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}copyLinearToSRGB(e){return this.r=Zr(e.r),this.g=Zr(e.g),this.b=Zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return Et.workingToColorSpace(On.copy(this),e),Math.round(_t(On.r*255,0,255))*65536+Math.round(_t(On.g*255,0,255))*256+Math.round(_t(On.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(On.copy(this),t);let n=On.r,s=On.g,r=On.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(On.copy(this),t),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=Ft){Et.workingToColorSpace(On.copy(this),e);let t=On.r,n=On.g,s=On.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(or),Di.s===0&&(Di.h=or.h),or.s===0&&(or.h=Di.h);let n=ea(Di.h,or.h,t),s=ea(Di.s,or.s,t),r=ea(Di.l,or.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new Ue;Ue.NAMES=q0;var la=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ue(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Fs=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ni=new C,fs=new C,$h=new C,ps=new C,Nr=new C,Ur=new C,Fp=new C,Zh=new C,Jh=new C,Kh=new C,jh=new Gt,Qh=new Gt,ed=new Gt,io=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ni.subVectors(e,t),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ni.subVectors(s,t),fs.subVectors(n,t),$h.subVectors(e,t);let o=Ni.dot(Ni),a=Ni.dot(fs),l=Ni.dot($h),c=fs.dot(fs),u=fs.dot($h),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ps)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ps.x),l.addScaledVector(o,ps.y),l.addScaledVector(a,ps.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return jh.setScalar(0),Qh.setScalar(0),ed.setScalar(0),jh.fromBufferAttribute(e,t),Qh.fromBufferAttribute(e,n),ed.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(jh,r.x),o.addScaledVector(Qh,r.y),o.addScaledVector(ed,r.z),o}static isFrontFacing(e,t,n,s){return Ni.subVectors(n,t),fs.subVectors(e,t),Ni.cross(fs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),fs.subVectors(this.a,this.b),Ni.cross(fs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Nr.subVectors(s,n),Ur.subVectors(r,n),Zh.subVectors(e,n);let l=Nr.dot(Zh),c=Ur.dot(Zh);if(l<=0&&c<=0)return t.copy(n);Jh.subVectors(e,s);let u=Nr.dot(Jh),d=Ur.dot(Jh);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Nr,o);Kh.subVectors(e,r);let f=Nr.dot(Kh),p=Ur.dot(Kh);if(p>=0&&f<=p)return t.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Ur,a);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return Fp.subVectors(r,s),a=(d-u)/(d-u+(f-p)),t.copy(s).addScaledVector(Fp,a);let g=1/(m+_+h);return o=_*g,a=h*g,t.copy(n).addScaledVector(Nr,o).addScaledVector(Ur,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Si=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ui):Ui.fromBufferAttribute(r,o),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wl.copy(n.boundingBox)),wl.applyMatrix4(e.matrixWorld),this.union(wl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Wo),Tl.subVectors(this.max,Wo),Fr.subVectors(e.a,Wo),Or.subVectors(e.b,Wo),Br.subVectors(e.c,Wo),!td(i_,Fr,Or,Br,Tl)))return!1;Ds.subVectors(Or,Fr),Ns.subVectors(Br,Or),ar.subVectors(Fr,Br);let t=[0,-Ds.z,Ds.y,0,-Ns.z,Ns.y,0,-ar.z,ar.y,Ds.z,0,-Ds.x,Ns.z,0,-Ns.x,ar.z,0,-ar.x,-Ds.y,Ds.x,0,-Ns.y,Ns.x,0,-ar.y,ar.x,0];return td(t,Fr,Or,Br,Tl)?(Al.crossVectors(Ds,Ns),t=[Al.x,Al.y,Al.z],td(t,Fr,Or,Br,Tl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ms),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ms=[new C,new C,new C,new C,new C,new C,new C,new C],Ui=new C,wl=new Si,Fr=new C,Or=new C,Br=new C,Ds=new C,Ns=new C,ar=new C,Wo=new C,Tl=new C,Al=new C,lr=new C,i_=[1,0,0,0,1,0,0,0,1];function td(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){lr.fromArray(i,r);let a=s.x*Math.abs(lr.x)+s.y*Math.abs(lr.y)+s.z*Math.abs(lr.z),l=e.dot(lr),c=t.dot(lr),u=n.dot(lr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var dn=new C,El=new se,s_=0,fn=class extends Qi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:s_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$d,this.updateRanges=[],this.gpuType=qn,this.version=0,this._normalizationScale=e!==void 0?wu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)El.fromBufferAttribute(this,t),El.applyMatrix3(e),this.setXY(t,El.x,El.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jd(e,this.array)}};var so=class extends fn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ro=class extends fn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends fn{constructor(e,t,n){super(new Float32Array(e),t,n)}},r_=new Si,Xo=new C,nd=new C,_s=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):r_.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xo.subVectors(e,this.center);let t=Xo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Xo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xo.copy(e.center).add(nd)),this.expandByPoint(Xo.copy(e.center).sub(nd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},o_=0,_i=new Rt,id=new Vt,kr=new C,oi=new Si,qo=new Si,Zi=new C,Rl=new C,Cl=new C,Dt=class i extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:o_++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cx(e)?ro:so)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,t,n){return _i.makeTranslation(e,t,n),this.applyMatrix4(_i),this}scale(e,t,n){return _i.makeScale(e,t,n),this.applyMatrix4(_i),this}lookAt(e){return id.lookAt(e),id.updateMatrix(),this.applyMatrix4(id.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kr).negate(),this.translate(kr.x,kr.y,kr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];oi.setFromBufferAttribute(r),this.morphTargetsRelative?(Rl.addVectors(this.boundingBox.min,oi.min),Cl.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(Rl),this.boundingBox.expandByPoint(Cl)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];qo.setFromBufferAttribute(a),this.morphTargetsRelative?(Rl.addVectors(oi.min,qo.min),Cl.addVectors(oi.max,qo.max),oi.expandByPoint(Rl),oi.expandByPoint(Cl)):(oi.expandByPoint(qo.min),oi.expandByPoint(qo.max))}oi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Zi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Zi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Zi.fromBufferAttribute(a,c),l&&(kr.fromBufferAttribute(e,c),Zi.add(kr)),s=Math.max(s,n.distanceToSquared(Zi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new fn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new C,l[D]=new C;let u=new C,d=new C,h=new C,f=new se,p=new se,_=new se,m=new C,g=new C;function M(D,R,L){c[D]=c[R]=c[L]=1,u.fromBufferAttribute(n,D),d.fromBufferAttribute(n,R),h.fromBufferAttribute(n,L),f.fromBufferAttribute(r,D),p.fromBufferAttribute(r,R),_.fromBufferAttribute(r,L),d.sub(u),h.sub(u),p.sub(f),_.sub(f);let U=1/(p.x*_.y-_.x*p.y);isFinite(U)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(U),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(U),a[D].add(m),a[R].add(m),a[L].add(m),l[D].add(g),l[R].add(g),l[L].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let D=0,R=T.length;D<R;++D){let L=T[D],U=L.start,N=L.count;for(let B=U,V=Math.min(e.count,U+N);B<V;B+=3)M(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let S=new C,E=new C,b=new C,x=new C;function v(D){b.fromBufferAttribute(s,D),x.copy(b);let R=a[D];S.copy(R),S.sub(b.multiplyScalar(b.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),E.crossVectors(x,R);let U=E.dot(l[D])<0?-1:1;o.setXYZW(D,S.x,S.y,S.z,U)}for(let D=0,R=n.count;D<R;++D)c[D]&&v(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,u=new C,d=new C;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zi.fromBufferAttribute(e,t),Zi.normalize(),e.setXYZ(t,Zi.x,Zi.y,Zi.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*u;for(let g=0;g<u;g++)h[p++]=c[f++]}return new fn(h,u,d)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ca=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=$d,this.updateRanges=[],this.version=0,this.uuid=ws()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Op(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Op(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Op(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ws()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Hn=new C,oo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?wu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyMatrix4(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyNormalMatrix(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.transformDirection(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){oa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new fn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){oa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jd(e,this.data.array)}},sd=new C,a_=new C,l_=new rt,ai=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=sd.subVectors(n,t).cross(a_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(sd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||l_.getNormalMatrix(e),s=this.coplanarPoint(sd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},c_=0,es=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:c_++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=_o,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rd,this.blendDst=Cd,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=F0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nc,this.stencilZFail=nc,this.stencilZPass=nc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ai().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ao=class extends es{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zr,Yo=new C,Gr=new C,Vr=new C,Hr=new se,$o=new se,Y0=new Rt,Pl=new C,Zo=new C,Il=new C,Bp=new se,rd=new se,kp=new se,ua=class extends Vt{constructor(e=new ao){if(super(),this.isSprite=!0,this.type="Sprite",zr===void 0){zr=new Dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ca(t,5);zr.setIndex([0,1,2,0,2,3]),zr.setAttribute("position",new oo(n,3,0,!1)),zr.setAttribute("uv",new oo(n,2,3,!1))}this.geometry=zr,this.material=e,this.center=new se(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gr.setFromMatrixScale(this.matrixWorld),Y0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Vr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gr.multiplyScalar(-Vr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ll(Pl.set(-.5,-.5,0),Vr,o,Gr,s,r),Ll(Zo.set(.5,-.5,0),Vr,o,Gr,s,r),Ll(Il.set(.5,.5,0),Vr,o,Gr,s,r),Bp.set(0,0),rd.set(1,0),kp.set(1,1);let a=e.ray.intersectTriangle(Pl,Zo,Il,!1,Yo);if(a===null&&(Ll(Zo.set(-.5,.5,0),Vr,o,Gr,s,r),rd.set(0,1),a=e.ray.intersectTriangle(Pl,Il,Zo,!1,Yo),a===null))return;let l=e.ray.origin.distanceTo(Yo);l<e.near||l>e.far||t.push({distance:l,point:Yo.clone(),uv:io.getInterpolation(Yo,Pl,Zo,Il,Bp,rd,kp,new se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Ll(i,e,t,n,s,r){Hr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?($o.x=r*Hr.x-s*Hr.y,$o.y=s*Hr.x+r*Hr.y):$o.copy(Hr),i.copy(e),i.x+=$o.x,i.y+=$o.y,i.applyMatrix4(Y0)}var gs=new C,od=new C,Dl=new C,Nl=new C,lo=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gs.copy(this.origin).addScaledVector(this.direction,t),gs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){od.copy(e).add(t).multiplyScalar(.5),Dl.copy(t).sub(e).normalize(),Nl.copy(this.origin).sub(od);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Dl),a=Nl.dot(this.direction),l=-Nl.dot(Dl),c=Nl.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*l-a,h=o*a-l,p=r*u,d>=0)if(h>=-p)if(h<=p){let _=1/u;d*=_,h*=_,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(od).addScaledVector(Dl,h),f}intersectSphere(e,t){if(e.radius<0)return null;gs.subVectors(e.center,this.origin);let n=gs.dot(this.direction),s=gs.dot(gs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,gs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,p=t.x-o.x,_=t.y-o.y,m=t.z-o.z,g=n.x-o.x,M=n.y-o.y,T=n.z-o.z,S=Math.abs(l),E=Math.abs(c),b=Math.abs(u),x,v,D,R,L,U,N,B,V,W,H,$;if(S>=E&&S>=b?(D=l,U=d,V=p,$=g,l>=0?(x=c,v=u,R=h,L=f,N=_,B=m,W=M,H=T):(x=u,v=c,R=f,L=h,N=m,B=_,W=T,H=M)):E>=b?(D=c,U=h,V=_,$=M,c>=0?(x=u,v=l,R=f,L=d,N=m,B=p,W=T,H=g):(x=l,v=u,R=d,L=f,N=p,B=m,W=g,H=T)):(D=u,U=f,V=m,$=T,u>=0?(x=l,v=c,R=d,L=h,N=p,B=_,W=g,H=M):(x=c,v=l,R=h,L=d,N=_,B=p,W=M,H=g)),D===0)return null;let k=x/D,K=v/D,pe=1/D,we=R-k*U,He=L-K*U,j=N-k*V,ge=B-K*V,ie=W-k*$,ue=H-K*$,le=ie*ge-ue*j,Ce=we*ue-He*ie,Mt=j*He-ge*we;if(s){if(le<0||Ce<0||Mt<0)return null}else if((le<0||Ce<0||Mt<0)&&(le>0||Ce>0||Mt>0))return null;let Xe=le+Ce+Mt;if(Xe===0)return null;let nt=pe*(le*U+Ce*V+Mt*$);return(Xe>0?nt<0:nt>0)?null:this.at(nt/Xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nt=class extends es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Pd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},zp=new Rt,cr=new lo,Ul=new _s,Gp=new C,Fl=new C,Ol=new C,Bl=new C,Vp=new C,Hp=new C,Wp=new C,kl=new se,zl=new se,Gl=new se,ad=new Gt,Vl=new Gt,Xp=new C,Hl=new C,Be=class extends Vt{constructor(e=new Dt,t=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Vl.setScalar(0);for(let c=0,u=o.length;c<u;c++){let d=l[c];d!==0&&(ad.fromBufferAttribute(o[c],t),a?Vl.addScaledVector(ad,d):Vl.addScaledVector(ad.sub(n),d))}n.add(Vl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ul.copy(n.boundingSphere),Ul.applyMatrix4(r),cr.copy(e.ray).recast(e.near),!(Ul.containsPoint(cr.origin)===!1&&(cr.intersectSphere(Ul,Gp)===null||cr.origin.distanceToSquared(Gp)>(e.far-e.near)**2))&&(zp.copy(r).invert(),cr.copy(e.ray).applyMatrix4(zp),!(n.boundingBox!==null&&cr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,cr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],g=o[m.materialIndex],M=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let S=M,E=T;S<E;S+=3){let b=a.getX(S),x=a.getX(S+1),v=a.getX(S+2);s=Wl(this,g,e,n,c,u,d,b,x,v),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let M=a.getX(m),T=a.getX(m+1),S=a.getX(m+2);s=Wl(this,o,e,n,c,u,d,M,T,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],g=o[m.materialIndex],M=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=M,E=T;S<E;S+=3){let b=S,x=S+1,v=S+2;s=Wl(this,g,e,n,c,u,d,b,x,v),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let M=m,T=m+1,S=m+2;s=Wl(this,o,e,n,c,u,d,M,T,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function u_(i,e,t,n,s,r,o,a){let l;if(e.side===pn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ns,a),l===null)return null;Hl.copy(a),Hl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Hl);return c<t.near||c>t.far?null:{distance:c,point:Hl.clone(),object:i}}function Wl(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Fl),i.getVertexAttribute("position",l,Ol),i.getVertexAttribute("position",c,Bl);let u=u_(i,e,t,n,Fl,Ol,Bl,Xp);if(u){let d=new C;io.getBarycoord(Xp,Fl,Ol,Bl,d),s&&(i.getVertexAttribute("uv",a,kl),i.getVertexAttribute("uv",l,zl),i.getVertexAttribute("uv",c,Gl),u.uv=new se().addScaledVector(kl,d.x).addScaledVector(zl,d.y).addScaledVector(Gl,d.z)),r&&(i.getVertexAttribute("uv1",a,kl),i.getVertexAttribute("uv1",l,zl),i.getVertexAttribute("uv1",c,Gl),u.uv1=new se().addScaledVector(kl,d.x).addScaledVector(zl,d.y).addScaledVector(Gl,d.z)),o&&(i.getVertexAttribute("normal",a,Vp),i.getVertexAttribute("normal",l,Hp),i.getVertexAttribute("normal",c,Wp),u.normal=new C().addScaledVector(Vp,d.x).addScaledVector(Hp,d.y).addScaledVector(Wp,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new C,materialIndex:0};io.getNormal(Fl,Ol,Bl,h.normal),u.face=h,u.barycoord=d}return u}var ha=class extends An{constructor(e=null,t=1,n=1,s,r,o,a,l,c=tn,u=tn,d,h){super(null,o,a,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Os=class extends fn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Wr=new Rt,qp=new Rt,Xl=[],Yp=new Si,h_=new Rt,Jo=new Be,Ko=new _s,co=class extends Be{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Os(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,h_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wr),Yp.copy(e.boundingBox).applyMatrix4(Wr),this.boundingBox.union(Yp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _s),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wr),Ko.copy(e.boundingSphere).applyMatrix4(Wr),this.boundingSphere.union(Ko)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Jo.geometry=this.geometry,Jo.material=this.material,Jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ko.copy(this.boundingSphere),Ko.applyMatrix4(n),e.ray.intersectsSphere(Ko)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wr),qp.multiplyMatrices(n,Wr),Jo.matrixWorld=qp,Jo.raycast(e,Xl);for(let o=0,a=Xl.length;o<a;o++){let l=Xl[o];l.instanceId=r,l.object=this,t.push(l)}Xl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ha(new Float32Array(s*this.count),s,this.count,Hc,qn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ur=new _s,d_=new se(.5,.5),ql=new C,Bs=class{constructor(e=new ai,t=new ai,n=new ai,s=new ai,r=new ai,o=new ai){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],_=r[9],m=r[10],g=r[11],M=r[12],T=r[13],S=r[14],E=r[15];if(s[0].setComponents(c-o,f-u,g-p,E-M).normalize(),s[1].setComponents(c+o,f+u,g+p,E+M).normalize(),s[2].setComponents(c+a,f+d,g+_,E+T).normalize(),s[3].setComponents(c-a,f-d,g-_,E-T).normalize(),n)s[4].setComponents(l,h,m,S).normalize(),s[5].setComponents(c-l,f-h,g-m,E-S).normalize();else if(s[4].setComponents(c-l,f-h,g-m,E-S).normalize(),t===vi)s[5].setComponents(c+l,f+h,g+m,E+S).normalize();else if(t===Kr)s[5].setComponents(l,h,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(e){ur.center.set(0,0,0);let t=d_.distanceTo(e.center);return ur.radius=.7071067811865476+t,ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ql.x=s.normal.x>0?e.max.x:e.min.x,ql.y=s.normal.y>0?e.max.y:e.min.y,ql.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ql)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$p=new Rt,gc=class i{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];$p.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bs),n[s].setFromProjectionMatrix($p,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Bs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var xc=class extends es{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zp=new Rt,gd=new lo,Yl=new _s,$l=new C,da=class extends Vt{constructor(e=new Dt,t=new xc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yl.copy(n.boundingSphere),Yl.applyMatrix4(s),Yl.radius+=r,e.ray.intersectsSphere(Yl)===!1)return;Zp.copy(s).invert(),gd.copy(e.ray).applyMatrix4(Zp);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=h,_=f;p<_;p++){let m=c.getX(p);$l.fromBufferAttribute(d,m),Jp($l,m,l,s,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=h,_=f;p<_;p++)$l.fromBufferAttribute(d,p),Jp($l,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Jp(i,e,t,n,s,r,o){let a=gd.distanceSqToPoint(i);if(a<t){let l=new C;gd.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var fa=class extends An{constructor(e=[],t=bs,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},li=class extends An{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vs=class extends An{constructor(e,t,n=ki,s,r,o,a=tn,l=tn,c,u=ji,d=1){if(u!==ji&&u!==ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new eo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pa=class extends vs{constructor(e,t=ki,n=bs,s,r,o=tn,a=tn,l,c=ji){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ma=class extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pt=class i extends Dt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(d,2));function p(_,m,g,M,T,S,E,b,x,v,D){let R=S/x,L=E/v,U=S/2,N=E/2,B=b/2,V=x+1,W=v+1,H=0,$=0,k=new C;for(let K=0;K<W;K++){let pe=K*L-N;for(let we=0;we<V;we++){let He=we*R-U;k[_]=He*M,k[m]=pe*T,k[g]=B,c.push(k.x,k.y,k.z),k[_]=0,k[m]=0,k[g]=b>0?1:-1,u.push(k.x,k.y,k.z),d.push(we/x),d.push(1-K/v),H+=1}}for(let K=0;K<v;K++)for(let pe=0;pe<x;pe++){let we=h+pe+V*K,He=h+pe+V*(K+1),j=h+(pe+1)+V*(K+1),ge=h+(pe+1)+V*K;l.push(we,He,ge),l.push(He,j,ge),$+=6}a.addGroup(f,$,D),f+=$,h+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Bn=class i extends Dt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new C,u=new se;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(a,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},mt=class i extends Dt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],p=0,_=[],m=n/2,g=0;M(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new et(d,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(f,2));function M(){let S=new C,E=new C,b=0,x=(t-e)/n;for(let v=0;v<=r;v++){let D=[],R=v/r,L=R*(t-e)+e;for(let U=0;U<=s;U++){let N=U/s,B=N*l+a,V=Math.sin(B),W=Math.cos(B);E.x=L*V,E.y=-R*n+m,E.z=L*W,d.push(E.x,E.y,E.z),S.set(V,x,W).normalize(),h.push(S.x,S.y,S.z),f.push(N,1-R),D.push(p++)}_.push(D)}for(let v=0;v<s;v++)for(let D=0;D<r;D++){let R=_[D][v],L=_[D+1][v],U=_[D+1][v+1],N=_[D][v+1];(e>0||D!==0)&&(u.push(R,L,N),b+=3),(t>0||D!==r-1)&&(u.push(L,U,N),b+=3)}c.addGroup(g,b,0),g+=b}function T(S){let E=p,b=new se,x=new C,v=0,D=S===!0?e:t,R=S===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,m*R,0),h.push(0,R,0),f.push(.5,.5),p++;let L=p;for(let U=0;U<=s;U++){let B=U/s*l+a,V=Math.cos(B),W=Math.sin(B);x.x=D*W,x.y=m*R,x.z=D*V,d.push(x.x,x.y,x.z),h.push(0,R,0),b.x=V*.5+.5,b.y=W*.5*R+.5,f.push(b.x,b.y),p++}for(let U=0;U<s;U++){let N=E+U,B=L+U;S===!0?u.push(B,B+1,N):u.push(B+1,B,N),v+=3}c.addGroup(g,v,S===!0?1:2),g+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(o-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new se:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new C,s=[],r=[],o=[],a=new C,l=new Rt;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(_t(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(_t(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},uo=class extends ci{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_c=class extends uo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Qd(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,s(o,a,h,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Kp=new C,jp=new C,ld=new Qd,cd=new Qd,ud=new Qd,Fi=class extends ci{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new C){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(jp.subVectors(s[0],s[1]).add(s[0]),c=jp);let d=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Kp.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Kp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),ld.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,_,m),cd.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,_,m),ud.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(ld.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),cd.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),ud.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(ld.calc(l),cd.calc(l),ud.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Qp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function f_(i,e){let t=1-i;return t*t*e}function p_(i,e){return 2*(1-i)*i*e}function m_(i,e){return i*i*e}function ta(i,e,t,n){return f_(i,e)+p_(i,t)+m_(i,n)}function g_(i,e){let t=1-i;return t*t*t*e}function x_(i,e){let t=1-i;return 3*t*t*i*e}function __(i,e){return 3*(1-i)*i*i*e}function v_(i,e){return i*i*i*e}function na(i,e,t,n,s){return g_(i,e)+x_(i,t)+__(i,n)+v_(i,s)}var ga=class extends ci{constructor(e=new se,t=new se,n=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(na(e,s.x,r.x,o.x,a.x),na(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vc=class extends ci{constructor(e=new C,t=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(na(e,s.x,r.x,o.x,a.x),na(e,s.y,r.y,o.y,a.y),na(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xa=class extends ci{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yc=class extends ci{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends ci{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ta(e,s.x,r.x,o.x),ta(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends ci{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ta(e,s.x,r.x,o.x),ta(e,s.y,r.y,o.y),ta(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Qp(a,l.x,c.x,u.x,d.x),Qp(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this}},Mc=Object.freeze({__proto__:null,ArcCurve:_c,CatmullRomCurve3:Fi,CubicBezierCurve:ga,CubicBezierCurve3:vc,EllipseCurve:uo,LineCurve:xa,LineCurve3:yc,QuadraticBezierCurve:_a,QuadraticBezierCurve3:va,SplineCurve:ya}),Sc=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Mc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},fr=class extends Sc{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new xa(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new _a(this.currentPoint.clone(),new se(e,t),new se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ga(this.currentPoint.clone(),new se(e,t),new se(n,s),new se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ya(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new uo(e,t,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ks=class extends fr{constructor(e){super(e),this.uuid=ws(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new fr().fromJSON(s))}return this}};function y_(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=$0(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=T_(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let u=a,d=l;for(let h=t;h<s;h+=t){let f=i[h],p=i[h+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>d&&(d=p)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return Ma(r,o,t,a,l,c,0),o}function $0(i,e,t,n,s){let r;if(s===F_(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=e0(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=e0(o/n|0,i[o],i[o+1],r);return r&&ho(r,r.next)&&(ba(r),r=r.next),r}function pr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ho(t,t.next)||en(t.prev,t,t.next)===0)){if(ba(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ma(i,e,t,n,s,r,o){if(!i)return;!o&&r&&P_(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?S_(i,n,s,r):M_(i)){e.push(l.i,i.i,c.i),ba(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=b_(pr(i),e),Ma(i,e,t,n,s,r,2)):o===2&&w_(i,e,t,n,s,r):Ma(pr(i),e,t,n,s,r,1);break}}}function M_(i){let e=i.prev,t=i,n=i.next;if(en(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),d=Math.min(a,l,c),h=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=d&&p.y<=f&&jo(s,a,r,l,o,c,p.x,p.y)&&en(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function S_(i,e,t,n){let s=i.prev,r=i,o=i.next;if(en(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,d=r.y,h=o.y,f=Math.min(a,l,c),p=Math.min(u,d,h),_=Math.max(a,l,c),m=Math.max(u,d,h),g=xd(f,p,e,t,n),M=xd(_,m,e,t,n),T=i.prevZ,S=i.nextZ;for(;T&&T.z>=g&&S&&S.z<=M;){if(T.x>=f&&T.x<=_&&T.y>=p&&T.y<=m&&T!==s&&T!==o&&jo(a,u,l,d,c,h,T.x,T.y)&&en(T.prev,T,T.next)>=0||(T=T.prevZ,S.x>=f&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&jo(a,u,l,d,c,h,S.x,S.y)&&en(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;T&&T.z>=g;){if(T.x>=f&&T.x<=_&&T.y>=p&&T.y<=m&&T!==s&&T!==o&&jo(a,u,l,d,c,h,T.x,T.y)&&en(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;S&&S.z<=M;){if(S.x>=f&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&jo(a,u,l,d,c,h,S.x,S.y)&&en(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function b_(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ho(n,s)&&J0(n,t,t.next,s)&&Sa(n,s)&&Sa(s,n)&&(e.push(n.i,t.i,s.i),ba(t),ba(t.next),t=i=s),t=t.next}while(t!==i);return pr(t)}function w_(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&D_(o,a)){let l=K0(o,a);o=pr(o,o.next),l=pr(l,l.next),Ma(o,e,t,n,s,r,0),Ma(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function T_(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=$0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(L_(c))}s.sort(A_);for(let r=0;r<s.length;r++)t=E_(s[r],t);return t}function A_(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function E_(i,e){let t=R_(i,e);if(!t)return e;let n=K0(t,i);return pr(n,n.next),pr(t,t.next)}function R_(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(ho(i,t))return t;do{if(ho(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Z0(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Sa(t,i)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&C_(o,t)))&&(o=t,u=d)}t=t.next}while(t!==a);return o}function C_(i,e){return en(i.prev,i,e.prev)<0&&en(e.next,i,i.next)<0}function P_(i,e,t,n){let s=i;do s.z===0&&(s.z=xd(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,I_(s)}function I_(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function xd(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function L_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Z0(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function jo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Z0(i,e,t,n,s,r,o,a)}function D_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!N_(i,e)&&(Sa(i,e)&&Sa(e,i)&&U_(i,e)&&(en(i.prev,i,e.prev)||en(i,e.prev,e))||ho(i,e)&&en(i.prev,i,i.next)>0&&en(e.prev,e,e.next)>0)}function en(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ho(i,e){return i.x===e.x&&i.y===e.y}function J0(i,e,t,n){let s=Jl(en(i,e,t)),r=Jl(en(i,e,n)),o=Jl(en(t,n,i)),a=Jl(en(t,n,e));return!!(s!==r&&o!==a||s===0&&Zl(i,t,e)||r===0&&Zl(i,n,e)||o===0&&Zl(t,i,n)||a===0&&Zl(t,e,n))}function Zl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Jl(i){return i>0?1:i<0?-1:0}function N_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&J0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Sa(i,e){return en(i.prev,i,i.next)<0?en(i,e,i.next)>=0&&en(i,i.prev,e)>=0:en(i,e,i.prev)<0||en(i,i.next,e)<0}function U_(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function K0(i,e){let t=_d(i.i,i.x,i.y),n=_d(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function e0(i,e,t,n){let s=_d(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ba(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _d(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function F_(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var vd=class{static triangulate(e,t,n=2){return y_(e,t,n)}},hr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];t0(e),n0(n,e);let o=e.length;t.forEach(t0);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,n0(n,t[l]);let a=vd.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function t0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function n0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var mr=class i extends Dt{constructor(e=new ks([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new et(s,3)),this.setAttribute("uv",new et(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:O_,T,S=!1,E,b,x,v;if(g){T=g.getSpacedPoints(u),S=!0,h=!1;let re=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(u,re),b=new C,x=new C,v=new C}h||(m=0,f=0,p=0,_=0);let D=a.extractPoints(c),R=D.shape,L=D.holes;!hr.isClockWise(R)&&(R=R.reverse());for(let re=0,Te=L.length;re<Te;re++){let xe=L[re];hr.isClockWise(xe)&&(L[re]=xe.reverse())}function N(re){let xe=10000000000000001e-36,Fe=re[0];for(let Ee=1;Ee<=re.length;Ee++){let st=Ee%re.length,qe=re[st],ft=qe.x-Fe.x,St=qe.y-Fe.y,bt=ft*ft+St*St,G=Math.max(Math.abs(qe.x),Math.abs(qe.y),Math.abs(Fe.x),Math.abs(Fe.y)),rn=xe*G*G;if(bt<=rn){re.splice(st,1),Ee--;continue}Fe=qe}}N(R),L.forEach(N);let B=L.length,V=R;for(let re=0;re<B;re++){let Te=L[re];R=R.concat(Te)}function W(re,Te,xe){return Te||Qe("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(Te,xe)}let H=R.length;function $(re,Te,xe){let Fe,Ee,st,qe=re.x-Te.x,ft=re.y-Te.y,St=xe.x-re.x,bt=xe.y-re.y,G=qe*qe+ft*ft,rn=qe*bt-ft*St;if(Math.abs(rn)>Number.EPSILON){let vt=Math.sqrt(G),Ct=Math.sqrt(St*St+bt*bt),_e=Te.x-ft/vt,Jt=Te.y+qe/vt,Ze=xe.x-bt/Ct,Ke=xe.y+St/Ct,I=((Ze-_e)*bt-(Ke-Jt)*St)/(qe*bt-ft*St);Fe=_e+qe*I-re.x,Ee=Jt+ft*I-re.y;let w=Fe*Fe+Ee*Ee;if(w<=2)return new se(Fe,Ee);st=Math.sqrt(w/2)}else{let vt=!1;qe>Number.EPSILON?St>Number.EPSILON&&(vt=!0):qe<-Number.EPSILON?St<-Number.EPSILON&&(vt=!0):Math.sign(ft)===Math.sign(bt)&&(vt=!0),vt?(Fe=-ft,Ee=qe,st=Math.sqrt(G)):(Fe=qe,Ee=ft,st=Math.sqrt(G/2))}return new se(Fe/st,Ee/st)}let k=[];for(let re=0,Te=V.length,xe=Te-1,Fe=re+1;re<Te;re++,xe++,Fe++)xe===Te&&(xe=0),Fe===Te&&(Fe=0),k[re]=$(V[re],V[xe],V[Fe]);let K=[],pe,we=k.concat();for(let re=0,Te=B;re<Te;re++){let xe=L[re];pe=[];for(let Fe=0,Ee=xe.length,st=Ee-1,qe=Fe+1;Fe<Ee;Fe++,st++,qe++)st===Ee&&(st=0),qe===Ee&&(qe=0),pe[Fe]=$(xe[Fe],xe[st],xe[qe]);K.push(pe),we=we.concat(pe)}let He;if(m===0)He=hr.triangulateShape(V,L);else{let re=[],Te=[];for(let xe=0;xe<m;xe++){let Fe=xe/m,Ee=f*Math.cos(Fe*Math.PI/2),st=p*Math.sin(Fe*Math.PI/2)+_;for(let qe=0,ft=V.length;qe<ft;qe++){let St=W(V[qe],k[qe],st);Ce(St.x,St.y,-Ee),Fe===0&&re.push(St)}for(let qe=0,ft=B;qe<ft;qe++){let St=L[qe];pe=K[qe];let bt=[];for(let G=0,rn=St.length;G<rn;G++){let vt=W(St[G],pe[G],st);Ce(vt.x,vt.y,-Ee),Fe===0&&bt.push(vt)}Fe===0&&Te.push(bt)}}He=hr.triangulateShape(re,Te)}let j=He.length,ge=p+_;for(let re=0;re<H;re++){let Te=h?W(R[re],we[re],ge):R[re];S?(x.copy(E.normals[0]).multiplyScalar(Te.x),b.copy(E.binormals[0]).multiplyScalar(Te.y),v.copy(T[0]).add(x).add(b),Ce(v.x,v.y,v.z)):Ce(Te.x,Te.y,0)}for(let re=1;re<=u;re++)for(let Te=0;Te<H;Te++){let xe=h?W(R[Te],we[Te],ge):R[Te];S?(x.copy(E.normals[re]).multiplyScalar(xe.x),b.copy(E.binormals[re]).multiplyScalar(xe.y),v.copy(T[re]).add(x).add(b),Ce(v.x,v.y,v.z)):Ce(xe.x,xe.y,d/u*re)}for(let re=m-1;re>=0;re--){let Te=re/m,xe=f*Math.cos(Te*Math.PI/2),Fe=p*Math.sin(Te*Math.PI/2)+_;for(let Ee=0,st=V.length;Ee<st;Ee++){let qe=W(V[Ee],k[Ee],Fe);Ce(qe.x,qe.y,d+xe)}for(let Ee=0,st=L.length;Ee<st;Ee++){let qe=L[Ee];pe=K[Ee];for(let ft=0,St=qe.length;ft<St;ft++){let bt=W(qe[ft],pe[ft],Fe);S?Ce(bt.x,bt.y+T[u-1].y,T[u-1].x+xe):Ce(bt.x,bt.y,d+xe)}}}ie(),ue();function ie(){let re=s.length/3;if(h){let Te=0,xe=H*Te;for(let Fe=0;Fe<j;Fe++){let Ee=He[Fe];Mt(Ee[2]+xe,Ee[1]+xe,Ee[0]+xe)}Te=u+m*2,xe=H*Te;for(let Fe=0;Fe<j;Fe++){let Ee=He[Fe];Mt(Ee[0]+xe,Ee[1]+xe,Ee[2]+xe)}}else{for(let Te=0;Te<j;Te++){let xe=He[Te];Mt(xe[2],xe[1],xe[0])}for(let Te=0;Te<j;Te++){let xe=He[Te];Mt(xe[0]+H*u,xe[1]+H*u,xe[2]+H*u)}}n.addGroup(re,s.length/3-re,0)}function ue(){let re=s.length/3,Te=0;le(V,Te),Te+=V.length;for(let xe=0,Fe=L.length;xe<Fe;xe++){let Ee=L[xe];le(Ee,Te),Te+=Ee.length}n.addGroup(re,s.length/3-re,1)}function le(re,Te){let xe=re.length;for(;--xe>=0;){let Fe=xe,Ee=xe-1;Ee<0&&(Ee=re.length-1);for(let st=0,qe=u+m*2;st<qe;st++){let ft=H*st,St=H*(st+1),bt=Te+Fe+ft,G=Te+Ee+ft,rn=Te+Ee+St,vt=Te+Fe+St;Xe(bt,G,rn,vt)}}}function Ce(re,Te,xe){l.push(re),l.push(Te),l.push(xe)}function Mt(re,Te,xe){nt(re),nt(Te),nt(xe);let Fe=s.length/3,Ee=M.generateTopUV(n,s,Fe-3,Fe-2,Fe-1);gt(Ee[0]),gt(Ee[1]),gt(Ee[2])}function Xe(re,Te,xe,Fe){nt(re),nt(Te),nt(Fe),nt(Te),nt(xe),nt(Fe);let Ee=s.length/3,st=M.generateSideWallUV(n,s,Ee-6,Ee-3,Ee-2,Ee-1);gt(st[0]),gt(st[1]),gt(st[3]),gt(st[1]),gt(st[2]),gt(st[3])}function nt(re){s.push(l[re*3+0]),s.push(l[re*3+1]),s.push(l[re*3+2])}function gt(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return B_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Mc[s.type]().fromJSON(s)),new i(n,e.options)}},O_={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new se(r,o),new se(a,l),new se(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[s*3],f=e[s*3+1],p=e[s*3+2],_=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new se(o,1-l),new se(c,1-d),new se(h,1-p),new se(_,1-g)]:[new se(a,1-l),new se(u,1-d),new se(f,1-p),new se(m,1-g)]}};function B_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Oi=class i extends Dt{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=_t(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,d=new C,h=new se,f=new C,p=new C,_=new C,m=0,g=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,f.x=g*1,f.y=-m,f.z=g*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let M=0;M<=t;M++){let T=n+M*u*s,S=Math.sin(T),E=Math.cos(T);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*S,d.y=e[b].y,d.z=e[b].x*E,o.push(d.x,d.y,d.z),h.x=M/t,h.y=b/(e.length-1),a.push(h.x,h.y);let x=l[3*b+0]*S,v=l[3*b+1],D=l[3*b+0]*E;c.push(x,v,D)}}for(let M=0;M<t;M++)for(let T=0;T<e.length-1;T++){let S=T+M*e.length,E=S,b=S+e.length,x=S+e.length+1,v=S+1;r.push(E,b,v),r.push(x,v,b)}this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("uv",new et(a,2)),this.setAttribute("normal",new et(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Bt=class i extends Dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,d=e/a,h=t/l,f=[],p=[],_=[],m=[];for(let g=0;g<u;g++){let M=g*h-o;for(let T=0;T<c;T++){let S=T*d-r;p.push(S,-M,0),_.push(0,0,1),m.push(T/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){let T=M+c*g,S=M+c*(g+1),E=M+1+c*(g+1),b=M+1+c*g;f.push(T,S,b),f.push(S,E,b)}this.setIndex(f),this.setAttribute("position",new et(p,3)),this.setAttribute("normal",new et(_,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Xn=class i extends Dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new C,h=new C,f=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let M=[],T=g/n,S=o+T*a,E=e*Math.cos(S),b=Math.sqrt(e*e-E*E),x=0;g===0&&o===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let v=0;v<=t;v++){let D=v/t,R=s+D*r;d.x=-b*Math.cos(R),d.y=E,d.z=b*Math.sin(R),p.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),m.push(D+x,1-T),M.push(c++)}u.push(M)}for(let g=0;g<n;g++)for(let M=0;M<t;M++){let T=u[g][M+1],S=u[g][M],E=u[g+1][M],b=u[g+1][M+1];(g!==0||o>0)&&f.push(T,S,b),(g!==n-1||l<Math.PI)&&f.push(S,E,b)}this.setIndex(f),this.setAttribute("position",new et(p,3)),this.setAttribute("normal",new et(_,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var nn=class i extends Dt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new C,f=new C,p=new C;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let g=0;g<=s;g++){let M=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(M),f.y=(e+t*Math.cos(m))*Math.sin(M),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),p.subVectors(f,h).normalize(),u.push(p.x,p.y,p.z),d.push(g/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,M=(s+1)*(_-1)+m-1,T=(s+1)*(_-1)+m,S=(s+1)*_+m;l.push(g,M,S),l.push(M,T,S)}this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ys=class i extends Dt{constructor(e=new va(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,l=new C,c=new se,u=new C,d=[],h=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new et(d,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(f,2));function _(){for(let T=0;T<t;T++)m(T);m(r===!1?t:0),M(),g()}function m(T){u=e.getPointAt(T/t,u);let S=o.normals[T],E=o.binormals[T];for(let b=0;b<=s;b++){let x=b/s*Math.PI*2,v=Math.sin(x),D=-Math.cos(x);l.x=D*S.x+v*E.x,l.y=D*S.y+v*E.y,l.z=D*S.z+v*E.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let T=1;T<=t;T++)for(let S=1;S<=s;S++){let E=(s+1)*(T-1)+(S-1),b=(s+1)*T+(S-1),x=(s+1)*T+S,v=(s+1)*(T-1)+S;p.push(E,b,v),p.push(b,x,v)}}function M(){for(let T=0;T<=t;T++)for(let S=0;S<=s;S++)c.x=T/t,c.y=S/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Mc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Sr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(i0(s))s.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(i0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function kn(i){let e={};for(let t=0;t<i.length;t++){let n=Sr(i[t]);for(let s in n)e[s]=n[s]}return e}function i0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function k_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ef(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}var za={clone:Sr,merge:kn},z_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,G_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends es{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=z_,this.fragmentShader=G_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sr(e.uniforms),this.uniformsGroups=k_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ue().setHex(s.value);break;case"v2":this.uniforms[n].value=new se().fromArray(s.value);break;case"v3":this.uniforms[n].value=new C().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Rt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},bc=class extends cn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ve=class extends es{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bu,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gr=class extends Ve{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return _t(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return yi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){yi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var wc=class extends es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=N0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tc=class extends es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Kl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var zs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ac=class extends zs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fd,endingEnd:fd}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case pd:r=e,a=2*t-n;break;case md:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pd:o=e,l=2*n-t;break;case md:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),_=p*p,m=_*p,g=-h*m+2*h*_-h*p,M=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*p+1,T=(-1-f)*m+(1.5+f)*_+.5*p,S=f*m-f*_;for(let E=0;E!==a;++E)r[E]=g*o[u+E]+M*o[c+E]+T*o[l+E]+S*o[d+E];return r}},Ec=class extends zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},Rc=class extends zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Cc=class extends zs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-t)/(s-t),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}let h=a*2,f=e-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],g=f*h+p*2,M=d[g],T=d[g+1],S=e*h+p*2,E=u[S],b=u[S+1],x=H_(n,t,M,E,s);r[p]=j0(x,_,T,b,m)}return r}};function j0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function V_(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function H_(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=j0(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=V_(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ui=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xr(t,this.TimeBufferType),this.values=Xr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xr(e.times,Array),values:Xr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Kl(e.settings)&&(n.settings={inTangents:Xr(e.settings.inTangents,Array),outTangents:Xr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Cc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ia:t=this.InterpolantFactoryMethodDiscrete;break;case dc:t=this.InterpolantFactoryMethodLinear;break;case tc:t=this.InterpolantFactoryMethodSmooth;break;case dd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return it("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ia;case this.InterpolantFactoryMethodLinear:return dc;case this.InterpolantFactoryMethodSmooth:return tc;case this.InterpolantFactoryMethodBezier:return dd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Kl(this.settings)&&(s0(this.settings.inTangents,e),s0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Kl(this.settings)&&(r0(this.settings.inTangents,e),r0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Qe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Ix(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===tc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let _=t[d+p];if(_!==t[h+p]||_!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Kl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function s0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function r0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=dc;var Gs=class extends ui{constructor(e,t,n){super(e,t,n)}};Gs.prototype.ValueTypeName="bool";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=ia;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}};Pc.prototype.ValueTypeName="color";var Ic=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}};Ic.prototype.ValueTypeName="number";var Lc=class extends zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)ln.slerpFlat(r,0,o,c-a,o,c,l);return r}},wa=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Lc(this.times,this.values,this.getValueSize(),e)}};wa.prototype.ValueTypeName="quaternion";wa.prototype.InterpolantFactoryMethodSmooth=void 0;var Vs=class extends ui{constructor(e,t,n){super(e,t,n)}};Vs.prototype.ValueTypeName="string";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=ia;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Dc=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}};Dc.prototype.ValueTypeName="vector";var ic={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(o0(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!o0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function o0(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Nc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Q0=new Nc,fo=class{constructor(e){this.manager=e!==void 0?e:Q0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};fo.DEFAULT_MATERIAL_NAME="__DEFAULT";var qr=new WeakMap,Uc=class extends fo{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ic.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=qr.get(o);d===void 0&&(d=[],qr.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=jr("img");function l(){u(),t&&t(this);let d=qr.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}qr.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),ic.remove(`image:${e}`);let h=qr.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(d)}qr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ic.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var ts=class extends fo{constructor(e){super(e)}load(e,t,n,s){let r=new An,o=new Uc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},po=class extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ta=class extends po{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},hd=new Rt,a0=new C,l0=new C,Aa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new Gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;a0.setFromMatrixPosition(e.matrixWorld),t.position.copy(a0),l0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(l0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){hd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(hd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Kr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(hd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},jl=new C,Ql=new ln,Ji=new C,Ea=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(jl,Ql,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jl,Ql,Ji.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(jl,Ql,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jl,Ql,Ji.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Us=new C,c0=new se,u0=new se,Cn=class extends Ea{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Qo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dr*2*Math.atan(Math.tan(Qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Us.x,Us.y).multiplyScalar(-e/Us.z),Us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Us.x,Us.y).multiplyScalar(-e/Us.z)}getViewSize(e,t){return this.getViewBounds(e,c0,u0),t.subVectors(u0,c0)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Qo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yd=class extends Aa{constructor(){super(new Cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=dr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},xr=class extends po{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new yd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Md=class extends Aa{constructor(){super(new Cn(90,1,.5,500)),this.isPointLightShadow=!0}},_r=class extends po{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Md}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},mo=class extends Ea{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ra=class extends Dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Yr=-90,$r=1,go=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(Yr,$r,e,t);s.layers=this.layers,this.add(s);let r=new Cn(Yr,$r,e,t);r.layers=this.layers,this.add(r);let o=new Cn(Yr,$r,e,t);o.layers=this.layers,this.add(o);let a=new Cn(Yr,$r,e,t);a.layers=this.layers,this.add(a);let l=new Cn(Yr,$r,e,t);l.layers=this.layers,this.add(l);let c=new Cn(Yr,$r,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Fc=class extends Cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var tf="\\[\\]\\.:\\/",W_=new RegExp("["+tf+"]","g"),nf="[^"+tf+"]",X_="[^"+tf.replace("\\.","")+"]",q_=/((?:WC+[\/:])*)/.source.replace("WC",nf),Y_=/(WCOD+)?/.source.replace("WCOD",X_),$_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nf),Z_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nf),J_=new RegExp("^"+q_+Y_+$_+Z_+"$"),K_=["material","materials","bones","map"],ec=["__proto__","constructor","prototype"],Sd=class{constructor(e,t,n){let s=n||qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},qt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(W_,"")}static parseTrackName(e){let t=J_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);K_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(ec.includes(n)||ec.includes(t.objectIndex)||ec.includes(s)||ec.includes(r)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=Sd;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gb=new Float32Array(1);var h0=new Rt,Ca=class{constructor(e,t,n=0,s=1/0){this.ray=new lo(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new to,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return h0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(h0),this}intersectObject(e,t=!0,n=[]){return bd(e,this,n,t),n.sort(d0),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)bd(e[s],this,n,t);return n.sort(d0),n}};function d0(i,e){return i.distance-e.distance}function bd(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)bd(r[o],e,t,!0)}}var wd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function sf(i,e,t,n){let s=j_(n);switch(t){case Hd:return i*e;case Hc:return i*e/s.components*s.byteLength;case Wc:return i*e/s.components*s.byteLength;case Ws:return i*e*2/s.components*s.byteLength;case Xc:return i*e*2/s.components*s.byteLength;case Wd:return i*e*3/s.components*s.byteLength;case zi:return i*e*4/s.components*s.byteLength;case qc:return i*e*4/s.components*s.byteLength;case Da:case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ua:case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $c:case Jc:return Math.max(i,16)*Math.max(e,8)/4;case Yc:case Zc:return Math.max(i,8)*Math.max(e,8)/2;case Kc:case jc:case eu:case tu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qc:case Oa:case nu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case iu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case su:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ru:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ou:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case au:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case lu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case cu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case uu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case hu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case du:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case fu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case pu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case mu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case gu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xu:case _u:case vu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case yu:case Mu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ba:case Su:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function j_(i){switch(i){case jn:case kd:return{byteLength:1,components:1};case yo:case zd:case Ln:return{byteLength:2,components:1};case Gc:case Vc:return{byteLength:2,components:4};case ki:case zc:case qn:return{byteLength:4,components:1};case Gd:case Vd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Mm(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ov(i){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let p=1;p<h.length;p++){let _=h[f],m=h[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++f,h[f]=m)}h.length=f+1;for(let p=0,_=h.length;p<_;p++){let m=h[p];i.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var av=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lv=`#ifdef USE_ALPHAHASH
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
#endif`,cv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,uv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fv=`#ifdef USE_AOMAP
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
#endif`,pv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mv=`#ifdef USE_BATCHING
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
#endif`,gv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_v=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yv=`#ifdef USE_IRIDESCENCE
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
#endif`,Mv=`#ifdef USE_BUMPMAP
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
#endif`,Sv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Av=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ev=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pv=`#define PI 3.141592653589793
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
} // validated`,Iv=`vec3 transformedNormal = objectNormal;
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
#endif`,Lv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ov=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bv=`#ifdef USE_ENVMAP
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
#endif`,kv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zv=`#ifdef USE_ENVMAP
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
#endif`,Gv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vv=`#ifdef USE_ENVMAP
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
#endif`,Hv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yv=`#ifdef USE_GRADIENTMAP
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
}`,$v=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jv=`#ifdef USE_ANISOTROPY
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
#endif`,Qv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ty=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,iy=`PhysicalMaterial material;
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
#endif`,sy=`uniform sampler2D dfgLUT;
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
}`,ry=`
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
#endif`,oy=`#if defined( RE_IndirectDiffuse )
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
#endif`,ay=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ly=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,py=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,my=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gy=`#if defined( USE_POINTS_UV )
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
#endif`,xy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_y=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yy=`#if defined( USE_MORPHCOLORS )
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
#endif`,My=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sy=`#ifdef USE_MORPHTARGETS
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
#endif`,by=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ty=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ay=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ey=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ry=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cy=`#ifdef USE_NORMALMAP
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
#endif`,Py=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Iy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ly=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ny=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Uy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Oy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,By=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ky=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xy=`float getShadowMask() {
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
}`,qy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yy=`#ifdef USE_SKINNING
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
#endif`,$y=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zy=`#ifdef USE_SKINNING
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
#endif`,Jy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ky=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,eM=`#ifdef USE_TRANSMISSION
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
#endif`,tM=`#ifdef USE_TRANSMISSION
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
#endif`,nM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,oM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,aM=`uniform sampler2D t2D;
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
}`,lM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cM=`uniform float backgroundBlurriness;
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
}`,uM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dM=`#include <common>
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
}`,fM=`#if DEPTH_PACKING == 3200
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
}`,pM=`#define DISTANCE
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
}`,mM=`#define DISTANCE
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
}`,gM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_M=`uniform float scale;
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
}`,vM=`uniform vec3 diffuse;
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
}`,yM=`#include <common>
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
}`,MM=`uniform vec3 diffuse;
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
}`,SM=`#define LAMBERT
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
}`,bM=`#define LAMBERT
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
}`,wM=`#define MATCAP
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
}`,TM=`#define MATCAP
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
}`,AM=`#define NORMAL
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
}`,EM=`#define NORMAL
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
}`,RM=`#define PHONG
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
}`,CM=`#define PHONG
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
}`,PM=`#define STANDARD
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
}`,IM=`#define STANDARD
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
}`,LM=`#define TOON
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
}`,DM=`#define TOON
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
}`,NM=`uniform float size;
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
}`,UM=`uniform vec3 diffuse;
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
}`,FM=`#include <common>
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
}`,OM=`uniform vec3 color;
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
}`,BM=`uniform float rotation;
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
}`,kM=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:av,alphahash_pars_fragment:lv,alphamap_fragment:cv,alphamap_pars_fragment:uv,alphatest_fragment:hv,alphatest_pars_fragment:dv,aomap_fragment:fv,aomap_pars_fragment:pv,batching_pars_vertex:mv,batching_vertex:gv,begin_vertex:xv,beginnormal_vertex:_v,bsdfs:vv,iridescence_fragment:yv,bumpmap_pars_fragment:Mv,clipping_planes_fragment:Sv,clipping_planes_pars_fragment:bv,clipping_planes_pars_vertex:wv,clipping_planes_vertex:Tv,color_fragment:Av,color_pars_fragment:Ev,color_pars_vertex:Rv,color_vertex:Cv,common:Pv,defaultnormal_vertex:Iv,displacementmap_pars_vertex:Lv,displacementmap_vertex:Dv,emissivemap_fragment:Nv,emissivemap_pars_fragment:Uv,colorspace_fragment:Fv,colorspace_pars_fragment:Ov,envmap_fragment:Bv,envmap_common_pars_fragment:kv,envmap_pars_fragment:zv,envmap_pars_vertex:Gv,envmap_physical_pars_fragment:jv,envmap_vertex:Vv,fog_vertex:Hv,fog_pars_vertex:Wv,fog_fragment:Xv,fog_pars_fragment:qv,gradientmap_pars_fragment:Yv,lightmap_pars_fragment:$v,lights_lambert_fragment:Zv,lights_lambert_pars_fragment:Jv,lights_pars_begin:Kv,lights_toon_fragment:Qv,lights_toon_pars_fragment:ey,lights_phong_fragment:ty,lights_phong_pars_fragment:ny,lights_physical_fragment:iy,lights_physical_pars_fragment:sy,lights_fragment_begin:ry,lights_fragment_maps:oy,lights_fragment_end:ay,lightprobes_pars_fragment:ly,logdepthbuf_fragment:cy,logdepthbuf_pars_fragment:uy,logdepthbuf_pars_vertex:hy,logdepthbuf_vertex:dy,map_fragment:fy,map_pars_fragment:py,map_particle_fragment:my,map_particle_pars_fragment:gy,metalnessmap_fragment:xy,metalnessmap_pars_fragment:_y,morphinstance_vertex:vy,morphcolor_vertex:yy,morphnormal_vertex:My,morphtarget_pars_vertex:Sy,morphtarget_vertex:by,normal_fragment_begin:wy,normal_fragment_maps:Ty,normal_pars_fragment:Ay,normal_pars_vertex:Ey,normal_vertex:Ry,normalmap_pars_fragment:Cy,clearcoat_normal_fragment_begin:Py,clearcoat_normal_fragment_maps:Iy,clearcoat_pars_fragment:Ly,iridescence_pars_fragment:Dy,opaque_fragment:Ny,packing:Uy,premultiplied_alpha_fragment:Fy,project_vertex:Oy,dithering_fragment:By,dithering_pars_fragment:ky,roughnessmap_fragment:zy,roughnessmap_pars_fragment:Gy,shadowmap_pars_fragment:Vy,shadowmap_pars_vertex:Hy,shadowmap_vertex:Wy,shadowmask_pars_fragment:Xy,skinbase_vertex:qy,skinning_pars_vertex:Yy,skinning_vertex:$y,skinnormal_vertex:Zy,specularmap_fragment:Jy,specularmap_pars_fragment:Ky,tonemapping_fragment:jy,tonemapping_pars_fragment:Qy,transmission_fragment:eM,transmission_pars_fragment:tM,uv_pars_fragment:nM,uv_pars_vertex:iM,uv_vertex:sM,worldpos_vertex:rM,background_vert:oM,background_frag:aM,backgroundCube_vert:lM,backgroundCube_frag:cM,cube_vert:uM,cube_frag:hM,depth_vert:dM,depth_frag:fM,distance_vert:pM,distance_frag:mM,equirect_vert:gM,equirect_frag:xM,linedashed_vert:_M,linedashed_frag:vM,meshbasic_vert:yM,meshbasic_frag:MM,meshlambert_vert:SM,meshlambert_frag:bM,meshmatcap_vert:wM,meshmatcap_frag:TM,meshnormal_vert:AM,meshnormal_frag:EM,meshphong_vert:RM,meshphong_frag:CM,meshphysical_vert:PM,meshphysical_frag:IM,meshtoon_vert:LM,meshtoon_frag:DM,points_vert:NM,points_frag:UM,shadow_vert:FM,shadow_frag:OM,sprite_vert:BM,sprite_frag:kM},Ha=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new fa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pt(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:Sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Bi});r.uniforms.tEquirect.value=t;let o=new Be(s,r),a=t.minFilter;return t.minFilter===yr&&(t.minFilter=Wn),new go(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Eu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new go(1,10,null),this._boxMesh=new Be(new pt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===bs||e.mapping===Hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=tm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=em(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=em(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ru(i,e,t){return new Ha(i,{minFilter:yr,generateMipmaps:e,type:Ln,colorSpace:sa,depthBuffer:t})}function bo(i,e,t){return new cn({name:i,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:pn,blending:Bi,depthTest:!1,depthWrite:!1})}function em(i){return bo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function tm(i){return bo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var zM=256,nm=256,GM=512,af=class{constructor(e){this._cubeMapGenerator=new Eu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ka(6/r),16),zM),a=Math.min(2*o,nm),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ru(o,!1,!1),n.texture.minFilter=Wn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=VM());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===bs||e.mapping===Hs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ka(s),nm),GM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ru(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function VM(){return bo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ne={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},os={basic:{uniforms:kn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:kn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:kn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:kn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:kn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:kn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:kn([Ne.points,Ne.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:kn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:kn([Ne.common,Ne.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:kn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:kn([Ne.sprite,Ne.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:kn([Ne.common,Ne.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:kn([Ne.lights,Ne.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};os.physical={uniforms:kn([os.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var Tu={r:0,b:0,g:0},HM=new Rt,Sm=new rt;Sm.set(-1,0,0,0,1,0,0,0,1);function WM(i,e,t,n,s,r){let o=new Ue(0),a=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,p=null;function _(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let x=b.mapping;(x===bs||x===Hs||x===Ia||x===La)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(E):b=e.get(b)}return b}function m(E){let b=E.background,x=f.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(E,x));let v=E.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==v){let D=b.image;if(!(D&&(b.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new af(i)),x.renderTarget=p.fromTexture(b,v,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=v}return x.renderTarget.texture}function g(E){let b=!1,x=_(E);x===null?T(o,a):x&&x.isColor&&(T(x,1),b=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(E,b){let x=_(b);x&&x.isCubeTexture?(c===void 0&&(c=new Be(new pt(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:Sr(os.backgroundCube.uniforms),vertexShader:os.backgroundCube.vertexShader,fragmentShader:os.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(HM.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Sm),c.material.toneMapped=Et.getTransfer(x.colorSpace)!==Ot,(u!==x||d!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Be(new Bt(2,2),new cn({name:"BackgroundMaterial",uniforms:Sr(os.background.uniforms),vertexShader:os.background.vertexShader,fragmentShader:os.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Et.getTransfer(x.colorSpace)!==Ot,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function T(E,b){E.getRGB(Tu,ef(i)),t.buffers.color.setClear(Tu.r,Tu.g,Tu.b,b,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(E,b=1){o.set(E),a=b,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,T(o,a)},render:g,addToRenderList:M,dispose:S}}function XM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(L,U,N,B,V){let W=!1,H=d(L,B,N,U);r!==H&&(r=H,c(r.object)),W=f(L,B,N,V),W&&p(L,B,N,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,S(L,U,N,B),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function d(L,U,N,B){let V=B.wireframe===!0,W=n[U.id];W===void 0&&(W={},n[U.id]=W);let H=L.isInstancedMesh===!0?L.id:0,$=W[H];$===void 0&&($={},W[H]=$);let k=$[N.id];k===void 0&&(k={},$[N.id]=k);let K=k[V];return K===void 0&&(K=h(l()),k[V]=K),K}function h(L){let U=[],N=[],B=[];for(let V=0;V<t;V++)U[V]=0,N[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:N,attributeDivisors:B,object:L,attributes:{},index:null}}function f(L,U,N,B){let V=r.attributes,W=U.attributes,H=0,$=N.getAttributes();for(let k in $)if($[k].location>=0){let pe=V[k],we=W[k];if(we===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(we=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(we=L.instanceColor)),pe===void 0||pe.attribute!==we||we&&pe.data!==we.data)return!0;H++}return r.attributesNum!==H||r.index!==B}function p(L,U,N,B){let V={},W=U.attributes,H=0,$=N.getAttributes();for(let k in $)if($[k].location>=0){let pe=W[k];pe===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(pe=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(pe=L.instanceColor));let we={};we.attribute=pe,pe&&pe.data&&(we.data=pe.data),V[k]=we,H++}r.attributes=V,r.attributesNum=H,r.index=B}function _(){let L=r.newAttributes;for(let U=0,N=L.length;U<N;U++)L[U]=0}function m(L){g(L,0)}function g(L,U){let N=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;N[L]=1,B[L]===0&&(i.enableVertexAttribArray(L),B[L]=1),V[L]!==U&&(i.vertexAttribDivisor(L,U),V[L]=U)}function M(){let L=r.newAttributes,U=r.enabledAttributes;for(let N=0,B=U.length;N<B;N++)U[N]!==L[N]&&(i.disableVertexAttribArray(N),U[N]=0)}function T(L,U,N,B,V,W,H){H===!0?i.vertexAttribIPointer(L,U,N,V,W):i.vertexAttribPointer(L,U,N,B,V,W)}function S(L,U,N,B){_();let V=B.attributes,W=N.getAttributes(),H=U.defaultAttributeValues;for(let $ in W){let k=W[$];if(k.location>=0){let K=V[$];if(K===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(K=L.instanceColor)),K!==void 0){let pe=K.normalized,we=K.itemSize,He=e.get(K);if(He===void 0)continue;let j=He.buffer,ge=He.type,ie=He.bytesPerElement,ue=ge===i.INT||ge===i.UNSIGNED_INT||K.gpuType===zc;if(K.isInterleavedBufferAttribute){let le=K.data,Ce=le.isInterleavedBuffer===!0?le.stride:le.itemSize,Mt=K.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let Xe=0;Xe<k.locationSize;Xe++)g(k.location+Xe,le.meshPerAttribute);L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Xe=0;Xe<k.locationSize;Xe++)m(k.location+Xe);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Xe=0;Xe<k.locationSize;Xe++)T(k.location+Xe,we/k.locationSize,ge,pe,Ce*ie,(Mt+we/k.locationSize*Xe)*ie,ue)}else{if(K.isInstancedBufferAttribute){for(let le=0;le<k.locationSize;le++)g(k.location+le,K.meshPerAttribute);L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let le=0;le<k.locationSize;le++)m(k.location+le);i.bindBuffer(i.ARRAY_BUFFER,j);for(let le=0;le<k.locationSize;le++)T(k.location+le,we/k.locationSize,ge,pe,we*ie,we/k.locationSize*le*ie,ue)}}else if(H!==void 0){let pe=H[$];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(k.location,pe);break;case 3:i.vertexAttrib3fv(k.location,pe);break;case 4:i.vertexAttrib4fv(k.location,pe);break;default:i.vertexAttrib1fv(k.location,pe)}}}}M()}function E(){D();for(let L in n){let U=n[L];for(let N in U){let B=U[N];for(let V in B){let W=B[V];for(let H in W)u(W[H].object),delete W[H];delete B[V]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let U=n[L.id];for(let N in U){let B=U[N];for(let V in B){let W=B[V];for(let H in W)u(W[H].object),delete W[H];delete B[V]}}delete n[L.id]}function x(L){for(let U in n){let N=n[U];for(let B in N){let V=N[B];if(V[L.id]===void 0)continue;let W=V[L.id];for(let H in W)u(W[H].object),delete W[H];delete V[L.id]}}}function v(L){for(let U in n){let N=n[U],B=L.isInstancedMesh===!0?L.id:0,V=N[B];if(V!==void 0){for(let W in V){let H=V[W];for(let $ in H)u(H[$].object),delete H[$];delete V[W]}delete N[B],Object.keys(N).length===0&&delete n[U]}}}function D(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function qM(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function YM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==zi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let v=x===Ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==jn&&x!==qn&&!v&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(it("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:S,maxSamples:E,samples:b}}function $M(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ai,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let M=r?0:n,T=M*4,S=g.clippingState||null;l.value=S,S=u(p,h,T,f);for(let E=0;E!==T;++E)S[E]=t[E];g.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,p){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=f+_*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,S=f;T!==_;++T,S+=4)o.copy(d[T]).applyMatrix4(M,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var im=256,ZM=3,JM=20,bm=256,wm=16,KM=3,jM=new C,QM=new Ue,So=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Eu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=jM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(QM));let m=new go(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(im,ka(e))}_fromTexture(e,t){e.mapping===bs||e.mapping===Hs?this._setSize(e.image.length===0?im:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ru(e,!1,!1),n=Math.log2(e)-ZM;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ru(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=eS(),this._integrationMaterial=tS());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/wm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-KM)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(bm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=nS());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function eS(){return bo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bm}u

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
	`)}function tS(){return bo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wm}},`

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
	`)}function nS(){return bo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${JM}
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
	`)}function iS(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Ia||f===La)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let _=new Ha(p.height);return _.fromEquirectangularTexture(i,h),e.set(h,_),h.addEventListener("dispose",c),a(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===Ia||f===La,_=f===bs||f===Hs;if(p||_){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new So(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let M=h.image;return p&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new So(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,f){return f===Ia?h.mapping=bs:f===La&&(h.mapping=Hs),h}function l(h){let f=0,p=6;for(let _=0;_<p;_++)h[_]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function sS(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&yi("WebGLRenderer: "+n+" extension not supported."),s}}}function rS(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function d(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let M=_!==null?_.count:m.count-1,T=m.count>=65535?ro:so,S=new T(Math.ceil(M/3)*6,1),E=S.array;if(_!==null){let x=_.array;g=_.version;for(let v=0,D=0;v<M;v+=3){let R=x[v+0],L=x[v+1],U=x[v+2];E[D++]=R,E[D++]=L,E[D++]=L,E[D++]=U,E[D++]=U,E[D++]=R}}else{g=m.version;for(let x=0,v=0;x<M;x+=3){let D=x+0,R=x+1,L=x+2;E[v++]=D,E[v++]=R,E[v++]=R,E[v++]=L,E[v++]=L,E[v++]=D}}S.version=g;let b=r.get(p);b&&e.remove(b),r.set(p,S)}function h(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function oS(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*o),t.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*o,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=h[m];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function aS(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Qe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function lS(i,e,t){let n=new WeakMap,s=new Gt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let D=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),_===!0&&(T=3);let S=a.attributes.position.count*T,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let b=new Float32Array(S*E*4*d),x=new aa(b,S,E,d);x.type=qn,x.needsUpdate=!0;let v=T*4;for(let R=0;R<d;R++){let L=m[R],U=g[R],N=M[R],B=S*E*4*R;for(let V=0;V<L.count;V++){let W=V*v;f===!0&&(s.fromBufferAttribute(L,V),b[B+W+0]=s.x,b[B+W+1]=s.y,b[B+W+2]=s.z,b[B+W+3]=0),p===!0&&(s.fromBufferAttribute(U,V),b[B+W+4]=s.x,b[B+W+5]=s.y,b[B+W+6]=s.z,b[B+W+7]=0),_===!0&&(s.fromBufferAttribute(N,V),b[B+W+8]=s.x,b[B+W+9]=s.y,b[B+W+10]=s.z,b[B+W+11]=N.itemSize===4?s.w:1)}}h={count:d,texture:x,size:new se(S,E)},n.set(a,h),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function cS(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var uS={[Id]:"LINEAR_TONE_MAPPING",[Ld]:"REINHARD_TONE_MAPPING",[Dd]:"CINEON_TONE_MAPPING",[Pa]:"ACES_FILMIC_TONE_MAPPING",[Ud]:"AGX_TONE_MAPPING",[Fd]:"NEUTRAL_TONE_MAPPING",[Nd]:"CUSTOM_TONE_MAPPING"};function hS(i,e,t,n,s,r){let o=new vn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Dt;u.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new et([0,2,0,0,2,0],2));let d=new bc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Be(u,d),f=new mo(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,M=null,T=[],S=!1,E=performance.now();this.setSize=function(b,x){o.setSize(b,x),a!==null&&a.setSize(b,x),l!==null&&l.setSize(b,x);for(let v=0;v<T.length;v++){let D=T[v];D.setSize&&D.setSize(b,x)}},this.setEffects=function(b){T=b,S=T.length>0&&T[0].isRenderPass===!0;let x=o.width,v=o.height;T.length>0&&a===null&&(a=new vn(x,v,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new vn(x,v,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&T.some(R=>R.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&c===null&&(c=new vs(x,v),r===!0&&(c.format=ss,c.type=Mr)),o.dispose(),o.depthTexture=D?c:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let R=0;R<T.length;R++){let L=T[R];L.setSize&&L.setSize(x,v),D&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(b,x){if(m||b.toneMapping===is&&T.length===0)return!1;if(M=x,x!==null){let v=x.width,D=x.height;(o.width!==v||o.height!==D)&&this.setSize(v,D)}return S===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=is,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=g,m=!0;let x=performance.now(),v=(x-E)/1e3;E=x;let D=o,R=a;for(let L=0;L<T.length;L++){let U=T[L];U.enabled!==!1&&(U.render(b,R,D,v),U.needsSwap!==!1&&(D=R,R=R===a?l:a))}if(p!==b.outputColorSpace||_!==b.toneMapping){p=b.outputColorSpace,_=b.toneMapping,d.defines={},Et.getTransfer(p)===Ot&&(d.defines.SRGB_TRANSFER="");let L=uS[_];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=D.texture,b.setRenderTarget(M),b.render(h,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Tm=new An,Am=new vs(1,1),Em=new pa(1),Rm=new aa,Cm=new mc,Pm=new fa,sm=[],rm=[],om=new Float32Array(16),am=new Float32Array(9),lm=new Float32Array(4);function wo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=sm[s];if(r===void 0&&(r=new Float32Array(s),sm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function yn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Pu(i,e){let t=rm[e];t===void 0&&(t=new Int32Array(e),rm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function dS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function fS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2fv(this.addr,e),Mn(t,e)}}function pS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yn(t,e))return;i.uniform3fv(this.addr,e),Mn(t,e)}}function mS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4fv(this.addr,e),Mn(t,e)}}function gS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Mn(t,e)}else{if(yn(t,n))return;lm.set(n),i.uniformMatrix2fv(this.addr,!1,lm),Mn(t,n)}}function xS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Mn(t,e)}else{if(yn(t,n))return;am.set(n),i.uniformMatrix3fv(this.addr,!1,am),Mn(t,n)}}function _S(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Mn(t,e)}else{if(yn(t,n))return;om.set(n),i.uniformMatrix4fv(this.addr,!1,om),Mn(t,n)}}function vS(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function yS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2iv(this.addr,e),Mn(t,e)}}function MS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;i.uniform3iv(this.addr,e),Mn(t,e)}}function SS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4iv(this.addr,e),Mn(t,e)}}function bS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function wS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2uiv(this.addr,e),Mn(t,e)}}function TS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;i.uniform3uiv(this.addr,e),Mn(t,e)}}function AS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4uiv(this.addr,e),Mn(t,e)}}function Iu(i){return i.version===0&&(i.compareFunction=Yd,i.needsUpdate=!0),i}function ES(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Iu(Am):r=Tm,t.setTexture2D(e||r,s)}function RS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Cm,s)}function CS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Iu(Em):r=Pm,t.setTextureCube(e||r,s)}function PS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Rm,s)}function IS(i){switch(i){case 5126:return dS;case 35664:return fS;case 35665:return pS;case 35666:return mS;case 35674:return gS;case 35675:return xS;case 35676:return _S;case 5124:case 35670:return vS;case 35667:case 35671:return yS;case 35668:case 35672:return MS;case 35669:case 35673:return SS;case 5125:return bS;case 36294:return wS;case 36295:return TS;case 36296:return AS;case 35678:case 36198:case 36298:case 36306:case 35682:return ES;case 35679:case 36299:case 36307:return RS;case 35680:case 36300:case 36308:case 36293:return CS;case 36289:case 36303:case 36311:case 36292:return PS}}function LS(i,e){i.uniform1fv(this.addr,e)}function DS(i,e){let t=wo(e,this.size,2);i.uniform2fv(this.addr,t)}function NS(i,e){let t=wo(e,this.size,3);i.uniform3fv(this.addr,t)}function US(i,e){let t=wo(e,this.size,4);i.uniform4fv(this.addr,t)}function FS(i,e){let t=wo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function OS(i,e){let t=wo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function BS(i,e){let t=wo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function kS(i,e){i.uniform1iv(this.addr,e)}function zS(i,e){i.uniform2iv(this.addr,e)}function GS(i,e){i.uniform3iv(this.addr,e)}function VS(i,e){i.uniform4iv(this.addr,e)}function HS(i,e){i.uniform1uiv(this.addr,e)}function WS(i,e){i.uniform2uiv(this.addr,e)}function XS(i,e){i.uniform3uiv(this.addr,e)}function qS(i,e){i.uniform4uiv(this.addr,e)}function YS(i,e,t){let n=this.cache,s=e.length,r=Pu(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Iu(Am):o=Tm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function $S(i,e,t){let n=this.cache,s=e.length,r=Pu(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Cm,r[o])}function ZS(i,e,t){let n=this.cache,s=e.length,r=Pu(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Iu(Em):o=Pm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function JS(i,e,t){let n=this.cache,s=e.length,r=Pu(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Rm,r[o])}function KS(i){switch(i){case 5126:return LS;case 35664:return DS;case 35665:return NS;case 35666:return US;case 35674:return FS;case 35675:return OS;case 35676:return BS;case 5124:case 35670:return kS;case 35667:case 35671:return zS;case 35668:case 35672:return GS;case 35669:case 35673:return VS;case 5125:return HS;case 36294:return WS;case 36295:return XS;case 36296:return qS;case 35678:case 36198:case 36298:case 36306:case 35682:return YS;case 35679:case 36299:case 36307:return $S;case 35680:case 36300:case 36308:case 36293:return ZS;case 36289:case 36303:case 36311:case 36292:return JS}}var lf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=IS(t.type)}},cf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=KS(t.type)}},uf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},rf=/(\w+)(\])?(\[|\.)?/g;function cm(i,e){i.seq.push(e),i.map[e.id]=e}function jS(i,e,t){let n=i.name,s=n.length;for(rf.lastIndex=0;;){let r=rf.exec(n),o=rf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){cm(t,c===void 0?new lf(a,i,e):new cf(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new uf(a),cm(t,d)),t=d}}}var Mo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);jS(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function um(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var QS=37297,e1=0;function t1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var hm=new rt;function n1(i){Et._getMatrix(hm,Et.workingColorSpace,i);let e=`mat3( ${hm.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(i)){case ra:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function dm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+t1(i.getShaderSource(e),a)}else return r}function i1(i,e){let t=n1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var s1={[Id]:"Linear",[Ld]:"Reinhard",[Dd]:"Cineon",[Pa]:"ACESFilmic",[Ud]:"AgX",[Fd]:"Neutral",[Nd]:"Custom"};function r1(i,e){let t=s1[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Au=new C;function o1(){Et.getLuminanceCoefficients(Au);let i=Au.x.toFixed(4),e=Au.y.toFixed(4),t=Au.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function l1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function c1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Va(i){return i!==""}function fm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function pm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var u1=/^[ \t]*#include +<([\w\d./]+)>/gm;function hf(i){return i.replace(u1,h1)}function h1(i,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hf(t)}var d1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mm(i){return i.replace(d1,f1)}function f1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var p1={[vr]:"SHADOWMAP_TYPE_PCF",[xo]:"SHADOWMAP_TYPE_VSM"};function m1(i){return p1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var g1={[Hs]:"ENVMAP_MODE_REFRACTION"};function x1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":g1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _1={[Pd]:"ENVMAP_BLENDING_MULTIPLY",[I0]:"ENVMAP_BLENDING_MIX",[L0]:"ENVMAP_BLENDING_ADD"};function v1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":_1[i.combine]||"ENVMAP_BLENDING_NONE"}function y1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=m1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=x1(t),d=v1(t),h=a1(t),f=l1(r),p=s.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Va).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Va).join(`
`),m.length>0&&(m+=`
`)):(_=[gm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),m=[gm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==is?"#define TONE_MAPPING":"",t.toneMapping!==is?ut.tonemapping_pars_fragment:"",t.toneMapping!==is?r1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,i1("linearToOutputTexel",t.outputColorSpace),o1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Va).join(`
`)),o=hf(o),o=fm(o,t),o=pm(o,t),a=hf(a),a=fm(a,t),a=pm(a,t),o=mm(o),a=mm(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Zd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+_+o,T=g+m+a,S=um(s,s.VERTEX_SHADER,M),E=um(s,s.FRAGMENT_SHADER,T);s.attachShader(p,S),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(S)||"",N=s.getShaderInfoLog(E)||"",B=L.trim(),V=U.trim(),W=N.trim(),H=!0,$=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,E);else{let k=dm(s,S,"vertex"),K=dm(s,E,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+k+`
`+K)}else B!==""?it("WebGLProgram: Program Info Log:",B):(V===""||W==="")&&($=!1);$&&(R.diagnostics={runnable:H,programLog:B,vertexShader:{log:V,prefix:_},fragmentShader:{log:W,prefix:m}})}s.deleteShader(S),s.deleteShader(E),x=new Mo(s,p),v=c1(s,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,QS)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=e1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=E,this}var M1=0,df=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ff(e),t.set(e,n)),n}},ff=class{constructor(e){this.id=M1++,this.code=e,this.usedTimes=0}};function S1(i){return i===Ws||i===Oa||i===Ba}function b1(i,e,t,n,s,r){let o=new to,a=new df,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,v,D,R,L,U){let N=R.fog,B=L.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=e.get(x.envMap||V,W),$=h[x.type],k=n.precision;x.precision!==null&&(k=n.getMaxPrecision(x.precision),k!==x.precision&&it("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));let K=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,pe=K!==void 0?K.length:0,we=0;B.morphAttributes.position!==void 0&&(we=1),B.morphAttributes.normal!==void 0&&(we=2),B.morphAttributes.color!==void 0&&(we=3);let He,j,ge,ie;if($){let Se=os[$];He=Se.vertexShader,j=Se.fragmentShader}else{He=x.vertexShader,j=x.fragmentShader;let Se=a.getVertexShaderStage(x),dt=a.getFragmentShaderStage(x);a.update(x,Se,dt),ge=Se.id,ie=dt.id}let ue=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),Ce=L.isInstancedMesh===!0,Mt=L.isBatchedMesh===!0,Xe=!!x.map,nt=!!x.matcap,gt=!!H,re=gt&&H.isPMREMTexture===!0,Te=!!x.aoMap,xe=!!x.lightMap,Fe=!!x.bumpMap&&x.wireframe===!1,Ee=!!x.normalMap,st=!!x.displacementMap,qe=!!x.emissiveMap,ft=!!x.metalnessMap,St=!!x.roughnessMap,bt=x.anisotropy>0,G=x.clearcoat>0,rn=x.diffuseRoughness>0,vt=x.dispersion>0,Ct=x.retroreflectivity>0,_e=x.iridescence>0,Jt=x.sheen>0,Ze=x.transmission>0,Ke=bt&&!!x.anisotropyMap,I=G&&!!x.clearcoatMap,w=G&&!!x.clearcoatNormalMap,q=G&&!!x.clearcoatRoughnessMap,de=rn&&!!x.diffuseRoughnessMap,ee=_e&&!!x.iridescenceMap,ve=_e&&!!x.iridescenceThicknessMap,Re=Jt&&!!x.sheenColorMap,te=Jt&&!!x.sheenRoughnessMap,ne=!!x.specularMap,ae=!!x.specularColorMap,Oe=!!x.specularIntensityMap,O=Ze&&!!x.transmissionMap,Q=Ze&&!!x.thicknessMap,fe=!!x.gradientMap,me=!!x.alphaMap,Me=x.alphaTest>0,Pe=!!x.alphaHash,je=!!x.extensions,he=is;x.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(he=i.toneMapping);let ht=re?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,We={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:He,fragmentShader:j,defines:x.defines,customVertexShaderID:ge,customFragmentShaderID:ie,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:Mt,batchingColor:Mt&&L._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&L.instanceColor!==null,instancingMorph:Ce&&L.morphTexture!==null,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Xe,matcap:nt,envMap:gt,envMapMode:gt&&H.mapping,envMapPMREM:re,envMapMaxLod:re?ht.length-1:null,envMapSize:re?ht[0].width:null,aoMap:Te,lightMap:xe,bumpMap:Fe,normalMap:Ee,displacementMap:st,emissiveMap:qe,normalMapObjectSpace:Ee&&x.normalMapType===U0,normalMapTangentSpace:Ee&&x.normalMapType===bu,packedNormalMap:Ee&&x.normalMapType===bu&&S1(x.normalMap.format),metalnessMap:ft,roughnessMap:St,anisotropy:bt,anisotropyMap:Ke,clearcoat:G,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:q,diffuseRoughness:rn,diffuseRoughnessMap:de,dispersion:vt,retroreflection:Ct,iridescence:_e,iridescenceMap:ee,iridescenceThicknessMap:ve,sheen:Jt,sheenColorMap:Re,sheenRoughnessMap:te,specularMap:ne,specularColorMap:ae,specularIntensityMap:Oe,transmission:Ze,transmissionMap:O,thicknessMap:Q,gradientMap:fe,opaque:x.transparent===!1&&x.blending===_o&&x.alphaToCoverage===!1,alphaMap:me,alphaTest:Me,alphaHash:Pe,combine:x.combine,mapUv:Xe&&f(x.map.channel),aoMapUv:Te&&f(x.aoMap.channel),lightMapUv:xe&&f(x.lightMap.channel),bumpMapUv:Fe&&f(x.bumpMap.channel),normalMapUv:Ee&&f(x.normalMap.channel),displacementMapUv:st&&f(x.displacementMap.channel),emissiveMapUv:qe&&f(x.emissiveMap.channel),metalnessMapUv:ft&&f(x.metalnessMap.channel),roughnessMapUv:St&&f(x.roughnessMap.channel),anisotropyMapUv:Ke&&f(x.anisotropyMap.channel),clearcoatMapUv:I&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:te&&f(x.sheenRoughnessMap.channel),specularMapUv:ne&&f(x.specularMap.channel),specularColorMapUv:ae&&f(x.specularColorMap.channel),specularIntensityMapUv:Oe&&f(x.specularIntensityMap.channel),transmissionMapUv:O&&f(x.transmissionMap.channel),thicknessMapUv:Q&&f(x.thicknessMap.channel),alphaMapUv:me&&f(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ee||bt),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(Xe||me),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&Ee===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:le,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:we,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:Xe&&x.map.isVideoTexture===!0&&Et.getTransfer(x.map.colorSpace)===Ot,decodeVideoTextureEmissive:qe&&x.emissiveMap.isVideoTexture===!0&&Et.getTransfer(x.emissiveMap.colorSpace)===Ot,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===In,flipSided:x.side===pn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:je&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&x.extensions.multiDraw===!0||Mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function _(x){let v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)v.push(D),v.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(m(v,x),g(v,x)),v.push(x.customProgramCacheKey),v.join()}function m(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapPMREM),x.push(v.envMapMaxLod),x.push(v.envMapSize),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.diffuseRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.numSunLights),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numSunLightShadows),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbeGrids),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function g(x,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function M(x){let v=h[x.type],D;if(v){let R=os[v];D=za.clone(R.uniforms)}else D=x.uniforms;return D}function T(x,v){let D=u.get(v);return D!==void 0?++D.usedTimes:(D=new y1(i,v,x,s),c.push(D),u.set(v,D)),D}function S(x){if(--x.usedTimes===0){let v=c.indexOf(x);c[v]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function E(x){a.remove(x)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:M,acquireProgram:T,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:b}}function w1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function T1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function xm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _m(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,p,_,m,g){let M=i[e];return M===void 0?(M={id:h.id,object:h,geometry:f,material:p,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:g},i[e]=M):(M.id=h.id,M.object=h,M.geometry=f,M.material=p,M.materialVariant=o(h),M.groupOrder=_,M.renderOrder=h.renderOrder,M.z=m,M.group=g),e++,M}function l(h,f,p,_,m,g,M){M.reversedDepth===!0&&(m=-m);let T=a(h,f,p,_,m,g);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):t.push(T)}function c(h,f,p,_,m,g){let M=a(h,f,p,_,m,g);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):t.unshift(M)}function u(h,f){t.length>1&&t.sort(h||T1),n.length>1&&n.sort(f||xm),s.length>1&&s.sort(f||xm)}function d(){for(let h=e,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function A1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new _m,i.set(n,[o])):s>=r.length?(o=new _m,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function E1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new Ue};break;case"SpotLight":t={position:new C,direction:new C,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function R1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var C1=0;function P1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function I1(i){let e=new E1,t=R1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new C,r=new Rt,o=new Rt;function a(c){let u=0,d=0,h=0,f=0,p=0,_=0,m=0,g=0,M=0,T=0,S=0,E=0,b=0,x=0,v=0,D=0;c.sort(P1);for(let L=0,U=c.length;L<U;L++){let N=c[L],B=N.color,V=N.intensity,W=N.distance,H=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ws?H=N.shadow.map.texture:H=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=B.r*V,d+=B.g*V,h+=B.b*V;else if(N.isSunLight){let $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let k=N.shadow,K=t.get(N);K.shadowIntensity=k.intensity,K.shadowBias=k.bias,K.shadowNormalBias=k.normalBias,K.shadowRadius=k.radius,K.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=H;let pe=k.getViewportCount();for(let we=0;we<pe;we++)n.sunShadowMatrix[_+we]=k.getMatrix(we),n.sunShadowCascade[_+we]=k._cascadeData[we];_+=pe,p++}n.sun[f]=$,f++}else if(N.isDirectionalLight){let $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let k=N.shadow,K=t.get(N);K.shadowIntensity=k.intensity,K.shadowBias=k.bias,K.shadowNormalBias=k.normalBias,K.shadowRadius=k.radius,K.shadowMapSize=k.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=N.shadow.matrix,E++}n.directional[m]=$,m++}else if(N.isSpotLight){let $=e.get(N);$.position.setFromMatrixPosition(N.matrixWorld),$.color.copy(B).multiplyScalar(V),$.distance=W,$.coneCos=Math.cos(N.angle),$.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),$.decay=N.decay,n.spot[M]=$;let k=N.shadow;if(N.map&&(n.spotLightMap[v]=N.map,v++,k.updateMatrices(N),N.castShadow&&D++),n.spotLightMatrix[M]=k.matrix,N.castShadow){let K=t.get(N);K.shadowIntensity=k.intensity,K.shadowBias=k.bias,K.shadowNormalBias=k.normalBias,K.shadowRadius=k.radius,K.shadowMapSize=k.mapSize,n.spotShadow[M]=K,n.spotShadowMap[M]=H,x++}M++}else if(N.isRectAreaLight){let $=e.get(N);$.color.copy(B).multiplyScalar(V),$.halfWidth.set(N.width*.5,0,0),$.halfHeight.set(0,N.height*.5,0),n.rectArea[T]=$,T++}else if(N.isPointLight){let $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),$.distance=N.distance,$.decay=N.decay,N.castShadow){let k=N.shadow,K=t.get(N);K.shadowIntensity=k.intensity,K.shadowBias=k.bias,K.shadowNormalBias=k.normalBias,K.shadowRadius=k.radius,K.shadowMapSize=k.mapSize,K.shadowCameraNear=k.camera.near,K.shadowCameraFar=k.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=N.shadow.matrix,b++}n.point[g]=$,g++}else if(N.isHemisphereLight){let $=e.get(N);$.skyColor.copy(N.color).multiplyScalar(V),$.groundColor.copy(N.groundColor).multiplyScalar(V),n.hemi[S]=$,S++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let R=n.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==M||R.rectAreaLength!==T||R.hemiLength!==S||R.numSunShadows!==p||R.numDirectionalShadows!==E||R.numPointShadows!==b||R.numSpotShadows!==x||R.numSpotMaps!==v)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=T,n.point.length=g,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+v-D,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=D,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=M,R.rectAreaLength=T,R.hemiLength=S,R.numSunShadows=p,R.numDirectionalShadows=E,R.numPointShadows=b,R.numSpotShadows=x,R.numSpotMaps=v,n.version=C1++)}function l(c,u){let d=0,h=0,f=0,p=0,_=0,m=0,g=u.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){let S=c[M];if(S.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),d++}else if(S.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),h++}else if(S.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function vm(i){let e=new I1(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function L1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new vm(i),e.set(s,[a])):r>=o.length?(a=new vm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var D1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N1=`uniform sampler2D shadow_pass;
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
}`,U1=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],F1=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],ym=new Rt,Ga=new C,of=new C;function O1(i,e,t){let n=new Bs,s=new se,r=new se,o=new Gt,a=new wc,l=new Tc,c={},u=t.maxTextureSize,d={[ns]:pn,[pn]:ns,[In]:In},h=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:D1,fragmentShader:N1}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new Dt;p.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Be(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vr;let g=this.type;this.render=function(b,x,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===m0&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vr);let D=i.getRenderTarget(),R=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Bi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let N=g!==this.type;N&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(V=>V.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,V=b.length;B<V;B++){let W=b[B],H=W.shadow;if(H===void 0){it("WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let $=H.getFrameExtents();s.multiply($),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,H.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=k,H.map===null||N===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===xo){if(W.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new vn(s.x,s.y,{format:Ws,type:Ln,minFilter:Wn,magFilter:Wn,generateMipmaps:!1}),H.map.texture.name=W.name+".shadowMap",H.map.depthTexture=new vs(s.x,s.y,qn),H.map.depthTexture.name=W.name+".shadowMapDepth",H.map.depthTexture.format=ji,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=tn,H.map.depthTexture.magFilter=tn}else W.isPointLight?(H.map=new Ha(s.x),H.map.depthTexture=new pa(s.x,ki)):(H.map=new vn(s.x,s.y),H.map.depthTexture=new vs(s.x,s.y,ki)),H.map.depthTexture.name=W.name+".shadowMap",H.map.depthTexture.format=ji,this.type===vr?(H.map.depthTexture.compareFunction=k?qd:Xd,H.map.depthTexture.minFilter=Wn,H.map.depthTexture.magFilter=Wn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=tn,H.map.depthTexture.magFilter=tn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let K=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();W.isPointLight!==!0&&H.updateMatrices(W,v);let pe=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:v.layers;for(let we=0;we<K;we++){let He=H.getCamera(we);if(W.isPointLight){let j=H.camera,ge=H.matrix,ie=W.distance||j.far;ie!==j.far&&(j.far=ie,j.updateProjectionMatrix()),Ga.setFromMatrixPosition(W.matrixWorld),j.position.copy(Ga),of.copy(j.position),of.add(U1[we]),j.up.copy(F1[we]),j.lookAt(of),j.updateMatrixWorld(),ge.makeTranslation(-Ga.x,-Ga.y,-Ga.z),ym.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),H._frustum.setFromProjectionMatrix(ym,j.coordinateSystem,j.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,we),i.clear();else{we===0&&(i.setRenderTarget(H.map),i.clear());let j=H.getViewport(we);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),U.viewport(o)}n=H.getFrustum(we),S(x,v,He,W,pe,this.type)}H.isPointLightShadow!==!0&&this.type===xo&&M(H,v),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(D,R,L)};function M(b,x){let v=e.update(_);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new vn(s.x,s.y,{format:Ws,type:Ln}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,v,h,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,v,f,_,null)}function T(b,x,v,D){let R=null,L=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)R=L;else if(R=v.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=R.uuid,N=x.uuid,B=c[U];B===void 0&&(B={},c[U]=B);let V=B[N];V===void 0&&(V=R.clone(),B[N]=V,x.addEventListener("dispose",E)),R=V}if(R.visible=x.visible,R.wireframe=x.wireframe,D===xo?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=i.properties.get(R);U.light=v}return R}function S(b,x,v,D,R,L){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===xo)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);let B=e.update(b),V=b.material;if(Array.isArray(V)){let W=B.groups;for(let H=0,$=W.length;H<$;H++){let k=W[H],K=V[k.materialIndex];if(K&&K.visible){let pe=T(b,K,D,L);b.onBeforeShadow(i,b,x,v,B,pe,k),i.renderBufferDirect(v,null,B,pe,b,k),b.onAfterShadow(i,b,x,v,B,pe,k)}}}else if(V.visible){let W=T(b,V,D,L);b.onBeforeShadow(i,b,x,v,B,W,null),i.renderBufferDirect(v,null,B,W,b,null),b.onAfterShadow(i,b,x,v,B,W,null)}}let N=b.children;for(let B=0,V=N.length;B<V;B++)S(N[B],x,v,D,R,L)}function E(b){b.target.removeEventListener("dispose",E);for(let v in c){let D=c[v],R=b.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function B1(i,e){function t(){let O=!1,Q=new Gt,fe=null,me=new Gt(0,0,0,0);return{setMask:function(Me){fe!==Me&&!O&&(i.colorMask(Me,Me,Me,Me),fe=Me)},setLocked:function(Me){O=Me},setClear:function(Me,Pe,je,he,ht){ht===!0&&(Me*=he,Pe*=he,je*=he),Q.set(Me,Pe,je,he),me.equals(Q)===!1&&(i.clearColor(Me,Pe,je,he),me.copy(Q))},reset:function(){O=!1,fe=null,me.set(-1,0,0,0)}}}function n(){let O=!1,Q=!1,fe=null,me=null,Me=null;return{setReversed:function(Pe){if(Q!==Pe){let je=e.get("EXT_clip_control");Pe?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),Q=Pe;let he=Me;Me=null,this.setClear(he)}},getReversed:function(){return Q},setTest:function(Pe){Pe?le(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(Pe){fe!==Pe&&!O&&(i.depthMask(Pe),fe=Pe)},setFunc:function(Pe){if(Q&&(Pe=X0[Pe]),me!==Pe){switch(Pe){case sc:i.depthFunc(i.NEVER);break;case rc:i.depthFunc(i.ALWAYS);break;case oc:i.depthFunc(i.LESS);break;case Jr:i.depthFunc(i.LEQUAL);break;case ac:i.depthFunc(i.EQUAL);break;case lc:i.depthFunc(i.GEQUAL);break;case cc:i.depthFunc(i.GREATER);break;case uc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=Pe}},setLocked:function(Pe){O=Pe},setClear:function(Pe){Me!==Pe&&(Me=Pe,Q&&(Pe=1-Pe),i.clearDepth(Pe))},reset:function(){O=!1,fe=null,me=null,Me=null,Q=!1}}}function s(){let O=!1,Q=null,fe=null,me=null,Me=null,Pe=null,je=null,he=null,ht=null;return{setTest:function(We){O||(We?le(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(We){Q!==We&&!O&&(i.stencilMask(We),Q=We)},setFunc:function(We,Se,dt){(fe!==We||me!==Se||Me!==dt)&&(i.stencilFunc(We,Se,dt),fe=We,me=Se,Me=dt)},setOp:function(We,Se,dt){(Pe!==We||je!==Se||he!==dt)&&(i.stencilOp(We,Se,dt),Pe=We,je=Se,he=dt)},setLocked:function(We){O=We},setClear:function(We){ht!==We&&(i.clearStencil(We),ht=We)},reset:function(){O=!1,Q=null,fe=null,me=null,Me=null,Pe=null,je=null,he=null,ht=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],_=null,m=!1,g=null,M=null,T=null,S=null,E=null,b=null,x=null,v=new Ue(0,0,0),D=0,R=!1,L=null,U=null,N=null,B=null,V=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,$=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(k)[1]),H=$>=1):k.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),H=$>=2);let K=null,pe={},we=i.getParameter(i.SCISSOR_BOX),He=i.getParameter(i.VIEWPORT),j=new Gt().fromArray(we),ge=new Gt().fromArray(He);function ie(O,Q,fe,me){let Me=new Uint8Array(4),Pe=i.createTexture();i.bindTexture(O,Pe),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let je=0;je<fe;je++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(Q+je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return Pe}let ue={};ue[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(i.DEPTH_TEST),o.setFunc(Jr),Ee(!1),st(Td),le(i.CULL_FACE),xe(Bi);function le(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function Ce(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function Mt(O,Q){return O===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===Q&&h[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),h[i.DRAW_FRAMEBUFFER]=Q,h[i.READ_FRAMEBUFFER]=Q,!0):h[O]===Q?!1:(i.bindFramebuffer(O,Q),h[O]=Q,!0)}function Xe(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),h[O]||null}function nt(O,Q){let fe=p,me=!1;if(O){fe=f.get(Q),fe===void 0&&(fe=[],f.set(Q,fe));let Me=O.textures;if(fe.length!==Me.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,je=Me.length;Pe<je;Pe++)fe[Pe]=i.COLOR_ATTACHMENT0+Pe;fe.length=Me.length,me=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,me=!0);me&&i.drawBuffers(fe)}function gt(O){return _!==O?(i.useProgram(O),_=O,!0):!1}let re={[Ss]:i.FUNC_ADD,[g0]:i.FUNC_SUBTRACT,[x0]:i.FUNC_REVERSE_SUBTRACT};re[_0]=i.MIN,re[v0]=i.MAX;let Te={[Bc]:i.ZERO,[vo]:i.ONE,[y0]:i.SRC_COLOR,[Rd]:i.SRC_ALPHA,[A0]:i.SRC_ALPHA_SATURATE,[w0]:i.DST_COLOR,[S0]:i.DST_ALPHA,[M0]:i.ONE_MINUS_SRC_COLOR,[Cd]:i.ONE_MINUS_SRC_ALPHA,[T0]:i.ONE_MINUS_DST_COLOR,[b0]:i.ONE_MINUS_DST_ALPHA,[E0]:i.CONSTANT_COLOR,[R0]:i.ONE_MINUS_CONSTANT_COLOR,[C0]:i.CONSTANT_ALPHA,[P0]:i.ONE_MINUS_CONSTANT_ALPHA};function xe(O,Q,fe,me,Me,Pe,je,he,ht,We){if(O===Bi){m===!0&&(Ce(i.BLEND),m=!1);return}if(m===!1&&(le(i.BLEND),m=!0),O!==Oc){if(O!==g||We!==R){if((M!==Ss||E!==Ss)&&(i.blendEquation(i.FUNC_ADD),M=Ss,E=Ss),We)switch(O){case _o:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ms:i.blendFunc(i.ONE,i.ONE);break;case Ad:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ed:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",O);break}else switch(O){case _o:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ad:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ed:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",O);break}T=null,S=null,b=null,x=null,v.set(0,0,0),D=0,g=O,R=We}return}Me=Me||Q,Pe=Pe||fe,je=je||me,(Q!==M||Me!==E)&&(i.blendEquationSeparate(re[Q],re[Me]),M=Q,E=Me),(fe!==T||me!==S||Pe!==b||je!==x)&&(i.blendFuncSeparate(Te[fe],Te[me],Te[Pe],Te[je]),T=fe,S=me,b=Pe,x=je),(he.equals(v)===!1||ht!==D)&&(i.blendColor(he.r,he.g,he.b,ht),v.copy(he),D=ht),g=O,R=!1}function Fe(O,Q){O.side===In?Ce(i.CULL_FACE):le(i.CULL_FACE);let fe=O.side===pn;Q&&(fe=!fe),Ee(fe),O.blending===_o&&O.transparent===!1?xe(Bi):xe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let me=O.stencilWrite;a.setTest(me),me&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ft(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(O){L!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),L=O)}function st(O){O!==f0?(le(i.CULL_FACE),O!==U&&(O===Td?i.cullFace(i.BACK):O===p0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),U=O}function qe(O){O!==N&&(H&&i.lineWidth(O),N=O)}function ft(O,Q,fe){O?(le(i.POLYGON_OFFSET_FILL),(B!==Q||V!==fe)&&(B=Q,V=fe,o.getReversed()&&(Q=-Q,fe=-fe),i.polygonOffset(Q,fe))):Ce(i.POLYGON_OFFSET_FILL)}function St(O){O?le(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function bt(O){O===void 0&&(O=i.TEXTURE0+W-1),K!==O&&(i.activeTexture(O),K=O)}function G(O,Q,fe){fe===void 0&&(K===null?fe=i.TEXTURE0+W-1:fe=K);let me=pe[fe];me===void 0&&(me={type:void 0,texture:void 0},pe[fe]=me),(me.type!==O||me.texture!==Q)&&(K!==fe&&(i.activeTexture(fe),K=fe),i.bindTexture(O,Q||ue[O]),me.type=O,me.texture=Q)}function rn(){let O=pe[K];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function vt(){try{i.compressedTexImage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function Ct(){try{i.compressedTexImage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function _e(){try{i.texSubImage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function Jt(){try{i.texSubImage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function Ze(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function Ke(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function I(){try{i.texStorage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function w(){try{i.texStorage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function q(){try{i.texImage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function de(){try{i.texImage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function ee(O){return d[O]!==void 0?d[O]:i.getParameter(O)}function ve(O,Q){d[O]!==Q&&(i.pixelStorei(O,Q),d[O]=Q)}function Re(O){j.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),j.copy(O))}function te(O){ge.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),ge.copy(O))}function ne(O,Q){let fe=c.get(Q);fe===void 0&&(fe=new WeakMap,c.set(Q,fe));let me=fe.get(O);me===void 0&&(me=i.getUniformBlockIndex(Q,O.name),i.uniformBlockBinding(Q,me,me),fe.set(O,me))}function ae(O,Q,fe){let Me=c.get(Q).get(O);l[Me]!==fe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Me,fe),l[Me]=fe)}function Oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},K=null,pe={},h={},l={},f=new WeakMap,p=[],_=null,m=!1,g=null,M=null,T=null,S=null,E=null,b=null,x=null,v=new Ue(0,0,0),D=0,R=!1,L=null,U=null,N=null,B=null,V=null,j.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:le,disable:Ce,bindFramebuffer:Mt,getBoundFramebuffer:Xe,drawBuffers:nt,useProgram:gt,setBlending:xe,setMaterial:Fe,setFlipSided:Ee,setCullFace:st,setLineWidth:qe,setPolygonOffset:ft,setScissorTest:St,activeTexture:bt,bindTexture:G,unbindTexture:rn,compressedTexImage2D:vt,compressedTexImage3D:Ct,texImage2D:q,texImage3D:de,pixelStorei:ve,getParameter:ee,updateUBOMapping:ne,uniformBlockBinding:ae,texStorage2D:I,texStorage3D:w,texSubImage2D:_e,texSubImage3D:Jt,compressedTexSubImage2D:Ze,compressedTexSubImage3D:Ke,scissor:Re,viewport:te,reset:Oe}}function k1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,_=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return m?new OffscreenCanvas(I,w):jr("canvas")}function M(I,w,q){let de=1,ee=Ke(I);if((ee.width>q||ee.height>q)&&(de=q/Math.max(ee.width,ee.height)),de<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ve=Math.floor(de*ee.width),Re=Math.floor(de*ee.height);h===void 0&&(h=g(ve,Re));let te=w?g(ve,Re):h;return te.width=ve,te.height=Re,te.getContext("2d").drawImage(I,0,0,ve,Re),it("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ve+"x"+Re+")."),te}else return"data"in I&&it("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),I;return I}function T(I){return I.type===qn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function S(I){i.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(I,w,q,de,ee,ve=!1){if(I!==null){if(i[I]!==void 0)return i[I];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Re;de&&(Re=e.get("EXT_texture_norm16"),Re||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=w;if(w===i.RED&&(q===i.FLOAT&&(te=i.R32F),q===i.HALF_FLOAT&&(te=i.R16F),q===i.UNSIGNED_BYTE&&(te=i.R8),q===i.UNSIGNED_SHORT&&Re&&(te=Re.R16_EXT),q===i.SHORT&&Re&&(te=Re.R16_SNORM_EXT)),w===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(te=i.R8UI),q===i.UNSIGNED_SHORT&&(te=i.R16UI),q===i.UNSIGNED_INT&&(te=i.R32UI),q===i.BYTE&&(te=i.R8I),q===i.SHORT&&(te=i.R16I),q===i.INT&&(te=i.R32I)),w===i.RG&&(q===i.FLOAT&&(te=i.RG32F),q===i.HALF_FLOAT&&(te=i.RG16F),q===i.UNSIGNED_BYTE&&(te=i.RG8),q===i.UNSIGNED_SHORT&&Re&&(te=Re.RG16_EXT),q===i.SHORT&&Re&&(te=Re.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(te=i.RG8UI),q===i.UNSIGNED_SHORT&&(te=i.RG16UI),q===i.UNSIGNED_INT&&(te=i.RG32UI),q===i.BYTE&&(te=i.RG8I),q===i.SHORT&&(te=i.RG16I),q===i.INT&&(te=i.RG32I)),w===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(te=i.RGB8UI),q===i.UNSIGNED_SHORT&&(te=i.RGB16UI),q===i.UNSIGNED_INT&&(te=i.RGB32UI),q===i.BYTE&&(te=i.RGB8I),q===i.SHORT&&(te=i.RGB16I),q===i.INT&&(te=i.RGB32I)),w===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),q===i.UNSIGNED_INT&&(te=i.RGBA32UI),q===i.BYTE&&(te=i.RGBA8I),q===i.SHORT&&(te=i.RGBA16I),q===i.INT&&(te=i.RGBA32I)),w===i.RGB&&(q===i.UNSIGNED_SHORT&&Re&&(te=Re.RGB16_EXT),q===i.SHORT&&Re&&(te=Re.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),w===i.RGBA){let ne=ve?ra:Et.getTransfer(ee);q===i.FLOAT&&(te=i.RGBA32F),q===i.HALF_FLOAT&&(te=i.RGBA16F),q===i.UNSIGNED_BYTE&&(te=ne===Ot?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Re&&(te=Re.RGBA16_EXT),q===i.SHORT&&Re&&(te=Re.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function x(I,w){let q;return I?w===null||w===ki||w===Mr?q=i.DEPTH24_STENCIL8:w===qn?q=i.DEPTH32F_STENCIL8:w===yo&&(q=i.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ki||w===Mr?q=i.DEPTH_COMPONENT24:w===qn?q=i.DEPTH_COMPONENT32F:w===yo&&(q=i.DEPTH_COMPONENT16),q}function v(I,w){return T(I)===!0||I.isFramebufferTexture&&I.minFilter!==tn&&I.minFilter!==Wn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function D(I){let w=new WeakRef(I);n.get(I).__ref=w,p.add(w),_.register(I,w,w)}function R(I){let w=n.get(I).__ref;w!==void 0&&(p.delete(w),_.unregister(w))}function L(I){N(I.target)}function U(I){B(I.target)}function N(I){I.removeEventListener("dispose",L),R(I),W(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&d.delete(I)}function B(I){I.removeEventListener("dispose",U),R(I),$(I)}function V(){for(let I of p){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?B(w):N(w))}p.clear(),d.clear()}function W(I){let w=n.get(I);if(w.__webglInit===void 0)return;let q=I.source,de=f.get(q);if(de){let ee=de[w.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&H(I),Object.keys(de).length===0&&f.delete(q)}n.remove(I)}function H(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let q=I.source,de=f.get(q);delete de[w.__cacheKey],o.memory.textures--}function $(I){let w=n.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let q=I.depthTexture;if(q&&q.renderTarget===I&&N(q),I.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(w.__webglFramebuffer[ee]))for(let ve=0;ve<w.__webglFramebuffer[ee].length;ve++)i.deleteFramebuffer(w.__webglFramebuffer[ee][ve]);else i.deleteFramebuffer(w.__webglFramebuffer[ee]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ee])}else{if(Array.isArray(w.__webglFramebuffer))for(let ee=0;ee<w.__webglFramebuffer.length;ee++)i.deleteFramebuffer(w.__webglFramebuffer[ee]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ee=0;ee<w.__webglColorRenderbuffer.length;ee++)w.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ee]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let de=I.textures;for(let ee=0,ve=de.length;ee<ve;ee++){let Re=n.get(de[ee]);Re.__webglTexture&&(i.deleteTexture(Re.__webglTexture),o.memory.textures--),n.remove(de[ee])}n.remove(I)}let k=0;function K(){k=0}function pe(){return k}function we(I){k=I}function He(){let I=k;return I>=s.maxTextures&&it("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,I}function j(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function ge(I,w){let q=n.get(I);if(I.isVideoTexture&&Jt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&q.__version!==I.version){let de=I.image;if(de===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(q,I,w);return}}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+w)}function ie(I,w){let q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){xe(q,I,w);return}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+w)}function ue(I,w){let q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){xe(q,I,w);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+w)}function le(I,w){let q=n.get(I);if(I.version>0&&q.__version!==I.version){Fe(q,I,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+w)}let Ce={[Mi]:i.REPEAT,[Ki]:i.CLAMP_TO_EDGE,[hc]:i.MIRRORED_REPEAT},Mt={[tn]:i.NEAREST,[kc]:i.NEAREST_MIPMAP_NEAREST,[Bd]:i.NEAREST_MIPMAP_LINEAR,[Wn]:i.LINEAR,[D0]:i.LINEAR_MIPMAP_NEAREST,[yr]:i.LINEAR_MIPMAP_LINEAR},Xe={[O0]:i.NEVER,[Yd]:i.ALWAYS,[B0]:i.LESS,[Xd]:i.LEQUAL,[k0]:i.EQUAL,[qd]:i.GEQUAL,[z0]:i.GREATER,[G0]:i.NOTEQUAL};function nt(I,w){let q=w.magFilter,de=w.minFilter;if(w.type===qn&&w.format!==ji&&w.format!==ss&&e.has("OES_texture_float_linear")===!1&&((q!==tn||de!==tn&&de!==kc)&&yi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=tn,de=de!==tn&&de!==Wn&&w.mipmaps.length>0?kc:tn),i.texParameteri(I,i.TEXTURE_WRAP_S,Ce[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Ce[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Ce[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Mt[q]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Mt[de]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Xe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===tn||w.minFilter!==Bd&&w.minFilter!==yr||w.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function gt(I,w){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",L),D(w));let de=w.source,ee=f.get(de);ee===void 0&&(ee={},f.set(de,ee));let ve=j(w);if(ve!==I.__cacheKey){ee[ve]===void 0&&(ee[ve]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ee[ve].usedTimes++;let Re=ee[I.__cacheKey];Re!==void 0&&(ee[I.__cacheKey].usedTimes--,Re.usedTimes===0&&H(w)),I.__cacheKey=ve,I.__webglTexture=ee[ve].texture}return q}function re(I,w,q){return Math.floor(Math.floor(I/q)/w)}function Te(I,w,q,de){let ve=I.updateRanges;if(ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,q,de,w.data);else{ve.sort((Oe,O)=>Oe.start-O.start);let Re=0;for(let Oe=1;Oe<ve.length;Oe++){let O=ve[Re],Q=ve[Oe],fe=O.start+O.count,me=re(Q.start,w.width,4),Me=re(O.start,w.width,4);Q.start<=fe+1&&me===Me&&re(Q.start+Q.count-1,w.width,4)===me?O.count=Math.max(O.count,Q.start+Q.count-O.start):(++Re,ve[Re]=Q)}ve.length=Re+1;let te=t.getParameter(i.UNPACK_ROW_LENGTH),ne=t.getParameter(i.UNPACK_SKIP_PIXELS),ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Oe=0,O=ve.length;Oe<O;Oe++){let Q=ve[Oe],fe=Math.floor(Q.start/4),me=Math.ceil(Q.count/4),Me=fe%w.width,Pe=Math.floor(fe/w.width),je=me,he=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(i.TEXTURE_2D,0,Me,Pe,je,he,q,de,w.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,ae)}}function xe(I,w,q){let de=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(de=i.TEXTURE_3D);let ee=gt(I,w),ve=w.source;t.bindTexture(de,I.__webglTexture,i.TEXTURE0+q);let Re=n.get(ve);if(ve.version!==Re.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let he=Et.getPrimaries(Et.workingColorSpace),ht=w.colorSpace===Gi?null:Et.getPrimaries(w.colorSpace),We=w.colorSpace===Gi||he===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let ne=M(w.image,!1,s.maxTextureSize);ne=Ze(w,ne);let ae=r.convert(w.format,w.colorSpace),Oe=r.convert(w.type),O=b(w.internalFormat,ae,Oe,w.normalized,w.colorSpace,w.isVideoTexture);nt(de,w);let Q,fe=w.mipmaps,me=w.isVideoTexture!==!0,Me=Re.__version===void 0||ee===!0,Pe=ve.dataReady,je=v(w,ne);if(w.isDepthTexture)O=x(w.format===ss,w.type),Me&&(me?t.texStorage2D(i.TEXTURE_2D,1,O,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,O,ne.width,ne.height,0,ae,Oe,null));else if(w.isDataTexture)if(fe.length>0){me&&Me&&t.texStorage2D(i.TEXTURE_2D,je,O,fe[0].width,fe[0].height);for(let he=0,ht=fe.length;he<ht;he++)Q=fe[he],me?Pe&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Q.width,Q.height,ae,Oe,Q.data):t.texImage2D(i.TEXTURE_2D,he,O,Q.width,Q.height,0,ae,Oe,Q.data);w.generateMipmaps=!1}else me?(Me&&t.texStorage2D(i.TEXTURE_2D,je,O,ne.width,ne.height),Pe&&Te(w,ne,ae,Oe)):t.texImage2D(i.TEXTURE_2D,0,O,ne.width,ne.height,0,ae,Oe,ne.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){me&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,O,fe[0].width,fe[0].height,ne.depth);for(let he=0,ht=fe.length;he<ht;he++)if(Q=fe[he],w.format!==zi)if(ae!==null)if(me){if(Pe)if(w.layerUpdates.size>0){let We=sf(Q.width,Q.height,w.format,w.type);for(let Se of w.layerUpdates){let dt=Q.data.subarray(Se*We/Q.data.BYTES_PER_ELEMENT,(Se+1)*We/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,Se,Q.width,Q.height,1,ae,dt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,Q.width,Q.height,ne.depth,ae,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,O,Q.width,Q.height,ne.depth,0,Q.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,Q.width,Q.height,ne.depth,ae,Oe,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,O,Q.width,Q.height,ne.depth,0,ae,Oe,Q.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{me&&Me&&t.texStorage2D(i.TEXTURE_2D,je,O,fe[0].width,fe[0].height);for(let he=0,ht=fe.length;he<ht;he++)Q=fe[he],w.format!==zi?ae!==null?me?Pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,Q.width,Q.height,ae,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,he,O,Q.width,Q.height,0,Q.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Pe&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Q.width,Q.height,ae,Oe,Q.data):t.texImage2D(i.TEXTURE_2D,he,O,Q.width,Q.height,0,ae,Oe,Q.data)}else if(w.isDataArrayTexture)if(me){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,O,ne.width,ne.height,ne.depth),Pe)if(w.layerUpdates.size>0){let he=sf(ne.width,ne.height,w.format,w.type);for(let ht of w.layerUpdates){let We=ne.data.subarray(ht*he/ne.data.BYTES_PER_ELEMENT,(ht+1)*he/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,ne.width,ne.height,1,ae,Oe,We)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ae,Oe,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,O,ne.width,ne.height,ne.depth,0,ae,Oe,ne.data);else if(w.isData3DTexture)me?(Me&&t.texStorage3D(i.TEXTURE_3D,je,O,ne.width,ne.height,ne.depth),Pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ae,Oe,ne.data)):t.texImage3D(i.TEXTURE_3D,0,O,ne.width,ne.height,ne.depth,0,ae,Oe,ne.data);else if(w.isFramebufferTexture){if(Me)if(me)t.texStorage2D(i.TEXTURE_2D,je,O,ne.width,ne.height);else{let he=ne.width,ht=ne.height;for(let We=0;We<je;We++)t.texImage2D(i.TEXTURE_2D,We,O,he,ht,0,ae,Oe,null),he>>=1,ht>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let he=i.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),ne.hasAttribute("drawable")||ne.setAttribute("drawable",""),ne.parentNode!==he){he.appendChild(ne),d.add(w),he.onpaint=dt=>{let Kt=dt.changedElements;for(let En of d)Kt.includes(En.image)&&(En.needsUpdate=!0)},he.requestPaint();return}let ht;try{ht=he.getElementImageDefaultSize(ne)}catch(dt){if(dt.name!=="InvalidStateError")throw dt;he.requestPaint();return}let We=Math.ceil(ht.width),Se=Math.ceil(ht.height);if(We===0||Se===0)return;(Me||I.__width!==We||I.__height!==Se)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,We,Se,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=We,I.__height=Se),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ne,{width:We,height:Se}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(fe.length>0){if(me&&Me){let he=Ke(fe[0]);t.texStorage2D(i.TEXTURE_2D,je,O,he.width,he.height)}for(let he=0,ht=fe.length;he<ht;he++)Q=fe[he],me?Pe&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,ae,Oe,Q):t.texImage2D(i.TEXTURE_2D,he,O,ae,Oe,Q);w.generateMipmaps=!1}else if(me){if(Me){let he=Ke(ne);t.texStorage2D(i.TEXTURE_2D,je,O,he.width,he.height)}Pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae,Oe,ne)}else t.texImage2D(i.TEXTURE_2D,0,O,ae,Oe,ne);T(w)&&w.mipmapsAutoUpdate===!0&&S(de),Re.__version=ve.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Fe(I,w,q){if(w.image.length!==6)return;let de=gt(I,w),ee=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+q);let ve=n.get(ee);if(ee.version!==ve.__version||de===!0){t.activeTexture(i.TEXTURE0+q);let Re=Et.getPrimaries(Et.workingColorSpace),te=w.colorSpace===Gi?null:Et.getPrimaries(w.colorSpace),ne=w.colorSpace===Gi||Re===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let ae=w.isCompressedTexture||w.image[0].isCompressedTexture,Oe=w.image[0]&&w.image[0].isDataTexture,O=[];for(let Se=0;Se<6;Se++)!ae&&!Oe?O[Se]=M(w.image[Se],!0,s.maxCubemapSize):O[Se]=Oe?w.image[Se].image:w.image[Se],O[Se]=Ze(w,O[Se]);let Q=O[0],fe=r.convert(w.format,w.colorSpace),me=r.convert(w.type),Me=b(w.internalFormat,fe,me,w.normalized,w.colorSpace),Pe=w.isVideoTexture!==!0,je=ve.__version===void 0||de===!0,he=ee.dataReady,ht=v(w,Q);nt(i.TEXTURE_CUBE_MAP,w);let We;if(w.isDepthTexture){if(Me=x(w.format===ss,w.type),je)if(Pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Me,Q.width,Q.height);else for(let Se=0;Se<6;Se++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Me,Q.width,Q.height,0,fe,me,null)}else if(ae){Pe&&je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ht,Me,Q.width,Q.height);for(let Se=0;Se<6;Se++){We=O[Se].mipmaps;for(let dt=0;dt<We.length;dt++){let Kt=We[dt];w.format!==zi?fe!==null?Pe?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt,0,0,Kt.width,Kt.height,fe,Kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt,Me,Kt.width,Kt.height,0,Kt.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt,0,0,Kt.width,Kt.height,fe,me,Kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt,Me,Kt.width,Kt.height,0,fe,me,Kt.data)}}}else{if(We=w.mipmaps,Pe&&je){We.length>0&&ht++;let Se=Ke(O[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ht,Me,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Oe){Pe?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,O[Se].width,O[Se].height,fe,me,O[Se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Me,O[Se].width,O[Se].height,0,fe,me,O[Se].data);for(let dt=0;dt<We.length;dt++){let En=We[dt].image[Se].image;Pe?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt+1,0,0,En.width,En.height,fe,me,En.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt+1,Me,En.width,En.height,0,fe,me,En.data)}}else{Pe?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,fe,me,O[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Me,fe,me,O[Se]);for(let dt=0;dt<We.length;dt++){let Kt=We[dt];Pe?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt+1,0,0,fe,me,Kt.image[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt+1,Me,fe,me,Kt.image[Se])}}}T(w)&&w.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ve.__version=ee.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Ee(I,w,q,de,ee,ve){let Re=r.convert(q.format,q.colorSpace),te=r.convert(q.type),ne=b(q.internalFormat,Re,te,q.normalized,q.colorSpace),ae=n.get(w),Oe=n.get(q);if(Oe.__renderTarget=w,!ae.__hasExternalTextures){let O=Math.max(1,w.width>>ve),Q=Math.max(1,w.height>>ve);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,ve,ne,O,Q,w.depth,0,Re,te,null):t.texImage2D(ee,ve,ne,O,Q,0,Re,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),_e(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,ee,Oe.__webglTexture,0,Ct(w)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,ee,Oe.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function st(I,w,q){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let de=w.depthTexture,ee=de&&de.isDepthTexture?de.type:null,ve=x(w.stencilBuffer,ee),Re=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(w),ve,w.width,w.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(w),ve,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ve,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,I)}else{let de=w.textures;for(let ee=0;ee<de.length;ee++){let ve=de[ee],Re=r.convert(ve.format,ve.colorSpace),te=r.convert(ve.type),ne=b(ve.internalFormat,Re,te,ve.normalized,ve.colorSpace);_e(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(w),ne,w.width,w.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(w),ne,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ne,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qe(I,w,q){let de=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(w.depthTexture);ee.__renderTarget=w;let ve=de?w.depthTexture.image[0]:w.depthTexture.image;(!ee.__webglTexture||ve.width!==w.width||ve.height!==w.height)&&(ve.width=w.width,ve.height=w.height,w.depthTexture.needsUpdate=!0),de?le(w.depthTexture,0):ge(w.depthTexture,0);let Re=ee.__webglTexture,te=Ct(w),ne=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,ae=w.depthTexture.format===ss?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ji)_e(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,ne,Re,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,ae,ne,Re,0);else if(w.depthTexture.format===ss)_e(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,ne,Re,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,ae,ne,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ft(I){let w=n.get(I),q=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let de=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),de){let ee=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,de.removeEventListener("dispose",ee)};de.addEventListener("dispose",ee),w.__depthDisposeCallback=ee}w.__boundDepthTexture=de}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(q)for(let de=0;de<6;de++)qe(w.__webglFramebuffer[de],I,de);else I.texture.mipmaps.length>0?qe(w.__webglFramebuffer[0],I,0):qe(w.__webglFramebuffer,I,0);else if(q){w.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[de]),w.__webglDepthbuffer[de]===void 0)w.__webglDepthbuffer[de]=i.createRenderbuffer(),st(w.__webglDepthbuffer[de],I,!1);else{let ee=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=w.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ve)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),st(w.__webglDepthbuffer,I,!1);else{let ee=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function St(I,w,q){let de=n.get(I);w!==void 0&&Ee(de.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&ft(I)}function bt(I){let w=I.texture,q=n.get(I),de=n.get(w);I.addEventListener("dispose",U),D(I);let ee=I.textures,ve=I.isWebGLCubeRenderTarget===!0,Re=ee.length>1;if(Re||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=w.version,o.memory.textures++),ve){q.__webglFramebuffer=[];for(let te=0;te<6;te++)if(w.mipmaps.length>0){q.__webglFramebuffer[te]=[];for(let ne=0;ne<w.mipmaps.length;ne++)q.__webglFramebuffer[te][ne]=i.createFramebuffer()}else q.__webglFramebuffer[te]=i.createFramebuffer()}else{if(w.mipmaps.length>0){q.__webglFramebuffer=[];for(let te=0;te<w.mipmaps.length;te++)q.__webglFramebuffer[te]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Re)for(let te=0,ne=ee.length;te<ne;te++){let ae=n.get(ee[te]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&_e(I)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let te=0;te<ee.length;te++){let ne=ee[te];q.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[te]);let ae=r.convert(ne.format,ne.colorSpace),Oe=r.convert(ne.type),O=b(ne.internalFormat,ae,Oe,ne.normalized,ne.colorSpace,I.isXRRenderTarget===!0),Q=Ct(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,O,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,q.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),st(q.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),nt(i.TEXTURE_CUBE_MAP,w);for(let te=0;te<6;te++)if(w.mipmaps.length>0)for(let ne=0;ne<w.mipmaps.length;ne++)Ee(q.__webglFramebuffer[te][ne],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ne);else Ee(q.__webglFramebuffer[te],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);T(w)?S(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Re){for(let te=0,ne=ee.length;te<ne;te++){let ae=ee[te],Oe=n.get(ae),O=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(O=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,Oe.__webglTexture),nt(O,ae),Ee(q.__webglFramebuffer,I,ae,i.COLOR_ATTACHMENT0+te,O,0),T(ae)&&S(O)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(te=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,de.__webglTexture),nt(te,w),w.mipmaps.length>0)for(let ne=0;ne<w.mipmaps.length;ne++)Ee(q.__webglFramebuffer[ne],I,w,i.COLOR_ATTACHMENT0,te,ne);else Ee(q.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,te,0);T(w)?S(te):w.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&ft(I)}function G(I){let w=I.textures;for(let q=0,de=w.length;q<de;q++){let ee=w[q];if(T(ee)&&ee.mipmapsAutoUpdate===!0){let ve=E(I),Re=n.get(ee).__webglTexture;t.bindTexture(ve,Re),S(ve),t.unbindTexture()}}}let rn=[];function vt(I){if(I.samples>0){if(_e(I)===!1){let w=I.textures,q=I.width,de=I.height,ee=i.COLOR_BUFFER_BIT,ve=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(I),te=w.length>1;if(te)for(let ae=0;ae<w.length;ae++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let ae=0;ae<w.length;ae++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[ae]);let Oe=n.get(w[ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Oe,0)}i.blitFramebuffer(0,0,q,de,0,0,q,de,ee,i.NEAREST),l===!0&&(rn.length=0,rn.push(i.COLOR_ATTACHMENT0+ae),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&rn.push(ve),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let ae=0;ae<w.length;ae++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,Re.__webglColorRenderbuffer[ae]);let Oe=n.get(w[ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,Oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ct(I){return Math.min(s.maxSamples,I.samples)}function _e(I){let w=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Jt(I){let w=o.render.frame;u.get(I)!==w&&(u.set(I,w),I.update())}function Ze(I,w){let q=I.colorSpace,de=I.format,ee=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==sa&&q!==Gi&&(Et.getTransfer(q)===Ot?(de!==zi||ee!==jn)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",q)),w}function Ke(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=He,this.resetTextureUnits=K,this.getTextureUnits=pe,this.setTextureUnits=we,this.setTexture2D=ge,this.setTexture2DArray=ie,this.setTexture3D=ue,this.setTextureCube=le,this.rebindTextures=St,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=_e,this.dispose=V}function z1(i,e){function t(n,s=Gi){let r,o=Et.getTransfer(s);if(n===jn)return i.UNSIGNED_BYTE;if(n===Gc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===kd)return i.BYTE;if(n===zd)return i.SHORT;if(n===yo)return i.UNSIGNED_SHORT;if(n===zc)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===Ln)return i.HALF_FLOAT;if(n===Hd)return i.ALPHA;if(n===Wd)return i.RGB;if(n===zi)return i.RGBA;if(n===ji)return i.DEPTH_COMPONENT;if(n===ss)return i.DEPTH_STENCIL;if(n===Hc)return i.RED;if(n===Wc)return i.RED_INTEGER;if(n===Ws)return i.RG;if(n===Xc)return i.RG_INTEGER;if(n===qc)return i.RGBA_INTEGER;if(n===Da||n===Na||n===Ua||n===Fa)if(o===Ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yc||n===$c||n===Zc||n===Jc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kc||n===jc||n===Qc||n===eu||n===tu||n===Oa||n===nu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kc||n===jc)return o===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===eu)return r.COMPRESSED_R11_EAC;if(n===tu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Oa)return r.COMPRESSED_RG11_EAC;if(n===nu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===iu||n===su||n===ru||n===ou||n===au||n===lu||n===cu||n===uu||n===hu||n===du||n===fu||n===pu||n===mu||n===gu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===iu)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===su)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ru)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ou)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===au)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lu)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cu)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uu)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hu)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===du)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fu)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pu)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mu)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gu)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xu||n===_u||n===vu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===xu)return o===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_u)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yu||n===Mu||n===Ba||n===Su)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===yu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Su)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var G1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V1=`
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

}`,pf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ma(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new cn({vertexShader:G1,fragmentShader:V1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Be(new Bt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mf=class extends Qi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new pf,g={},M=t.getContextAttributes(),T=null,S=null,E=[],b=[],x=new se,v=null,D=null,R=new Cn;R.viewport=new Gt;let L=new Cn;L.viewport=new Gt;let U=[R,L],N=new Fc,B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ge=E[j];return ge===void 0&&(ge=new no,E[j]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(j){let ge=E[j];return ge===void 0&&(ge=new no,E[j]=ge),ge.getGripSpace()},this.getHand=function(j){let ge=E[j];return ge===void 0&&(ge=new no,E[j]=ge),ge.getHandSpace()};function W(j){let ge=b.indexOf(j.inputSource);if(ge===-1)return;let ie=E[ge];ie!==void 0&&(ie.update(j.inputSource,j.frame,c||o),ie.dispatchEvent({type:j.type,data:j.inputSource}))}function H(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",$);for(let j=0;j<E.length;j++){let ge=b[j];ge!==null&&(b[j]=null,E[j].disconnect(ge))}B=null,V=null,m.reset();for(let j in g)delete g[j];if(e.setRenderTarget(T),f=null,h=null,d=null,s=null,S=null,He.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(x.width,x.height,!1),D!==null){let j=D.camera;j.fov=D.fov,j.zoom=D.zoom,j.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",H),s.addEventListener("inputsourceschange",$),M.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,ue=null,le=null;M.depth&&(le=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=M.stencil?ss:ji,ue=M.stencil?Mr:ki);let Ce={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Ce),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new vn(h.textureWidth,h.textureHeight,{format:zi,type:jn,depthTexture:new vs(h.textureWidth,h.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ie={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new vn(f.framebufferWidth,f.framebufferHeight,{format:zi,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),He.setContext(s),He.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(j){for(let ge=0;ge<j.removed.length;ge++){let ie=j.removed[ge],ue=b.indexOf(ie);ue>=0&&(b[ue]=null,E[ue].disconnect(ie))}for(let ge=0;ge<j.added.length;ge++){let ie=j.added[ge],ue=b.indexOf(ie);if(ue===-1){for(let Ce=0;Ce<E.length;Ce++)if(Ce>=b.length){b.push(ie),ue=Ce;break}else if(b[Ce]===null){b[Ce]=ie,ue=Ce;break}if(ue===-1)break}let le=E[ue];le&&le.connect(ie)}}function k(j,ge){ge===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ge.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ge=j.near,ie=j.far;m.texture!==null&&(m.depthNear>0&&(ge=m.depthNear),m.depthFar>0&&(ie=m.depthFar)),N.near=L.near=R.near=ge,N.far=L.far=R.far=ie,(B!==N.near||V!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,V=N.far),N.layers.mask=j.layers.mask|6,R.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let ue=j.parent,le=N.cameras;k(N,ue);for(let Ce=0;Ce<le.length;Ce++)k(le[Ce],ue);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&j.isPerspectiveCamera&&(D={camera:j,fov:j.fov,zoom:j.zoom}),K(j,N,ue)};function K(j,ge,ie){ie===null?j.matrix.copy(ge.matrixWorld):(j.matrix.copy(ie.matrixWorld),j.matrix.invert(),j.matrix.multiply(ge.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ge.projectionMatrix),j.projectionMatrixInverse.copy(ge.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=dr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(j){l=j,h!==null&&(h.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(j){return g[j]};let pe=null;function we(j,ge){if(u=ge.getViewerPose(c||o),p=ge,u!==null){let ie=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let ue=!1;ie.length!==N.cameras.length&&(N.cameras.length=0,ue=!0);for(let Xe=0;Xe<ie.length;Xe++){let nt=ie[Xe],gt=null;if(f!==null)gt=f.getViewport(nt);else{let Te=d.getViewSubImage(h,nt);gt=Te.viewport,Xe===0&&(e.setRenderTargetTextures(S,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(S))}let re=U[Xe];re===void 0&&(re=new Cn,re.layers.enable(Xe),re.viewport=new Gt,U[Xe]=re),re.matrix.fromArray(nt.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(nt.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(gt.x,gt.y,gt.width,gt.height),Xe===0&&(N.matrix.copy(re.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ue===!0&&N.cameras.push(re)}let le=s.enabledFeatures;if(le&&le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Xe=d.getDepthInformation(ie[0]);Xe&&Xe.isValid&&Xe.texture&&m.init(Xe,s.renderState)}if(le&&le.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let Xe=0;Xe<ie.length;Xe++){let nt=ie[Xe].camera;if(nt){let gt=g[nt];gt||(gt=new ma,g[nt]=gt);let re=d.getCameraImage(nt);gt.sourceTexture=re}}}}for(let ie=0;ie<E.length;ie++){let ue=b[ie],le=E[ie];ue!==null&&le!==void 0&&le.update(ue,ge,c||o)}pe&&pe(j,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),p=null}let He=new Mm;He.setAnimationLoop(we),this.setAnimationLoop=function(j){pe=j},this.dispose=function(){}}},H1=new Rt,Im=new rt;Im.set(-1,0,0,0,1,0,0,0,1);function W1(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,ef(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,T,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&f(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,M,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===pn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===pn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=e.get(g),T=M.envMap,S=M.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(H1.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Im),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===pn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let M=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function X1(i,e,t,n){let s={},r={};function o(M,T){let S=T.program;n.uniformBlockBinding(M,S,s[M.id])}function a(M,T){let S=s[M.id];S===void 0&&(p(M),S=l(M),s[M.id]=S,M.addEventListener("dispose",m));let E=T.program;n.updateUBOMapping(M,E);let b=e.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function l(M){let T=i.createBuffer(),S=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(M){let T=s[M.id],S=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,x=S.length;b<x;b++){let v=S[b];if(Array.isArray(v))for(let D=0,R=v.length;D<R;D++)u(v[D],b,D,E);else u(v,b,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,T,S,E){if(h(M,T,S,E)===!0){let b=M.__offset,x=M.value;if(Array.isArray(x)){let v=0;for(let D=0;D<x.length;D++){let R=x[D],L=_(R,!0);d(R,M.__data,v),v+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function d(M,T,S){typeof M=="number"||typeof M=="boolean"?T[S]=M:M.isMatrix3?(T[S]=M.elements[0],T[S+1]=M.elements[1],T[S+2]=M.elements[2],T[S+3]=0,T[S+4]=M.elements[3],T[S+5]=M.elements[4],T[S+6]=M.elements[5],T[S+7]=0,T[S+8]=M.elements[6],T[S+9]=M.elements[7],T[S+10]=M.elements[8],T[S+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-S),S):M.toArray(T,S)}function h(M,T,S,E){let b=M.value,x=T+"_"+S;if(Array.isArray(b)){E[x]===void 0&&(E[x]=[]);let v=E[x],D=!1;for(let R=0;R<b.length;R++)f(b[R],v,R)===!0&&(D=!0);return D}return f(b,E,x)}function f(M,T,S){if(T[S]===void 0)return typeof M=="number"||typeof M=="boolean"?T[S]=M:ArrayBuffer.isView(M)?T[S]=M.slice():T[S]=M.clone(),!0;{let E=T[S];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return T[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function p(M){let T=M.uniforms,S=0,E=16;for(let x=0,v=T.length;x<v;x++){let D=Array.isArray(T[x])?T[x]:[T[x]];for(let R=0,L=D.length;R<L;R++){let U=D[R],N=Array.isArray(U.value)?U.value:[U.value],B=Array.isArray(T[x])||Array.isArray(U.value),V=S;for(let H=0,$=N.length;H<$;H++){let k=N[H],K=_(k,B),pe=S%E,we=pe%K.boundary,He=pe+we;S+=we,He!==0&&E-He<K.storage&&(S+=E-He),H===0&&(V=S),S+=K.storage}let W=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new W((S-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}let b=S%E;return b>0&&(S+=E-b),M.__size=S,M.__cache={},this}function _(M,T){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):it("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(M){let T=M.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:g}}var q1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rs=null;function Y1(){return rs===null&&(rs=new ha(q1,16,16,Ws,Ln),rs.name="DFG_LUT",rs.minFilter=Wn,rs.magFilter=Wn,rs.wrapS=Ki,rs.wrapT=Ki,rs.generateMipmaps=!1,rs.needsUpdate=!0),rs}var Cu=class{constructor(e={}){let{canvas:t=V0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=jn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=f,m=new Set([qc,Xc,Wc]),g=new Set([jn,ki,yo,Mr,Gc,Vc]),M=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,x=[],v=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=is,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,U=null,N=null,B=null,V=null;this._outputColorSpace=Ft;let W=0,H=0,$=null,k=-1,K=null,pe=new Gt,we=new Gt,He=null,j=new Ue(0),ge=0,ie=t.width,ue=t.height,le=1,Ce=null,Mt=null,Xe=new Gt(0,0,ie,ue),nt=new Gt(0,0,ie,ue),gt=!1,re=new Bs,Te=new gc,xe=!1,Fe=!1,Ee=new Rt,st=new C,qe=new Gt,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},St=!1;function bt(){return $===null?le:1}let G=n;function rn(A,z){return t.getContext(A,z)}let vt,Ct,_e,Jt,Ze,Ke,I,w,q,de,ee,ve,Re,te,ne,ae,Oe,O,Q,fe,me,Me,Pe;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ht,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",Se,!1),G===null){let z="webgl2";if(G=rn(z,A),G===null)throw rn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(A){throw t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Qe("WebGLRenderer: "+A.message),A}function je(){vt=new sS(G),vt.init(),me=new z1(G,vt),Ct=new YM(G,vt,e,me),_e=new B1(G,vt),Ct.reversedDepthBuffer&&h&&_e.buffers.depth.setReversed(!0),N=G.createFramebuffer(),B=G.createFramebuffer(),V=G.createFramebuffer(),Jt=new aS(G),Ze=new w1,Ke=new k1(G,vt,_e,Ze,Ct,me,Jt),I=new iS(R),w=new ov(G),Me=new XM(G,w),q=new rS(G,w,Jt,Me),de=new cS(G,q,w,Me,Jt),O=new lS(G,Ct,Ke),ne=new $M(Ze),ee=new b1(R,I,vt,Ct,Me,ne),ve=new W1(R,Ze),Re=new A1,te=new L1(vt),Oe=new WM(R,I,_e,de,p,l),ae=new O1(R,de,Ct),Pe=new X1(G,Jt,Ct,_e),Q=new qM(G,vt,Jt),fe=new oS(G,vt,Jt),Jt.programs=ee.programs,R.capabilities=Ct,R.extensions=vt,R.properties=Ze,R.renderLists=Re,R.shadowMap=ae,R.state=_e,R.info=Jt}_!==jn&&(D=new hS(_,t.width,t.height,a,s,r));let he=new mf(R,G);this.xr=he,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let A=vt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=vt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(A){A===void 0||A===le||(le=A,this.setSize(ie,ue,!1))},this.getSize=function(A){return A.set(ie,ue)},this.setSize=function(A,z,Z=!0){if(he.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}ie=A,ue=z,t.width=Math.floor(A*le),t.height=Math.floor(z*le),Z===!0&&(t.style.width=A+"px",t.style.height=z+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(ie*le,ue*le).floor()},this.setDrawingBufferSize=function(A,z,Z){ie=A,ue=z,le=Z,t.width=Math.floor(A*Z),t.height=Math.floor(z*Z),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(_===jn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(pe)},this.getViewport=function(A){return A.copy(Xe)},this.setViewport=function(A,z,Z,X){A.isVector4?Xe.set(A.x,A.y,A.z,A.w):Xe.set(A,z,Z,X),_e.viewport(pe.copy(Xe).multiplyScalar(bt()).round())},this.getScissor=function(A){return A.copy(nt)},this.setScissor=function(A,z,Z,X){A.isVector4?nt.set(A.x,A.y,A.z,A.w):nt.set(A,z,Z,X),_e.scissor(we.copy(nt).multiplyScalar(bt()).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(A){_e.setScissorTest(gt=A)},this.setOpaqueSort=function(A){Ce=A},this.setTransparentSort=function(A){Mt=A},this.getClearColor=function(A){return A.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,Z=!0){let X=0;if(A){let Y=!1;if($!==null){let Ae=$.texture.format;Y=m.has(Ae)}if(Y){let Ae=$.texture.type,ke=g.has(Ae),be=Oe.getClearColor(),Ie=Oe.getClearAlpha(),$e=be.r,Je=be.g,yt=be.b;ke?(M[0]=$e,M[1]=Je,M[2]=yt,M[3]=Ie,G.clearBufferuiv(G.COLOR,0,M)):(T[0]=$e,T[1]=Je,T[2]=yt,T[3]=Ie,G.clearBufferiv(G.COLOR,0,T))}else X|=G.COLOR_BUFFER_BIT}z&&(X|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&G.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),D!==null&&D.dispose(),Oe.dispose(),Re.dispose(),te.dispose(),Ke.dispose(),Ze.dispose(),I.dispose(),de.dispose(),q.dispose(),Me.dispose(),Pe.dispose(),ee.dispose(),he.dispose(),he.removeEventListener("sessionstart",on),he.removeEventListener("sessionend",wn),gn.stop()};function ht(A){A.preventDefault(),oa("WebGLRenderer: Context Lost."),L=!0}function We(){oa("WebGLRenderer: Context Restored."),L=!1;let A=Jt.autoReset,z=ae.enabled,Z=ae.autoUpdate,X=ae.needsUpdate,Y=ae.type;je(),Jt.autoReset=A,ae.enabled=z,ae.autoUpdate=Z,ae.needsUpdate=X,ae.type=Y}function Se(A){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function dt(A){let z=A.target;z.removeEventListener("dispose",dt),Kt(z)}function Kt(A){En(A),Ze.remove(A)}function En(A){let z=Ze.get(A).programs;z!==void 0&&(z.forEach(function(Z){ee.releaseProgram(Z)}),(A.isShaderMaterial||A.isNodeMaterial)&&ee.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,Z,X,Y,Ae){z===null&&(z=ft);let ke=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,be=rl(A,z,Z,X,Y);_e.setMaterial(X,ke);let Ie=Z.index,$e=1;if(X.wireframe===!0){if(Ie=q.getWireframeAttribute(Z),Ie===void 0)return;$e=2}let Je=Z.drawRange,yt=Z.attributes.position,Le=Je.start*$e,xt=(Je.start+Je.count)*$e;Ae!==null&&(Le=Math.max(Le,Ae.start*$e),xt=Math.min(xt,(Ae.start+Ae.count)*$e)),Ie!==null?(Le=Math.max(Le,0),xt=Math.min(xt,Ie.count)):yt!=null&&(Le=Math.max(Le,0),xt=Math.min(xt,yt.count));let Wt=xt-Le;if(Wt<0||Wt===1/0)return;Me.setup(Y,X,be,Z,Ie);let Ut,At=Q;if(Ie!==null&&(Ut=w.get(Ie),At=fe,At.setIndex(Ut)),Y.isMesh)X.wireframe===!0?(_e.setLineWidth(X.wireframeLinewidth*bt()),At.setMode(G.LINES)):At.setMode(G.TRIANGLES);else if(Y.isLine){let Qt=X.linewidth;Qt===void 0&&(Qt=1),_e.setLineWidth(Qt*bt()),Y.isLineSegments?At.setMode(G.LINES):Y.isLineLoop?At.setMode(G.LINE_LOOP):At.setMode(G.LINE_STRIP)}else Y.isPoints?At.setMode(G.POINTS):Y.isSprite&&At.setMode(G.TRIANGLES);if(Y.isBatchedMesh)if(vt.get("WEBGL_multi_draw"))At.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Qt=Y._multiDrawStarts,ze=Y._multiDrawCounts,xn=Y._multiDrawCount,Lt=Ie?w.get(Ie).bytesPerElement:1,Ci=Ze.get(X).currentProgram.getUniforms();for(let _n=0;_n<xn;_n++)Ci.setValue(G,"_gl_DrawID",_n),At.render(Qt[_n]/Lt,ze[_n])}else if(Y.isInstancedMesh)At.renderInstances(Le,Wt,Y.count);else if(Z.isInstancedBufferGeometry){let Qt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,ze=Math.min(Z.instanceCount,Qt);At.renderInstances(Le,Wt,ze)}else At.render(Le,Wt)};function zt(A,z,Z,X){U!==null&&A.isNodeMaterial&&U.setObject(X,A),xe===!0&&ne.setState(A,Z,!1),A.transparent===!0&&A.side===In&&A.forceSinglePass===!1?(A.side=pn,A.needsUpdate=!0,er(A,z,X),A.side=ns,A.needsUpdate=!0,er(A,z,X),A.side=In):er(A,z,X)}this.compile=function(A,z,Z=null){Z===null&&(Z=A),U!==null&&U.renderStart(A,z,Z),b=te.get(Z),b.init(z),v.push(b),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),A!==Z&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),Fe=this.localClippingEnabled,xe=ne.init(this.clippingPlanes,Fe),xe===!0&&ne.setGlobalState(this.clippingPlanes,z),U!==null&&ae.render(b.state.shadowsArray,Z,z);let X=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Ae=Y.material;if(Ae)if(Array.isArray(Ae))for(let ke=0;ke<Ae.length;ke++){let be=Ae[ke];zt(be,Z,z,Y),X.add(be)}else zt(Ae,Z,z,Y),X.add(Ae)}),b=v.pop(),U!==null&&U.renderEnd(),X},this.compileAsync=function(A,z,Z=null){let X=this.compile(A,z,Z);return new Promise(Y=>{function Ae(){if(X.forEach(function(ke){let Ie=Ze.get(ke).currentProgram;(Ie===void 0||Ie.isReady())&&X.delete(ke)}),X.size===0){Y(A);return}setTimeout(Ae,10)}vt.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Ks=null;function gh(A){Ks&&Ks(A)}function on(){gn.stop()}function wn(){gn.start()}let gn=new Mm;gn.setAnimationLoop(gh),typeof self<"u"&&gn.setContext(self),this.setAnimationLoop=function(A){Ks=A,he.setAnimationLoop(A),A===null?gn.stop():gn.start()},he.addEventListener("sessionstart",on),he.addEventListener("sessionend",wn),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(A,z);let Z=he.enabled===!0&&he.isPresenting===!0,X=D!==null&&($===null||Z)&&D.begin(R,$);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(z),z=he.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,z,$),b=te.get(A,v.length),b.init(z),b.state.textureUnits=Ke.getTextureUnits(),v.push(b),Ee.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Te.setFromArrayCamera(z):re.setFromProjectionMatrix(Ee,vi,z.reversedDepth),Fe=this.localClippingEnabled,xe=ne.init(this.clippingPlanes,Fe),E=Re.get(A,x.length),E.init(),x.push(E),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let ke=R.xr.getDepthSensingMesh();ke!==null&&ii(ke,z,-1/0,R.sortObjects)}ii(A,z,0,R.sortObjects),E.finish(),U!==null&&U.updateLights(b.state.lightsArray),R.sortObjects===!0&&E.sort(Ce,Mt),St=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,St&&Oe.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),xe===!0&&ne.beginShadows();let Y=b.state.shadowsArray;if(ae.render(Y,A,z),xe===!0&&ne.endShadows(),(X&&D.hasRenderPass())===!1){let ke=E.opaque,be=E.transmissive;if(b.setupLights(),z.isArrayCamera){let Ie=z.cameras;if(be.length>0)for(let $e=0,Je=Ie.length;$e<Je;$e++){let yt=Ie[$e];js(ke,be,A,yt)}St&&Oe.render(A);for(let $e=0,Je=Ie.length;$e<Je;$e++){let yt=Ie[$e];As(E,A,yt,yt.viewport)}}else be.length>0&&js(ke,be,A,z),St&&Oe.render(A),As(E,A,z)}$!==null&&H===0&&(Ke.updateMultisampleRenderTarget($),Ke.updateRenderTargetMipmap($)),X&&D.end(R),A.isScene===!0&&A.onAfterRender(R,A,z),Me.resetDefaultState(),k=-1,K=null,v.pop(),v.length>0?(b=v[v.length-1],Ke.setTextureUnits(b.state.textureUnits),xe===!0&&ne.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,U!==null&&U.renderEnd()};function ii(A,z,Z,X){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let ke=z.isArrayCamera?Te:re;if(!A.frustumCulled||A.intersectsFrustum(ke)){X&&qe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ee);let be=de.update(A),Ie=A.material;Ie.visible&&E.push(A,be,Ie,Z,qe.z,null,z)}}else if(A.isMesh||A.isLine||A.isPoints){let ke=z.isArrayCamera?Te:re;if(!A.frustumCulled||A.intersectsFrustum(ke)){let be=de.update(A),Ie=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),qe.copy(A.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),qe.copy(be.boundingSphere.center)),qe.applyMatrix4(A.matrixWorld).applyMatrix4(Ee)),Array.isArray(Ie)){let $e=be.groups;for(let Je=0,yt=$e.length;Je<yt;Je++){let Le=$e[Je],xt=Ie[Le.materialIndex];xt&&xt.visible&&E.push(A,be,xt,Z,qe.z,Le,z)}}else Ie.visible&&E.push(A,be,Ie,Z,qe.z,null,z)}}}let Ae=A.children;for(let ke=0,be=Ae.length;ke<be;ke++)ii(Ae[ke],z,Z,X)}function As(A,z,Z,X){let{opaque:Y,transmissive:Ae,transparent:ke}=A;b.setupLightsView(Z),xe===!0&&ne.setGlobalState(R.clippingPlanes,Z),X&&_e.viewport(pe.copy(X)),Y.length>0&&Es(Y,z,Z),Ae.length>0&&Es(Ae,z,Z),ke.length>0&&Es(ke,z,Z),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function js(A,z,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[X.id]===void 0){let Le=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[X.id]=new vn(1,1,{generateMipmaps:!0,type:Le?Ln:jn,minFilter:yr,samples:Math.max(4,Ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}let Ae=b.state.transmissionRenderTarget[X.id],ke=X.viewport||pe;Ae.setSize(ke.z*R.transmissionResolutionScale,ke.w*R.transmissionResolutionScale);let be=R.getRenderTarget(),Ie=R.getActiveCubeFace(),$e=R.getActiveMipmapLevel();R.setRenderTarget(Ae),R.getClearColor(j),ge=R.getClearAlpha(),ge<1&&R.setClearColor(16777215,.5),R.clear(),St&&Oe.render(Z);let Je=R.toneMapping;R.toneMapping=is;let yt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),b.setupLightsView(X),xe===!0&&ne.setGlobalState(R.clippingPlanes,X),Es(A,Z,X),Ke.updateMultisampleRenderTarget(Ae),Ke.updateRenderTargetMipmap(Ae),vt.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let xt=0,Wt=z.length;xt<Wt;xt++){let Ut=z[xt],{object:At,geometry:Qt,material:ze,group:xn}=Ut;if(ze.side===In&&At.layers.test(X.layers)){let Lt=ze.side;ze.side=pn,ze.needsUpdate=!0,il(At,Z,X,Qt,ze,xn),ze.side=Lt,ze.needsUpdate=!0,Le=!0}}Le===!0&&(Ke.updateMultisampleRenderTarget(Ae),Ke.updateRenderTargetMipmap(Ae))}R.setRenderTarget(be,Ie,$e),R.setClearColor(j,ge),yt!==void 0&&(X.viewport=yt),R.toneMapping=Je}function Es(A,z,Z){let X=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,Ae=A.length;Y<Ae;Y++){let ke=A[Y],{object:be,geometry:Ie,group:$e}=ke,Je=ke.material;Je.allowOverride===!0&&X!==null&&(Je=X),be.layers.test(Z.layers)&&il(be,z,Z,Ie,Je,$e)}}function il(A,z,Z,X,Y,Ae){U!==null&&Y.isNodeMaterial&&U.setObject(A,Y),A.onBeforeRender(R,z,Z,X,Y,Ae),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(R,z,Z,X,A,Ae),Y.transparent===!0&&Y.side===In&&Y.forceSinglePass===!1?(Y.side=pn,Y.needsUpdate=!0,R.renderBufferDirect(Z,z,X,Y,A,Ae),Y.side=ns,Y.needsUpdate=!0,R.renderBufferDirect(Z,z,X,Y,A,Ae),Y.side=In):R.renderBufferDirect(Z,z,X,Y,A,Ae),A.onAfterRender(R,z,Z,X,Y,Ae)}function Qs(A){let z=0;for(let Z of A)Z.texture!==null&&z++;return z}function er(A,z,Z){z.isScene!==!0&&(z=ft);let X=Ze.get(A),Y=b.state.lights,Ae=b.state.shadowsArray,ke=Y.state.version,be=ee.getParameters(A,Y.state,Ae,z,Z,b.state.lightProbeGridArray),Ie=ee.getProgramCacheKey(be),$e=X.programs;X.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,X.fog=z.fog;let Je=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;X.envMap=I.get(A.envMap||X.environment,Je),X.envMapRotation=X.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,$e===void 0&&(A.addEventListener("dispose",dt),$e=new Map,X.programs=$e,X.programVariants=new Map);let yt=$e.get(Ie);if(yt!==void 0){if(X.currentProgram===yt&&X.lightsStateVersion===ke)return Rn(A,be),yt}else be.uniforms=ee.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,Z,be),A.onBeforeCompile(be,R),yt=ee.acquireProgram(be,Ie),$e.set(Ie,yt),X.uniforms=be.uniforms;let Le=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Le.clippingPlanes=ne.uniform),Rn(A,be),X.needsLights=_h(A),X.lightsStateVersion=ke,X.needsLights&&(Le.ambientLightColor.value=Y.state.ambient,Le.sunLights.value=Y.state.sun,Le.sunLightShadows.value=Y.state.sunShadow,Le.directionalLights.value=Y.state.directional,Le.directionalLightShadows.value=Y.state.directionalShadow,Le.spotLights.value=Y.state.spot,Le.spotLightShadows.value=Y.state.spotShadow,Le.rectAreaLights.value=Y.state.rectArea,Le.ltc_1.value=Y.state.rectAreaLTC1,Le.ltc_2.value=Y.state.rectAreaLTC2,Le.pointLights.value=Y.state.point,Le.pointLightShadows.value=Y.state.pointShadow,Le.hemisphereLights.value=Y.state.hemi,Le.sunShadowMatrix.value=Y.state.sunShadowMatrix,Le.sunShadowCascade.value=Y.state.sunShadowCascade,Le.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Le.spotLightMatrix.value=Y.state.spotLightMatrix,Le.spotLightMap.value=Y.state.spotLightMap,Le.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=Qs(b.state.lightProbeGridArray),X.currentProgram=yt,X.uniformsList=null,yt}function sl(A,z,Z,X,Y){let Ae=Ze.get(A),ke=Ae.currentProgram.id+","+X+","+Y,be=Ae.programVariants.get(ke);return be===void 0?(be=er(A,z,Z),Ae.programVariants.set(ke,be)):(Ae.currentProgram=be,Ae.uniformsList=null,Ae.outputColorSpace=X,Ae.toneMapping=Y),be}function Do(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=Mo.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function Rn(A,z){let Z=Ze.get(A);Z.outputColorSpace=z.outputColorSpace,Z.batching=z.batching,Z.batchingColor=z.batchingColor,Z.instancing=z.instancing,Z.instancingColor=z.instancingColor,Z.instancingMorph=z.instancingMorph,Z.skinning=z.skinning,Z.morphTargets=z.morphTargets,Z.morphNormals=z.morphNormals,Z.morphColors=z.morphColors,Z.morphTargetsCount=z.morphTargetsCount,Z.numClippingPlanes=z.numClippingPlanes,Z.numIntersection=z.numClipIntersection,Z.vertexAlphas=z.vertexAlphas,Z.vertexTangents=z.vertexTangents,Z.toneMapping=z.toneMapping}function rl(A,z,Z,X,Y){z.isScene!==!0&&(z=ft),Ke.resetTextureUnits();let Ae=z.fog,ke=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?z.environment:null,be=$===null?R.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Et.workingColorSpace,Ie=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,$e=I.get(X.envMap||ke,Ie),Je=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,yt=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Le=!!Z.morphAttributes.position,xt=!!Z.morphAttributes.normal,Wt=!!Z.morphAttributes.color,Ut=is;X.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ut=R.toneMapping);let At=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Qt=At!==void 0?At.length:0,ze=Ze.get(X),xn=b.state.lights;if(xe===!0&&(Fe===!0||A!==K)){let kt=A===K&&X.id===k;ne.setState(X,A,kt)}let Lt=!1,Ci=!1;X.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==xn.state.version||Y.isBatchedMesh&&ze.batching===!1||!Y.isBatchedMesh&&ze.batching===!0||Y.isBatchedMesh&&ze.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&ze.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&ze.instancing===!1||!Y.isInstancedMesh&&ze.instancing===!0||Y.isSkinnedMesh&&ze.skinning===!1||!Y.isSkinnedMesh&&ze.skinning===!0||Y.isInstancedMesh&&ze.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ze.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&ze.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&ze.instancingMorph===!1&&Y.morphTexture!==null||ze.envMap!==$e||X.fog===!0&&ze.fog!==Ae||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ne.numPlanes||ze.numIntersection!==ne.numIntersection)||ze.vertexAlphas!==Je||ze.vertexTangents!==yt||ze.morphTargets!==Le||ze.morphNormals!==xt||ze.morphColors!==Wt||ze.morphTargetsCount!==Qt||ze.numLightProbeGrids!==Qs(b.state.lightProbeGridArray)?Lt=!0:(ze.outputColorSpace!==be||ze.toneMapping!==Ut)&&(Ci=!0):(Lt=!0,ze.__version=X.version);let _n=ze.currentProgram;(Lt===!0||Ci===!0)&&(_n=Ci===!0?sl(X,z,Y,be,Ut):er(X,z,Y),U&&X.isNodeMaterial&&U.onUpdateProgram(X,_n,ze));let tr=!1,si=!1,di=!1,Pt=_n.getUniforms(),un=ze.uniforms;if(_e.useProgram(_n.program)&&(tr=!0,si=!0,di=!0),X.id!==k&&(k=X.id,si=!0),tr||K!==A){_e.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Pt.setValue(G,"projectionMatrix",A.projectionMatrix),Pt.setValue(G,"viewMatrix",A.matrixWorldInverse);let an=Pt.map.cameraPosition;an!==void 0&&an.setValue(G,st.setFromMatrixPosition(A.matrixWorld)),Ct.logarithmicDepthBuffer&&Pt.setValue(G,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Pt.setValue(G,"isOrthographic",A.isOrthographicCamera===!0),K!==A&&(K=A,si=!0,di=!0)}if(ze.needsLights&&(xn.state.sunShadowMap.length>0&&Pt.setValue(G,"sunShadowMap",xn.state.sunShadowMap,Ke),xn.state.directionalShadowMap.length>0&&Pt.setValue(G,"directionalShadowMap",xn.state.directionalShadowMap,Ke),xn.state.spotShadowMap.length>0&&Pt.setValue(G,"spotShadowMap",xn.state.spotShadowMap,Ke),xn.state.pointShadowMap.length>0&&Pt.setValue(G,"pointShadowMap",xn.state.pointShadowMap,Ke)),Y.isSkinnedMesh){Pt.setOptional(G,Y,"bindMatrix"),Pt.setOptional(G,Y,"bindMatrixInverse");let kt=Y.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),Pt.setValue(G,"boneTexture",kt.boneTexture,Ke))}Y.isBatchedMesh&&(Pt.setOptional(G,Y,"batchingTexture"),Pt.setValue(G,"batchingTexture",Y._matricesTexture,Ke),Pt.setOptional(G,Y,"batchingIdTexture"),Pt.setValue(G,"batchingIdTexture",Y._indirectTexture,Ke),Pt.setOptional(G,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Pt.setValue(G,"batchingColorTexture",Y._colorsTexture,Ke));let $n=Z.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&O.update(Y,Z,_n),(si||ze.receiveShadow!==Y.receiveShadow)&&(ze.receiveShadow=Y.receiveShadow,Pt.setValue(G,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&z.environment!==null&&(un.envMapIntensity.value=z.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=Y1()),si){if(Pt.setValue(G,"toneMappingExposure",R.toneMappingExposure),ze.needsLights&&xh(un,di),Ae&&X.fog===!0&&ve.refreshFogUniforms(un,Ae),ve.refreshMaterialUniforms(un,X,le,ue,b.state.transmissionRenderTarget[A.id]),ze.needsLights&&ze.numLightProbeGrids>0){let kt=S,an=0;for(let fi of b.state.lightProbeGridArray)fi.texture!==null&&(kt.textures[an]=fi.texture,kt.min[an]=fi.boundingBox.min,kt.max[an]=fi.boundingBox.max,kt.resolution[an]=fi.resolution,kt.intensity[an]=fi.intensity,an++);for(let fi in kt)kt[fi].length=an;un.probesSH.value=kt.textures,un.probesMin.value=kt.min,un.probesMax.value=kt.max,un.probesResolution.value=kt.resolution,un.probesIntensity.value=kt.intensity}Mo.upload(G,Do(ze),un,Ke)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Mo.upload(G,Do(ze),un,Ke),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Pt.setValue(G,"center",Y.center),Pt.setValue(G,"modelViewMatrix",Y.modelViewMatrix),Pt.setValue(G,"normalMatrix",Y.normalMatrix),Pt.setValue(G,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let kt=X.uniformsGroups;for(let an=0,fi=kt.length;an<fi;an++){let Pi=kt[an];Pe.update(Pi,_n),Pe.bind(Pi,_n)}}return _n}function xh(A,z){A.ambientLightColor.needsUpdate=z,A.sunLights.needsUpdate=z,A.sunLightShadows.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function _h(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(A,z,Z){let X=Ze.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ze.get(A.texture).__webglTexture=z,Ze.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let Z=Ze.get(A);Z.__webglFramebuffer=z,Z.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,Z=0){$=A,W=z,H=Z;let X=null,Y=!1,Ae=!1;if(A){let be=Ze.get(A);if(be.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(G.FRAMEBUFFER,be.__webglFramebuffer),pe.copy(A.viewport),we.copy(A.scissor),He=A.scissorTest,_e.viewport(pe),_e.scissor(we),_e.setScissorTest(He),k=-1;return}else if(be.__webglFramebuffer===void 0)Ke.setupRenderTarget(A);else if(be.__hasExternalTextures)Ke.rebindTextures(A,Ze.get(A.texture).__webglTexture,Ze.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Je=A.depthTexture;if(be.__boundDepthTexture!==Je){if(Je!==null&&Ze.has(Je)&&(A.width!==Je.image.width||A.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(A)}}let Ie=A.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Ae=!0);let $e=Ze.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($e[z])?X=$e[z][Z]:X=$e[z],Y=!0):A.samples>0&&Ke.useMultisampledRTT(A)===!1?X=Ze.get(A).__webglMultisampledFramebuffer:Array.isArray($e)?X=$e[Z]:X=$e,pe.copy(A.viewport),we.copy(A.scissor),He=A.scissorTest}else pe.copy(Xe).multiplyScalar(le).round(),we.copy(nt).multiplyScalar(le).round(),He=gt;if(Z!==0&&(X=N),_e.bindFramebuffer(G.FRAMEBUFFER,X)&&_e.drawBuffers(A,X),_e.viewport(pe),_e.scissor(we),_e.setScissorTest(He),Y){let be=Ze.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+z,be.__webglTexture,Z)}else if(Ae){let be=z;for(let Ie=0;Ie<A.textures.length;Ie++){let $e=Ze.get(A.textures[Ie]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ie,$e.__webglTexture,Z,be)}}else if(A!==null&&Z!==0){let be=Ze.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,be.__webglTexture,Z)}k=-1};function No(A){let z=Ze.get(A);return(z.__readFormat!==A.format||z.__readType!==A.type)&&(z.__readFormat=A.format,z.__readType=A.type,z.__formatReadable=Ct.textureFormatReadable(A.format),z.__typeReadable=Ct.textureTypeReadable(A.type)),z}this.readRenderTargetPixels=function(A,z,Z,X,Y,Ae,ke,be=0){if(!(A&&A.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Ze.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ke!==void 0&&(Ie=Ie[ke]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie){let $e=_e.getBoundFramebuffer(G.READ_FRAMEBUFFER);_e.bindFramebuffer(G.READ_FRAMEBUFFER,Ie);try{let Je=A.textures[be],yt=Je.format,Le=Je.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+be);let xt=No(Je);if(xt.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xt.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-X&&Z>=0&&Z<=A.height-Y&&G.readPixels(z,Z,X,Y,me.convert(yt),me.convert(Le),Ae)}finally{_e.bindFramebuffer(G.READ_FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(A,z,Z,X,Y,Ae,ke,be=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Ze.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ke!==void 0&&(Ie=Ie[ke]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie)if(z>=0&&z<=A.width-X&&Z>=0&&Z<=A.height-Y){let $e=_e.getBoundFramebuffer(G.READ_FRAMEBUFFER);_e.bindFramebuffer(G.READ_FRAMEBUFFER,Ie);let Je=A.textures[be],yt=Je.format,Le=Je.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+be);let xt=No(Je);if(xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Wt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Wt),G.bufferData(G.PIXEL_PACK_BUFFER,Ae.byteLength,G.STREAM_READ),G.readPixels(z,Z,X,Y,me.convert(yt),me.convert(Le),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(G.READ_FRAMEBUFFER,$e);let Ut=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await W0(G,Ut,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Wt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ae),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Wt),G.deleteSync(Ut),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,Z=0){let X=Math.pow(2,-Z),Y=Math.floor(A.image.width*X),Ae=Math.floor(A.image.height*X),ke=z!==null?z.x:0,be=z!==null?z.y:0;Ke.setTexture2D(A,0),_e.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,Z,0,0,ke,be,Y,Ae),_e.unbindTexture()},this.copyTextureToTexture=function(A,z,Z=null,X=null,Y=0,Ae=0){let ke,be,Ie,$e,Je,yt,Le,xt,Wt,Ut=A.isCompressedTexture?A.mipmaps[Ae]:A.image;if(Z!==null)ke=Z.max.x-Z.min.x,be=Z.max.y-Z.min.y,Ie=Z.isBox3?Z.max.z-Z.min.z:1,$e=Z.min.x,Je=Z.min.y,yt=Z.isBox3?Z.min.z:0;else{let Pt=Math.pow(2,-Y);ke=Math.floor(A.width*Pt),be=Math.floor(A.height*Pt),A.isDataArrayTexture?Ie=Ut.depth:A.isData3DTexture?Ie=Math.floor(Ut.depth*Pt):Ie=1,$e=0,Je=0,yt=0}X!==null?(Le=X.x,xt=X.y,Wt=X.z):(Le=0,xt=0,Wt=0);let At=me.convert(z.format),Qt=me.convert(z.type),ze;z.isData3DTexture?(Ke.setTexture3D(z,0),ze=G.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ke.setTexture2DArray(z,0),ze=G.TEXTURE_2D_ARRAY):(Ke.setTexture2D(z,0),ze=G.TEXTURE_2D),_e.activeTexture(G.TEXTURE0),_e.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,z.flipY),_e.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),_e.pixelStorei(G.UNPACK_ALIGNMENT,z.unpackAlignment);let xn=_e.getParameter(G.UNPACK_ROW_LENGTH),Lt=_e.getParameter(G.UNPACK_IMAGE_HEIGHT),Ci=_e.getParameter(G.UNPACK_SKIP_PIXELS),_n=_e.getParameter(G.UNPACK_SKIP_ROWS),tr=_e.getParameter(G.UNPACK_SKIP_IMAGES);_e.pixelStorei(G.UNPACK_ROW_LENGTH,Ut.width),_e.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ut.height),_e.pixelStorei(G.UNPACK_SKIP_PIXELS,$e),_e.pixelStorei(G.UNPACK_SKIP_ROWS,Je),_e.pixelStorei(G.UNPACK_SKIP_IMAGES,yt);let si=A.isDataArrayTexture||A.isData3DTexture,di=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let Pt=Ze.get(A),un=Ze.get(z),$n=Ze.get(Pt.__renderTarget),kt=Ze.get(un.__renderTarget);_e.bindFramebuffer(G.READ_FRAMEBUFFER,$n.__webglFramebuffer),_e.bindFramebuffer(G.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let an=0;an<Ie;an++)si&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ze.get(A).__webglTexture,Y,yt+an),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ze.get(z).__webglTexture,Ae,Wt+an)),G.blitFramebuffer($e,Je,$e+ke,Je+be,Le,xt,Le+ke,xt+be,G.DEPTH_BUFFER_BIT,G.NEAREST);_e.bindFramebuffer(G.READ_FRAMEBUFFER,null),_e.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||Ze.has(A)){let Pt=Ze.get(A),un=Ze.get(z);_e.bindFramebuffer(G.READ_FRAMEBUFFER,B),_e.bindFramebuffer(G.DRAW_FRAMEBUFFER,V);for(let $n=0;$n<Ie;$n++)si?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Pt.__webglTexture,Y,yt+$n):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Pt.__webglTexture,Y),di?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,un.__webglTexture,Ae,Wt+$n):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,un.__webglTexture,Ae),Y!==0?G.blitFramebuffer($e,Je,$e+ke,Je+be,Le,xt,Le+ke,xt+be,G.COLOR_BUFFER_BIT,G.NEAREST):di?G.copyTexSubImage3D(ze,Ae,Le,xt,Wt+$n,$e,Je,ke,be):G.copyTexSubImage2D(ze,Ae,Le,xt,$e,Je,ke,be);_e.bindFramebuffer(G.READ_FRAMEBUFFER,null),_e.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else di?A.isDataTexture||A.isData3DTexture?G.texSubImage3D(ze,Ae,Le,xt,Wt,ke,be,Ie,At,Qt,Ut.data):z.isCompressedArrayTexture?G.compressedTexSubImage3D(ze,Ae,Le,xt,Wt,Ut.width,Ut.height,Ie,At,Ut.data):G.texSubImage3D(ze,Ae,Le,xt,Wt,ke,be,Ie,At,Qt,Ut):A.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ae,Le,xt,ke,be,At,Qt,Ut.data):A.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ae,Le,xt,Ut.width,Ut.height,At,Ut.data):G.texSubImage2D(G.TEXTURE_2D,Ae,Le,xt,ke,be,At,Qt,Ut);_e.pixelStorei(G.UNPACK_ROW_LENGTH,xn),_e.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Lt),_e.pixelStorei(G.UNPACK_SKIP_PIXELS,Ci),_e.pixelStorei(G.UNPACK_SKIP_ROWS,_n),_e.pixelStorei(G.UNPACK_SKIP_IMAGES,tr),Ae===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&G.generateMipmap(ze),_e.unbindTexture()},this.initRenderTarget=function(A){Ze.get(A).__webglFramebuffer===void 0&&Ke.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ke.setTextureCube(A,0):A.isData3DTexture?Ke.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ke.setTexture2DArray(A,0):Ke.setTexture2D(A,0),_e.unbindTexture()},this.resetState=function(){W=0,H=0,$=null,_e.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}};function Lm(i,e,{base:t,glow:n,lamp:s,art:r=1,length:o=8}){return new cn({blending:Bi,uniforms:{uHalf:{value:new se(i/2,e/2)},uLen:{value:o},uArt:{value:r},uBase:{value:new Ue(t)},uGlow:{value:new Ue(n)},uLamp:{value:new Ue(s)}},vertexShader:`varying vec3 vP, vEye;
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
      }`})}function Dm(i,e,t,n){let s=(r,o,a,l,c,u)=>{let d=new Be(new pt(r,o,a),n);d.position.set(l,c,u),d.castShadow=d.receiveShadow=!0,i.add(d)};for(let r of[-1,1])s(.07,t,.2,r*(e/2+.035),t/2,.08),s(.13,t+.07,.36,r*(e/2+.135),(t+.07)/2,.12),s(.17,.26,.42,r*(e/2+.135),.13,.13);s(e+.14,.07,.2,0,t+.035,.08),s(e+.4,.13,.36,0,t+.135,.12),s(e+.52,.05,.46,0,t+.225,.14),s(e,.035,.34,0,.0175,.15)}var Wa=new C;function bi(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Wa.copy(e),Wa[n]=0,Wa.normalize();let c=.5*o/(o+a),u=1-Wa.angleTo(i)/l;return Math.sign(Wa[t])===1?u*c:a/(o+a)+c+c*(1-u)}var wi=class i extends pt{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new C,c=new C,u=new C(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,_=new C,m=.5/o;for(let g=0,M=0;g<d.length;g+=3,M+=2)switch(l.fromArray(d,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[g+0]=u.x*Math.sign(l.x)+c.x*r,d[g+1]=u.y*Math.sign(l.y)+c.y*r,d[g+2]=u.z*Math.sign(l.z)+c.z*r,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/p)){case 0:_.set(1,0,0),f[M+0]=bi(_,c,"z","y",r,n),f[M+1]=1-bi(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),f[M+0]=1-bi(_,c,"z","y",r,n),f[M+1]=1-bi(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),f[M+0]=1-bi(_,c,"x","z",r,e),f[M+1]=bi(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[M+0]=1-bi(_,c,"x","z",r,e),f[M+1]=1-bi(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[M+0]=1-bi(_,c,"x","y",r,e),f[M+1]=1-bi(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),f[M+0]=bi(_,c,"x","y",r,e),f[M+1]=1-bi(_,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Xs(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Dt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let d=i[u],h=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,d=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+u);u+=i[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=Nm(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let _=0;_<o[u].length;++_)f.push(o[u][_][h]);let p=Nm(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Nm(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?qn:u.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new fn(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let h=0,f=u.count;h<f;h++)for(let p=0;p<t;p++){let _=u.getComponent(h,p);a.setComponent(h+d,p,_)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var $1=new Float64Array(1),zT=new Int32Array($1.buffer);ut.lights_fragment_begin=ut.lights_fragment_begin.replace(/get(Point|Spot|Directional)LightInfo\([^;]*;/g,`$&
		#ifndef USE_CLEARCOAT
		directLight.visible = directLight.visible && dot( geometryNormal, directLight.direction ) > 0.0;
		#endif`).replace(/RE_Direct\( directLight/g,"if ( directLight.visible && directLight.color != vec3( 0.0 ) ) RE_Direct( directLight");var Z1={shelf:1,bezel:2,inner:2,floor:3,wall:4,ceiling:5,outside:6},Xa=(i,e)=>(i.renderOrder=Z1[e],i);function Du(i){let e=i.clone();return e.index||e.setIndex(Array.from({length:e.attributes.position.count},(t,n)=>n)),e}function Nu(i){let{geometry:e,material:t}=i,n=[...new Set(t)],s=[],r=n.map((o,a)=>{let l=s.length;return e.groups.forEach(c=>{if(t[c.materialIndex]===o)for(let u=0;u<c.count;u++)s.push(e.index.array[c.start+u])}),[l,s.length-l,a]});return e.setIndex(s),e.clearGroups(),r.forEach(o=>e.addGroup(...o)),i.material=n,i}var Lu=1;function Um(i,e,t,n,s,r){let o=i.getContext(),a=e.shadow.camera.layers,l=e.shadow.mapSize,c=p=>i.properties.get(p).__webglFramebuffer,u=null,d=!1,h=!1,f=new Be(new Dt().setAttribute("position",new et(new Float32Array(9),3)),new Nt);return f.layers.set(Lu),f.castShadow=!0,f.frustumCulled=!1,f.onBeforeShadow=()=>{let p=c(e.shadow.map),_=c(u);o.bindFramebuffer(o.READ_FRAMEBUFFER,h?p:_),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,h?_:p),o.blitFramebuffer(0,0,l.x,l.y,0,0,l.x,l.y,o.DEPTH_BUFFER_BIT,o.NEAREST),o.bindFramebuffer(o.FRAMEBUFFER,p)},s.add(f),{redraw(p){if(e.shadow.needsUpdate=!0,!p||!e.shadow.map){d=!1,a.set(0);return}h=!d,h?(u||(u=e.shadow.map.clone(),i.initRenderTarget(u)),t.add(n),n.add(s),s.add(f,...r),r.forEach(_=>_.traverse(m=>m.layers.enable(Lu))),a.enable(Lu),a.enable(0)):a.set(Lu),d=!0},stale(){d=!1}}}var Uu=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},J1=new mo(-1,1,1,-1,0,1),gf=class extends Dt{constructor(){super(),this.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new et([0,2,0,0,2,0],2))}},K1=new gf,To=class{constructor(e){this._mesh=new Be(K1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,J1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Fu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Fm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ue(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var qs=class i extends Uu{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new se(e.x,e.y):new se(256,256),this.clearColor=new Ue(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new vn(r,o,{type:Ln,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new vn(r,o,{type:Ln,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let h=new vn(r,o,{type:Ln,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),o=Math.round(o/2)}let a=Fm;this.highPassUniforms=za.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new cn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new se(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=za.clone(Fu.uniforms),this.blendMaterial=new cn({uniforms:this.copyUniforms,vertexShader:Fu.vertexShader,fragmentShader:Fu.fragmentShader,premultipliedAlpha:!0,blending:Ms,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ue,this._oldClearAlpha=1,this._basic=new Nt,this._fsQuad=new To(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new se(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new cn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new se(.5,.5)},direction:{value:new se(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new cn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};qs.BlurDirectionX=new se(1,0);qs.BlurDirectionY=new se(0,1);var xf=[{px:1,bloom:!0},{px:.8,bloom:!0},{px:.66,bloom:!1}];function Om(i,e,t,{small:n,vignette:s=.62,onLevel:r=()=>{},onResize:o=()=>{}}){let a=Math.min(devicePixelRatio,2);i.setPixelRatio(a),i.debug.checkShaderErrors=!1;let l=new vn(4,4,{type:Ln,samples:n||a>1.4?2:4,resolveDepthBuffer:!1}),c=new qs(new se(256,256),.35,.55,.85),u=new To,d=(R,L)=>{i.setRenderTarget(R),u.material=L,u.render(i)};function h(){let{highPassUniforms:R,materialHighPassFilter:L,renderTargetBright:U,separableBlurMaterials:N,renderTargetsHorizontal:B,renderTargetsVertical:V,compositeMaterial:W}=c;R.tDiffuse.value=l.texture,d(U,L);let H=U;N.forEach(($,k)=>{$.uniforms.colorTexture.value=H.texture,$.uniforms.direction.value=qs.BlurDirectionX,d(B[k],$),$.uniforms.colorTexture.value=B[k].texture,$.uniforms.direction.value=qs.BlurDirectionY,d(V[k],$),H=V[k]}),W.uniforms.bloomStrength.value=c.strength,W.uniforms.bloomRadius.value=c.radius,d(B[0],W)}let f=new cn({uniforms:{tDiffuse:{value:l.texture},tGlow:{value:c.renderTargetsHorizontal[0].texture},uGlow:{value:1},uTime:{value:0},uVig:{value:s},uGrain:{value:.026}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse, tGlow; uniform float uTime, uVig, uGrain, uGlow; varying vec2 vUv;
      float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      void main(){
        vec4 c = texture2D(tDiffuse, vUv);
        if (uGlow > 0.5) c.rgb += texture2D(tGlow, vUv).rgb;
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
      }`}),p=new URLSearchParams(location.search).get("quality"),_=p?Tt.clamp(+p||0,0,2):0,m=4,g=4,M=0,T={sum:0,n:0,hold:0,first:0,done:!1},S=()=>{M=0,T.sum=T.n=T.hold=0};function E(R=m,L=g){m=R,g=L;let U=Math.min(a,Math.sqrt(45e5/(R*L))),N=Math.max(U*xf[_].px,Math.min(U,.8));i.setPixelRatio(N),i.setSize(R,L,!1),l.setSize(Math.floor(R*N),Math.floor(L*N)),c.setSize(R*N/2,L*N/2),o(R,L,L*N)}function b(R){_=R,f.uniforms.uGlow.value=xf[R].bloom?1:0,r(R),E()}function x(R,L){if(p||T.done||R>1500||(T.hold||(T.hold=L+1500),L<T.hold)||(T.sum+=R,T.n++,T.n<45&&(T.sum<2e3||T.n<4)))return;let U=T.sum/T.n;T.sum=T.n=0,_===2?(T.done=!0,U>T.first*.85&&b(0)):U>21&&(_===0&&(T.first=U),b(_+1),T.hold=L+1e3)}let v=!1;function D(){let R=[];e.traverse(L=>{L.frustumCulled&&(R.push(L),L.frustumCulled=!1)}),i.render(e,t),R.forEach(L=>{L.frustumCulled=!0})}return{get level(){return _},resize:E,start(R,L){m=R,g=L,b(_)},compile(R){let L=new Bt(2,2).deleteAttribute("normal"),U=(W,H)=>(i.setRenderTarget(W),i.compileAsync(H,t,H===N?e:null).catch(()=>{})),N=R&&{traverse:W=>R.forEach(W),traverseVisible(){}},B=(...W)=>{let H=new Fs;return W.forEach($=>H.add(new Be(L,$))),H},V=[U(l,N||e),U(c.renderTargetBright,B(c.materialHighPassFilter,...c.separableBlurMaterials,c.compositeMaterial)),U(null,B(f))];return i.setRenderTarget(null),Promise.all(V)},joined(){v=!1},render(R){if(f.uniforms.uTime.value=R%1e4/1e3,i.setRenderTarget(l),v?i.render(e,t):(v=!0,D()),xf[_].bloom&&h(),d(null,f),document.querySelector("dialog[open]")){S();return}M&&x(R-M,R),M=R},pause:S}}function qa(i,e=16777215,t=!0,n=null){let s=new Nt({map:i,color:e,fog:t,blending:Bi});return s.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.a = 0.0;`),n?.(r)},s.customProgramCacheKey=()=>n?`screen-${n.name}`:"screen",s}var Ou={transparent:!0,depthWrite:!1,blending:Oc,blendEquation:Ss,blendSrc:vo,blendDst:vo,blendSrcAlpha:Bc,blendDstAlpha:vo},Bm=`
  uniform vec3 uA, uU, uV, uC; uniform float uMouth;
  vec3 place(vec2 uv, float z) { float h = uMouth + z * (1.0 - uMouth); return uA + z * uC + uv.x * h * uU + uv.y * h * uV; }`;function _f({noise:i,color:e,power:t,falloff:n=3,core:s=0,mouth:r=.03,soft:o=[.6,.2],haze:a=.7,streaks:l=.5,steps:c=8,radius:u,floorY:d,inner:h=0}){let f={uA:{value:new C},uU:{value:new C},uV:{value:new C},uC:{value:new C},uInv:{value:new rt},uMouth:{value:r},uTime:{value:0},uPower:{value:t},uColor:{value:new Ue(e)},uFalloff:{value:n},uCore:{value:s},uSoft:{value:o},uHaze:{value:a},uStreaks:{value:l},uNoise:{value:i},uR:{value:u},uFloor:{value:d}},p=new Dt;p.setAttribute("position",new et([-1,-1,0,1,-1,0,1,1,0,-1,1,0,-1,-1,1,1,-1,1,1,1,1,-1,1,1],3)),p.setIndex([0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,3,7,6,3,6,2,0,4,7,0,7,3,1,2,6,1,6,5]);let _=new cn({...Ou,defines:h?{STEPS:c,INNER:h.toFixed(3)}:{STEPS:c},depthTest:!h,uniforms:f,vertexShader:`${Bm}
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
      }`}),m=new Be(p,_);m.frustumCulled=!1;let g=new rt;function M(T,S,E=1.06){f.uA.value.copy(T),f.uU.value.copy(S[1]).add(S[2]).sub(S[0]).sub(S[3]).multiplyScalar(.25*E),f.uV.value.copy(S[0]).add(S[1]).sub(S[2]).sub(S[3]).multiplyScalar(.25*E),f.uC.value.copy(S[0]).add(S[1]).add(S[2]).add(S[3]).multiplyScalar(.25).sub(T);let b=f.uU.value,x=f.uV.value,v=f.uC.value;g.set(b.x,x.x,v.x,b.y,x.y,v.y,b.z,x.z,v.z),_.side=g.determinant()>0!=!!h?ns:pn,f.uInv.value.copy(g).invert()}return{mesh:m,uniforms:f,material:_,set:M}}function km(i,e,t,n){let s=[],r=[];for(let m=0;m<e;m++)s.push(Math.pow(t(),.75),t(),t()),r.push(t(),t()*6.283);let o=new Dt;o.setAttribute("position",new et(s,3)),o.setAttribute("extra",new et(r,2));let{uA:a,uU:l,uV:c,uC:u,uMouth:d,uTime:h,uColor:f}=i.uniforms,p=new cn({...Ou,uniforms:{uA:a,uU:l,uV:c,uC:u,uMouth:d,uTime:h,uColor:f,uPx:{value:800},uSize:{value:n},uGain:{value:1}},vertexShader:`${Bm}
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
      }`}),_=new da(o,p);return _.frustumCulled=!1,_}function $t(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ht(i,e,t,n,s){let r=new Float32Array(i*i),o=$t(s),a=new Int32Array(i),l=new Int32Array(i),c=new Float64Array(i),u=new Float64Array(i),d=1,h=0;for(let f=0;f<n;f++){let p=Math.min(i/2,e<<f),_=Math.min(i/2,t<<f),m=new Float32Array(p*_),g=new Float32Array(p*_);for(let M=0;M<m.length;M++){let T=o()*Math.PI*2;m[M]=Math.cos(T),g[M]=Math.sin(T)}for(let M=0;M<i;M++){let T=M/i*p,S=Math.floor(T),E=T-S;a[M]=S,l[M]=(S+1)%p,c[M]=E,u[M]=E*E*E*(E*(E*6-15)+10)}for(let M=0;M<i;M++){let T=M/i*_,S=Math.floor(T),E=T-S,b=(S+1)%_,x=E*E*E*(E*(E*6-15)+10),v=S*p,D=b*p,R=E-1,L=M*i;for(let U=0;U<i;U++){let N=a[U],B=l[U],V=c[U],W=u[U],H=v+N,$=v+B,k=D+N,K=D+B,pe=m[H]*V+g[H]*E,we=m[$]*(V-1)+g[$]*E,He=m[k]*V+g[k]*R,j=m[K]*(V-1)+g[K]*R,ge=pe+(we-pe)*W;r[L+U]+=(ge+(He+(j-He)*W-ge)*x)*d}}h+=d,d*=.5}for(let f=0;f<r.length;f++)r[f]=r[f]/h*1.6;return r}function Yt(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new li(s);return r.colorSpace=n?Ft:Gi,r.anisotropy=8,r}function Vi(i,e,t,n){let s=Yt(i,i,r=>{let o=r.createImageData(i,i),a=o.data,l=[0,0,0];for(let c=0,u=0;c<i*i;c++,u+=4)e(c,l),a[u]=l[0],a[u+1]=l[1],a[u+2]=l[2],a[u+3]=255;r.putImageData(o,0,0),n?.(r,i)},t);return s.wrapS=s.wrapT=Mi,s}var Qn=i=>i<0?0:i>1?1:i;function zm(i){let e=Ht(i,3,3,4,101),t=Ht(i,4,14,3,102),n=Ht(i,48,48,2,103),s=r=>(o,a)=>{let l=$t(104);for(let c=0;c<5;c++){let u=l()*a,d=l()*a,h=l()*6.28;o.strokeStyle=`rgba(0,30,0,${r})`,o.lineWidth=.8*(a/512),o.beginPath(),o.moveTo(u,d);for(let f=0;f<14;f++)h+=(l()-.5)*1.1,u+=Math.cos(h)*a*.02,d+=Math.sin(h)*a*.02,o.lineTo(u,d);o.stroke()}};return{map:Vi(i,(r,o)=>{let a=150+e[r]*62+t[r]*26+n[r]*14;o[0]=a*.97,o[1]=a,o[2]=a*1.05},!0,s(.35)),surf:Vi(i,(r,o)=>{let a=n[r]>.42?-.35:0;o[0]=255*Qn(.5+t[r]*.3+e[r]*.22+n[r]*.12+a),o[1]=255*Qn(.9+e[r]*.12-t[r]*.06),o[2]=255},!1,s(.6))}}function Gm(i){let e=Ht(i,3,3,4,111),t=Ht(i,9,9,3,112),n=Ht(i,64,64,2,113),s=$t(114),r=(o,a)=>(l,c)=>{l.strokeStyle=o,l.lineWidth=a*(c/512),l.beginPath(),l.moveTo(0,c/2),l.lineTo(c,c/2),l.moveTo(c/2,0),l.lineTo(c/2,c),l.stroke()};return{map:Vi(i,(o,a)=>{let l=128+e[o]*58+t[o]*26+n[o]*16+(s()-.5)*12;a[0]=l*1.01,a[1]=l,a[2]=l*.98},!0,r("rgba(14,14,16,.7)",2.4)),surf:Vi(i,(o,a)=>{let l=Qn(.5+e[o]*.9+t[o]*.35);a[0]=255*Qn(.55+t[o]*.16+n[o]*.14),a[1]=255*Qn(.42+l*.42+n[o]*.1),a[2]=255},!1,r("rgba(20,240,0,.8)",3))}}function br(i){let e=Ht(i,2,4,3,121),t=Ht(i,3,64,3,122),n=Ht(i,8,128,1,123),s=Ht(i,4,4,3,124),r=new Float32Array(i*i);for(let o=0;o<r.length;o++){let a=Math.floor(o/i)/i;r[o]=.5+.5*Math.sin((a*9+e[o]*1.5)*Math.PI*2)}return{map:Vi(i,(o,a)=>{let l=Qn(.42+r[o]*.3+t[o]*.4+s[o]*.12-(n[o]>.3?.18:0));a[0]=48+l*84,a[1]=33+l*60,a[2]=24+l*42},!0),surf:Vi(i,(o,a)=>{a[0]=255*Qn(.6+t[o]*.35-(n[o]>.3?.35:0)),a[1]=255*Qn(.55+s[o]*.34-r[o]*.12+(n[o]>.3?.18:0)),a[2]=255},!1)}}function Bu(i){let e=Ht(i,2,128,2,131),t=Ht(i,4,4,3,132),n=Ht(i,6,200,1,133),s=r=>(o,a)=>{let l=$t(134);for(let c=0;c<95;c++){let u=l()*a,d=l()*a,h=l()<.16,f=(l()-.5)*(h?2.4:.9),p=a*(h?.04+l()*.12:.05+l()*.3);o.strokeStyle=r?`rgba(255,252,244,${h?.5:.06+l()*.16})`:`rgba(${h?0:60},${h?40:90},0,${h?.8:.25})`,o.lineWidth=(h?1.3:.7)*(a/512),o.beginPath(),o.moveTo(u,d),o.lineTo(u+Math.cos(f)*p,d+Math.sin(f)*p),o.stroke()}};return{map:Vi(i,(r,o)=>{let a=190+e[r]*20+n[r]*12-Math.max(0,t[r])*60;o[0]=a,o[1]=a,o[2]=a*.99},!0,s(!0)),surf:Vi(i,(r,o)=>{o[0]=255*Qn(.6+e[r]*.2+n[r]*.1),o[1]=255*Qn(.56+t[r]*.42+e[r]*.14),o[2]=255},!1,s(!1))}}function ku(i){let e=Ht(i,40,40,2,141),t=Ht(i,3,3,3,142);return{surf:Vi(i,(n,s)=>{let r=1-Math.min(1,Math.abs(e[n])*2.4);s[0]=255*Qn(.85-r*.6),s[1]=255*Qn(.62+t[n]*.4+r*.14),s[2]=255},!1)}}function Vm(i){let e=Ht(i,2,i/2,1,151),t=Ht(i,2,2,3,152);return Vi(i,(n,s)=>{let r=.8+e[n]*.28+t[n]*.16;s[0]=224*r,s[1]=209*r,s[2]=180*r},!0)}function Hm(i){let e=Ht(i,4,4,4,161),t=Ht(i,9,9,3,162);return Vi(i,(n,s)=>{s[0]=255*Qn(.5+e[n]*.75),s[1]=255*Qn(.5+t[n]*.8),s[2]=0},!1)}function zu(i){let n=$t(171),s=Array.from({length:240},()=>[n()*96,n()*512,60+n()*300,n()]),r=i.length>9?62:66,o=(h,f,p=0)=>{h.fillStyle=f,h.font=`800 ${r}px "Big Shoulders", "Arial Narrow", sans-serif`,h.textAlign="center",h.textBaseline="middle",h.letterSpacing="5px",h.fillText(i.toUpperCase(),512/2,96/2+3+p)},a=(h,f,p)=>{for(let _ of[30,482])h.fillStyle=f,h.beginPath(),h.arc(_,96/2,9,0,7),h.fill(),h.strokeStyle=p,h.lineWidth=2.5,h.beginPath(),h.moveTo(_-6,96/2-4),h.lineTo(_+6,96/2+4),h.stroke()},l=h=>{let f=h.createLinearGradient(0,0,512,96);f.addColorStop(0,"#a88a4e"),f.addColorStop(.45,"#c2a566"),f.addColorStop(1,"#977b45"),h.fillStyle=f,h.fillRect(0,0,512,96),s.forEach(([p,_,m,g])=>{h.fillStyle=g>.5?"rgba(214,190,134,.10)":"rgba(38,28,10,.13)",h.fillRect(_-m/2,p,m,1)}),h.strokeStyle="rgba(34,24,8,.65)",h.lineWidth=3,h.strokeRect(9,9,494,78),o(h,"rgba(255,238,190,.6)",2),o(h,"#0b0703"),a(h,"#8d7748","#2a1f0c")},c=h=>{h.fillStyle="rgb(170,100,255)",h.fillRect(0,0,512,96),s.forEach(([f,p,_,m])=>{h.fillStyle=`rgba(${m>.5?190:150},${m>.5?85:135},255,.4)`,h.fillRect(p-_/2,f,_,1)}),h.strokeStyle="rgb(70,170,255)",h.lineWidth=3,h.strokeRect(9,9,494,78),o(h,"rgb(110,240,0)"),a(h,"rgb(230,90,255)","rgb(60,200,255)")},u=Yt(512,96,l),d=Yt(512,96,c,!1);return document.fonts?.ready.then(()=>{l(u.image.getContext("2d")),c(d.image.getContext("2d")),u.needsUpdate=d.needsUpdate=!0}),{map:u,surf:d}}var Gu=8;function Wm(i){let e=["#2c261d","#1f2833","#3a2122","#222e27","#40341f","#2b2436","#473a2a","#1a252d"],t=$t(181),n=i/Gu;return Yt(i,i,s=>{e.forEach((r,o)=>{let a=o*n;s.fillStyle=r,s.fillRect(a,0,n,i);let l=s.createLinearGradient(a,0,a+n,0);l.addColorStop(0,"rgba(0,0,0,.5)"),l.addColorStop(.3,"rgba(255,240,215,.10)"),l.addColorStop(.7,"rgba(0,0,0,0)"),l.addColorStop(1,"rgba(0,0,0,.55)"),s.fillStyle=l,s.fillRect(a,0,n,i);for(let h=0;h<160;h++)s.fillStyle=`rgba(${t()<.5?"0,0,0":"235,215,180"},${t()*.1})`,s.fillRect(a+t()*n,t()*i,1+t()*3,1+t()*12);let c=`rgba(176,146,88,${.35+t()*.3})`,u=2+Math.floor(t()*4);for(let h=0;h<u;h++){let f=i*(.1+h/Math.max(1,u-1)*.8);s.fillStyle="rgba(0,0,0,.45)",s.fillRect(a,f+3*i/512,n,5*i/512),s.fillStyle=c,s.fillRect(a+1,f,n-2,2*i/512)}o%3!==1&&(s.fillStyle="rgba(0,0,0,.35)",s.fillRect(a+n*.12,i*.24,n*.76,i*.16),s.strokeStyle=c,s.lineWidth=1.2,s.strokeRect(a+n*.16,i*.25,n*.68,i*.14));let d=s.createLinearGradient(0,0,0,i);d.addColorStop(0,"rgba(210,190,150,.22)"),d.addColorStop(.03,"rgba(0,0,0,0)"),d.addColorStop(.97,"rgba(0,0,0,0)"),d.addColorStop(1,"rgba(0,0,0,.5)"),s.fillStyle=d,s.fillRect(a,0,n,i)})})}function Ya(i,e=256){return Yt(e,e,t=>{for(let[n,s,r,o]of i){let a=t.createRadialGradient(n*e,s*e,0,n*e,s*e,r*e);a.addColorStop(0,`rgba(0,0,0,${o})`),a.addColorStop(.45,`rgba(0,0,0,${o*.45})`),a.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=a,t.fillRect(0,0,e,e)}})}var j1={},Ys=(i,e)=>j1[i]??=e(),Q1={brass:()=>new Ve({color:11569736,roughness:.36,metalness:.92,bumpMap:Ys("steel",()=>Bu(256)).surf,bumpScale:.15}),darkBrass:()=>new Ve({color:5915942,roughness:.5,metalness:.85}),oak:()=>{let i=Ys("wood",()=>br(256));return new Ve({color:10849656,map:i.map,bumpMap:i.surf,bumpScale:1,roughnessMap:i.surf,roughness:1})},pine:()=>{let i=Ys("wood",()=>br(256));return new Ve({color:new Ue(15913636).multiplyScalar(2.4),map:i.map,bumpMap:i.surf,bumpScale:1.4,roughness:.85,emissive:1839626})},pineDark:()=>{let i=mn("pine").clone();return i.color.multiplyScalar(.74),i.emissive.set(1182470),i},iron:()=>new Ve({color:2434858,roughness:.55,metalness:.7}),stone:()=>new Ve({color:1776932,roughness:.34,metalness:.15}),hide:()=>{let i=Ys("leather",()=>ku(256)).surf;return new Ve({color:5054742,bumpMap:i,bumpScale:.8,roughness:.52})}},mn=i=>Ys(`m-${i}`,Q1[i]);function Sn(){let i=new Map;return{add:(n,s,r=0,o=0,a=0,l=0,c=0,u=0)=>{let d=Du(s);for(let h of Object.keys(d.attributes))["position","normal","uv","color"].includes(h)||d.deleteAttribute(h);return l&&d.rotateX(l),c&&d.rotateY(c),u&&d.rotateZ(u),d.translate(r,o,a),i.has(n)||i.set(n,[]),i.get(n).push(d),d},done:()=>{let n=new Pn;return i.forEach((s,r)=>{let o=new Be(Xs(s),r);o.castShadow=o.receiveShadow=!0,n.add(o)}),n}}}var as=(i,e,t=40,n=8)=>new ys(new Fi(i.map(s=>new C(...s))),t,e,n),eb=Ys("cats",()=>fetch("models/cats.bin").then(i=>{if(!i.ok)throw new Error("cats");return i.arrayBuffer()}).then(i=>{let e=new DataView(i),t=[],n=0;for(let s=0;s<4;s++){let r=e.getUint32(n,!0),o=e.getUint32(n+4,!0);n+=8;let a=new Int16Array(i,n,r*3);n+=r*6+(4-r*6%4)%4;let l=new Uint16Array(i,n,o);n+=o*2+(o%2?2:0);let c=new Dt;c.setAttribute("position",new fn(Float32Array.from(a,u=>u/5e4),3)),c.setAttribute("uv",new fn(new Float32Array(r*2),2)),c.setIndex(new fn(l,1)),c.computeVertexNormals(),t.push(c)}return{sitting:{skin:t[0],fur:t[2]},lying:{skin:t[1],fur:t[3]}}})),$m={sitting:{at:[0,.358,.043],yaw:0,pitch:0,roll:0},lying:{at:[-.15,.146,.062],yaw:-.12,pitch:.2,roll:.07}},Xm={wrapped:[[.03,.03,-.13],[.09,.022,-.115],[.115,.018,-.03],[.095,.016,.055],[.045,.016,.098],[0,.02,.105]],hanging:[[.2,.075,-.012],[.262,.06,-.006],[.284,.034,.045],[.278,-.02,.095],[.272,-.11,.105],[.27,-.2,.105],[.262,-.27,.108],[.235,-.31,.112]],sill:[[0,.04,-.13],[-.03,.022,-.16],[-.1,.016,-.17],[-.19,.008,-.16],[-.222,-.03,-.155],[-.224,-.11,-.15],[-.222,-.2,-.145],[-.224,-.26,-.13],[-.226,-.285,-.1]]},tb={lamp:{sheenColor:16766115,sheen:.95,bloom:.09,roughness:.92,rim:16766115,rimGain:.1,rimEdge:2.6},moon:{sheenColor:12112127,sheen:.9,bloom:.22,roughness:.93,rim:12112127,rimGain:.1,rimEdge:3}},vf=globalThis.matchMedia?.("(pointer: coarse)").matches?3:4,nb=()=>Ys("strands",()=>{let i=Yt(256,256,(e,t)=>{let n=$t(31);e.fillStyle="#6a6a6a",e.fillRect(0,0,t,t);for(let s=0;s<5200;s++){let r=n()*t,o=n()*t,a=10+n()*22,l=(n()-.5)*7,c=Math.round(255*n());e.strokeStyle=`rgba(${c},${c},${c},.75)`,e.lineWidth=.7+n()*1;for(let[u,d]of[[0,0],[t,0],[-t,0],[0,-t]])e.beginPath(),e.moveTo(r+u,o+d),e.quadraticCurveTo(r+u+l*.2,o+d+a/2,r+u+l,o+d+a),e.stroke()}},!1);return i.wrapS=i.wrapT=Mi,i.anisotropy=4,i}),ib=`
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
}`,sb=`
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
}`;function qm(i,e,t){let n=Xs([i,e].map(f=>{let p=new Dt;return p.setAttribute("position",f.attributes.position),p.setAttribute("normal",f.attributes.normal),p.setIndex(f.index),p})),s=n.attributes.position,r=i.attributes.position.count,o=new Float32Array(s.count*4),a=new Float32Array(s.count*2),l=$m[t],c=new Rt().makeRotationFromEuler(new Kn(l.pitch,l.yaw,l.roll,"YXZ")).invert(),u=new C(...l.at),d=new C,h=Tt.smoothstep;for(let f=0;f<s.count;f++){if(f>=r){let S=e.attributes.along.array[f-r];o[f*4+3]=S,a[f*2]=.0085*h(S,.02,.2),a[f*2+1]=h(S,.25,.4);continue}d.fromBufferAttribute(s,f);let p=d.y,_=d.distanceTo(u);d.sub(u).applyMatrix4(c);let m=h(d.y,.03,.05)*h(Math.abs(d.x),.008,.018),g=1-h(_-Math.max(0,d.y)*.8,.05,.088);o[f*4]=g,o[f*4+1]=m*Math.sign(d.x),o[f*4+2]=h(p,.02,.09)*(1-Math.min(1,g*1.6))*(1-m);let M=Math.hypot(Math.abs(d.x)-.0212,d.y-.0055,(d.z-.045)*.7),T=Math.hypot(d.x,d.y+.008,d.z-.06);a[f*2+1]=Math.max(h(g,.4,.9),(1-h(p,.005,.045))*(1-h(d.x,.12,.16))),a[f*2]=Tt.lerp(.0075*(.35+.65*h(p,.01,.06)),.0042,g)*(1-.35*m)*h(M,.0125,.024)*h(T,.007,.02)}return n.setAttribute("aLife",new fn(o,4)),n.setAttribute("aFur",new fn(a,2)),n}function Ym(i,e=56,t=12){let n=as(i,1,e,t),s=n.attributes.position,r=n.parameters.path,o=[],a=new C,l=new C;for(let c=0;c<s.count;c++){let u=Math.floor(c/(t+1))/e,d=Math.min(1,(1-u)/.035);o.push(u);let h=Tt.lerp(.0205,.0125,Tt.smoothstep(u,0,.3))*(1-.3*u)*Math.sqrt(Math.max(4e-4,1-(1-d)**2));r.getPointAt(u,a),l.fromBufferAttribute(s,c).sub(a).multiplyScalar(h).add(a),s.setXYZ(c,l.x,l.y,l.z)}return n.setAttribute("along",new et(o,1)),n}var rb={sill:{sway:[0,0,.03],curl:[-.02,.05,.012],period:9,head:.105,from:0},hanging:{sway:[.04,0,0],curl:[-.012,.03,0],period:12,head:.07,from:2.1},wrapped:{sway:[0,0,0],curl:[0,0,0],period:10,head:0,from:0}};function Zm({pose:i="sitting",tail:e="wrapped",bronze:t=!1,light:n="lamp"}={}){let s=new Pn,r=new Pn,o=$m[i],a=rb[e],l=tb[n];s.add(r);let c={uBreath:{value:0},uHead:{value:0},uEar:{value:new se},uTail:{value:new se(a.from,0)},uChest:{value:new C(...i==="sitting"?[0,.03,-.03]:[.08,0,-.01])},uNeck:{value:new C(...o.at)},uEarAt:{value:new C(.03,.034,-.006)},uSway:{value:new C(...a.sway)},uCurl:{value:new C(...a.curl)},uFlow:{value:new C(...i==="sitting"?[0,-.9,-.2]:[.8,-.4,0])},uRim:{value:new Ue(l.rim).multiplyScalar(l.rimGain)},uRimEdge:{value:l.rimEdge},tStrand:{value:t?null:nb()}},u=x=>{let v=new gr({color:1315092,roughness:l.roughness,sheen:l.sheen,sheenRoughness:.65,sheenColor:new Ue(l.sheenColor).multiplyScalar(l.bloom),specularIntensity:.5});return v.defines={...v.defines,...x&&{FUR_SHELL:""},...i==="lying"&&{FUR_ALONG_X:""}},x&&(v.transparent=!0,v.depthWrite=!1),v.onBeforeCompile=D=>{Object.assign(D.uniforms,c),D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>${ib}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
          vec3 furAt = position; vFurP = position; vFurN = normal; vFurL = aFur; vShell = 0.0;
          #ifdef FUR_SHELL
          vShell = aShell; furAt += (normal + uFlow * aShell) * aFur.x * aShell;
          #endif
          live(furAt, objectNormal);`).replace("#include <begin_vertex>","vec3 transformed = furAt;"),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>${sb}`).replace("#include <color_fragment>",`#include <color_fragment>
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
          #include <opaque_fragment>`)},v.customProgramCacheKey=()=>`fur${i}${x}`,v},d=new Pn,h=[];if(d.position.set(...o.at),d.rotation.set(o.pitch,o.yaw,o.roll,"YXZ"),!t){let x=new Nt({map:Ys("iris",()=>Yt(64,64,(L,U)=>{let N=L.createRadialGradient(U/2,U/2,3,U/2,U/2,U/2);N.addColorStop(0,"#ffe08a"),N.addColorStop(.5,"#f2a33a"),N.addColorStop(.85,"#8a4a10"),N.addColorStop(1,"#1a0c04"),L.fillStyle=N,L.fillRect(0,0,U,U),L.fillStyle="#050302",L.beginPath(),L.ellipse(U/2,U/2,U*.13,U*.36,0,0,7),L.fill(),L.fillStyle="rgba(255,255,255,.9)",L.beginPath(),L.arc(U*.62,U*.34,3.4,0,7),L.fill()}))});for(let L of[-1,1]){let U=new Be(new Bn(.0108,24),x);U.position.set(L*.0212,.0055,.0452),U.rotation.set(-.08,L*.38,L*.12),U.scale.y=.86,d.add(U),h.push(U)}let v=new Be(new Xn(.0052,10,8),new Ve({color:3810082,roughness:.4}));v.position.set(0,-.0075,.0598),v.scale.set(1.1,.7,.6),d.add(v);let D=Sn(),R=new Nt({color:5919568});for(let L of[-1,1])for(let U=0;U<3;U++)D.add(R,as([[L*.013,-.014-U*.003,.054],[L*.034,-.012-U*.006,.055],[L*.056,-.017-U*.01,.046]],42e-5,8,3));d.add(D.done())}r.add(d);let f=new Ve({color:t?14726236:13145660,roughness:.3,metalness:.95,emissive:3810312}),p=Sn();if(i==="sitting")p.add(f,new nn(t?.047:.0445,t?.006:.0038,10,40),0,.3,.026,Math.PI/2+.24),t&&(p.add(f,new nn(.056,.0042,8,40),0,.28,.027,Math.PI/2+.26),p.add(f,new nn(.0085,.0017,8,20),.047,.388,.036,0,.4)),p.add(f,new mt(.009,.009,.003,20),0,.284,.079,Math.PI/2-.3);else{let x=new C(-.874,.404,.269),v=new C(-.1,.113,.022),D=new C(-.3,-1,.7).projectOnPlane(x).normalize();p.add(f,new nn(.0505,.0036,10,40).applyQuaternion(new ln().setFromUnitVectors(new C(0,0,1),x)),...v.toArray()),p.add(f,new mt(.0095,.0095,.003,20).applyQuaternion(new ln().setFromUnitVectors(new C(0,1,0),new C(-.35,.1,.93).normalize())),...v.addScaledVector(D,.062).toArray())}r.add(p.done()),r.traverse(x=>{x.isMesh&&!x.material.isMeshBasicMaterial&&(x.castShadow=!0,x.receiveShadow=!t)}),r.visible=!1;let _=eb.then(x=>{let v=qm(x[i].skin,Ym(Xm[e]),i),D=new Be(v,t?new Ve({color:7031334,roughness:.38,metalness:.88}):u(!1));if(D.castShadow=D.receiveShadow=!0,r.add(D),!t){let R=qm(x[i].fur,Ym(Xm[e],32,8),i),L=new Ra;L.setIndex(R.index);for(let N of Object.keys(R.attributes))L.setAttribute(N,R.attributes[N]);L.setAttribute("aShell",new Os(Float32Array.from({length:vf},(N,B)=>(B+1)/vf),1)),L.instanceCount=vf;let U=new Be(L,u(!0));U.receiveShadow=!0,r.add(U)}return r.visible=!0,D}).catch(()=>null),m=0,g=0,M=a.from,T=2,S=!1,E=3+Math.random()*4,b=1;return{group:s,ready:_,pet(x){g=x/1e3+3.2},step(x){let v=x/1e3,D=Math.min(.1,Math.max(0,v-m)),R=g>v;m=v,c.uBreath.value=.02*Math.sin(v*1.4+a.from),M=(M+D*(Math.PI*2/a.period)*(R?2.2:1))%(Math.PI*2),c.uTail.value.x=M;let L=a.head*(.65*Math.sin(v*.23+a.from)+.35*Math.sin(v*.61));c.uHead.value=L,d.rotation.y=o.yaw+L;let U=(v-E)/.42;U>1&&(E=v+5+Math.random()*5,b=Math.random()<.5?0:1);let N=U>0&&U<1?.5*Math.sin(U*Math.PI)*Math.abs(Math.cos(U*Math.PI*1.5)):0;c.uEar.value.set(b?N:0,b?0:N);let B=1;if(R)B=1-Math.min(1,Tt.smoothstep(g-v,0,.5)*Tt.smoothstep(3.2-(g-v),0,.6))*.93;else if(v>T){let V=(v-T)/(S?1.8:.24);B=V<1?Tt.smoothstep(Math.abs(V*2-1),0,S?.8:1):1,V>1&&(T=v+2.5+Math.random()*4,S=Math.random()<.3)}h.forEach(V=>{V.scale.y=.86*Math.max(.05,B)})},hold({ear:x=0,open:v=1}={}){c.uEar.value.set(x,0),h.forEach(D=>{D.scale.y=.86*Math.max(.05,v)})}}}function Jm(){let i=Sn(),e=new Pn,t=mn("brass");i.add(mn("oak"),new Oi([[0,0],[.085,0],[.088,.012],[.07,.022],[.03,.032],[.016,.05],[0,.05]].map(c=>new se(...c)),40)),i.add(t,new mt(.008,.011,.05,16),0,.07,0),i.add(t,new nn(.131,.0045,8,64,Math.PI*1.06),0,.222,0,0,0,-Math.PI/2-.41-.095),e.add(i.done());let n=new ts().load("img/globe.webp");n.colorSpace=Ft,n.anisotropy=4;let s=new Pn;s.position.y=.222,s.rotation.z=-.41;let r=new Be(new Xn(.12,48,32),new Ve({map:n,roughness:.42,metalness:.05,emissive:16777215,emissiveMap:n,emissiveIntensity:.12}));r.castShadow=r.receiveShadow=!0,r.rotation.y=-3.4;let o=Sn();for(let c of[-1,1])o.add(t,new mt(.005,.005,.02,12),0,c*.127,0);let a=(c,u,d)=>{let h=Tt.degToRad(c+180),f=Tt.degToRad(u);return new C(-Math.cos(h)*Math.cos(f),Math.sin(f),Math.sin(h)*Math.cos(f)).multiplyScalar(d)},l=new Be(new Xn(.0052,12,10),new Ve({color:14169899,roughness:.3,emissive:4852230}));return l.position.copy(a(103.8,1.3,.123)),r.add(l),s.add(r,o.done()),e.add(s),{group:e,ball:r}}function Km(){let i=Sn(),e=new Ve({color:9187106,roughness:.45}),t=new Ve({color:1583164,roughness:.42}),n=new Ve({color:14209732,roughness:.5}),s=(u,d)=>{let h=new ks;return h.moveTo(-u,-d),h.lineTo(u*.72,-d),h.quadraticCurveTo(u*.95,-d*.7,u*1.06,0),h.quadraticCurveTo(u*.95,d*.7,u*.72,d),h.lineTo(-u,d),h.closePath(),h},r=(u,d,h,f,p)=>i.add(u,new mr(s(d,h),{depth:f,bevelEnabled:!1,curveSegments:10}),0,p,0,-Math.PI/2);r(e,.186,.026,.014,.05),r(t,.194,.0295,.026,.064),r(n,.194,.0298,.0022,.09);let o=u=>Yt(128,32,(d,h,f)=>{d.fillStyle=u?"#e6e6e6":"#999",d.fillRect(0,0,h,f);for(let p=6;p<h-6;p+=9)d.fillStyle=u?"rgba(0,0,0,.42)":"#111",d.fillRect(p,3,3,f-6),d.fillStyle=u?"rgba(255,255,255,.5)":"#fff",d.fillRect(p+4,3,3,f-6);d.strokeStyle=u?"rgba(0,0,0,.6)":"#333",d.lineWidth=3,d.strokeRect(1,1,h-2,f-2)},u),a=new Ve({vertexColors:!0,roughness:.62,map:o(!0),bumpMap:o(!1),bumpScale:.8}),l=$t(8),c=["#c8662c","#2f6f73","#d9b46a","#355a92","#a63a32","#cfc8ba","#41724e"].map(u=>new Ue(u));for(let u=0;u<8;u++)for(let d=0;d<4;d++)for(let h=0;h<3+(u%3===1?1:0)-(u>6?1:0);h++){let f=new pt(.0305,.0118,.0128),p=c[Math.floor(l()*c.length)],_=[];for(let m=0;m<f.attributes.position.count;m++)_.push(p.r,p.g,p.b);f.setAttribute("color",new et(_,3)),i.add(a,f,-.098+u*.0318,.0985+h*.0123,-.0202+d*.0135)}i.add(n,new pt(.022,.062,.05),-.15,.122,0),i.add(n,new pt(.018,.009,.066),-.149,.157,0),i.add(t,new pt(.0225,.007,.0505),-.1498,.145,0),i.add(e,new pt(.016,.032,.02),-.176,.118,0),i.add(mn("darkBrass"),new mt(.0012,.0012,.03,6),-.15,.176,0),i.add(mn("oak"),new pt(.3,.018,.075),0,.009,0);for(let u of[-.09,.09])i.add(mn("brass"),new mt(.005,.007,.036,12),u,.035,0);return i.done()}function jm(i){let e=Sn(),t=mn("pine"),n=(c,u,d,h,f,p)=>{let _=Math.cos(f),m=Math.sin(f),g=(v,D,R,L,U=t)=>{v.rotateY(f),e.add(U,v,u+D*_+L*m,d+R,h-D*m+L*_)},M=$t(p),T=c/5,S=c*.03,E=(v,D,R)=>new wi(v,D,R,1,c*.006),b=(v,D)=>{let R=v.attributes.position,L=v.attributes.normal,U=v.attributes.uv,N=M(),B=M();for(let V=0;V<U.count;V++){let W=[R.getX(V),R.getY(V),R.getZ(V)],H=[0,1,2].filter($=>$!==D).sort(($,k)=>Math.abs(L.getComponent(V,$))-Math.abs(L.getComponent(V,k)))[0];U.setXY(V,N+W[D]*1.4,B+W[H]*1.6)}return v},x=mn("pineDark");g(new pt(c*.86,c*.94,c*.86),0,c/2,0,mn("iron"));for(let v=0;v<5;v++)for(let D of[-1,1])g(b(E(c*.86,T*.9,S),0),0,T*(v+.5),D*c*.45,x),g(b(E(S,T*.9,c*.86),2),D*c*.45,T*(v+.5),0,x);for(let v of[-1,1])for(let D of[.065,.935])g(b(E(c*.86,c*.12,c*.05),0),0,c*D,v*c*.478),g(b(E(c*.05,c*.12,c*.86),2),v*c*.478,c*D,0);for(let v of[-1,1])for(let D of[-1,1])g(b(E(c*.1,c,c*.1),1),v*c*.462,c/2,D*c*.462);for(let v=0;v<5;v++)g(b(E(c*1.03,c*.036,T*.92),0),0,c,-c/2+T*(v+.5))};n(.56,0,0,0,.32,5),n(.35,.05,.575,-.02,-.18,9);let s=e.done(),r=(c,u)=>Yt(256,128,d=>{d.fillStyle="rgba(246,232,204,.95)",d.textAlign="center",d.font='800 58px "Big Shoulders", sans-serif',d.fillText(c.toUpperCase(),128,62,236),d.font='600 21px "Big Shoulders", sans-serif',d.fillText(u,128,98,236),d.fillRect(20,74,216,3),d.globalCompositeOperation="destination-out";let h=$t(c.length);for(let f=0;f<260;f++)d.globalAlpha=h()*.6,d.fillRect(h()*256,h()*128,1+h()*5,1+h()*2)}),o=(c,u,d)=>new Be(new Bt(d,d*.5),new Ve({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,roughness:1,emissive:16777215,emissiveIntensity:.16,emissiveMap:r(c,u),map:r(c,u)})),a=o(i[0],"THIS SIDE UP",.36),l=o(i[1]||i[0],"HANDLE WITH CARE",.22);return a.position.set(Math.sin(.32)*.2635,.28,Math.cos(.32)*.2635),a.rotation.y=.32,l.position.set(.05+Math.sin(-.18)*.166,.75,-.02+Math.cos(-.18)*.166),l.rotation.y=-.18,s.add(a,l),s}var Vu=(i,e,t,n=!0)=>{let s=Yt(64,32,r=>{r.fillStyle=t,r.fillRect(0,0,64,32);for(let o=-1;o<5;o++)for(let a of[0,1]){let l=o*16+a*8;r.save(),r.translate(l+8,a?23:9),r.rotate(a?-.62:.62),r.fillStyle=e,r.beginPath(),r.ellipse(0,0,12,5.4,0,0,7),r.fill(),r.fillStyle=i;for(let c of[-2.6,0,2.6])r.fillRect(-8,c-.6,16,1.2);r.restore()}},n);return s.wrapS=s.wrapT=1e3,s};function Qm(){let i=Sn(),e=new Ve({side:In,roughness:.75,color:16777215,emissive:1839622,map:Yt(512,256,(r,o,a)=>{let l=$t(3);r.fillStyle="#d9c08a",r.fillRect(0,0,o,a);for(let c=0;c<260;c++)r.fillStyle=`rgba(${l()>.5?"255,238,190":"120,86,40"},${.05+l()*.16})`,r.fillRect(l()*o,0,1+l()*5,a);for(let c=1;c<15;c++)r.fillStyle="rgba(92,62,28,.55)",r.fillRect(0,c/15*a,o,1.6),r.fillStyle="rgba(255,240,200,.35)",r.fillRect(0,c/15*a+2,o,1.2)}),bumpScale:1.6,bumpMap:Yt(512,256,(r,o,a)=>{let l=$t(5);r.fillStyle="#777",r.fillRect(0,0,o,a);for(let c=0;c<o;c+=4)r.fillStyle=`rgba(255,255,255,${.1+l()*.35})`,r.fillRect(c,0,2,a),r.fillStyle=`rgba(0,0,0,${.2+l()*.35})`,r.fillRect(c+3,0,1,a);for(let c=1;c<16;c++){let u=c/16*a;r.fillStyle="rgba(255,255,255,.6)",r.fillRect(0,u-2,o,3),r.fillStyle="rgba(0,0,0,.6)",r.fillRect(0,u+1,o,2);for(let d=c%2?0:4;d<o;d+=8)r.fillStyle="rgba(0,0,0,.45)",r.fillRect(d,u-2,3,3)}},!1)});i.add(e,new mt(.004,.2,.15,64,6,!0),0,.075,0);let t=Vu("#c79a5a","#8f6630","#2c1a0a"),n=Vu("#fff","#999","#222",!1);t.repeat.set(26,1),n.repeat.set(26,1),i.add(new Ve({map:t,bumpMap:n,bumpScale:1.5,roughness:.7}),new nn(.2,.0056,8,72),0,0,0,Math.PI/2);let s=new Ve({color:10893898,roughness:.6,side:In});return i.add(s,as([[-.13,.045,.02],[-.09,-.05,.08],[-.02,-.1,.1],[.06,-.06,.08],[.13,.045,.02]],.004,30,5)),i.done()}function eg(i=4){let e=Sn(),t=$t(i),n={value:0};e.add(mn("stone"),new Oi([[0,0],[.13,0],[.17,.05],[.19,.27],[.2,.3],[.18,.3],[.17,.26],[0,.25]].map(o=>new se(...o)),40)),e.add(mn("brass"),new nn(.186,.006,8,48),0,.22,0,Math.PI/2),e.add(new Ve({color:1182728,roughness:1}),new Bn(.172,24),0,.262,0,-Math.PI/2);let s=new Ve({color:5209418,roughness:.55,side:In,emissive:264709}),r=new Ve({color:4872756,roughness:.8});s.onBeforeCompile=o=>{o.uniforms.uT=n,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float lift = max(0.0, position.y - 0.4); transformed.x += lift * 0.02 * sin(uT * 0.7 + position.z * 5.0); transformed.z += lift * 0.016 * sin(uT * 0.9 + position.x * 6.0);`)};for(let o=0;o<11;o++){let a=o*2.4+t()*.5,l=.55+t()*.75,c=.14+t()*.24,u=[Math.cos(a)*c,.26+l,Math.sin(a)*c];e.add(r,as([[Math.cos(a)*.03,.25,Math.sin(a)*.03],[Math.cos(a)*c*.35,.25+l*.6,Math.sin(a)*c*.35],u],.0055,12,6));let d=13,h=.22+t()*.1,f=.55+t()*.5;for(let p=0;p<d;p++){let _=(p/(d-1)-.5)*3.5,m=h*(.72+.28*Math.cos(_)),g=.017,M=[],T=[0,.35,.7,1].map(E=>[Math.sin(_)*m*E,Math.cos(_)*m*E,-.35*m*E*E,g*(E===0?.25:E===1?.02:E<.5?1:.75)]);for(let E=0;E<3;E++){let[b,x,v,D]=T[E],[R,L,U,N]=T[E+1],B=Math.cos(_),V=Math.sin(_);for(let W of[-1,1]){let H=[b,x,v],$=[R,L,U],k=[R+B*N*W,L-V*N*W,U+N*.6],K=[b+B*D*W,x-V*D*W,v+D*.6];M.push(...(W>0?[H,k,$,H,K,k]:[H,$,k,H,k,K]).flat())}}let S=new Dt;S.setAttribute("position",new et(M,3)),S.setAttribute("uv",new et(new Float32Array(M.length/3*2),2)),S.computeVertexNormals(),S.rotateX(f),S.rotateY(Math.PI/2-a),S.translate(...u),e.add(s,S)}}return{group:e.done(),step:o=>{n.value=o/1e3%3600}}}function tg(i){let t=Yt(512,512,p=>{let g=(v,D,R)=>{p.strokeStyle=D,p.lineWidth=R,p.beginPath(),p.arc(256,256,v,0,7),p.stroke()};p.fillStyle="#3a1512",p.beginPath(),p.arc(256,256,252,0,7),p.fill(),g(242,"#b98a45",5),g(228,"#16202f",16),g(214,"#b98a45",3),p.fillStyle="#c9a05c";for(let v=0;v<72;v++){let D=v/72*Math.PI*2;p.save(),p.translate(256+Math.cos(D)*228,256+Math.sin(D)*228),p.rotate(D+Math.PI/4);let R=v%6?3:7;p.fillRect(-R/2,-R/2,R,R),p.restore()}p.fillStyle="#1b2a3c",p.beginPath(),p.arc(256,256,190,0,7),p.fill(),g(190,"#b98a45",3),g(140,"rgba(201,160,92,.45)",1.5);let M=(v,D,R,L,U,N)=>{for(let B=0;B<v;B++){let V=D+B/v*Math.PI*2,W=[256+Math.sin(V)*R,256-Math.cos(V)*R];[[1,U],[-1,N]].forEach(([H,$])=>{p.fillStyle=$,p.beginPath(),p.moveTo(256,256),p.lineTo(...W),p.lineTo(256+Math.sin(V+H*Math.PI/v)*L,256-Math.cos(V+H*Math.PI/v)*L),p.fill()})}};M(8,Math.PI/8,134,40,"#6d2a20","#4a1a16"),M(4,Math.PI/4,160,46,"#9a7236","#5d4420"),M(4,0,184,42,"#ecd9a8","#b98a45"),p.fillStyle="#3a1512",p.beginPath(),p.arc(256,256,13,0,7),p.fill(),g(13,"#ecd9a8",3),p.fillStyle="#ecd9a8",p.font='900 44px "Big Shoulders", sans-serif',p.textAlign="center",p.textBaseline="middle",["N","E","S","W"].forEach((v,D)=>{let R=D*Math.PI/2;p.fillText(v,256+Math.sin(R)*204,256-Math.cos(R)*204)});let T=p.getImageData(0,0,512,512),S=p.createImageData(512,512),E=$t(21),b=T.data,x=S.data;for(let v=0;v<512;v+=3)for(let D=0;D<512;D+=2){let R=Math.min(511,Math.max(0,D+Math.round((E()-.5)*2.2))),L=Math.min(511,Math.max(0,v+Math.round((E()-.5)*2.2))),U=(L*512+R)*4,N=.54+E()*.3,B=(b[U]*.3+b[U+1]*.55+b[U+2]*.15)*.3;for(let V=0;V<3;V++)for(let W=0;W<2;W++){if(v+V>=512)continue;let H=((v+V)*512+D+W)*4,$=N*(V===2?.7:1);for(let k=0;k<3;k++)x[H+k]=(b[U+k]*.7+B)*$;x[H+3]=255}}p.putImageData(S,0,0)}),n=Yt(128,128,p=>{let _=$t(8);for(let m=0;m<128;m+=8)for(let g=0;g<128;g+=8){let M=90+_()*70,T=m/8%2?4:0;p.fillStyle="#1c1c1c",p.fillRect(g,m,8,8),p.fillStyle=`rgb(${M},${M},${M})`,p.beginPath(),p.ellipse(g+4,m+4,(g+T)%16?3.8:3,3.4,0,0,7),p.fill(),p.fillStyle="rgba(255,255,255,.5)",p.fillRect(g+2,m+2,3,2)}},!1);n.wrapS=n.wrapT=1e3,n.repeat.set(14,14);let s=.014,r=.03,o=i-r,a=new Be(new Bn(o,96).rotateX(-Math.PI/2),new Ve({map:t,bumpMap:n,bumpScale:2.2,roughness:.94}));a.position.y=s;let l=Vu("#7d4c2c","#4a2013","#120705"),c=Vu("#fff","#999","#111",!1);l.repeat.set(58,2),c.repeat.set(58,2);let u=new Be(new nn(o+r/2,r*.62,10,160).rotateX(Math.PI/2).scale(1,.5,1),new Ve({map:l,bumpMap:c,bumpScale:2,roughness:.92}));u.position.y=.0085,a.receiveShadow=u.receiveShadow=!0;let d=i*2.3,h=new Be(new Bt(d,d).rotateX(-Math.PI/2),new Nt({transparent:!0,depthWrite:!1,map:Yt(256,256,(p,_)=>{let m=i/d*_,g=p.createRadialGradient(_/2,_/2,m*.9,_/2,_/2,m*1.13);g.addColorStop(0,"rgba(0,0,0,.9)"),g.addColorStop(.45,"rgba(0,0,0,.8)"),g.addColorStop(.62,"rgba(0,0,0,.38)"),g.addColorStop(1,"rgba(0,0,0,0)"),p.fillStyle=g,p.fillRect(0,0,_,_)})}));h.position.set(.012,.003,.02),h.renderOrder=-1;let f=new Pn;return f.add(h,a,u),f}var yf={},Ti=(i,e)=>yf[i]??=new Ve(e),ob=()=>Ti("tin",{color:4869456,roughness:.55,metalness:.75}),$a=()=>Ti("paper",{color:10128496,roughness:.95}),Hu=()=>Ti("rubber",{color:789518,roughness:.85}),Xu=()=>Ti("dullBrass",{color:7164976,roughness:.52,metalness:.85}),ls=i=>(i.traverse(e=>{e.isMesh&&(e.castShadow=!1)}),i),Wu=(i,e=32)=>new Oi(i.map(t=>new se(...t)),e);function Mf(i,e=i,t=.75){let n=new Be(new Bt(i,e).rotateX(-Math.PI/2),new Nt({map:yf.ground??=Ya([[.5,.5,.5,.8],[.5,.5,.32,.7]],128),transparent:!0,opacity:t,depthWrite:!1}));return n.position.y=.005,n.renderOrder=-1,n}function ng(){let i=Sn(),e=$t(31),t=0,n=(r,o,a,l,c=0,u=0)=>{i.add(ob(),Wu([[0,0],[r-.004,0],[r,.004],[r,.02],[r+.004,.021],[r+.004,.036],[r-.004,.041],[r*.72,.041],[r*.7,.037],[0,.037]],40),o,a,l,c,0,u)};for(let r=0;r<6;r++){let o=r<4?.17:.125,a=(e()-.5)*.025,l=(e()-.5)*.025;n(o,a,t,l),r%2&&i.add($a(),new mt(o+.0048,o+.0048,.012,10,1,!0,.3+r*.2,.5),a,t+.029,l),t+=.0425}n(.17,.215,.165,.05,0,-1.32);let s=ls(i.done());return s.add(Mf(.8)),s}function ig(i,e,t){let n=Sn(),s=.15,r=[];for(let l=0;l<=90;l++){let c=l*.22,u=s+.014*Math.sin(l*.37);r.push([e[0]+Math.cos(c)*u,.012+.0095*(c/6.283),e[1]+Math.sin(c)*u])}n.add(Hu(),as(r,.0085,260,5)),n.add(Hu(),as([...i.in.map(([l,c])=>[l,.01,c]),r[0]],.0085,60,5)),n.add(Hu(),as([r.at(-1),...i.out.map(([l,c])=>[l,.01,c]),[t[0]*.985,.05,t[2]*.985],[t[0]*.985,t[1]-.05,t[2]*.985]],.0085,90,5));let o=ls(n.done()),a=Mf(.62,.62,.6);return a.position.set(e[0],.005,e[1]),o.add(a),o}function sg(i){let e=Sn();e.add(mn("iron"),new wi(.12,.12,.035,2,.006),0,0,.018),e.add(Hu(),new mt(.022,.026,.045,14),0,0,.055,Math.PI/2),e.add(Xu(),new mt(.014,.014,i,10),0,i/2+.05,.022);for(let t=.4;t<i;t+=.75)e.add(mn("iron"),new pt(.07,.022,.016),0,t,.018);return ls(e.done())}function rg(i,e,t){let n=Sn(),s=t-e;n.add(Xu(),new nn(i,.014,6,60,s),0,0,0,Math.PI/2,-e);let r=Math.round(s*i/.85);for(let o=0;o<=r;o++){let a=e+s*o/r,l=o%3===0;n.add(mn("iron"),l?new wi(.05,.085,.085,2,.006):new pt(.03,.06,.02),Math.cos(a)*i,0,Math.sin(a)*i,0,-a)}return ls(n.done())}function Sf(i,e,t){let n=Sn(),s=.022,r=Ti("frame",{color:1839884,roughness:.6});for(let c of[-1,1])n.add(r,new pt(e+s*2,s,.03),0,c*(t+s)/2,.015),n.add(r,new pt(s,t,.03),c*(e+s)/2,0,.015);let o=ls(n.done()),a=new ts().load(i);a.colorSpace=Ft,a.anisotropy=4;let l=new Be(new Bt(e,t),new Ve({map:a,color:12103840,roughness:.95,emissive:16777215,emissiveMap:a,emissiveIntensity:.035}));return l.position.z=.008,o.add(l),o}function og(i){let e=i.length,t=512,n=128,s=102,r=new Pn;if(!e)return{group:r,fill(){}};let o,a=Yt(t,n,M=>{o=M,M.fillStyle="#d2cab8",M.fillRect(0,0,t,n);for(let T=0;T<5;T++)M.fillStyle="#23201c",M.fillRect(T*s+13,13,s-26,76)}),l=new Ve({map:a,color:11117206,roughness:.7,emissive:16777215,emissiveMap:a,emissiveIntensity:.05}),c=Sn(),u=Ti("tape",{color:9272408,roughness:.9,transparent:!0,opacity:.82}),d=Ti("pin",{color:10122292,roughness:.35,metalness:.9}),h=new Nt({transparent:!0,depthWrite:!1,map:Yt(64,64,(M,T)=>{M.filter="blur(5px)",M.fillStyle="rgba(0,0,0,.85)",M.fillRect(11,11,T-22,T-22)})}),f=[.045,-.075,.07,-.03,.085],p=[-4.2,3.4,-3.1,5.6,-5],_=[0,.235,.44,.7,.925],m=(M,T,S,E,b,x,v,D)=>{let R=x*Math.PI/180,L=v/2-.012,U=S-Math.sin(R)*L,N=E+Math.cos(R)*L,B=T.parameters.width;c.add(h,new Bt(B*1.42,v*1.36),S+.012,E-.016,b-.004,0,0,R),c.add(M,T,S,E,b,0,0,R),D?c.add(u,new Bt(.075,.026),U,N+.006,b+.002,0,0,R+.12):(c.add(d,new mt(.0085,.0085,.003,12),U,N,b+.004,Math.PI/2),c.add(d,new Xn(.0055,10,6),U,N,b+.007))},g=_[e-1]/2;return i.forEach((M,T)=>{let S=new Bt(.18,.226),E=S.attributes.uv;for(let b=0;b<4;b++)E.setX(b,(T+E.getX(b))*s/t);m(l,S,_[T]-g,f[T],.008+T*.0012,p[T],.226,T%2===0)}),m($a(),new Bt(.13,.13),-g-.2,-.05,.008,5.2,.13,!1),m($a(),new Bt(.12,.14),g+.19,-.04,.008,-3.6,.14,!0),r.add(ls(c.done())),{group:r,fill(){i.forEach((M,T)=>{let S=new Image;S.onload=()=>{let E=s-26,b=76,x=Math.max(E/S.width,b/S.height),v=T*s+13;o.save(),o.beginPath(),o.rect(v,13,E,b),o.clip(),o.filter="sepia(.35) brightness(.85)",o.drawImage(S,v+(E-S.width*x)/2,13+(b-S.height*x)*.3,S.width*x,S.height*x),o.restore(),a.needsUpdate=!0},S.src=M})}}}function ag(){let i=Sn(),e=mn("oak"),t=.46,n=Ti("mug",{color:3228234,roughness:.4});i.add(e,new mt(.17,.16,.032,32),0,t,0);for(let r=0;r<4;r++){let o=r*Math.PI/2+.6,a=Math.cos(o),l=Math.sin(o);i.add(e,as([[a*.11,t-.01,l*.11],[a*.165,0,l*.165]],.013,1,8))}i.add(e,new nn(.142,.008,6,28),0,.17,0,Math.PI/2),i.add(n,Wu([[0,.006],[.03,0],[.036,.006],[.037,.085],[.034,.085],[.033,.012],[0,.012]],24),.075,t+.016,.02),i.add(n,new nn(.022,.0055,8,16,Math.PI),.075,t+.06,.056,0,-Math.PI/2,-Math.PI/2),i.add(Ti("coffee",{color:1707270,roughness:.15}),new Bn(.0335,20),.075,t+.088,.02,-Math.PI/2),i.add(mn("hide"),new pt(.2,.006,.14),-.055,t+.02,0,0,.35),i.add($a(),new pt(.092,.012,.13),-.1,t+.028,.0165,0,.35,.05),i.add($a(),new pt(.092,.01,.13),-.01,t+.027,-.0165,0,.35,-.04),i.add(mn("iron"),new mt(.0035,.0035,.13,6),-.01,t+.036,-.01,Math.PI/2,.9);let s=ls(i.done());return s.add(Mf(.62)),s}function bf(){let i=Sn(),e=mn("iron");return i.add(e,new wi(.012,.19,.13,2,.004),0,.095,0),i.add(e,new pt(.1,.008,.13),.05,.004,0),i.add(Xu(),new Xn(.032,20,14),.045,.04,0),ls(i.done())}function lg(){let i=Sn(),e=Ti("blueprint",{color:2769494,roughness:.9,side:2}),t=(n,s,r,o,a,l,c)=>{let u=new mt(r,r,s,20,1,!0);i.add(n,u,o,a,l,0,c,Math.PI/2);for(let d of[.45,.75])i.add(n,new mt(r*d,r*d,s*.996,16,1,!0),o,a,l,0,c,Math.PI/2);i.add(mn("hide"),new mt(r+.0015,r+.0015,.008,20,1,!0),o,a,l,0,c,Math.PI/2)};return t(e,.34,.024,0,.024,.03,.08),t(Ti("tracing",{color:10128496,roughness:.95,side:2}),.3,.02,.01,.02,-.025,-.05),ls(i.done())}function cg(){let i=Sn(),e=Xu();i.add(e,Wu([[0,0],[.055,0],[.055,.006],[.045,.014],[.012,.02],[0,.02]]),0,0,0),i.add(e,as([[0,.015,0],[0,.14,-.01],[.004,.235,.01],[.02,.265,.045]],.0048,24,8)),i.add(Ti("shade",{color:1915440,roughness:.35,metalness:.3,side:2}),Wu([[.012,.045],[.022,.04],[.052,0]],28),.022,.222,.05);let t=ls(i.done()),n=new Be(new Xn(.014,12,8),new Nt({color:new Ue(1.5,.95,.5)}));n.position.set(.022,.228,.05),t.add(n);let s=yf.glow??=Yt(64,64,(a,l)=>{let c=a.createRadialGradient(l/2,l/2,0,l/2,l/2,l/2);c.addColorStop(0,"#ffb465"),c.addColorStop(.4,"#7a4a1e"),c.addColorStop(1,"#000"),a.fillStyle=c,a.fillRect(0,0,l,l)}),r=(a,l,c)=>{let u=new Be(new Bt(a,l),new Nt({map:s,transparent:!0,opacity:c,blending:Ms,depthWrite:!1,fog:!1}));return t.add(u),u},o=r(.34,.28,.5);return o.rotation.x=-Math.PI/2,o.position.set(.02,.003,.05),r(.42,.42,.22).position.set(.02,.13,-.13),t}var ab=()=>new Promise((i,e)=>{let t=indexedDB.open("portfolio-editor",1);t.onupgradeneeded=()=>t.result.createObjectStore("kv"),t.onsuccess=()=>i(t.result),t.onerror=()=>e(t.error)});async function lb(i,e){let t=await ab();try{return await new Promise((n,s)=>{let r=t.transaction("kv",i),o=e(r.objectStore("kv"));r.oncomplete=()=>n(o?.result),r.onerror=r.onabort=()=>s(r.error)})}finally{t.close()}}var cb=i=>lb("readonly",e=>e.get(i));async function ug(){let i=await cb("draft");if(!i)return null;let e=new Map(Object.entries(i.files).map(([n,s])=>[n,URL.createObjectURL(s)])),t=n=>typeof n=="string"?e.get(n)??n:Array.isArray(n)?n.map(t):n&&typeof n=="object"?Object.fromEntries(Object.entries(n).map(([s,r])=>[s,t(r)])):n;return t(i.content)}var wf=!1;async function ub(){let i=!1;try{new URLSearchParams(location.search).has("preview")&&sessionStorage.setItem("draft","1"),i=!!sessionStorage.getItem("draft")}catch{}if(i){let n=await ug().catch(()=>null);if(n)return wf=!0,n}let e=n=>{if(!n.ok)throw new Error(`content.json: ${n.status}`);return n.json()},t=()=>fetch("content.json",{cache:"no-cache"}).then(e);return(window.early?window.early.then(e):t()).catch(t)}var $s;try{$s=await ub()}catch(i){throw document.documentElement.classList.remove("is3d","plain-open"),document.documentElement.classList.add("no3d"),i}var Hi=$s.projects.filter(i=>i.slides.length),hg=$s.artworks.filter(i=>i.src),SA=$s.contact,bA=$s.gallery.commissions,qu=[{id:"experience",label:"Experiences"}],Ts=$s.books.map(i=>({...i,shelf:"experience"})).sort((i,e)=>i.title.localeCompare(e.title,"en",{sensitivity:"base"}));var Yu=(i,e)=>e.split(".").reduce((t,n)=>t?.[n],i);function dg(i,e){let t=(r,o,a)=>{let l=i.createElement(r);return o!=null&&(l.textContent=o),a&&(l.className=a),l},n=(r,o,a)=>{let l=i.querySelector(`[data-list="${r}"]`);l&&l.replaceChildren(...o.map(a))};i.querySelectorAll("[data-text]").forEach(r=>{let o=String(Yu(e,r.dataset.text)??"");r.replaceChildren(...o.split(`
`).flatMap((a,l)=>l?[i.createElement("br"),a]:[a]))}),i.querySelectorAll("[data-if]").forEach(r=>{let o=Yu(e,r.dataset.if);r.hidden=Array.isArray(o)?!o.length:!o}),i.querySelectorAll("[data-href]").forEach(r=>{let o=r.dataset.href;r.setAttribute("href",o==="mail"?`mailto:${e.contact.email}`:o==="commission"?`mailto:${e.contact.email}?subject=Art%20commission`:Yu(e,o)||"#")}),i.querySelectorAll("[data-meta]").forEach(r=>r.setAttribute("content",Yu(e,r.dataset.meta))),n("facts",e.about.facts,r=>{let o=t("div");return o.append(t("dt",r.label),t("dd",r.value)),o}),n("exposure",e.exposure.items,r=>{let o=t("li"),a=t("div");return a.append(t("h3",r.title),t("p",r.text)),o.append(t("span",r.when,"t-when"),a),o}),n("highlights",e.highlights.items,r=>{let o=t("article");return o.append(t("h3",r.title),t("p",r.text)),o}),n("reels",e.projects.filter(r=>r.slides.length),r=>{let o=t("button"),a=t("i");return o.type="button",o.dataset.project=r.id,o.setAttribute("aria-pressed","false"),a.setAttribute("style",`--c:${r.color}`),o.append(a,r.short||r.name),o});let s=e.artworks.filter(r=>r.src);n("thumbs",s.length>1?[s[0],s.at(-1)]:s,r=>{let o=t("img");for(let[a,l]of Object.entries({src:r.src,alt:r.alt||r.title,loading:"lazy",width:r.w,height:r.h}))o.setAttribute(a,l);return o})}dg(document,$s);if(wf){let i=document.createElement("div");i.className="draft-bar",i.append("Preview: only you can see this. ");let e=document.createElement("button");e.type="button",e.textContent="See the live site",e.addEventListener("click",()=>{sessionStorage.removeItem("draft"),location.href=location.pathname}),i.append(e),document.body.append(i)}var hb=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Singapore",hourCycle:"h23",day:"2-digit",month:"2-digit",year:"2-digit",weekday:"long",hour:"2-digit",minute:"2-digit"});function db(i=new Date){let e=Object.fromEntries(hb.formatToParts(i).map(t=>[t.type,t.value]));return[`${e.day}/${e.month}/${e.year}`,e.weekday.toUpperCase(),`${e.hour}:${e.minute}`]}var cs=512,Zs=288,fg=["Date","Day","Singapore time"];function fb(i,e,t){i.fillStyle="#0a0f17",i.fillRect(0,0,cs,Zs);let n=i.createRadialGradient(cs/2,Zs*.5,20,cs/2,Zs*.5,cs*.62);n.addColorStop(0,"rgba(242,163,58,.16)"),n.addColorStop(1,"rgba(242,163,58,0)"),i.fillStyle=n,i.fillRect(0,0,cs,Zs),i.textAlign="center",i.textBaseline="middle";let s=176,r=()=>{i.font=`700 ${s}px "Big Shoulders", "Arial Narrow", sans-serif`};for(r();i.measureText(e).width>cs*.84;)s-=4,r();i.shadowColor="rgba(255,170,80,.55)",i.shadowBlur=16,i.fillStyle="#ffd49a",i.fillText(e,cs/2,Zs*.44),i.shadowBlur=0,i.font='500 27px "Plex", sans-serif',i.fillStyle="rgba(255,212,154,.72)",i.fillText(t,cs/2,Zs*.85),i.fillStyle="rgba(0,0,0,.14)";for(let o=0;o<Zs;o+=4)i.fillRect(0,o,cs,1)}function pg(){let i=fg.map(()=>Object.assign(document.createElement("canvas"),{width:cs,height:Zs})),e=i.map(r=>{let o=new li(r);return o.colorSpace=Ft,o.anisotropy=8,o}),t=[],n=-1,s=()=>db().forEach((r,o)=>{t[o]!==r&&(t[o]=r,fb(i[o].getContext("2d"),r,fg[o]),e[o].needsUpdate=!0)});return s(),document.fonts?.ready.then(()=>{t=[],s()}),{textures:e,step(){let r=Math.floor(Date.now()/6e4);r!==n&&(n=r,s())}}}function gg(i,e,t="image/jpeg"){let n=document.createElement("canvas");n.width=n.height=i;let s=n.getContext("2d"),r=s.createImageData(i,i),o=r.data,a=[0,0,0];for(let l=0,c=0;l<i*i;l++,c+=4)e(l,a),o[c]=a[0],o[c+1]=a[1],o[c+2]=a[2],o[c+3]=255;return s.putImageData(r,0,0),`url(${n.toDataURL(t,.86)})`}function mg(i,e,t){let n=new Float32Array(i*i);for(let s=0;s<n.length;s++)n[s]=e(s%i,Math.floor(s/i),s);return gg(i,(s,r)=>{let o=s%i,a=Math.floor(s/i),l=n[s]-n[(a+i-1)%i*i+(o+i-1)%i];r[0]=r[1]=r[2]=128+l*t})}function xg(i){let t=Ht(256,6,64,2,301),n=Ht(256,64,6,2,302),s=Ht(256,36,36,2,303),r=Ht(256,3,3,3,304),o=mg(256,(f,p,_)=>{let g=(Math.floor(f/4)+Math.floor(p/4)&1)===0,M=Math.sin(((g?p:f)%4+.5)/4*Math.PI),T=Math.sin(((g?f:p)%4+.5)/4*Math.PI);return M*(.55+.45*T)*(.8+(g?t[_]:n[_])*.9)},62),a=mg(256,(f,p,_)=>Math.min(1,Math.abs(s[_])*2.6)*(.75+r[_]*.5),105),l=128,c=Ht(l,2,l/2,1,305),u=Ht(l,2,2,3,306),d=f=>gg(l,(p,_)=>{let m=f?p%l*l+Math.floor(p/l):p,g=.86+c[m]*.34+u[p]*.1;_[0]=236*g,_[1]=221*g,_[2]=190*g}),h=(f,p)=>i.style.setProperty(f,p);h("--linen",o),h("--hide",a),h("--stack-h",d(!1)),h("--stack-v",d(!0)),h("--walnut",`url(${br(256).map.image.toDataURL("image/jpeg",.84)})`)}var Ja=document.documentElement,Ku=matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<600,Ao=matchMedia("(orientation: portrait)"),Ka=matchMedia("(orientation: landscape) and (max-height: 500px) and (pointer: coarse)"),yg=!1,Tf=()=>Ku&&!yg&&document.fullscreenEnabled&&typeof screen.orientation?.lock=="function",Mg="upright",ju=!1;try{ju=!!sessionStorage.getItem(Mg)}catch{}function Sg(){ju=!0;try{sessionStorage.setItem(Mg,"1")}catch{}}var ti=null,Af=null,Zu=(()=>{try{return window!==parent&&typeof parent.closeOver=="function"}catch{return!1}})(),Eo=!1;async function bg(){try{await Ja.requestFullscreen({navigationUI:"hide"}),Eo=!0,await screen.orientation.lock("landscape")}catch{return yg=!0,wg(),!1}return Ao.matches&&await Promise.race([new Promise(i=>Ao.addEventListener("change",i,{once:!0})),new Promise(i=>setTimeout(i,900))]),!Ao.matches}function wg(){Eo=!1;let i=(Zu?parent:window).document;i.fullscreenElement&&i.exitFullscreen().catch(()=>{})}document.addEventListener("fullscreenchange",()=>{document.fullscreenElement||!Eo||(Eo=!1,setTimeout(()=>{!document.hidden&&(ti||!document.querySelector(".leaving"))&&Sg()},300))});var ei,Ju;function $u(){ei?.classList.remove("on");let i=Ju;Ju=null,i?.()}function Qu(){return!Ku||ju||!Ao.matches||Ja.classList.contains("plain-open")?Promise.resolve():(ei||(ei=document.createElement("div"),ei.className="turn",ei.setAttribute("role","dialog"),ei.setAttribute("aria-labelledby","turn-title"),ei.innerHTML=`
      <svg viewBox="0 0 120 120" aria-hidden="true"><rect x="38" y="16" width="44" height="88" rx="8"/><path d="M54 95h12"/></svg>
      <h2 id="turn-title">Turn your phone sideways</h2>
      <p></p>
      <button type="button" class="btn btn-solid" data-turn-now>Turn it for me</button>
      <button type="button" class="btn btn-line" data-stay>Stay upright</button>`,document.body.append(ei),ei.querySelector("[data-turn-now]").addEventListener("click",async i=>{await bg()?$u():(i.target.hidden=!0,ei.querySelector("p").textContent=_g)}),ei.querySelector("[data-stay]").addEventListener("click",()=>{Sg(),$u()}),Ao.addEventListener("change",()=>{Ao.matches||$u()})),ei.querySelector("[data-turn-now]").hidden=!Tf(),ei.querySelector("p").textContent=Tf()?"This room is built wide.":_g,ei.classList.add("on"),new Promise(i=>{let e=Ju;Ju=()=>{e?.(),i()}}))}var _g="This room is built wide. If nothing happens when you turn it, switch off rotation lock.";async function Tg(){!Ku||ju||Tf()&&await bg()||await Qu()}var Za=i=>i.pathname.split("/").pop()||"index.html",vg=i=>{try{sessionStorage.setItem(i,"1")}catch{}},eh=i=>{try{let e=!!sessionStorage.getItem(i);return sessionStorage.removeItem(i),e}catch{return!1}},pb=eh("door"),mb=history.length;function th(i,e){let t=new URL(i,location.href);if(Zu){parent.closeOver(t.hash);return}if(!Eo||!document.fullscreenElement){if(pb&&history.length===mb){vg("land"),history.back();return}Za(t)==="art.html"&&!Ja.classList.contains("plain-open")&&vg("door"),location.href=i;return}Af=e,ti=document.createElement("iframe"),ti.className="over",ti.allow="fullscreen",ti.title=Za(t)==="art.html"?"Art gallery":"The room",ti.src=i,ti.addEventListener("load",()=>ti?.contentWindow.focus()),document.body.append(ti),history.pushState({over:!0},"")}async function Ag(i,e=[]){if(navigator.connection?.saveData)return;let t=(s,r="arrayBuffer")=>fetch(s,{priority:"low"}).then(o=>o[r]()).catch(()=>"");new DOMParser().parseFromString(await t(i,"text"),"text/html").querySelectorAll('link[rel="modulepreload"], link[rel="stylesheet"]').forEach(s=>t(s.getAttribute("href"))),e.forEach(s=>t(s))}var Eg=()=>!!ti;window.closeOver=(i="")=>{ti&&(ti.remove(),ti=null,history.state?.over&&history.replaceState(null,""),Af?.(),Af=null,i&&i!=="#fall-end"&&(location.hash=i))};addEventListener("popstate",()=>{ti&&!history.state?.over&&window.closeOver()});document.addEventListener("click",i=>{let e=i.target.closest?.("a[href]");if(!e||i.defaultPrevented||i.metaKey||i.ctrlKey||i.shiftKey||e.hasAttribute("download"))return;let t=new URL(e.href);if(t.origin!==location.origin){Zu&&t.protocol.startsWith("http")&&(e.target="_top");return}!["index.html","art.html"].includes(Za(t))||Za(t)===Za(location)||(Zu||Eo&&document.fullscreenElement)&&(i.preventDefault(),th(e.href))});Ku&&addEventListener("hashchange",()=>{Ja.classList.contains("plain-open")?($u(),wg()):Ja.classList.contains("falling")&&Qu()});var Ro=qu[0].id,us=Ts.filter(i=>i.shelf===Ro),ih=!1,Lf=()=>Ka.matches?Math.min(innerWidth*.3,(innerHeight-78)/1.42):innerWidth<700?Math.min(160,(innerWidth-48)/2):Math.min(420,innerWidth*.23,(innerHeight-230)/1.42),Rg=["#2b2723","#3a2f26","#22303a","#3b3a33","#2e2a36","#40291f","#26352c","#333"],lt,Tr,hi,Wi,gb,Ug,oh,bn,sh,lh,Fg,ja,ni,Ai,Xi,sn="row",Yn=0,Cf=null,Po=[],Zt=0,Ei={x:-8,y:-24},Qa=new Map;function Df(i){let e=t=>{let n=Math.sin((i+1)*91.7+t*12.9)*43758.5;return n-Math.floor(n)};return{h:1+e(1)*.14,t:.15+e(2)*.09}}var Nf=i=>(qu.find(e=>e.id===i.shelf)?.label||"").replace(/s$/,"");function ot(i,e,t){let n=document.createElement(i);return e&&(n.className=e),t!=null&&(n.textContent=t),n}function Og(i,e="face front"){let t=ot("div",e);if(t.style.setProperty("--c",i.color),i.cover){let n=ot("img");n.src=i.cover,n.alt="",n.draggable=!1,t.append(n)}else t.append(ot("span","kind",Nf(i)),ot("strong","",i.title),ot("span","yr",i.year));return t}function Cg(i,e){let t=Df(e),n=ot("div","b3");n.style.setProperty("--c",i.color),n.style.setProperty("--hk",t.h),n.style.setProperty("--tk",t.t);let s=ot("div","face spine");return s.append(ot("span","st",i.title),ot("span","sy",i.year)),n.classList.add(Math.abs(e)%2?"hide":"linen"),n.append(Og(i),ot("div","face back"),s,ot("div","face edge"),ot("div","face top")),n}function Pg(i,e){let t=Df(e),n=ot("div","refl"),s=ot("div","contact");n.setAttribute("aria-hidden","true");for(let r of[n,s])r.style.setProperty("--c",i.color),r.style.setProperty("--tk",t.t);return n.append(ot("span","sy",i.year)),[n,s]}function xb(){lt=ot("dialog","library"),xg(lt),lt.setAttribute("aria-label","Certificates and events"),lt.innerHTML=`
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
    <button type="button" class="lib-zoom" hidden aria-label="Close the picture"><img alt=""><span></span></button>`,document.body.appendChild(lt),Xi=lt.querySelector(".lib-zoom"),Xi.addEventListener("click",Rf),Tr=lt.querySelector(".rail-in"),Wi=lt.querySelector(".lib-row"),hi=lt.querySelector(".row-in"),gb=lt.querySelector(".lib-foot"),Ug=lt.querySelector(".lib-cur"),oh=lt.querySelector(".lib-detail"),bn=lt.querySelector(".tome"),sh=lt.querySelector(".lib-panel"),lh=lt.querySelector(".lib-tools"),Fg=lt.querySelector(".lib-count"),ja=lt.querySelector(".hi"),qu.forEach(s=>{let r=ot("button","lib-tab",s.label);r.type="button",r.dataset.shelf=s.id,r.setAttribute("role","tab"),r.addEventListener("click",()=>{Vg(s.id),wr(0)}),lt.querySelector(".lib-tabs").append(r)}),Gg(),lt.querySelector(".lib-close").addEventListener("click",()=>lt.close()),lt.querySelector(".lib-back").addEventListener("click",Ng),lt.querySelectorAll(".lib-act").forEach(s=>s.addEventListener("click",()=>{s.dataset.act==="open"?Pf():Io("details")})),lt.querySelector(".open-pill").addEventListener("click",ah),lt.querySelectorAll("[data-turn]").forEach(s=>s.addEventListener("click",()=>el(+s.dataset.turn))),lt.querySelector("[data-shut]").addEventListener("click",Wg),ja.addEventListener("click",()=>{let s=ja.getAttribute("aria-pressed")!=="true";ja.setAttribute("aria-pressed",s),oh.classList.toggle("hi-on",s)}),lt.addEventListener("cancel",s=>{Xi.hidden?sn!=="row"&&(s.preventDefault(),Ng()):(s.preventDefault(),Rf())}),lt.addEventListener("close",()=>{clearTimeout(uh),Rf(),document.documentElement.classList.remove("viewer-open");let s=Cf;Cf=null,s&&s()}),lt.addEventListener("keydown",s=>{Xi.hidden&&(sn==="row"?(s.key==="ArrowRight"&&(s.preventDefault(),wr(Yn+1)),s.key==="ArrowLeft"&&(s.preventDefault(),wr(Yn-1)),s.key==="Enter"&&s.target===Wi&&(s.preventDefault(),Pf())):sn==="open"?(s.key==="ArrowRight"&&(s.preventDefault(),el(1)),s.key==="ArrowLeft"&&(s.preventDefault(),el(-1))):s.key==="Enter"&&s.target===lt&&ah())});let i=0,e=0;Wi.addEventListener("wheel",s=>{s.preventDefault(),i+=Math.abs(s.deltaX)>Math.abs(s.deltaY)?s.deltaX:s.deltaY;let r=performance.now();Math.abs(i)>60&&r-e>140&&(wr(Yn+Math.sign(i)),i=0,e=r)},{passive:!1}),Wi.addEventListener("pointermove",s=>{s.pointerType==="mouse"&&hi.querySelector(".slot.active")?.style.setProperty("--foil",`${Math.round(15+s.clientX/innerWidth*70)}%`)});let t=0,n=!1;Wi.addEventListener("pointerdown",s=>{n=!0,ih=!1,t=s.clientX}),addEventListener("pointermove",s=>{if(!n||sn!=="row")return;let r=s.clientX-t;Math.abs(r)>60&&(wr(Yn-Math.sign(r)),t=s.clientX,ih=!0)}),addEventListener("pointerup",()=>{n=!1,setTimeout(()=>{ih=!1},0)}),bb(),addEventListener("resize",()=>{lt.open&&(Uf(),Hg())})}var Bg=[["hat",/vietnam/i,.46,512/452],["ship",/maritime|logistics|supply|shipping/i,.34,512/284],["belt",/taekwondo|karate|judo|belt/i,.27,512/341],["trophy",/place|competition|award|champion/i,.44,415/512],["globe",/asean|diplomacy|international/i,.62,361/512],["brushes",/portfolio|design|art\b/i,.46,212/512]],Ig={cat:"Bastet",hat:"Vietnam",ship:"Logistics",belt:"Martial arts",trophy:"Awards",globe:"World",brushes:"Portfolio"},kg=i=>{let e=ot("div","lip",i);return e.setAttribute("aria-hidden","true"),e},Lg=[];function zg(){if(Lg.length||navigator.connection?.saveData)return;let i=Bg.filter(([,e])=>us.some(t=>e.test(t.title))).map(([e])=>e);for(let e of["cat","cat-ear","cat-shut","stack1","stack2",...i]){let t=new Image;t.src=`img/keep/${e}.webp`,t.decode().catch(()=>{}),Lg.push(t)}}var Ef="",_b=512/257,vb=512/205;function yb(){if(!Ef){let e=document.createElement("canvas"),t=e.getContext("2d"),n=s=>{let r=Math.sin(s*127.1)*43758.5;return r-Math.floor(r)};e.width=1024,e.height=256,t.filter="blur(1.6px)";for(let s=0,r=1;s<1024;r++){let o=Math.min(1024-s,22+n(r)*26),a=170+n(r+50)*70,l=[14,28,205,150,350][Math.floor(n(r+90)*5)];if(n(r+200)>.12){let c=t.createLinearGradient(s,0,s+o,0);c.addColorStop(0,`hsl(${l} 26% 4%)`),c.addColorStop(.45,`hsl(${l} 26% ${11+n(r+7)*5}%)`),c.addColorStop(1,`hsl(${l} 26% 4%)`),t.fillStyle=c,t.fillRect(s+1,256-a,o-2,a),t.fillStyle="rgba(190,150,86,.22)",t.fillRect(s+3,256-a+16,o-6,2),t.fillRect(s+3,226,o-6,2)}s+=o}Ef=`url(${e.toDataURL("image/webp",.8)})`}let i=ot("div","behind");return i.style.backgroundImage=Ef,i.setAttribute("aria-hidden","true"),i}function nh(i,e,t){let n=ot("div","slot prop");return n.setAttribute("aria-hidden","true"),n.dataset.w=e*t,n.style.setProperty("--ph-k",e),n.append(...["","mirror"].map(s=>{let r=ot("img",s);return r.src=`img/keep/${i}.webp`,r.alt="",r.draggable=!1,r}),ot("div","contact")),i==="cat"&&(n.classList.add("cat"),n.firstChild.classList.add("rest"),n.firstChild.after(...["ear","shut"].map(s=>{let r=ot("img",s);return r.src=`img/keep/cat-${s}.webp`,r.alt="",r.draggable=!1,r}))),Ig[i]&&n.append(kg(Ig[i])),n}function Gg(){Tr.replaceChildren(),hi.replaceChildren(),Wi.querySelectorAll(".plank, .behind").forEach(t=>t.remove());let i=[...Bg];us.length&&hi.append(nh("cat",.8,277/512)),us.forEach((t,n)=>{let s=ot("button","rail-t",t.title);s.type="button",s.tabIndex=-1,s.addEventListener("click",()=>wr(n)),Tr.append(s);let r=ot("div","slot");r.setAttribute("role","option"),r.setAttribute("aria-label",`${t.title}, ${t.year}`),r.append(...Pg(t,n),Cg(t,n)),t.title[0]!==us[n-1]?.title[0]&&r.append(kg(t.title[0].toUpperCase())),r.addEventListener("click",()=>{ih||(n===Yn?Pf():wr(n))}),hi.append(r);let o=i.findIndex(([,a])=>a.test(t.title));if(o>=0){let[a,,l,c]=i.splice(o,1)[0];hi.append(nh(a,l,c))}else n%5===2&&hi.append(n%2?nh("stack2",.23,vb):nh("stack1",.31,_b))});let e=t=>{let n=ot("div","slot filler");n.setAttribute("aria-hidden","true"),n.dataset.k=t;let s={title:"",year:"",color:Rg[Math.abs(t)%Rg.length]};return n.append(...Pg(s,20+t),Cg(s,20+t)),n};for(let t=1;t<=9;t++)hi.prepend(e(-t)),hi.append(e(t));Wi.prepend(yb(),ot("div","plank")),lt.querySelectorAll(".lib-tab").forEach(t=>t.setAttribute("aria-selected",t.dataset.shelf===Ro))}function Vg(i){i===Ro&&hi.children.length||(Ro=i,us=Ts.filter(e=>e.shelf===Ro),Yn=0,Gg())}function Uf(){let i=Ka.matches?(innerHeight-100)*.72:Lf()*1.05*1.42,e=i/1.42;lt.style.setProperty("--W",`${e}px`),lt.style.setProperty("--H",`${i}px`);let t=4,n=0,s=0,r=[],o=0;[...hi.children].forEach(u=>{let d=u.classList.contains("prop"),h=!d&&!u.classList.contains("filler"),f=h?o++:20+ +(u.dataset.k||0),p=Df(f),_=h&&f===Yn,m=d?i*u.dataset.w+26:_?e+34:e*p.t;u.style.width=`${m}px`,u.classList.toggle("active",_),h&&u.setAttribute("aria-selected",_),_&&(s=n+m/2),r.push(n+m/2),n+=m+t});let a=Math.max(e*1.15,Wi.clientWidth*.27);[...hi.children].forEach((u,d)=>{let h=(r[d]-s)/a;u.style.setProperty("--lit",(1/(1+Math.pow(Math.abs(h),2.6))).toFixed(3)),u.style.setProperty("--side",Math.max(-1,Math.min(1,h*1.6)).toFixed(3))}),Wi.querySelector(".behind").style.transform=`translateX(${-s*.35-40}px)`,hi.style.transform=`translateX(${Wi.clientWidth/2-s}px)`;let l=Tr.children[Yn];Tr.style.transform=`translateX(${Tr.parentElement.clientWidth/2-(l.offsetLeft+l.offsetWidth/2)}px)`,[...Tr.children].forEach((u,d)=>u.classList.toggle("on",d===Yn));let c=us[Yn];c&&(Ug.textContent=`${c.title} \xB7 ${c.year}`,lt.style.setProperty("--tint",c.color))}function wr(i){Yn=Math.max(0,Math.min(us.length-1,i)),Uf()}function Mb(i){let e=[{kind:"cover"},{kind:"inside"}];(i.certs||[]).forEach(t=>e.push({kind:"photo",items:[t]}));for(let t=0;t<i.photos.length;t++){let n=i.photos[t],s=i.photos[t+1];n.wide&&s?.wide?(e.push({kind:"photo",items:[n,s]}),t++):e.push({kind:"photo",items:[n]})}if(e.length===2)for(let t=1;t<=4;t++)e.push({kind:"empty",n:t});return e.length%2&&e.push({kind:"end"}),e}function Dg(i,e,t){if(e.kind==="cover")return Og(i,"pg cover");let n=ot("div",`pg ${t}`);if(n.style.setProperty("--c",i.color),e.kind==="inside")n.classList.add("inside"),n.append(ot("span","kind",Nf(i)),ot("strong","",i.title),ot("p","",i.note),ot("span","yr",i.year));else if(e.kind==="photo"){n.classList.add("paper");for(let s of e.items){let r=ot("figure"),o=ot("img");o.src=s.src,o.alt=s.caption||i.title,o.draggable=!1,r.append(o,ot("figcaption","cap",s.caption||"")),n.append(r)}}else if(e.kind==="empty"){n.classList.add("paper");let s=ot("div","slot");s.append(ot("span","",`Photo ${e.n}`),ot("small","",`img/books/${i.id}/${e.n}.webp`)),n.append(s,ot("p","cap","Caption for this photo"))}else n.classList.add("end");return n}function Sb(){let i=us[Yn],e=Mb(i);bn.replaceChildren(),bn.style.setProperty("--c",i.color);let t=ot("div","board"),n=ot("div","tspine");n.append(ot("span","st",i.title)),bn.classList.toggle("hide",Yn%2===1),bn.append(t,n,ot("div","wad fore"),ot("div","wad head"),ot("div","wad tail")),Po=[];for(let s=0;s<e.length;s+=2){let r=ot("div","leaf");r.append(Dg(i,e[s],"r"),Dg(i,e[s+1],"l")),r.lastChild.classList.add("backside");let o=ot("div","shade");r.append(o),bn.append(r),Po.push(r)}Zt=0,Qa=new Map,ni=ot("canvas","ink"),bn.append(ni),Ai=ni.getContext("2d"),Hg(),Co()}function Hg(){if(!ni)return;let i=Lf(),e=i*1.42;lt.style.setProperty("--pw",`${i}px`),lt.style.setProperty("--ph",`${e}px`),ni.width=i*2*devicePixelRatio,ni.height=e*devicePixelRatio,Of()}function Co(i=-1,e=0){let t=Po.length,n=Zt===0&&i<0?13:0;Po.forEach((r,o)=>{let a=o<Zt?-180:0,l=(o<Zt?o*.6:(t-o)*.6)+n;o===i&&(a=e,l=t*.6+2),r.style.transform=`translateZ(${l}px) rotateY(${a}deg)`,r.style.setProperty("--s",Math.abs(Math.sin(a*Math.PI/180)).toFixed(3)),r.classList.toggle("moving",o===i)});let s=Zt>0||i>=0;bn.classList.toggle("is-open",s),bn.style.setProperty("--shift",s?"0px":"calc(var(--pw) * -0.5)"),Fg.textContent=Zt===0?"Cover":Zt>=t?"Back cover":`Pages ${Zt*2-1}\u2013${Zt*2} of ${t*2-2}`,lt.querySelector('[data-turn="-1"]').disabled=Zt===0,lt.querySelector('[data-turn="1"]').disabled=Zt>=t-1,Of()}function ch(){bn.style.setProperty("--rx",`${sn==="open"?4:Ei.x}deg`),bn.style.setProperty("--ry",`${sn==="open"?0:Ei.y}deg`),bn.style.setProperty("--foil",`${Math.round(62+Ei.y*1.3+Ei.x*.6)}%`)}var Ff=!1,uh=0;function Pf(){sn==="row"&&(Io("details"),Ff=!0,uh=setTimeout(ah,380))}function ah(){sn==="row"&&Io("details"),sn="open",lt.dataset.view="open",lh.hidden=!1,ch(),Bf(),Zt===0&&setTimeout(()=>el(1),260),lt.querySelector('[data-turn="1"]').focus({preventScroll:!0})}function Wg(){Zt=0,ja.setAttribute("aria-pressed","false"),oh.classList.remove("hi-on"),Co(),sn="details",lt.dataset.view="details",lh.hidden=!0,Ei={x:-8,y:-24},ch(),Bf(),Ff&&(uh=setTimeout(()=>Io("row"),420))}function el(i){let e=Zt+i;e<0||e>Po.length-1||(Zt=e,Co())}function bb(){let i=null;bn.addEventListener("pointerdown",t=>{if(sn==="open"&&oh.classList.contains("hi-on")){Tb(t);return}let n=bn.getBoundingClientRect();i={pic:t.target.closest?.("figure img"),x:t.clientX,y:t.clientY,sx:Ei.x,sy:Ei.y,right:t.clientX>n.left+n.width/2,a:0,live:!1},bn.setPointerCapture(t.pointerId)}),bn.addEventListener("pointermove",t=>{if(rh){Ab(t);return}if(!i)return;let n=t.clientX-i.x,s=t.clientY-i.y;if(sn==="details"){Ei.y=i.sy+n*.5,Ei.x=Math.max(-50,Math.min(50,i.sx-s*.3)),ch();return}let r=Lf();i.right&&Zt<Po.length-1?(i.a=Math.max(-180,Math.min(0,n/(r*1.6)*180)),i.live=!0,Co(Zt,i.a)):!i.right&&Zt>0&&(i.a=Math.max(-180,Math.min(0,-180+n/(r*1.6)*180)),i.live=!0,Co(Zt-1,i.a))});let e=()=>{if(rh){rh=!1;return}i&&(sn==="open"?i.live?(i.right&&i.a<-60?Zt++:!i.right&&i.a>-120&&Zt--,Co()):i.pic?wb(i.pic):el(i.right?1:-1):sn==="details"&&Math.abs(Ei.y-i.sy)<3&&Math.abs(Ei.x-i.sx)<3&&ah(),i=null)};bn.addEventListener("pointerup",e),bn.addEventListener("pointercancel",e)}function wb(i){Xi.querySelector("img").src=i.src,Xi.querySelector("img").alt=i.alt,Xi.querySelector("span").textContent=i.alt,Xi.hidden=!1,Xi.focus({preventScroll:!0})}function Rf(){Xi&&(Xi.hidden=!0)}var rh=!1,If=null;function Xg(i){let e=ni.getBoundingClientRect();return[(i.clientX-e.left)/e.width,(i.clientY-e.top)/e.height]}function Tb(i){rh=!0,bn.setPointerCapture(i.pointerId),If=[Xg(i)],Qa.has(Zt)||Qa.set(Zt,[]),Qa.get(Zt).push(If)}function Ab(i){If.push(Xg(i)),Of()}function Of(){if(!Ai)return;Ai.clearRect(0,0,ni.width,ni.height);let i=Qa.get(Zt)||[];Ai.globalCompositeOperation="multiply",Ai.strokeStyle="rgba(255, 214, 10, 0.55)",Ai.lineCap="round",Ai.lineJoin="round",Ai.lineWidth=ni.height*.03,i.forEach(e=>{Ai.beginPath(),e.forEach(([t,n],s)=>s?Ai.lineTo(t*ni.width,n*ni.height):Ai.moveTo(t*ni.width,n*ni.height)),Ai.stroke()})}function Io(i){if(clearTimeout(uh),Ff=!1,i==="details"&&sn==="row"){Sb();let e=us[Yn];sh.querySelector(".lab").textContent=`${Nf(e)} \xB7 ${e.year}`,sh.querySelector("h2").textContent=e.title,sh.querySelector(".note").textContent=e.note,Ei={x:-8,y:-24}}sn=i,lt.dataset.view=i,lh.hidden=i!=="open",ch(),Bf(),i==="row"&&(Uf(),Wi.focus({preventScroll:!0}))}function Bf(){lt.querySelector(".lib-back span").textContent=sn==="row"?"Back to the well":sn==="details"?"Back to the shelf":"Close the book",lt.querySelector(".lib-hint").textContent=sn==="row"?"Scroll, drag or use the arrow keys to look along the shelf. Click the front book to open it.":sn==="details"?"Click the book to open it, or drag to turn it over.":"Click a picture to see it full size. Drag a page or use the arrows to turn it."}function Ng(){if(sn==="open"){Wg();return}if(sn==="details"){Io("row");return}lt.close()}function kf(i,{closed:e}={}){lt||xb(),Cf=e||null;let t=Ts.find(s=>s.id===i);Vg(t?t.shelf:Ro);let n=us.findIndex(s=>s.id===i);Yn=n<0?0:n,sn="row",document.documentElement.classList.add("viewer-open"),lt.showModal(),Io("row")}var jt,nl,qg,Yg,$g,Zg,zf,Gf,dh,qi=null,Js=0,Vf=null,hh=null;function Eb(){jt=document.createElement("dialog"),jt.className="viewer",jt.setAttribute("aria-labelledby","viewer-title"),jt.innerHTML=`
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
    </div>`,document.body.appendChild(jt),nl=jt.querySelector("img"),qg=jt.querySelector(".viewer-cap"),Yg=jt.querySelector(".viewer-count"),$g=jt.querySelector("h2"),Zg=jt.querySelector(".viewer-sub"),zf=jt.querySelector(".viewer-result"),Gf=jt.querySelector(".viewer-prev"),dh=jt.querySelector(".viewer-next");let i=jt.querySelector(".viewer-tabs");Hi.forEach(t=>{let n=document.createElement("button");n.type="button",n.textContent=t.name,n.dataset.id=t.id,n.addEventListener("click",()=>Kg(t.id,0)),i.appendChild(n)}),jt.querySelector(".viewer-close").addEventListener("click",()=>jt.close()),Gf.addEventListener("click",()=>tl(-1)),dh.addEventListener("click",()=>tl(1)),jt.addEventListener("click",t=>{t.target===jt&&jt.close()}),jt.addEventListener("keydown",t=>{t.key==="ArrowRight"&&(t.preventDefault(),tl(1)),t.key==="ArrowLeft"&&(t.preventDefault(),tl(-1))});let e=null;nl.addEventListener("pointerdown",t=>{e=t.clientX}),nl.addEventListener("pointerup",t=>{if(e===null)return;let n=t.clientX-e;e=null,Math.abs(n)>40&&tl(n<0?1:-1)}),jt.addEventListener("close",()=>{document.documentElement.classList.remove("viewer-open");let t=Vf;Vf=null,t&&t(),hh&&hh.focus&&hh.focus({preventScroll:!0})})}function Jg(){let i=qi.slides[Js];nl.src=i.src,nl.alt=i.alt||i.caption,qg.textContent=i.caption,Yg.textContent=`${Js+1} of ${qi.slides.length}`,Gf.disabled=Js===0,dh.disabled=Js===qi.slides.length-1;let e=qi.slides[Js+1];if(e){let t=new Image;t.src=e.src}}function tl(i){let e=Js+i;e<0||e>=qi.slides.length||(Js=e,Jg())}function Kg(i,e){qi=Hi.find(t=>t.id===i),Js=Math.max(0,Math.min(e,qi.slides.length-1)),$g.textContent=qi.name,Zg.textContent=qi.module,zf.textContent=qi.result||"",zf.hidden=!qi.result,jt.querySelectorAll(".viewer-tabs button").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.id===i))),Jg()}function fh(i,e=0,{closed:t}={}){jt||Eb(),Hi.some(n=>n.id===i)&&(Kg(i,e),Vf=t||null,hh=document.activeElement,document.documentElement.classList.add("viewer-open"),jt.showModal(),dh.focus({preventScroll:!0}))}var Qg=.185,Rb=12,Cb=document.getElementById("project-list");for(let i of Hi){let e=document.createElement("article");e.className="project",e.innerHTML=`
    <button class="project-media" type="button"><img loading="lazy"></button>
    <div>
      <h3></h3>
      <p class="module"></p>
      <p></p>
      <p class="project-result"></p>
      <button class="btn btn-line" type="button"></button>
    </div>`;let t=i.slides.length,n=t===1?"slide":`${t} slides`,[s,r,o,a]=e.querySelectorAll("h3, p");s.textContent=i.name,r.textContent=i.module,o.textContent=i.summary,a.textContent=i.result||"",a.hidden=!i.result,Object.assign(e.querySelector("img"),{src:i.slides[0].src,alt:i.slides[0].alt||i.slides[0].caption}),e.querySelector(".project-media").setAttribute("aria-label",`Open the ${n} of ${i.name}`),e.querySelector(".btn").textContent=`See the ${n}`,e.querySelectorAll("button").forEach(l=>l.addEventListener("click",()=>fh(i.id))),Cb.appendChild(e)}var jg=document.querySelector(".nav"),mh=document.getElementById("fall");function ex(){if(document.documentElement.classList.contains("is3d")){jg.classList.add("solid");return}let e=mh.offsetTop+mh.offsetHeight-innerHeight;jg.classList.toggle("solid",document.documentElement.classList.contains("no3d")?scrollY>40:scrollY>e-10)}addEventListener("scroll",ex,{passive:!0});ex();var Ri=document.querySelector(".stage");document.querySelectorAll(".hero .mask").forEach((i,e)=>i.style.setProperty("--i",e));document.documentElement.classList.contains("no3d")||Pb();function Pb(){let l=Tt.degToRad(212),c=-Math.PI/2-.4,u=document.getElementById("well"),d=new Cu({canvas:u,antialias:!1,depth:!1,powerPreference:"high-performance"});d.outputColorSpace=Ft,d.toneMapping=Pa,d.toneMappingExposure=1.2,d.shadowMap.enabled=!0,d.shadowMap.type=vr;let h=Math.min(innerWidth,innerHeight)<600,f=matchMedia("(prefers-reduced-motion: reduce)").matches,p=h?256:512,_=new Fs;_.background=new Ue(329483),_.fog=new la(395793,.05);let m=new Cn(55,1,.05,140);_.environment=Db(d),_.environmentIntensity=.55,_.add(new Ta(4018293,1708555,.85));let g=66,M=zm(p);M.map.repeat.set(12,19),M.surf.repeat.set(12,19);let T=new Be(new mt(6.5+.06,6.5+.06,g,96,1,!0),new Ve({color:8225678,map:M.map,bumpMap:M.surf,bumpScale:1.5,roughnessMap:M.surf,roughness:1,side:pn}));T.position.y=-54+g/2-.5,T.receiveShadow=!0,_.add(Xa(T,"wall"));function S(y,P,F){let J=document.createElement("canvas");J.width=y,J.height=P,F(J.getContext("2d"),y,P);let oe=new li(J);return oe.colorSpace=Ft,oe}let E=new C(-1.45,-54,.8),b=new C(2.25,-54,.5),x={a0:-2.97,a1:-1.05,h:4.6},v=document.createElement("canvas");v.width=512,v.height=256;let D=new li(v);D.colorSpace=Ft;let R={uStrip:{value:D},uGlow:{value:1},uPJ:{value:new se(E.x,E.z)},uShelf:{value:new se(b.x,b.z)}},L=Gm(p);L.map.repeat.set(4,4),L.surf.repeat.set(4,4);let U=new Ve({color:7301732,map:L.map,bumpMap:L.surf,bumpScale:.3,roughnessMap:L.surf,roughness:1,metalness:0});U.onBeforeCompile=y=>{Object.assign(y.uniforms,R),y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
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
        roughnessFactor = mix(roughnessFactor, roughnessFactor * 0.55, worn);`).replace("#include <lights_fragment_begin>",ut.lights_fragment_begin.replace("spotLightShadow.shadowRadius","spotLightShadow.shadowRadius * penumbra")).replace("#include <opaque_fragment>",`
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
        #include <opaque_fragment>`)};let N=new Be(new Bn(6.5+.1,96),U);N.receiveShadow=!0,N.rotation.x=-Math.PI/2,N.position.y=-54,_.add(Xa(N,"floor"));{let P=Math.PI/2-l+.13,F=new Be(new mt(6.5-.02,6.5-.02,.16,96,1,!0,P,Math.PI*2-.13*2),new Ve({color:1316635,roughness:.5,metalness:.6,side:pn}));F.position.y=-54+.08,_.add(F)}let B=new xr(16758906,80,12,.5,1,1.6);B.position.set(E.x-2.5,-54+5.4,E.z-1.5),B.target.position.copy(E).add(new C(.35,.3,.2)),B.castShadow=!0,B.shadow.mapSize.set(h?1024:2048,h?1024:2048),B.shadow.camera.near=2,B.shadow.camera.far=13,B.shadow.bias=-4e-4,B.shadow.normalBias=.02,B.shadow.radius=4,B.shadow.autoUpdate=!1,B.shadow.needsUpdate=!0,_.add(B,B.target);let V=S(256,512,(y,P,F)=>{let J=y.createLinearGradient(0,0,0,F);J.addColorStop(0,"#0a1830"),J.addColorStop(.45,"#143c5c"),J.addColorStop(.8,"#1f6777"),J.addColorStop(1,"#123743"),y.fillStyle=J,y.fillRect(0,0,P,F),y.fillStyle="rgba(3,10,20,.42)",y.beginPath(),y.moveTo(0,0),y.lineTo(P*.36,F*.3),y.lineTo(P*.36,F*.72),y.lineTo(0,F),y.fill(),y.fillStyle="rgba(3,10,20,.28)",y.beginPath(),y.moveTo(P,0),y.lineTo(P*.68,F*.3),y.lineTo(P*.68,F*.72),y.lineTo(P,F),y.fill();let oe=y.createRadialGradient(P*.52,F*.46,0,P*.52,F*.46,F*.42);oe.addColorStop(0,"rgba(176,226,236,.75)"),oe.addColorStop(.35,"rgba(96,170,196,.32)"),oe.addColorStop(1,"rgba(60,130,160,0)"),y.fillStyle=oe,y.fillRect(0,0,P,F);let ce=y.createLinearGradient(0,F*.72,0,F);ce.addColorStop(0,"rgba(150,214,224,.38)"),ce.addColorStop(1,"rgba(150,214,224,0)"),y.fillStyle=ce,y.beginPath(),y.moveTo(P*.36,F*.72),y.lineTo(P*.68,F*.72),y.lineTo(P,F),y.lineTo(0,F),y.fill()}),W=new Vt,H=1.35,$=2.6,k=new Be(new Bt(H,$),Lm(H,$,{base:1788520,glow:8177368,lamp:16756838}));k.position.y=$/2,W.add(k);let K=new Ve({color:2303788,roughness:.55,metalness:.5});Dm(W,H,$,K);let pe=new Vt;{let{map:y,surf:P}=zu("Art gallery"),F=new Ve({map:y,bumpMap:P,bumpScale:1.6,roughnessMap:P,roughness:1,metalnessMap:P,metalness:.7,emissive:16767392,emissiveMap:y,emissiveIntensity:.55}),J=new Ve({color:9072704,roughness:.45,metalness:.9}),oe=Nu(new Be(new pt(1.36,.255,.035),[J,J,J,J,F,J]));pe.add(oe);let ce=new Be(new mt(.035,.035,.8,20,1,!1,Math.PI,Math.PI),K);ce.rotation.z=Math.PI/2,ce.position.set(0,.2,.14),pe.add(ce);let De=new Be(new pt(.72,.012,.03),new Nt({color:new Ue(1.1,.72,.38)}));De.position.set(0,.186,.14),pe.add(De);for(let ye of[-.28,.28]){let tt=new Be(new pt(.014,.014,.15),K);tt.position.set(ye,.2,.07),pe.add(tt)}pe.position.set(0,$+.43,.09),W.add(pe)}let we=new C(Math.cos(l),0,Math.sin(l));W.position.copy(we).multiplyScalar(6.5-.02).setY(-54),W.lookAt(0,-54,0),_.add(W),W.updateMatrixWorld(!0);let He=new xr(7320790,95,16,.42,.6,1.5);He.position.copy(we).multiplyScalar(6.5+3).setY(-54+4.3),He.target.position.copy(we).multiplyScalar(6.5-2.5).setY(-54),He.map=S(256,256,(y,P)=>{y.fillStyle="#000",y.fillRect(0,0,P,P),y.filter="blur(7px)",y.fillStyle="#fff",y.fillRect(P*.27,P*.1,P*.46,P*.84)}),_.add(He,He.target);let j=new _r(5216184,2.4,4.5,1.8);j.position.copy(we).multiplyScalar(6.5-.7).setY(-54+1.5),_.add(j);let ge=[],ie=Math.floor((54-1.6)/1.55);for(let y=0;y<ie;y++){let P=-52.38+y*1.55,F=y%2*.5;for(let J=0;J<16;J++){let oe=(J+F)/16*Math.PI*2;if(y<2){let ce=Math.atan2(Math.sin(oe-l),Math.cos(oe-l));if(Math.abs(ce)<.3)continue}ge.push({ring:y,a:oe,y:P})}}let ue=[];Hi.forEach(y=>y.slides.forEach((P,F)=>ue.push({project:y.id,slide:F,src:P.src})));let le=$t(7),Ce=new Map,Xe=ge.filter(y=>y.ring<2).map(y=>({s:y,d:Math.abs(Math.atan2(Math.sin(y.a-c),Math.cos(y.a-c)))})).sort((y,P)=>y.d-P.d).map(y=>y.s),nt=Hi.map(y=>ue.filter(P=>P.project===y.id)),gt=[];for(let y=0;gt.length<ue.length;y++)nt.forEach(P=>{P[y]&&gt.push(P[y])});let re=ge.filter(y=>y.ring>=3),Te=ue.length>24?gt.slice(0,24):ue;for(let y=0;y<2;y++)Te.forEach(P=>{for(let F=0;F<40;F++){let J=re[Math.floor(le()*re.length)];if(Ce.has(J))continue;let oe=!1;for(let[ce,De]of Ce)if(De.src===P.src&&Math.abs(ce.y-J.y)<12){oe=!0;break}if(!oe){Ce.set(J,P);break}}});let xe=new Vt,Fe=(y,P,F=0)=>{let J=6.5-F;y.position.set(Math.cos(P.a)*J,P.y,Math.sin(P.a)*J),y.lookAt(0,P.y,0)},Ee=new co(new pt(1.9+.1,1.07+.1,.06),new Ve({color:724240,roughness:.42,metalness:.4}),ge.length);ge.forEach((y,P)=>{Fe(xe,y,.03),xe.updateMatrix(),Ee.setMatrixAt(P,xe.matrix)}),_.add(Xa(Ee,"bezel"));let st=[],qe=[[],[],[],[]],ft=y=>Math.atan2(Math.sin(y.a+Math.PI/2),Math.cos(y.a+Math.PI/2)),St=ge.filter(y=>y.ring===2).sort((y,P)=>Math.abs(ft(y))-Math.abs(ft(P))).slice(0,3).sort((y,P)=>ft(y)-ft(P));ge.forEach(y=>{if(!Ce.has(y)&&y.ring>=2){let P=Math.floor(le()*4);St.includes(y)||qe[P].push(y)}}),qe.forEach((y,P)=>{let F=S(256,512,(oe,ce,De)=>zb(oe,ce,De,$t(31+P)));F.wrapT=Mi,F.repeat.set(1,.5),F.offset.y=P*.27,st.push(F);let J=new co(new Bt(1.9,1.07),qa(F),y.length);y.forEach((oe,ce)=>{Fe(xe,oe,.065),xe.updateMatrix(),J.setMatrixAt(ce,xe.matrix)}),_.add(J)});let bt=15392714,G=9406066,rn=new Ue(.96,.92,.84),vt=new ts,Ct=new Map,_e=location.hash!=="#fall-end"&&!eh("land"),Jt=5,Ze=[],Ke=[],I=new Bt(1.9,1.07),w=[];for(let[y,P]of[...Ce].sort(([F],[J])=>J.y-F.y)){if(!Ct.has(P.src)){let J=new An;J.colorSpace=Ft,J.anisotropy=Math.min(8,d.capabilities.getMaxAnisotropy());let oe=()=>{let ce=new Image;return ce.src=P.src,ce.decode().then(()=>{J.image=ce,J.needsUpdate=!0,ne(),d.initTexture(J)},()=>{})};_e&&Ct.size>=Jt?Ze.push(oe):Ke.push(oe()),Ct.set(P.src,J)}let F=new Be(I,qa(Ct.get(P.src),bt));Fe(F,y,.065),F.userData=P,_.add(F),w.push(F)}let q=pg();St.forEach((y,P)=>{let F=new Be(I,qa(q.textures[P]));Fe(F,y,.065),_.add(F)});let de=y=>{if(!Ct.has(y)){let P=vt.load(y,()=>ne());P.colorSpace=Ft,P.anisotropy=8,Ct.set(y,P)}return Ct.get(y)},ee=Xe.map((y,P)=>{let F=new Be(I,qa(st[P%4],bt));return Fe(F,y,.065),F.userData={},F.base=F.position.clone(),F.pop=0,_.add(F),F}),ve={corners:[0,1,2,3].map(()=>new C),glow:new C};function Re(){let y=[];if(ee.forEach(at=>{if(!at.userData.src)return;let It=new C(at.base.x,0,at.base.z).normalize(),Xt=new C(-It.z,0,It.x);for(let Tn of[-1,1])for(let gi of[-1,1])y.push(at.base.clone().addScaledVector(Xt,Tn*1.9*.54).add(new C(0,gi*1.07*.56,0)))}),!y.length)return;let P=E.clone().setY(-54+1.4),F=y.reduce((at,It)=>at.add(It.clone().sub(P).normalize()),new C).normalize(),J=new C().crossVectors(F,new C(0,1,0)).normalize(),oe=new C().crossVectors(J,F),ce=9,De=-9,ye=9,tt=-9,Ye=0;y.forEach(at=>{let It=at.clone().sub(P),Xt=It.dot(F),Tn=It.dot(J)/Xt,gi=It.dot(oe)/Xt;ce=Math.min(ce,Tn),De=Math.max(De,Tn),ye=Math.min(ye,gi),tt=Math.max(tt,gi),Ye=Math.max(Ye,Xt)}),[[ce,tt],[De,tt],[De,ye],[ce,ye]].forEach(([at,It],Xt)=>ve.corners[Xt].copy(P).addScaledVector(F,Ye).addScaledVector(J,at*Ye).addScaledVector(oe,It*Ye));let Ge=y.reduce((at,It)=>at.add(It),new C).divideScalar(y.length);ve.glow.set(Ge.x,0,Ge.z).setLength(6.5-2.1).setY(Ge.y)}function te(y){ee.forEach((P,F)=>{let J=F<6?y[F]:null;P.material.map=J?de(J.src):st[F%4],P.userData=J||{}}),Re(),ne()}function ne(){let y=v.getContext("2d"),P=v.width,F=v.height;y.fillStyle="#000",y.fillRect(0,0,P,F);let J=(oe,ce,De,ye,tt)=>{let Ye=ye/6.5/(x.a1-x.a0)*P,Ge=(ce-x.a0)/(x.a1-x.a0)*P;y.drawImage(oe,Ge-Ye/2,F-(De+tt/2)/x.h*F,Ye,tt/x.h*F)};J(V.image,l-Math.PI*2,$/2,H,$),ee.forEach((oe,ce)=>{let De=oe.material.map.image;ce<6&&oe.userData.src&&De?.width&&J(De,Math.atan2(oe.base.z,oe.base.x),oe.base.y- -54,1.9,1.07)}),D.needsUpdate=!0}te(gt);let ae=Nb(E,p,_.environment);_.add(ae.group);let Oe=Um(d,B,_,ae.group,ae.head,ae.reels),O={corners:ve.corners.map(y=>y.clone())},Q=[0,1,2,3].map(()=>new C),fe=[[-1,1],[1,1],[1,-1],[-1,-1]],me=0,Me=0,Pe=new _r(15131872,2.4,2.8,1.6);Pe.position.copy(E).add(new C(.7,1.5,1.3)),_.add(Pe);let je=14,he=new _r(16760704,je,8.5,1.6);he.position.copy(ve.glow),_.add(he);let ht=Hm(256),We=.4,Se=_f({noise:ht,color:16760184,power:We,falloff:3.4,core:6,mouth:.022,soft:[.8,.16],haze:.72,streaks:.6,steps:h?6:9,radius:6.5-.02,floorY:-54});_.add(Se.mesh);let dt=_f({noise:ht,color:6271180,power:.1,falloff:1.2,mouth:.02,soft:[.5,.45],haze:.8,streaks:.7,steps:h?4:5,radius:6.5-.05,floorY:-54});dt.set(He.position,[[-1,1],[1,1],[1,0],[-1,0]].map(([y,P])=>W.localToWorld(new C(y*H/2,P*$,0)).sub(He.position).multiplyScalar(1.75).add(He.position)),1.1),_.add(dt.mesh);let Kt=km(Se,h?170:380,$t(41),.013);Kt.material.uniforms.uGain.value=1.4,_.add(Kt);let En=new ua(new ao({...Ou,fog:!1,color:new Ue(16760954).multiplyScalar(2.2),map:S(128,128,(y,P)=>{y.fillStyle="#000",y.fillRect(0,0,P,P);let F=y.createRadialGradient(P/2,P/2,0,P/2,P/2,P/2);F.addColorStop(0,"#fff"),F.addColorStop(.12,"#9a8a72"),F.addColorStop(.4,"#1d1710"),F.addColorStop(1,"#000"),y.fillStyle=F,y.fillRect(0,0,P,P)})}));En.scale.setScalar(.62),_.add(En);let zt=new Vt,Ks=br(p),gh=new Ve({color:9273464,map:Ks.map,bumpMap:Ks.surf,bumpScale:1.4,roughnessMap:Ks.surf,roughness:1,metalness:0}),on=1.7,wn=2.32,gn=.36,ii=[.3,.95,1.6,2.28];{let y=$t(17),P=[],F=(J,oe,ce,De,ye,tt)=>{let Ye=new pt(J,oe,ce),Ge=Ye.attributes.uv;[[ce,oe],[ce,oe],[J,ce],[J,ce],[J,oe],[J,oe]].forEach(([It,Xt],Tn)=>{let gi=y(),xi=y();for(let $i=Tn*4;$i<Tn*4+4;$i++){let rr=Ge.getX($i)*It,ct=Ge.getY($i)*Xt;Ge.setXY($i,gi+(Xt>It?ct:rr)*.75,xi+(Xt>It?rr:ct)*1.1)}}),Ye.translate(De,ye,tt),P.push(Ye)};F(.05,wn,gn,-on/2,wn/2,0),F(.05,wn,gn,on/2,wn/2,0),F(on,wn,.02,0,wn/2,-gn/2),F(on+.08,.13,gn+.04,0,.065,.005),F(on+.06,.02,gn+.03,0,.14,.005),F(on+.1,.035,gn+.06,0,wn+.012,.01),F(on+.07,.03,gn+.035,0,wn-.02,.006);for(let J of[-on/2,on/2])F(.07,wn-.18,.02,J,wn/2+.05,gn/2+.005);ii.forEach(J=>F(on+.02,.04,gn,0,J,0)),zt.add(Xa(new Be(Xs(P),gh),"shelf"))}let As=[],js=ku(256).surf;js.repeat.set(1.5,5);let Es=js.clone();Es.repeat.set(9,4);let il=Vm(128),Qs=new Ve({color:13616820,map:il,roughness:.95}),er=new Ve({map:Wm(p),bumpMap:Es,bumpScale:.8,roughnessMap:Es,roughness:1,vertexColors:!0}),sl=[],Do=[],Rn=$t(99),rl=(y,P,F)=>{let J=new pt(y,P,F,6,1,1),oe=J.attributes.position,ce=J.attributes.normal,De=Math.min(.02,y*.2);for(let ye=0;ye<oe.count;ye++){if(oe.getZ(ye)<F/2-1e-4)continue;let tt=oe.getX(ye)*2/y;if(oe.setZ(ye,F/2-De*tt*tt),ce.getZ(ye)>.5){let Ye=4*De*tt/y,Ge=Math.hypot(Ye,1);ce.setXYZ(ye,Ye/Ge,0,1/Ge)}}return J},xh=(y,P)=>{let{start:F,count:J}=y.groups[P],oe=new Dt,ce=y.index.array.slice(F,F+J);for(let De of["position","normal","uv"]){let ye=y.attributes[De],tt=new Float32Array(J*ye.itemSize);ce.forEach((Ye,Ge)=>{for(let at=0;at<ye.itemSize;at++)tt[Ge*ye.itemSize+at]=ye.array[Ye*ye.itemSize+at]}),oe.setAttribute(De,new et(tt,ye.itemSize))}return oe},_h=(y,P,F)=>{let J=rl(y,P,.25),oe=Math.floor(Rn()*Gu),ce=.6+Rn()*.5;for(let De=0;De<6;De++){let ye=xh(J,De),tt=De<2||De===4;if(tt){let Ye=ye.attributes.uv;for(let Ge=0;Ge<Ye.count;Ge++)Ye.setX(Ge,(oe+(De===4?.03+Ye.getX(Ge)*.94:.4+Ye.getX(Ge)*.2))/Gu);ye.setAttribute("color",new et(new Float32Array(Ye.count*3).fill(ce),3))}(tt?sl:Do).push(ye.applyMatrix4(F))}},No=(y,P,F,J,oe)=>{let ce=F,De=null;for(let ye of P){let tt=Math.tan(ye.lean);if(De){let It=Math.min(De.h,ye.h),Xt=Math.tan(De.lean);ce=Math.max(ce,ce+It*(tt-Xt))}if(ce+ye.t+Math.max(0,-tt*ye.h)>J)break;let Ye=Math.cos(ye.lean),Ge=Math.sin(ye.lean),at=new C(ce+ye.t/2*Ye-ye.h/2*Ge,ii[y]+.021+ye.h/2*Ye+ye.t/2*Math.abs(Ge),ye.z);oe(ye,at,new Kn(0,ye.turn,ye.lean)),ce+=ye.t/Ye+.003,De=ye}return ce},A=new Rt,z=new C(1,1,1),Z=(y,P,F)=>_h(y.t,y.h,A.compose(P,new ln().setFromEuler(F),z)),X=y=>({h:.33+Rn()*.2,t:.032+Rn()*.05,lean:y,turn:(Rn()-.5)*.06,z:.005+Rn()*.03}),Y=(y,P)=>{let F=[X(P),X(P)];for(;F.length<y;){let J=Rn()<.45?.012*(Rn()-.5):(Rn()-.35)*.2;for(let oe=1+Math.floor(Rn()*4);oe>0&&F.length<y;oe--)F.push(X(J+(Rn()-.5)*.015))}return F},Ae=(y,P)=>{let{map:F,surf:J}=zu(y),oe=new Ve({map:F,bumpMap:J,bumpScale:1.6,roughnessMap:J,roughness:1,metalnessMap:J,metalness:.7,emissive:16769712,emissiveMap:F,emissiveIntensity:.34}),ce=new Ve({color:7166002,roughness:.45,metalness:.9}),De=Nu(new Be(new pt(.5,.094,.01),[ce,ce,ce,ce,oe,ce]));De.position.set(0,P,gn/2+.02),zt.add(De)};Ae("Experiences",ii[3]-.062),Ae("Projects",ii[1]-.062);let ke=[.012,.05,.044,-.01,-.012,.035,.04,.01],be=[],Ie=null,$e=Math.ceil(Ts.length/2),Je=on-.07;[2,1].forEach((y,P)=>{let F=Ts.slice(P*$e,(P+1)*$e).map((ye,tt)=>{let Ye=P*$e+tt;return{b:ye,h:.42+Ye*37%7*.016,t:.084+Ye*13%4*.012,lean:ke[Ye%ke.length],turn:(Ye*29%5-2)*.012,z:.018+Ye*17%4*.007}}),J=F.reduce((ye,tt)=>ye+tt.t+.012,0),oe=P===1&&J<Je-.54?.54:0,ce=P===0&&J<Je-.36?.36:0;if(J>Je-.06){let ye=(Je-.06-F.length*.005)/F.reduce((tt,Ye)=>tt+Ye.t,0);F.forEach(tt=>{tt.t*=ye,tt.lean=.012})}let De=No(y,[...F,...Y(30,F.at(-1)?.lean??.02)],-on/2+.035,on/2-.035-oe-ce,(ye,tt,Ye)=>{if(!ye.b){Z(ye,tt,Ye);return}let Ge={bumpMap:js,bumpScale:.7,roughnessMap:js,roughness:.95},at=new Ve({map:Ib(ye.b),...Ge}),It=new Ve({map:Lb(ye.b),...Ge}),Xt=new Ve({color:new Ue(ye.b.color).multiplyScalar(.6),...Ge}),Tn=Nu(new Be(rl(ye.t,ye.h,.28),[It,Xt,Qs,Qs,at,Qs]));Tn.position.copy(tt),Tn.rotation.copy(Ye),Tn.userData={book:ye.b.id,slot:tt.clone(),rot:Ye.clone(),pop:0},zt.add(Tn),As.push(Tn)});if(ce&&be.push([bf(),De+.01,ii[y]+.021,.03],[cg(),Math.max(De+.17,on/2-.2),ii[y]+.021,.02]),oe){be.push([bf(),De+.01,ii[y]+.021,0]);let ye=ii[y]+.021,tt=Math.min(on/2-.25,De+.3);for(let Ye=0;Ye<4;Ye++){let Ge=X(0);Ge.h=.36+Rn()*.06,Z(Ge,new C(tt+(Rn()-.5)*.03,ye+Ge.t/2,Ge.z),new Kn(0,(Rn()-.5)*.12,Math.PI/2,"YXZ")),ye+=Ge.t+.001}Ie={x:tt,y:ye}}});let yt=Hi.slice(0,Rb);yt.length<=3&&No(0,Array.from({length:7},(y,P)=>X(-.02-.012*P)),on/2-.4,on/2-.03,Z),zt.add(new Be(Xs(sl),er),new Be(Xs(Do),Qs)),zt.position.copy(b),zt.rotation.y=-1.05,_.add(zt),zt.traverse(y=>{y.isMesh&&(y.castShadow=!0,y.receiveShadow=!0)});{let y=Yt(256,128,(F,J,oe)=>{F.filter="blur(13px)",F.fillStyle="rgba(0,0,0,.95)",F.fillRect(J*.12,oe*.26,J*.76,oe*.48)}),P=new Be(new Bt(on*1.34,gn*2.5),new Nt({map:y,transparent:!0,depthWrite:!1}));P.rotation.x=-Math.PI/2,P.position.y=.006,P.renderOrder=-1,zt.add(P)}zt.updateMatrixWorld(!0);let Le=new xr(16758902,26,7,.56,.9,1.5);Le.position.copy(zt.position).add(new C(-1.9,3.3,1.5)),Le.target.position.copy(zt.position).setY(-54+1.05),Le.castShadow=!0,Le.shadow.mapSize.set(1024,1024),Le.shadow.bias=-5e-4,Le.shadow.normalBias=.012,Le.shadow.radius=3,Le.shadow.autoUpdate=!1,Le.shadow.needsUpdate=!0,_.add(Le,Le.target);let xt=[],Wt=(y,P,F,J)=>{let oe=new Be(new pt(...P));oe.position.set(...F),oe.visible=!1,oe.userData.toy=J,y.add(oe),xt.push(oe)},Ut=(y,P,F,J,oe=1,ce=0,De=.8)=>{if(y.position.set(P,-54,F),y.rotation.y=J,y.scale.setScalar(oe),_.add(y),!ce)return;let ye=new Be(new Bt(ce,ce),new Nt({map:Ya([[.5,.5,.5,De],[.5,.5,.3,De]]),transparent:!0,depthWrite:!1}));ye.rotation.x=-Math.PI/2,ye.position.set(P,-54+.007,F),ye.renderOrder=-1,_.add(ye)},At=Zm({pose:"lying",tail:"hanging"});At.group.position.set(.4,wn+.031,.075),At.group.scale.setScalar(1.3),zt.add(At.group),Wt(zt,[.68,.32,.3],[.4,wn+.17,.08],()=>At.pet(performance.now()));let Qt=Jm(),ze=Qt.ball.rotation.y;Qt.group.position.set(-.56,wn+.03,.02),Qt.group.rotation.y=.55,Qt.group.scale.setScalar(1.1),zt.add(Qt.group);let xn=-1e9;if(Wt(zt,[.3,.4,.3],[-.56,wn+.23,.02],()=>{performance.now()-xn>3e3&&(xn=performance.now())}),Ie){let y=Km();y.position.set(Ie.x,Ie.y,.03),y.rotation.y=.1,zt.add(y)}Ut(tg(1.15),.3,-.45,0);let Lt=jm(["Singapore","Da Nang"]),Ci=Qm();Ci.position.set(.05,.945,-.02),Ci.rotation.set(.05,.4,-.06),Lt.add(Ci),Ut(Lt,1.6,-3.1,-.3,.95,1.4);let _n=eg();Ut(_n.group,Math.cos(l-.2)*(6.5-.75),Math.sin(l-.2)*(6.5-.75),.6,.95,.9),be.push([lg(),-.2,wn+.031,.02]),be.forEach(([y,P,F,J])=>{y.position.set(P,F,J),zt.add(y)});let tr=(y,P,F,J)=>(y.position.set(P,-54,F),y.rotation.y=J,_.add(y),y),si=(y,P,F,J)=>(y.position.set(Math.cos(P)*(6.5-J),-54+F,Math.sin(P)*(6.5-J)),y.lookAt(0,-54+F,0),_.add(y),y);tr(ng(),-2.52,.3,2.4),tr(ag(),-3.2,-1.15,.4);let di=Tt.degToRad(223.5),Pt=.94;si(sg(4.6),di,.36,.01);let un=ig({in:[[-2.7,1.85],[-3.35,1.2],[-3.2,.5]],out:[[-3.45,-.5],[-3.75,-1.7],[-4.2,-2.8],[-4.4,-3.8]]},[-3.2,0],[Math.cos(di)*6.5,.36,Math.sin(di)*6.5]);un.position.y=-54,_.add(un);let $n=rg(6.5-.03,di,Tt.degToRad(312));$n.position.y=-54+Pt,_.add($n),si(Sf("img/map-sea.webp",.42,.56),Tt.degToRad(228),1.82,.015),si(Sf("img/map-world.webp",.72,.414),Tt.degToRad(234.3),1.82,.02);let kt=y=>/vietnam|batam|asean|maritime|logistics/i.test(y.title)?0:1,an=og(Ts.filter(y=>y.photos?.length).sort((y,P)=>kt(y)-kt(P)).slice(0,5).map(y=>y.photos[0].src));si(an.group,Tt.degToRad(279.6),.6,.045);function fi(y){let P=(y-xn)/4200;P<1.1&&(Qt.ball.rotation.y=ze+(f?0:Math.PI*6*(1-Math.pow(1-Math.min(1,P),3)))),f||(At.step(y),_n.step(y))}let Pi=null;function nx(y){if(Ps.off(),Pi)return;_.attach(y);let P={pos:y.position.clone(),quat:y.quaternion.clone()},F={pos:m.position.clone().add(new C(0,-.05,-1.1).applyQuaternion(m.quaternion)),quat:m.quaternion.clone().multiply(new ln().setFromAxisAngle(new C(0,1,0),-Math.PI/2))};Pi={m:y,from:P,to:F,t0:performance.now(),dur:f?1:700,back:!1}}function ix(y){if(As.forEach(oe=>{if(Pi?.m===oe||oe.parent!==zt)return;let ce=Nn===oe?1:0;Math.abs(ce-oe.userData.pop)<.002||(oe.userData.pop+=(ce-oe.userData.pop)*(1-Math.exp(-.016/.08)),Le.shadow.needsUpdate=!0,oe.position.z=oe.userData.slot.z+.12*oe.userData.pop)}),!Pi)return;Le.shadow.needsUpdate=!0;let P=Pi,F=Math.min(1,(performance.now()-P.t0)/P.dur),J=P.back?Lo(F):1-Math.pow(1-F,3);P.m.position.lerpVectors(P.from.pos,P.to.pos,J),P.m.quaternion.slerpQuaternions(P.from.quat,P.to.quat,J),!(F<1)&&(Pi=null,P.back?(zt.attach(P.m),P.m.position.copy(P.m.userData.slot),P.m.rotation.copy(P.m.userData.rot),P.m.userData.pop=1):kf(P.m.userData.book,{closed:()=>{Pi={m:P.m,from:P.to,to:P.from,t0:performance.now(),dur:f?1:550,back:!0}}}))}document.querySelector("[data-shelf]").addEventListener("click",()=>{Ps.off(),kf(null)});let vh=Math.min(.4,1.14/Math.max(1,yt.length-1)),sx=vh>.37?0:Math.asin(Math.min(.97,.105/vh))+.06,pi=yt.map((y,P)=>{let F=Bb(y.color,y.reel,ae.steel,_.environment),J=new C(-on/2+.3+P*vh,ii[0]+.02+.194,.09).applyMatrix4(zt.matrixWorld);return F.position.copy(J),Object.assign(F.userData,{project:y.id,home:J,homeQ:null}),_.add(F),F}),rx=[.42,.36,.3];pi.forEach((y,P)=>{y.quaternion.copy(zt.quaternion),y.rotateY(Math.max(rx[P]??.3,sx)),y.rotateX(-.08),y.userData.homeQ=y.quaternion.clone()});let Dn=null,Ar=null,Uo=document.querySelector(".landing-hint"),ox=document.querySelectorAll("[data-project]"),mi=ae.reels[0],yh=new ln().setFromAxisAngle(new C(0,1,0),Math.PI/2),Xf=1.12,qf=.32,Fo=new C(0,0,1).transformDirection(zt.matrixWorld),Oo=new C(0,1,0),Er=new Vt;for(;mi.children.length;)Er.add(mi.children[0]);mi.add(Er);let Mh=y=>y.set(-1,0,0).transformDirection(mi.matrixWorld),Sh=y=>mi.getWorldQuaternion(y).multiply(yh),ax=ae.glass.material.color.clone(),zn={motor:1,lamp:1,bump:0},lx=ae.head.position.y,ol=y=>y*y*y*(y*(6*y-15)+10),Bo=y=>Math.min(1,Math.max(0,y)),Yf=new C,$f=new C,ko=new C,nr=new ln,zo=new C,al=new ln,bh=new C(0,0,1);function ll(y,{goal:P,size:F,leave:J,arrive:oe,dur:ce,delay:De=0,roll:ye=0}){y.parent!==_&&_.attach(y),y.userData.fly={p0:y.position.clone(),q0:y.quaternion.clone(),s0:y.scale.x,goal:P,size:F,leave:J,arrive:oe,roll:ye,t0:performance.now()+De,dur:f?1:ce}}function Zf(y,P){let F=y.userData.fly,J=Bo((P-F.t0)/F.dur),oe=ol(J),ce=1-oe;return F.goal(ko,nr),Yf.copy(F.p0).add(F.leave),$f.copy(ko).add(F.arrive),y.position.set(0,0,0).addScaledVector(F.p0,ce*ce*ce).addScaledVector(Yf,3*ce*ce*oe).addScaledVector($f,3*ce*oe*oe).addScaledVector(ko,oe*oe*oe),y.quaternion.slerpQuaternions(F.q0,nr,ol(Bo(J*1.15))),F.roll&&y.quaternion.multiply(al.setFromAxisAngle(bh,F.roll*Math.PI*2*oe)),y.scale.setScalar(F.s0+(F.size-F.s0)*oe),J===1&&(y.userData.fly=null),J===1}let Jf=y=>(P,F)=>{P.copy(y.userData.home),F.copy(y.userData.homeQ)},wh=()=>Fo.clone().multiplyScalar(.5).addScaledVector(Oo,.12);function cl(y){if(Ar||Dn===y)return;Ps.off(),ae.group.updateMatrixWorld(!0);let P=Mh(new C),F=P.clone().multiplyScalar(.55);ll(Er,{goal:(ce,De)=>{ce.copy(y.userData.home),De.copy(y.userData.homeQ).multiply(al.copy(yh).invert())},size:Qg/.2,dur:1150,delay:Dn?0:60,leave:Dn?Fo.clone().multiplyScalar(.4):F.clone().addScaledVector(Oo,-.1),arrive:wh()}),Dn&&(Dn.userData.tail.visible=!0,ll(Dn,{goal:Jf(Dn),size:1,dur:1150,leave:F.clone().addScaledVector(Oo,-.05),arrive:wh(),roll:1}),Dn=null),ae.leader.visible=!1,mi.getWorldPosition(ko);let J=Bo(y.position.distanceTo(ko)/3),oe=y.position.distanceTo(y.userData.home)<.3;ll(y,{goal:(ce,De)=>{mi.getWorldPosition(ce).addScaledVector(Mh(zo),qf),Sh(De)},size:Xf*ae.group.scale.x,dur:520+680*J,leave:oe?Fo.clone().multiplyScalar(.7).addScaledVector(Oo,.45):new C(0,.12,0),arrive:P.clone().multiplyScalar(.35).addScaledVector(Oo,.4*J),roll:oe?-1:0}),Ar={tape:y,stage:"fly",t0:0},Uo.textContent="Loading the reel\u2026",Uo.classList.add("status")}function cx(y){ll(y,{goal:Jf(y),size:1,dur:800,leave:new C(0,.1,0),arrive:wh()})}let Kf=0;function ux(y){let P=Math.min(.05,(y-Kf)/1e3);Kf=y;let F=Ar;Er.userData.fly&&Zf(Er,y),pi.forEach(Ge=>{if(Ge.userData.fly){Zf(Ge,y)&&F?.tape===Ge&&(F.stage="seat",F.t0=y);return}if(Ge===Dn||F?.tape===Ge)return;if(hn?.tape===Ge){hn.moved&&hx(Ge,P);return}let at=Ge.userData,It=Nn===Ge?1:0;at.out=(at.out||0)+(It-(at.out||0))*(1-Math.exp(-P/.11)),Math.abs(at.out-It)<.001&&(at.out=It),Ge.position.copy(at.home).addScaledVector(Fo,.11*at.out),Ge.quaternion.copy(at.homeQ).multiply(al.setFromAxisAngle(bh,-.22*at.out))});let J=!!F;zn.motor+=((J?0:1)-zn.motor)*(1-Math.exp(-P/(J?.16:.5))),zn.lamp+=((J?.12:1)-zn.lamp)*(1-Math.exp(-P/(J?.2:.28))),zn.bump=Math.max(0,zn.bump-P);let oe=.45-zn.bump;if(ae.head.position.y=lx-(zn.bump>0?.012*Math.exp(-oe*11)*Math.cos(oe*46):0),!F||F.stage==="fly")return;let ce=Hi.find(Ge=>Ge.id===F.tape.userData.project);if(F.stage==="seat"){let Ge=f?1:Bo((y-F.t0-70)/260),at=Ge*Ge*(2.2-1.2*Ge);if(mi.getWorldPosition(F.tape.position).addScaledVector(Mh(zo),qf*(1-at)),Sh(F.tape.quaternion),Ge<1)return;mi.attach(F.tape),F.tape.position.set(0,0,0),F.tape.quaternion.copy(yh),F.tape.scale.setScalar(Xf),F.tape.userData.tail.visible=!1,f||(zn.bump=.45);let It=ae.leader;It.material.color.set(ce.color),It.geometry.setDrawRange(0,0),It.visible=!0,F.stage="thread",F.t0=y;return}let De=f?1:Bo((y-F.t0-120)/420),ye=ol(De),tt=ae.leader.geometry,Ye=tt.index.count;tt.setDrawRange(0,Math.floor(Ye*ye/36)*36),mi.rotation.x-=(ye-(F.paid||0))*2.1,F.paid=ye,!(De<1)&&(Ar=null,Dn=F.tape,te(ce.slides.map((Ge,at)=>({project:ce.id,slide:at,src:Ge.src}))),f||(me=.28),Uo.classList.add("status"),Uo.textContent=`Now playing: ${ce.name}. Click a screen to read it.`,ox.forEach(Ge=>Ge.setAttribute("aria-pressed",String(Ge.dataset.project===ce.id))))}function hx(y,P){let F=1-Math.exp(-P/.055);zo.copy(hn.at).sub(y.position),y.position.addScaledVector(zo,F),hn.near=(hn.near||0)+((jf(hn.at)<220?1:0)-(hn.near||0))*(1-Math.exp(-P/.13)),Sh(nr),nr.slerpQuaternions(y.userData.homeQ,nr,ol(hn.near)*.85),nr.multiply(al.setFromAxisAngle(bh,Tt.clamp(-zo.dot(Fo)*.8,-.5,.5))),y.quaternion.slerp(nr,1-Math.exp(-P/.09))}function jf(y){let P=mi.getWorldPosition(new C).project(m),F=y.clone().project(m);return Math.hypot((P.x-F.x)*innerWidth/2,(P.y-F.y)*innerHeight/2)}let dx=new Nt({color:9064984});for(let y=2;y<ie;y+=4){let P=new Be(new nn(6.47,.014,4,120),dx);P.rotation.x=Math.PI/2,P.position.y=-54+1.62+y*1.55+1.55/2,_.add(P)}let fx=-1.2,Qf=-54+1.72,px=Math.PI*3,ul=()=>innerWidth<innerHeight;function mx(y,P){let F=Tt.smoothstep(y,0,.84),J=Tt.smoothstep(y,.78,1),oe=Math.PI/2+px*(1-Lo(F)),ce=Tt.lerp(2.1,ul()?6:4.3,F),De=Tt.lerp(fx,Qf+1.4,kb(F))-1.05*J,ye=Tt.lerp(Tt.lerp(-1.05,-.42,F),ul()?-.16:-.09,J),tt=ul()?0:-.04*J,Ye=oe+Math.PI+tt;return P.pos.set(Math.cos(oe)*ce,De,Math.sin(oe)*ce),P.dir.set(Math.cos(Ye)*Math.cos(ye),Math.sin(ye),Math.sin(Ye)*Math.cos(ye)),P.roll=Math.sin(F*Math.PI)*.16*(1-J),P.fov=ul()?Tt.lerp(68,88,J):55,P}let Zn={pos:new C,dir:new C,roll:0},Gn=0,Vn=-1,Go=0,Jn=null,gx=new C(0,0,-1),ep=new ln,hl={x:0,y:0},Rr={x:0,y:0};f||addEventListener("pointermove",y=>{y.pointerType==="mouse"&&(hl.x=y.clientX/innerWidth*2-1,hl.y=y.clientY/innerHeight*2-1)},{passive:!0});let tp=new C,np=new C;function xx(y){let P=Tt.smoothstep(Vn,.94,1)*(Jn?0:1);if(!hn&&!Un&&!Pi){let F=1-Math.exp(-y/.45);Rr.x+=(hl.x*P-Rr.x)*F,Rr.y+=(hl.y*P-Rr.y)*F}tp.set(-Zn.dir.z,0,Zn.dir.x).normalize(),m.position.copy(Zn.pos).addScaledVector(tp,Rr.x*.16),m.position.y-=Rr.y*.07,np.copy(Zn.pos).addScaledVector(Zn.dir,7),m.lookAt(np),ep.setFromAxisAngle(gx,Zn.roll),m.quaternion.multiply(ep)}let ip=!1,Th=1,Ii=null,_x=4600;function Ah(){Ii||Gn>0||(Ii={p:0,at:performance.now()},document.documentElement.classList.add("falling"))}let Eh=!1;async function Rh(){Eh||Ii||Gn>0||(Eh=!0,await Tg(),Eh=!1,Ah())}let Rs=null,sp=2400;function rp(){Rs||Jn||Gn===0||(Ii=null,Rs={t0:performance.now(),from:Gn},f&&(Rs.t0-=sp,Vn=0))}document.querySelector("[data-rise]").addEventListener("click",rp),document.querySelector(".brand").addEventListener("click",rp);function dl(){if(Rs){let y=Math.min(1,(performance.now()-Rs.t0)/sp);Gn=Rs.from*(1-Lo(y)),y===1&&(Rs=null,Gn=0,document.documentElement.classList.remove("falling"))}if(Ii){let y=performance.now(),P=y-Ii.at;Th=ip?Math.min(1,Th+P/500):Tt.clamp((.42-Ii.p)/.12,0,1),Ii.p+=P/_x*Th,Ii.at=y,Gn=Math.min(1,Ii.p)}}document.querySelector("[data-start]")?.addEventListener("click",Rh),u.addEventListener("click",()=>{Gn===0&&Rh()}),addEventListener("wheel",y=>{Gn===0&&scrollY<4&&y.deltaY>0&&(y.preventDefault(),Ah())},{passive:!1}),addEventListener("keydown",y=>{Gn===0&&scrollY<4&&["ArrowDown","PageDown"," "].includes(y.key)&&y.target===document.body&&(y.preventDefault(),Ah())});let fl=null;addEventListener("touchstart",y=>{fl=y.touches[0].clientY},{passive:!0}),addEventListener("touchmove",y=>{Gn===0&&scrollY<4&&fl!=null&&fl-y.touches[0].clientY>30&&(Rh(),fl=null)},{passive:!0});let Yi=Om(d,_,m,{small:h,onLevel(y){Se.material.defines.STEPS=y===0&&!h?9:y<2?6:4,Se.material.needsUpdate=!0},onResize(y,P,F){m.aspect=y/P,m.fov=y<P?68:55,m.updateProjectionMatrix(),Kt.material.uniforms.uPx.value=F/2/Math.tan(Tt.degToRad(m.fov/2))}});function vx(){Ri.clientWidth&&(Yi.resize(Ri.clientWidth,Ri.clientHeight),dl())}addEventListener("resize",vx),Yi.start(Ri.clientWidth||innerWidth,Ri.clientHeight||innerHeight),dl();let Ch=document.querySelector(".hero"),Cs=document.querySelector(".landing"),ir=document.querySelector(".pull-pill"),Ph=!1,Ps=(()=>{let y=document.querySelector(".guide"),P=document.querySelector("[data-guide]"),[F,J,oe,ce]=y.querySelectorAll(".guide-path > path"),De=y.querySelector(".g-reel"),ye=[...y.querySelectorAll("p")],tt=matchMedia("(hover: none)").matches;tt&&(Uo.textContent="Tap a film to play it, or tap any lit screen."),tt&&ye.forEach(wt=>{wt.firstChild.textContent=wt.firstChild.textContent.replace(/^(Click|Drag)/,"Tap"),wt.dataset.at==="reel"&&(wt.lastChild.textContent=" to play that project")});let Ye=!1,Ge=!1,at=0,It=0;try{Ge=!!localStorage.getItem("guide")}catch{}let Xt=wt=>{wt!==Ye&&(Ye=wt,wt?at=performance.now():clearTimeout(It),y.classList.toggle("on",wt),Cs.classList.toggle("guided",wt),P.classList.toggle("open",wt),P.lastElementChild.textContent=wt?"Hide instructions":"Show instructions",!wt&&Ph&&(P.classList.remove("pulse"),P.offsetWidth,P.classList.add("pulse")))};P.addEventListener("click",()=>{clearTimeout(It),Xt(!Ye)});let Tn=ee.slice(0,6).reduce((wt,hs,Vo)=>hs.base.y<ee[wt].base.y-.1||Math.abs(hs.base.y-ee[wt].base.y)<.1&&Math.abs(hs.base.x+.4)<Math.abs(ee[wt].base.x+.4)?Vo:wt,0),gi=new C,xi=wt=>(gi.copy(wt).project(m),[(gi.x*.5+.5)*Ri.clientWidth,(.5-gi.y*.5)*Ri.clientHeight]),$i=new C,rr=W.localToWorld(new C(0,$*.5,0)),ct=new C;return{off(){Xt(!1)},arrive(){if(!Ge){Ge=!0;try{localStorage.setItem("guide","1")}catch{}Xt(!0),It=setTimeout(()=>Xt(!1),8e3)}},leave(){Xt(!1)},step(wt){if(!Ye)return;let hs=Ri.clientWidth,Vo=hs>820||Ka.matches,vl=xi(pi[0]?.userData.home??b),yl=xi(mi.getWorldPosition(ct)),Ax={reel:[(vl[0]+yl[0])/2,Math.max(vl[1],yl[1])-26],screen:xi(gi.copy(ee[Tn].base).setY(ee[Tn].base.y-.6634)),book:xi((As[5]??As.at(-1)??zt).getWorldPosition($i)),door:xi(rr)};if(ye.forEach(Is=>{let[kh,Rx]=Ax[Is.dataset.at],Sp=kh>60&&kh<hs-40&&(Vo||Is.dataset.at==="screen");if(Is.hidden=!Sp,Sp){let bp=Is.offsetWidth/2+12;Is.style.transform=`translate(${Tt.clamp(kh,bp,hs-bp)}px, ${Rx}px) translate(-50%, 0)`}}),y.classList.toggle("narrow",!Vo),!Vo)return;let Uh=[vl[0]-46,vl[1]-6],Fh=[yl[0]+74,yl[1]+20],Ex=`M${Uh} C${Uh[0]-210},${Uh[1]-120} ${Fh[0]+250},${Fh[1]+70} ${Fh}`;[F,J,oe].forEach(Is=>Is.setAttribute("d",Ex));let Oh=F.getTotalLength(),Ml=F.getPointAtLength(Oh),vp=F.getPointAtLength(Oh-12);ce.setAttribute("transform",`translate(${Ml.x} ${Ml.y}) rotate(${Tt.radToDeg(Math.atan2(Ml.y-vp.y,Ml.x-vp.x))})`);let Bh=f?.5:(wt-at)/3400%1,yp=Lo(Math.min(1,Bh/.72)),Mp=F.getPointAtLength(Oh*yp);De.setAttribute("transform",`translate(${Mp.x} ${Mp.y}) rotate(${-yp*540})`),De.style.opacity=f?1:Math.min(1,Bh*9,(1-Bh)*7)}}})();function yx(y){let P=1-Tt.smoothstep(y,.02,.12);Ch.style.opacity=P,Ch.style.transform=`translateY(${(1-P)*-30}px)`,Ch.style.visibility=P<.01?"hidden":"";let F=y>.95;F!==Ph&&(Ph=F,Cs.classList.toggle("on",F),F&&!Cs.dataset.seen&&(Cs.dataset.seen="1",an.fill()),F?Ps.arrive():Ps.leave(),Cs.setAttribute("aria-hidden",String(!F)),Cs.querySelectorAll("a,button").forEach(J=>F?J.removeAttribute("tabindex"):J.setAttribute("tabindex","-1")))}Cs.querySelectorAll("a,button").forEach(y=>y.setAttribute("tabindex","-1")),Cs.querySelectorAll("[data-project]").forEach(y=>y.addEventListener("click",()=>{let P=pi.find(F=>F.userData.project===y.dataset.project);!P||Dn===P?fh(y.dataset.project):cl(P)}));let op=y=>{for(;y;){if(pi.includes(y))return y;y=y.parent}return null},pl=new Ca,ml=new se,Nn=null,Un=null,sr=null;function Mx(y,P,F){let J=null,oe=26;return pi.forEach(ce=>{let De=ce.getWorldPosition(new C).project(m),ye=Math.hypot((De.x*.5+.5)*F.width-y,(.5-De.y*.5)*F.height-P);ye<oe&&(oe=ye,J=ce)}),J}function Ih(y,P,F=!1){let J=u.getBoundingClientRect();ml.set((y-J.left)/J.width*2-1,-((P-J.top)/J.height)*2+1),pl.setFromCamera(ml,m);let ce=pl.intersectObjects([...w,...ee,k,pe.children[0],...pi,...As,...xt],!0).find(De=>De.distance<16&&(De.object===k||De.object===pe.children[0]||De.object.userData.src||De.object.userData.book||De.object.userData.toy||op(De.object)));return ce?ce.object===pe.children[0]?k:op(ce.object)||ce.object:F?Mx(y-J.left,P-J.top,J):null}let hn=null,ap=new ai,lp=new C;u.addEventListener("pointermove",y=>{if(hn){if(!hn.moved&&Math.hypot(y.clientX-hn.x,y.clientY-hn.y)>6&&(hn.moved=!0),hn.moved){let P=u.getBoundingClientRect();ml.set((y.clientX-P.left)/P.width*2-1,-((y.clientY-P.top)/P.height)*2+1),pl.setFromCamera(ml,m),pl.ray.intersectPlane(ap,lp)&&hn.at.copy(lp)}return}Un||Jn||(Nn=Ih(y.clientX,y.clientY),u.style.cursor=Nn?pi.includes(Nn)?"grab":"pointer":"",ir.classList.toggle("on",!!Nn&&!Nn.userData.toy&&y.pointerType==="mouse"),ir.textContent=Nn===k?"Enter the art hallway":pi.includes(Nn)?`Drag onto the projector: ${Hi.find(P=>P.id===Nn.userData.project).name}`:Nn?.userData.book?`Open: ${Ts.find(P=>P.id===Nn.userData.book).title}`:"Open this slide",ir.style.left=y.clientX+"px",ir.style.top=y.clientY+"px")}),u.addEventListener("pointerleave",()=>{ir.classList.remove("on"),Nn=null}),u.addEventListener("pointerdown",y=>{if(sr={x:y.clientX,y:y.clientY},Un||Jn||Ar)return;let P=Ih(y.clientX,y.clientY,y.pointerType==="touch");if(P&&pi.includes(P)&&P!==Dn){hn={tape:P,x:y.clientX,y:y.clientY,moved:!1,at:P.position.clone()};let F=new C;m.getWorldDirection(F),ap.setFromNormalAndCoplanarPoint(F.negate(),P.position),P.userData.fly=null,u.setPointerCapture(y.pointerId),u.style.cursor="grabbing",ir.classList.remove("on")}}),u.addEventListener("pointerup",y=>{if(hn){let F=hn;if(hn=null,sr=null,u.style.cursor="",!F.moved){cl(F.tape);return}jf(F.at)<220?cl(F.tape):cx(F.tape);return}if(!sr||Math.hypot(y.clientX-sr.x,y.clientY-sr.y)>8){sr=null;return}if(sr=null,Un||Jn)return;let P=Ih(y.clientX,y.clientY);P&&(ir.classList.remove("on"),P===k?hp():pi.includes(P)?cl(P):P.userData.toy?P.userData.toy():P.userData.book?nx(P):Sx(P))});let cp=new ln,up=new ln;function Sx(y){Ps.off();let P={pos:y.position.clone(),quat:y.quaternion.clone(),scale:y.scale.x},F=1.5,J=2*Math.tan(Tt.degToRad(m.fov/2))*F,oe=Math.min(J*.62/1.07,J*m.aspect*.8/1.9),ce={pos:m.position.clone().add(new C(0,0,-F).applyQuaternion(m.quaternion)),quat:m.quaternion.clone(),scale:oe};y.renderOrder=10,y.material.depthTest=!1,y.material.transparent=!0,Un={mesh:y,from:P,to:ce,t0:performance.now(),dur:620,back:!1},Un.done=()=>{fh(y.userData.project,y.userData.slide,{closed:()=>{Un={mesh:y,from:ce,to:P,t0:performance.now(),dur:480,back:!0}}})}}function bx(y){if(!Un)return;let{mesh:P,from:F,to:J}=Un,oe=Math.min(1,(y-Un.t0)/Un.dur),ce=Un.back?Lo(oe):1-Math.pow(1-oe,3);if(P.position.lerpVectors(F.pos,J.pos,ce),cp.copy(F.quat),up.copy(J.quat),P.quaternion.slerpQuaternions(cp,up,ce),P.scale.setScalar(Tt.lerp(F.scale,J.scale,ce)),P.material.color.setHex(bt).lerp(new Ue(16777215),Un.back?1-ce:ce),oe===1){let De=Un;Un=null,De.back?(P.renderOrder=0,P.material.depthTest=!0,P.material.transparent=!1,P.material.color.setHex(bt)):De.done()}}function Lh(){if(d.getContext().isContextLost()){location.href="index.html#fall-end",location.reload();return}Jn=null,Ri.classList.remove("leaving")}function hp(){Ps.off();let y={pos:Zn.pos.clone(),dir:Zn.dir.clone()},P=W.position.clone().setY(Qf),F=P.clone().sub(y.pos).normalize();Jn={start:y,target:P,look:F,t0:performance.now(),dur:1100},Ri.classList.add("leaving"),setTimeout(()=>th("art.html",Lh),950)}document.querySelectorAll("[data-door]").forEach(y=>y.addEventListener("click",P=>{P.metaKey||P.ctrlKey||P.shiftKey||(P.preventDefault(),Vn>.9?hp():(Ri.classList.add("leaving"),setTimeout(()=>th("art.html",Lh),600)))})),addEventListener("pageshow",y=>{y.persisted&&(eh("land")&&gp(),Lh())});let gl=performance.now(),dp=0,xl=0,fp=0,pp=!1,Cr={pos:new C,dir:new C,roll:0,fov:55};function mp(y){let P=Math.min(.05,(y-gl)/1e3),F=Math.min(.25,(y-gl)/1e3);gl=y;let J=scrollY<mh.offsetTop+mh.offsetHeight;if(xl=document.querySelector("dialog.library[open]")?xl||y:0,J&&!document.hidden&&!Eg()&&!(xl&&y-xl>700)){dl();let ce=Vn<0?Gn:Vn;Vn=Vn<0?Gn:Vn+(Gn-Vn)*(1-Math.exp(-F/.5));let De=Math.abs(Vn-ce)/Math.max(P,.001);if(Go+=(De-Go)*Math.min(1,P*6),Jn){let ct=Math.min(1,(y-Jn.t0)/Jn.dur),wt=Lo(ct);Zn.pos.lerpVectors(Jn.start.pos,Jn.target,wt*.9),Zn.dir.lerpVectors(Jn.start.dir,Jn.look,Math.min(1,wt*1.6)).normalize(),Zn.roll=0}else mx(Vn,Cr),Zn.pos.copy(Cr.pos),Zn.dir.copy(Cr.dir),Zn.roll=Cr.roll,Math.abs(m.fov-Cr.fov)>.01&&(m.fov=Cr.fov,m.updateProjectionMatrix());xx(P),yx(Vn);let ye=.02+Go*1.6;st.forEach((ct,wt)=>{ct.offset.y=(ct.offset.y+P*ye*(.8+wt*.15))%1});let tt=1.4+Go*40+(Dn?2:0);ae.reels.forEach(ct=>{ct.rotation.x-=P*tt*zn.motor}),dp++;let Ye=y/1e3;ae.leds[0].material.color.setHex(Math.sin(Ye*3.1)>0?16726832:3803912),ae.leds[1].material.color.setHex(Dn||Math.sin(Ye*.9)>0?15901498:3810824),ae.leds[2].material.color.setHex(Dn?3461208:731666),ae.leds.forEach(ct=>ct.material.color.multiplyScalar(4)),me=Math.max(0,me-P);let Ge=Math.min(ae.levels.length,Math.round(1+Go*60+(Dn?2:0)+Math.abs(Math.sin(Ye*7))*1.5+me*12));ae.levels.forEach((ct,wt)=>ct.material.color.setHex(wt<Ge?ct.userData.on:1382428).multiplyScalar(wt<Ge?2.4:1));let at=Nn&&Nn.userData.src?Nn:null,It=ve.corners;at&&(at.updateMatrixWorld(),fe.forEach(([ct,wt],hs)=>at.localToWorld(Q[hs].set(ct*1.9*.53,wt*1.07*.54,.01))),It=Q);let Xt=1-Math.exp(-P/.1);O.corners.forEach((ct,wt)=>ct.lerp(It[wt],Xt));let Tn=Ub(ae,O,P);Se.set(Wf,O.corners,1.14-.09*Me),Se.uniforms.uSoft.value[1]=.24-.09*Me;let xi=(me>0?.35+Math.random()*.4:f?1:1-.035*(.5+.5*Math.sin(ae.reels[0].rotation.x*5))-.03*(.5+.5*Math.sin(Ye*23.1)*Math.sin(Ye*7.7)))*zn.lamp;Me+=((at?1:0)-Me)*Xt,Se.uniforms.uPower.value=We*xi*(.72+.98*Me),Se.uniforms.uFalloff.value=2.1+.4*Me,he.intensity=je*xi,he.position.lerp(ve.glow,Xt),R.uGlow.value=xi,En.position.copy(Wf),En.material.opacity=zn.lamp,ae.glass.material.color.copy(ax).multiplyScalar(.15+.85*zn.lamp),En.scale.setScalar(.62*(.94+.06*xi)),Se.uniforms.uTime.value=dt.uniforms.uTime.value=Ye%1e4;let $i=Ar||hn||me>0||zn.bump>0||Er.userData.fly||pi.some(ct=>ct.userData.fly||ct.userData.out>0&&ct.userData.out<1);$i&&(Le.shadow.needsUpdate=!0),ee.forEach(ct=>{if(Un?.mesh===ct)return;ct.pop+=((at===ct?1:0)-ct.pop)*(1-Math.exp(-P/.1)),ct.position.set(ct.base.x*(1-.012*ct.pop),ct.base.y,ct.base.z*(1-.012*ct.pop)),ct.scale.setScalar(1+.16*ct.pop);let wt=!at||at===ct;ct.material.color.setHex(me>0?G:wt?bt:G),wt&&ct.userData.src&&ct.material.color.lerp(rn,ct.pop),ct.userData.src&&ct.material.color.multiplyScalar(.3+.7*zn.lamp)}),ux(y),Ps.step(y),q.step(),fi(y),ix(y),bx(y);let rr=ae.group.rotation.y+ae.head.rotation.x;(Le.shadow.needsUpdate||Math.abs(rr-fp)>2e-5)&&(Oe.stale(),fp=rr),$i||Tn?Oe.redraw(!1):Yi.level===0&&Vn>.6&&dp%2===0&&Oe.redraw(!0),Yi.render(y),!pp&&Vn>.98&&(pp=!0,zg(),setTimeout(Ag,1500,"art.html",hg.slice(0,6).map(ct=>ct.src)))}else Yi.pause();requestAnimationFrame(mp)}function gp(){Ii=Rs=null,Gn=1,Vn=1,document.documentElement.classList.add("falling"),Qu()}_e||(history.replaceState(null,"",location.pathname),gp()),At.group.visible=!1;let Dh=[],xp=[],wx=new Si;_e&&(_.updateMatrixWorld(!0),_.traverse(y=>{y.material&&(wx.setFromObject(y).max.y<-54+4.5?Dh:xp).push([y,y.layers.mask])}),Dh.forEach(([y])=>{y.layers.mask=0}));let _l=Yi.compile(_e?xp.map(([y])=>y):null);Ke.push(_l);let _p=_e?Promise.race([_l,new Promise(y=>setTimeout(y,4e3))]).then(()=>Yi.compile()).then(()=>{Dh.forEach(([y,P])=>{y.layers.mask=P}),Le.shadow.needsUpdate=!0,Oe.redraw(!1),Yi.joined()}):_l;_p.then(()=>{ip=!0});let Tx=Promise.all([At.ready,_p]).then(()=>Yi.compile()).then(()=>{At.group.visible=!0,Le.shadow.needsUpdate=!0,Oe.redraw(!1),Yi.joined()}).catch(()=>{});_e||Ke.push(Tx);let Nh=y=>new Promise(P=>setTimeout(P,y));Promise.race([Promise.all(Ke),_e?_l.then(()=>Nh(600)):Nh(4e3),Nh(4e3)]).then(()=>{dl(),requestAnimationFrame(y=>{gl=y,mp(y),Ri.classList.add("ready"),Ze.forEach(P=>P())})})}function Ib(i){let n=document.createElement("canvas");n.width=128,n.height=512;let s=n.getContext("2d"),r=()=>{let a=$t(i.title.length*97+i.title.charCodeAt(0));s.fillStyle=i.color,s.fillRect(0,0,128,512),s.fillStyle="rgba(22,15,9,.44)",s.fillRect(0,0,128,512);for(let d=0;d<420;d++)s.fillStyle=`rgba(${a()<.55?"0,0,0":"240,220,185"},${a()*.07})`,s.fillRect(a()*128,a()*512,1+a()*3,2+a()*16);let l=s.createLinearGradient(0,0,128,0);l.addColorStop(0,"rgba(0,0,0,.6)"),l.addColorStop(.16,"rgba(0,0,0,.12)"),l.addColorStop(.42,"rgba(255,238,210,.14)"),l.addColorStop(.8,"rgba(0,0,0,.12)"),l.addColorStop(1,"rgba(0,0,0,.6)"),s.fillStyle=l,s.fillRect(0,0,128,512);for(let d of[34,58,446,470])s.fillStyle="rgba(0,0,0,.4)",s.fillRect(0,d+4,128,4),s.fillStyle="rgba(201,170,108,.75)",s.fillRect(4,d,120,2.5);s.save(),s.translate(128*.62,434),s.rotate(-Math.PI/2),s.font='700 42px "Big Shoulders", "Arial Narrow", sans-serif',s.letterSpacing="1px";let c=i.title.toUpperCase();for(;s.measureText(c).width>360&&c.length>4;)c=c.slice(0,-2);c!==i.title.toUpperCase()&&(c=c.trim()+"\u2026"),s.fillStyle="rgba(0,0,0,.55)",s.fillText(c,1.5,2),s.fillStyle="#ecdcb8",s.fillText(c,0,0),s.restore(),s.fillStyle="#d3b980",s.font='500 23px "Plex", sans-serif',s.textAlign="center",s.fillText(i.year,128/2,498),s.textAlign="left";let u=s.createLinearGradient(0,0,0,512);u.addColorStop(0,"rgba(220,196,150,.3)"),u.addColorStop(.025,"rgba(0,0,0,0)"),u.addColorStop(.97,"rgba(0,0,0,0)"),u.addColorStop(1,"rgba(0,0,0,.55)"),s.fillStyle=u,s.fillRect(0,0,128,512)};r();let o=new li(n);return o.colorSpace=Ft,o.anisotropy=8,document.fonts?.ready.then(()=>{r(),o.needsUpdate=!0}),o}function Lb(i){let e=document.createElement("canvas");e.width=512,e.height=400;let t=e.getContext("2d"),n=()=>{t.fillStyle=i.color,t.fillRect(0,0,512,400),t.fillStyle="rgba(22,15,9,.36)",t.fillRect(0,0,512,400);let r=t.createRadialGradient(256,180,60,256,200,340);r.addColorStop(0,"rgba(255,238,210,.12)"),r.addColorStop(.5,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(0,0,0,.45)"),t.fillStyle=r,t.fillRect(0,0,512,400),t.strokeStyle="rgba(201,170,108,.7)",t.lineWidth=3,t.strokeRect(24,24,464,352),t.lineWidth=1,t.strokeRect(32,32,448,336),t.fillStyle="#ecdcb8",t.font='800 44px "Big Shoulders", "Arial Narrow", sans-serif';let o=i.title.toUpperCase().split(" "),a="",l=120;for(let c of o)t.measureText(a+c).width>400&&(t.fillText(a.trim(),56,l),l+=48,a=""),a+=c+" ";t.fillText(a.trim(),56,l),t.fillStyle="#d3b980",t.font='500 24px "Plex", sans-serif',t.fillText(i.year,56,338)};n();let s=new li(e);return s.colorSpace=Ft,i.cover&&new ts().load(i.cover,r=>{s.image=r.image,s.needsUpdate=!0}),document.fonts?.ready.then(()=>{i.cover||(n(),s.needsUpdate=!0)}),s}function Db(i){let e=new Fs;e.background=new Ue(263690);let t=(a,l,c,u,d,h,f=6)=>{let p=new Be(new Bt(a,l),new Nt({color:new Ue(c).multiplyScalar(u)}));p.position.set(Math.cos(d)*f,h,Math.sin(d)*f),p.lookAt(0,h*.4,0),e.add(p)},n=-Math.PI/2-.4;for(let[a,l]of[[-.42,.7],[0,.7],[.42,.7],[-.42,2.3],[0,2.3],[.42,2.3]])t(2,1.1,16767398,3.2,n+a,l);t(1.4,2.6,5809860,3,212*Math.PI/180,.4),t(3,1.2,16757354,1.5,Math.PI*.62,5,4),t(7,.7,3823734,.9,Math.PI*.95,2.2);let s=new Be(new Bn(6,24),new Nt({color:1839883}));s.rotation.x=-Math.PI/2,s.position.y=-1.2,e.add(s);let r=new So(i),o=r.fromScene(e,.03).texture;return r.dispose(),o}function ph(i,e=new Set){i.updateMatrixWorld(!0);let t=i.matrixWorld.clone().invert(),n=new Map,s=[];(function r(o){if(!e.has(o)){if(o.isMesh){let a=Du(o.geometry);a.applyMatrix4(new Rt().multiplyMatrices(t,o.matrixWorld)),n.has(o.material)||n.set(o.material,[]),n.get(o.material).push(a),s.push(o)}o.children.forEach(r)}})(i),s.forEach(r=>{r.removeFromParent(),r.geometry.dispose()}),n.forEach((r,o)=>i.add(new Be(Xs(r),o)))}function Nb(i,e,t){let n=new Vt,s=Bu(e),r=ie=>new Ve({map:s.map,bumpMap:s.surf,roughnessMap:s.surf,bumpScale:.3,envMap:t,envMapIntensity:1.5,...ie}),o=r({color:5858156,roughness:.85,metalness:.9}),a=r({color:4871261,roughness:.75,metalness:.85}),l=r({color:1908771,roughness:.95,metalness:.65}),c=new Ve({color:723724,roughness:.92,metalness:0}),u=r({color:9409689,roughness:.62,metalness:1,bumpScale:.2}),d=r({color:8094346,roughness:.7,metalness:.95}),h=(ie,ue,le,Ce,Mt,Xe)=>{let nt=new Be(ue,le);return nt.position.set(Ce,Mt,Xe),ie.add(nt),nt},f=(ie,ue,le,Ce,Mt=n)=>{let Xe=ie.distanceTo(ue),nt=h(Mt,new mt(le,le,Xe,12),Ce,(ie.x+ue.x)/2,(ie.y+ue.y)/2,(ie.z+ue.z)/2);return nt.quaternion.setFromUnitVectors(new C(0,1,0),ue.clone().sub(ie).normalize()),nt},p=.62;h(n,new mt(.16,.18,.035,32),l,0,p,0),h(n,new mt(.19,.19,.012,32),u,0,p-.022,0),h(n,new mt(.028,.028,.32,16),u,0,p-.18,0),h(n,new mt(.05,.05,.06,16),l,0,p-.3,0);let _=h(n,new pt(.1,.012,.012),u,.06,p-.3,0);h(_,new mt(.012,.012,.03,10),c,.05,.015,0);for(let ie=0;ie<3;ie++){let ue=ie/3*Math.PI*2+.5,le=new C(Math.cos(ue)*.04,p-.3,Math.sin(ue)*.04),Ce=new C(Math.cos(ue)*.22,.2,Math.sin(ue)*.22),Mt=new C(Math.cos(ue)*.4,.02,Math.sin(ue)*.4);f(le,Ce,.016,l),f(Ce,Mt,.011,u),h(n,new mt(.02,.02,.03,12),u,Ce.x,Ce.y,Ce.z),h(n,new Xn(.024,12,8),c,Mt.x,.02,Mt.z),f(new C(0,p-.42,0),le.clone().lerp(Ce,.55),.006,u)}let m=new Vt;m.position.y=p+.015,n.add(m);let g=.34,M=.62,T=.44,S=h(m,new wi(T,g*.72,M,4,.035),o,0,g*.36,0);h(m,new wi(T-.03,g*.32,M-.05,4,.04),a,0,g*.84,-.01),h(m,new pt(T+.006,.012,M+.006),u,0,g*.72,0);for(let ie of[-1,1])h(m,new pt(.008,g*.6,.012),u,ie*(T/2+.002),g*.37,M/2-.03);let E=h(m,new nn(.09,.012,10,24,Math.PI),l,0,g+0,-.06);E.rotation.y=Math.PI/2;for(let ie of[-.15,.03])h(m,new mt(.018,.022,.02,12),u,0,g,ie);for(let ie of[-1,1]){h(m,new pt(.01,.13,.26),l,ie*(T/2+.002),g*.38,-.08);for(let ue=0;ue<8;ue++)h(m,new pt(.014,.006,.24),u,ie*(T/2+.004),g*.38-.052+ue*.015,-.08)}for(let[ie,ue]of[[.13,.03],[.2,.022]]){let le=h(m,new mt(ue,ue,.03,24),l,-T/2-.016,g*.42,ie);le.rotation.z=Math.PI/2;let Ce=h(m,new mt(ue*.55,ue*.55,.034,16),u,-T/2-.018,g*.42,ie);Ce.rotation.z=Math.PI/2}let b=h(m,new mt(.004,.006,.04,8),u,-T/2-.02,g*.2,.17);b.rotation.z=Math.PI/2+.4;let x=h(m,new Bt(.16,.045),new Ve({map:Ob(),color:12102026,roughness:.42,metalness:.8}),-T/2-.003,g*.18,-.08);x.rotation.y=-Math.PI/2;let v=g*.55,D=[[0,0],[.09,0],[.09,.02],[.078,.03],[.078,.1],[.082,.1],[.082,.16],[.074,.165],[.074,.23],[.09,.25],[.094,.28],[.07,.28]].map(([ie,ue])=>new se(ie,ue)),R=h(m,new Oi(D,40),l,0,v,M/2-.01);R.rotation.x=Math.PI/2;let L=h(m,new mt(.085,.085,.055,64,1,!0),new Ve({color:1711135,roughness:.5,metalness:.7,map:Fb()}),0,v,M/2+.12);L.rotation.x=Math.PI/2;for(let ie of[.02,.2]){let ue=h(m,new nn(.08,.004,8,40),u,0,v,M/2+ie)}h(m,new Bn(.068,32),new gr({color:791576,roughness:.05,metalness:.2,clearcoat:1,clearcoatRoughness:.05}),0,v,M/2+.262);let U=h(m,new Bn(.05,32),new Nt({color:new Ue(16769716).multiplyScalar(4)}),0,v,M/2+.264),N=h(m,new Bt(.24,.1),new Nt({color:new Ue(16757596).multiplyScalar(.9),transparent:!0,opacity:.5,blending:Ms,depthWrite:!1}),T/2+.006,g*.38,-.08);N.rotation.y=Math.PI/2;let B=[],V=new Ve({color:2759954,roughness:.35,metalness:.2});for(let[ie,ue]of[[.17,.2],[-.2,.22]]){f(new C(-.04,g-.01,ie),new C(-.06,g+.24,ie),.012,u,m),h(m,new mt(.02,.02,.03,12),l,-.04,g+.005,ie);let le=new Vt;le.position.set(-.07,g+.24+ue-.12,ie),m.add(le);let Ce=tx(ue);for(let nt of[.02,-.02]){let gt=h(le,Ce,d,nt,0,0);gt.rotation.y=Math.PI/2}let Mt=h(le,new mt(ue*.74,ue*.74,.03,48),V,0,0,0);Mt.rotation.z=Math.PI/2;let Xe=h(le,new mt(.03,.03,.06,16),l,0,0,0);Xe.rotation.z=Math.PI/2,B.push(le)}let W,H=[[-.07,g+.02,.08],[-.07,g+.02,-.1]];H.forEach(([ie,ue,le])=>{let Ce=h(m,new mt(.022,.022,.04,16),u,ie,ue,le);Ce.rotation.z=Math.PI/2}),[[.17,.2,0],[-.2,.22,1]].forEach(([ie,ue,le])=>{let Ce=g+.24+ue-.12,Mt=[new C(0,Ce-ue*.74,ie+(le?.04:-.04)),new C(0,(Ce+H[le][1])/2,(ie+H[le][2])/2),new C(0,H[le][1]+.022,H[le][2])],Xe=h(m,new ys(new Fi(Mt),16,.004,4),V,-.07,0,0);Xe.scale.x=2.5,le||(W=h(m,new ys(new Fi(Mt),40,.0052,6),new Ve({roughness:.35,metalness:.1}),-.07,0,0),W.scale.x=2.7,W.visible=!1)});let $=new ys(new Fi([new C(.12,p+.08,-.32),new C(.18,p-.05,-.42),new C(.22,.04,-.55),new C(.5,.012,-.8),new C(1.1,.012,-.9)]),48,.009,6);h(n,$,c,0,0,0);let k=-M/2-.004;h(m,new wi(.32,.18,.016,2,.006),u,0,.17,k+.004),h(m,new pt(.3,.16,.01),new Ve({color:460810,roughness:.25,metalness:.3}),0,.17,k-.002);let K=[16726832,15901498,3461208].map((ie,ue)=>(h(m,new nn(.017,.004,8,20),u,-.09+ue*.05,.215,k-.008),h(m,new Xn(.013,16,10),new Nt({color:ie}),-.09+ue*.05,.215,k-.008))),pe=[];for(let ie=0;ie<7;ie++){let ue=ie<4?3461208:ie<6?15901498:16726832,le=h(m,new pt(.026,.014,.006),new Nt({color:ue}),-.105+ie*.035,.13,k-.008);le.userData.on=ue,pe.push(le)}B.forEach(ie=>ph(ie)),ph(m,new Set([...B,...K,...pe,U,N,W])),ph(n,new Set([m])),n.traverse(ie=>{ie.isMesh&&ie!==U&&ie!==N&&(ie.castShadow=!0,ie.receiveShadow=!0)}),n.position.copy(i),n.scale.setScalar(1.15);let we=1.7,He=[[.5,.5,.46,.5]];for(let ie=0;ie<3;ie++){let ue=ie/3*Math.PI*2+.5;He.push([.5+Math.cos(ue)*.4/we,.5+Math.sin(ue)*.4/we,.075,.95],[.5+Math.cos(ue)*.4/we,.5+Math.sin(ue)*.4/we,.03,.9])}let j=new Be(new Bt(we,we),new Nt({map:Ya(He),transparent:!0,depthWrite:!1}));j.rotation.x=-Math.PI/2,j.position.y=.005,j.renderOrder=-1,n.add(j);let ge=(p+.015+g*.55)*1.15;return{group:n,head:m,glass:U,reels:B,leds:K,levels:pe,lensY:ge,leader:W,steel:s}}var Wf=new C,Hf=new C;function Ub(i,e,t){let{group:n,head:s,glass:r,lensY:o}=i;e.target=Hf.set(0,0,0),e.corners.forEach(f=>Hf.add(f)),Hf.multiplyScalar(.25);let a=e.target.x-n.position.x,l=e.target.z-n.position.z,c=Math.atan2(a,l),u=-Math.atan2(e.target.y-(n.position.y+o),Math.hypot(a,l)),d=1-Math.exp(-t/.12),h=Math.atan2(Math.sin(c-n.rotation.y),Math.cos(c-n.rotation.y));return n.rotation.y+=h*d,s.rotation.x+=(u-s.rotation.x)*d,n.updateMatrixWorld(!0),r.getWorldPosition(Wf),Math.abs(h)>.002||Math.abs(u-s.rotation.x)>.002}function Fb(){let i=Yt(256,32,(e,t,n)=>{e.fillStyle="#9a9a9a",e.fillRect(0,0,t,n);for(let s=0;s<t;s+=4)e.fillStyle="#3a3a3a",e.fillRect(s,0,2,n);e.fillStyle="#d0d0d0",e.fillRect(0,0,t,3),e.fillRect(0,n-3,t,3)});return i.wrapS=Mi,i.repeat.set(4,1),i}function Ob(){return Yt(256,72,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#e9cf8f"),n.addColorStop(1,"#a8823f"),i.fillStyle=n,i.fillRect(0,0,e,t),i.strokeStyle="#5a4318",i.lineWidth=3,i.strokeRect(5,5,e-10,t-10),i.fillStyle="#2a1c08",i.font='700 34px "Big Shoulders", "Arial Narrow", sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText("LUMEN 16",e/2,t/2+2)})}function tx(i,e=.3){let t=new ks;t.absarc(0,0,i,0,Math.PI*2,!1);for(let s=0;s<5;s++){let r=s/5*Math.PI*2+.18,o=r+Math.PI*2/5-.36,a=new fr;a.absarc(0,0,i*.86,r,o,!1),a.absarc(0,0,i*e,o,r,!0),t.holes.push(a)}let n=new mr(t,{depth:.006,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:1,curveSegments:40});return n.translate(0,0,-.003),n}function Bb(i,[e,t],n,s){let r=new Vt,o=Qg,a=.042,l=k=>new Ve({map:n.map,roughnessMap:n.surf,envMap:s,envMapIntensity:1.5,...k}),c=l({color:11844288,roughness:.62,metalness:.68}),u=l({color:11120050,roughness:.5,metalness:1}),d=new Ve({color:new Ue(i).multiplyScalar(.8),roughness:.3,metalness:.25,envMap:s,envMapIntensity:1.2,emissive:i,emissiveIntensity:.07}),h=new Ve({color:7030054,roughness:.36,metalness:.2,envMap:s,side:In}),f=new Ve({color:526602,roughness:.8}),p=(k,K,pe,we,He,j=!1)=>{let ge=new Be(k,K);return ge.position.set(pe,we,He),j&&(ge.rotation.x=Math.PI/2),r.add(ge),ge},_=[],m=13,g=o*.3,M=o*.8;for(let k=0;k<=m*2;k++)_.push(new se(g+(M-g)*k/(m*2),a-.009-k%2*.0022));let T=_.map(k=>new se(k.x,-k.y)).reverse();p(new Oi([...T,..._,T[0]],56),h,0,0,0,!0);let S=tx(o,.64);for(let k of[-1,1]){p(S,c,0,0,k*a),p(new nn(o,.0078,10,72),d,0,0,k*a),p(new mt(o*.645,o*.665,.006,56),u,0,0,k*(a+.006),!0);for(let K=0;K<5;K++){let pe=K/5*Math.PI*2;p(new Xn(.0058,10,6),u,Math.cos(pe)*o*.9,Math.sin(pe)*o*.9,k*(a+.004))}p(new nn(.0165,.0042,8,28),u,0,0,k*(a+.0105)),p(new Bn(.0155,24),f,0,0,k*(a+.0112)).rotation.y=k<0?Math.PI:0}let E=document.createElement("canvas");E.width=E.height=256;let b=E.getContext("2d"),x=new li(E);x.colorSpace=Ft,x.anisotropy=8;let v=()=>{b.fillStyle=i,b.fillRect(0,0,256,256),b.fillStyle="#0d1116",b.beginPath(),b.arc(128,128,119,0,Math.PI*2),b.fill(),b.strokeStyle=i,b.globalAlpha=.5,b.lineWidth=2,b.beginPath(),b.arc(128,128,107,0,Math.PI*2),b.stroke(),b.globalAlpha=1,b.textAlign="center",b.fillStyle="#ede6d8",b.font='800 72px "Big Shoulders", "Arial Narrow", sans-serif',b.fillText(e,128,99,176),b.fillStyle=i,b.font='600 29px "Plex", sans-serif',t.split(" ").slice(0,2).forEach((k,K)=>b.fillText(k,128,177+K*29,124)),x.needsUpdate=!0};v(),document.fonts?.ready.then(v);let D=new Ve({map:x,roughness:.55,metalness:.1,emissive:16777215,emissiveMap:x,emissiveIntensity:.16});for(let k of[-1,1])p(new Bn(o*.63,56),D,0,0,k*(a+.0094)).rotation.y=k<0?Math.PI:0;ph(r);let R=new Fi([[-.02,-.146],[.05,-.155],[.12,-.166],[.19,-.172],[.235,-.15],[.225,-.118],[.2,-.122]].map(([k,K])=>new C(k,K,0))),L=40,U=.056,N=[],B=[],V=[];R.getSpacedPoints(L).forEach((k,K)=>{N.push(k.x,k.y,-U/2,k.x,k.y,U/2),B.push(K/2,0,K/2,1),K<L&&V.push(K*2,K*2+1,K*2+2,K*2+1,K*2+3,K*2+2)});let W=new Dt;W.setAttribute("position",new et(N,3)),W.setAttribute("uv",new et(B,2)),W.setIndex(V),W.computeVertexNormals();let H=Yt(32,128,k=>{k.fillStyle="#fff",k.fillRect(0,0,32,128),k.fillStyle="#000",k.fillRect(9,8,14,14),k.fillRect(9,106,14,14)});H.wrapS=Mi;let $=new Be(W,new Ve({color:5913120,roughness:.3,metalness:.2,envMap:s,side:In,alphaMap:H,alphaTest:.5}));return r.add($),r.traverse(k=>{k.isMesh&&(k.castShadow=!0,k.receiveShadow=!0)}),r.userData.tail=$,r}function Lo(i){return i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2}function kb(i){return i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2}function zb(i,e,t,n){i.fillStyle="#0a0e13",i.fillRect(0,0,e,t);let s=10;for(;s<t-10;){let r=n(),o=n()<.25;if(i.fillStyle=o?"rgba(242,163,58,0.11)":"rgba(150,175,200,0.075)",r<.25)i.fillRect(14,s,e*(.35+n()*.4),14),s+=26;else if(r<.55){for(let a=0;a<3;a++)i.fillRect(14,s+a*9,e*(.5+n()*.4),4);s+=34}else if(r<.8){let a=(e-40)/3;for(let l=0;l<3;l++)i.fillRect(14+l*(a+6),s,a,46);s+=58}else i.fillRect(14,s,e-28,70),s+=82}}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
