var k0=0,Vd=1,z0=2;var wr=1,G0=2,Eo=3,as=0,mn=1,Un=2,Gi=0,Ro=1,Es=2,Hd=3,Wd=4,Yc=5;var Rs=100,V0=101,H0=102,W0=103,X0=104,$c=200,Co=201,q0=202,Y0=203,Xd=204,qd=205,$0=206,Z0=207,J0=208,K0=209,j0=210,Q0=211,em=212,tm=213,nm=214,pc=0,mc=1,gc=2,oo=3,xc=4,_c=5,vc=6,yc=7,Yd=0,im=1,sm=2,ls=0,$d=1,Zd=2,Jd=3,Ba=4,Kd=5,jd=6,Qd=7;var ef=300,Cs=301,Js=302,ka=303,za=304,wi=1e3,ns=1001,Mc=1002,nn=1003,Zc=1004;var tf=1005;var $n=1006,rm=1007;var Tr=1008;var ni=1009,nf=1010,sf=1011,Po=1012,Jc=1013,Vi=1014,Jn=1015,Fn=1016,Kc=1017,jc=1018,Ar=1020,rf=35902,of=35899,af=1021,lf=1022,Hi=1023,is=1026,cs=1027,Qc=1028,eu=1029,Ks=1030,tu=1031;var nu=1033,Ga=33776,Va=33777,Ha=33778,Wa=33779,iu=35840,su=35841,ru=35842,ou=35843,au=36196,lu=37492,cu=37496,uu=37488,hu=37489,Xa=37490,du=37491,fu=37808,pu=37809,mu=37810,gu=37811,xu=37812,_u=37813,vu=37814,yu=37815,Mu=37816,Su=37817,bu=37818,wu=37819,Tu=37820,Au=37821,Eu=36492,Ru=36494,Cu=36495,Pu=36283,Iu=36284,qa=36285,Lu=36286;var ha=2300,Sc=2301,hc=2302,Cd=2303,Pd=2400,Id=2401,Ld=2402;var om=3200;var Du=0,am=1,Wi="",Ft="srgb",da="srgb-linear",fa="linear",Ot="srgb";var dc=7680;var lm=519,cm=512,um=513,hm=514,cf=515,dm=516,fm=517,uf=518,hf=519,df=35044;var ff="300 es",Si=2e3,ao=2001;function u_(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var h_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(h_.Float16Array=Float16Array);function d_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function lo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pm(){let i=lo("canvas");return i.style.display="block",i}var Jp={},co=null;function pa(...i){let e="THREE."+i.shift();co?co("log",e,...i):console.log(e,...i)}function mm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function st(...i){i=mm(i);let e="THREE."+i.shift();if(co)co("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Qe(...i){i=mm(i);let e="THREE."+i.shift();if(co)co("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function bi(...i){let e=i.join(" ");e in Jp||(Jp[e]=!0,st(...i))}function gm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var xm={[pc]:pc,[gc]:vc,[xc]:xc,[oo]:_c,[mc]:mc,[vc]:gc,[yc]:yc,[_c]:oo},ss=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kp=1234567,aa=Math.PI/180,xr=180/Math.PI;function Ps(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[t&63|128]+zn[t>>8&255]+"-"+zn[t>>16&255]+zn[t>>24&255]+zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]).toLowerCase()}function Mt(i,e,t){return Math.max(e,Math.min(t,i))}function pf(i,e){return(i%e+e)%e}function f_(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function p_(i,e,t){return i!==e?(t-i)/(e-i):0}function la(i,e,t){return(1-t)*i+t*e}function m_(i,e,t,n){return la(i,e,1-Math.exp(-t*n))}function g_(i,e=1){return e-Math.abs(pf(i,e*2)-e)}function x_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function __(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function v_(i,e){return i+Math.floor(Math.random()*(e-i+1))}function y_(i,e){return i+Math.random()*(e-i)}function M_(i){return i*(.5-Math.random())}function S_(i){i!==void 0&&(Kp=i);let e=Kp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function b_(i){return i*aa}function w_(i){return i*xr}function T_(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function A_(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ya(i){return Math.pow(2,Math.floor(Math.log2(i)))}function E_(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),h=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*d,l*h,a*c);break;case"YZY":i.set(l*h,a*u,l*d,a*c);break;case"ZXZ":i.set(l*d,l*h,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*u,a*c);break;default:st("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function gf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var pt={DEG2RAD:aa,RAD2DEG:xr,generateUUID:Ps,clamp:Mt,euclideanModulo:pf,mapLinear:f_,inverseLerp:p_,lerp:la,damp:m_,pingpong:g_,smoothstep:x_,smootherstep:__,randInt:v_,randFloat:y_,randFloatSpread:M_,seededRandom:S_,degToRad:b_,radToDeg:w_,isPowerOfTwo:T_,ceilPowerOfTwo:A_,floorPowerOfTwo:Ya,setQuaternionFromProperEuler:E_,normalize:gf,denormalize:mf},oe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(d!==_||l!==h||c!==f||u!==p){let m=l*h+c*f+u*p+d*_;m<0&&(h=-h,f=-f,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let M=Math.acos(m),T=Math.sin(M);g=Math.sin(g*M)/T,a=Math.sin(a*M)/T,l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+_*a}else{l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+_*a;let M=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=M,c*=M,u*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[o],h=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+u*d+l*f-c*h,e[t+1]=l*p+u*h+c*d-a*f,e[t+2]=c*p+u*f+a*h-l*d,e[t+3]=u*p-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),d=a(r/2),h=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:st("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return id.copy(this).projectOnVector(e),this.sub(id)}reflect(e){return this.sub(id.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},id=new P,jp=new sn,at=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],_=s[0],m=s[3],g=s[6],M=s[1],T=s[4],S=s[7],C=s[2],b=s[5],x=s[8];return r[0]=o*_+a*M+l*C,r[3]=o*m+a*T+l*b,r[6]=o*g+a*S+l*x,r[1]=c*_+u*M+d*C,r[4]=c*m+u*T+d*b,r[7]=c*g+u*S+d*x,r[2]=h*_+f*M+p*C,r[5]=h*m+f*T+p*b,r[8]=h*g+f*S+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,p=t*d+n*h+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=d*_,e[1]=(s*c-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=h*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return bi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sd.makeScale(e,t)),this}rotate(e){return bi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sd.makeRotation(-e)),this}translate(e,t){return bi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sd=new at,Qp=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),e0=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function R_(){let i={enabled:!0,workingColorSpace:da,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ot&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ot&&(s.r=ro(s.r),s.g=ro(s.g),s.b=ro(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wi?fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[da]:{primaries:e,whitePoint:n,transfer:fa,toXYZ:Qp,fromXYZ:e0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:Ot,toXYZ:Qp,fromXYZ:e0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var Rt=R_();function bs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ro(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zr,bc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zr===void 0&&(zr=lo("canvas")),zr.width=e.width,zr.height=e.height;let s=zr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=zr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=lo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bs(t[n]/255)*255):t[n]=bs(t[n]);return{data:t,width:e.width,height:e.height}}else return st("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},C_=0,uo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:C_++}),this.uuid=Ps(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(rd(s[o].image)):r.push(rd(s[o]))}else r=rd(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function rd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(st("Texture: Unable to serialize Texture."),{})}var P_=0,od=new P,En=class i extends ss{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ns,s=ns,r=$n,o=Tr,a=Hi,l=ni,c=i.DEFAULT_ANISOTROPY,u=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:P_++}),this.uuid=Ps(),this.name="",this.source=new uo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(od).x}get height(){return this.source.getSize(od).y}get depth(){return this.source.getSize(od).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){st(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){st(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ef)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wi:e.x=e.x-Math.floor(e.x);break;case ns:e.x=e.x<0?0:1;break;case Mc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wi:e.y=e.y-Math.floor(e.y);break;case ns:e.y=e.y<0?0:1;break;case Mc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=ef;En.DEFAULT_ANISOTROPY=1;var Gt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Mt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,S=(f+1)/2,C=(g+1)/2,b=(u+h)/4,x=(d+_)/4,y=(p+m)/4;return T>S&&T>C?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=x/n):S>C?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=y/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=x/r,s=y/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(d-_)/M,this.z=(h-u)/M,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wc=class extends ss{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Gt(0,0,e,t),this.scissorTest=!1,this.viewport=new Gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new En({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new uo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends wc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ma=class extends En{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tc=class extends En{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Et=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,u,d,h,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,d,h,f,p,_,m)}set(e,t,n,s,r,o,a,l,c,u,d,h,f,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Gr.setFromMatrixColumn(e,0).length(),r=1/Gr.setFromMatrixColumn(e,1).length(),o=1/Gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,f=o*d,p=a*u,_=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=h-_*c,t[9]=-a*l,t[2]=_-h*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,p=c*u,_=c*d;t[0]=h+_*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=_+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,p=c*u,_=c*d;t[0]=h-_*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,p=a*u,_=a*d;t[0]=l*u,t[4]=p*c-f,t[8]=h*c+_,t[1]=l*d,t[5]=_*c+h,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=_-h*d,t[8]=p*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+p,t[10]=h-_*d}else if(e.order==="XZY"){let h=o*l,f=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+_,t[5]=o*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(I_,e,L_)}lookAt(e,t,n){let s=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),ks.crossVectors(n,oi),ks.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),ks.crossVectors(n,oi)),ks.normalize(),Ll.crossVectors(oi,ks),s[0]=ks.x,s[4]=Ll.x,s[8]=oi.x,s[1]=ks.y,s[5]=Ll.y,s[9]=oi.y,s[2]=ks.z,s[6]=Ll.z,s[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],_=n[6],m=n[10],g=n[14],M=n[3],T=n[7],S=n[11],C=n[15],b=s[0],x=s[4],y=s[8],L=s[12],R=s[1],U=s[5],F=s[9],D=s[13],B=s[2],V=s[6],W=s[10],H=s[14],Z=s[3],k=s[7],K=s[11],fe=s[15];return r[0]=o*b+a*R+l*B+c*Z,r[4]=o*x+a*U+l*V+c*k,r[8]=o*y+a*F+l*W+c*K,r[12]=o*L+a*D+l*H+c*fe,r[1]=u*b+d*R+h*B+f*Z,r[5]=u*x+d*U+h*V+f*k,r[9]=u*y+d*F+h*W+f*K,r[13]=u*L+d*D+h*H+f*fe,r[2]=p*b+_*R+m*B+g*Z,r[6]=p*x+_*U+m*V+g*k,r[10]=p*y+_*F+m*W+g*K,r[14]=p*L+_*D+m*H+g*fe,r[3]=M*b+T*R+S*B+C*Z,r[7]=M*x+T*U+S*V+C*k,r[11]=M*y+T*F+S*W+C*K,r[15]=M*L+T*D+S*H+C*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],_=e[7],m=e[11],g=e[15],M=l*f-c*h,T=a*f-c*d,S=a*h-l*d,C=o*f-c*u,b=o*h-l*u,x=o*d-a*u;return t*(_*M-m*T+g*S)-n*(p*M-m*C+g*b)+s*(p*T-_*C+g*x)-r*(p*S-_*b+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],_=e[13],m=e[14],g=e[15],M=t*a-n*o,T=t*l-s*o,S=t*c-r*o,C=n*l-s*a,b=n*c-r*a,x=s*c-r*l,y=u*_-d*p,L=u*m-h*p,R=u*g-f*p,U=d*m-h*_,F=d*g-f*_,D=h*g-f*m,B=M*D-T*F+S*U+C*R-b*L+x*y;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/B;return e[0]=(a*D-l*F+c*U)*V,e[1]=(s*F-n*D-r*U)*V,e[2]=(_*x-m*b+g*C)*V,e[3]=(h*b-d*x-f*C)*V,e[4]=(l*R-o*D-c*L)*V,e[5]=(t*D-s*R+r*L)*V,e[6]=(m*S-p*x-g*T)*V,e[7]=(u*x-h*S+f*T)*V,e[8]=(o*F-a*R+c*y)*V,e[9]=(n*R-t*F-r*y)*V,e[10]=(p*b-_*S+g*M)*V,e[11]=(d*S-u*b-f*M)*V,e[12]=(a*L-o*U-l*y)*V,e[13]=(t*U-n*L+s*y)*V,e[14]=(_*T-p*C-m*M)*V,e[15]=(u*C-d*T+h*M)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,p=r*d,_=o*u,m=o*d,g=a*d,M=l*c,T=l*u,S=l*d,C=n.x,b=n.y,x=n.z;return s[0]=(1-(_+g))*C,s[1]=(f+S)*C,s[2]=(p-T)*C,s[3]=0,s[4]=(f-S)*b,s[5]=(1-(h+g))*b,s[6]=(m+M)*b,s[7]=0,s[8]=(p+T)*x,s[9]=(m-M)*x,s[10]=(1-(h+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Gr.set(s[0],s[1],s[2]).length(),a=Gr.set(s[4],s[5],s[6]).length(),l=Gr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ui.copy(this);let c=1/o,u=1/a,d=1/l;return Ui.elements[0]*=c,Ui.elements[1]*=c,Ui.elements[2]*=c,Ui.elements[4]*=u,Ui.elements[5]*=u,Ui.elements[6]*=u,Ui.elements[8]*=d,Ui.elements[9]*=d,Ui.elements[10]*=d,t.setFromRotationMatrix(Ui),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Si,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===Si)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ao)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Si,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===Si)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===ao)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Gr=new P,Ui=new Et,I_=new P(0,0,0),L_=new P(1,1,1),ks=new P,Ll=new P,oi=new P,t0=new Et,n0=new sn,ti=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Mt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:st("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return t0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(t0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return n0.setFromEuler(this),this.setFromQuaternion(n0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var ho=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},D_=0,i0=new P,Vr=new sn,_s=new Et,Dl=new P,Ko=new P,N_=new P,U_=new sn,s0=new P(1,0,0),r0=new P(0,1,0),o0=new P(0,0,1),a0={type:"added"},F_={type:"removed"},Hr={type:"childadded",child:null},ad={type:"childremoved",child:null},ld=!0,cd=!0,Vt=class i extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:D_++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new ti,n=new sn,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new at}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=ld,this.matrixWorldAutoUpdate=cd,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vr.setFromAxisAngle(e,t),this.quaternion.multiply(Vr),this}rotateOnWorldAxis(e,t){return Vr.setFromAxisAngle(e,t),this.quaternion.premultiply(Vr),this}rotateX(e){return this.rotateOnAxis(s0,e)}rotateY(e){return this.rotateOnAxis(r0,e)}rotateZ(e){return this.rotateOnAxis(o0,e)}translateOnAxis(e,t){return i0.copy(e).applyQuaternion(this.quaternion),this.position.add(i0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(s0,e)}translateY(e){return this.translateOnAxis(r0,e)}translateZ(e){return this.translateOnAxis(o0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_s.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Dl.copy(e):Dl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_s.lookAt(Ko,Dl,this.up):_s.lookAt(Dl,Ko,this.up),this.quaternion.setFromRotationMatrix(_s),s&&(_s.extractRotation(s.matrixWorld),Vr.setFromRotationMatrix(_s),this.quaternion.premultiply(Vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(a0),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(F_),ad.child=e,this.dispatchEvent(ad),ad.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_s.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_s.multiply(e.parent.matrixWorld)),e.applyMatrix4(_s),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(a0),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,e,N_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,U_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ld}static set DEFAULT_MATRIX_AUTO_UPDATE(e){bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ld=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cd=e}};Vt.DEFAULT_UP=new P(0,1,0);var Nn=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},O_={type:"move"},fo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(O_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_m={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},hr={h:0,s:0,l:0};function ud(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Rt.workingColorSpace){if(e=pf(e,1),t=Mt(t,0,1),n=Mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ud(o,r,e+1/3),this.g=ud(o,r,e),this.b=ud(o,r,e-1/3)}return Rt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&st("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:st("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);st("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=_m[e.toLowerCase()];return n!==void 0?this.setHex(n,t):st("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bs(e.r),this.g=bs(e.g),this.b=bs(e.b),this}copyLinearToSRGB(e){return this.r=ro(e.r),this.g=ro(e.g),this.b=ro(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return Rt.workingToColorSpace(Gn.copy(this),e),Math.round(Mt(Gn.r*255,0,255))*65536+Math.round(Mt(Gn.g*255,0,255))*256+Math.round(Mt(Gn.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.workingToColorSpace(Gn.copy(this),t);let n=Gn.r,s=Gn.g,r=Gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Rt.workingColorSpace){return Rt.workingToColorSpace(Gn.copy(this),t),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=Ft){Rt.workingToColorSpace(Gn.copy(this),e);let t=Gn.r,n=Gn.g,s=Gn.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(hr),Fi.s===0&&(Fi.h=hr.h),hr.s===0&&(hr.h=Fi.h);let n=la(Fi.h,hr.h,t),s=la(Fi.s,hr.s,t),r=la(Fi.l,hr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new Ne;Ne.NAMES=_m;var ga=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ne(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Hs=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Oi=new P,vs=new P,hd=new P,ys=new P,Wr=new P,Xr=new P,l0=new P,dd=new P,fd=new P,pd=new P,md=new Gt,gd=new Gt,xd=new Gt,po=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Oi.subVectors(e,t),s.cross(Oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Oi.subVectors(s,t),vs.subVectors(n,t),hd.subVectors(e,t);let o=Oi.dot(Oi),a=Oi.dot(vs),l=Oi.dot(hd),c=vs.dot(vs),u=vs.dot(hd),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ys)===null?!1:ys.x>=0&&ys.y>=0&&ys.x+ys.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ys)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ys.x),l.addScaledVector(o,ys.y),l.addScaledVector(a,ys.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return md.setScalar(0),gd.setScalar(0),xd.setScalar(0),md.fromBufferAttribute(e,t),gd.fromBufferAttribute(e,n),xd.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(md,r.x),o.addScaledVector(gd,r.y),o.addScaledVector(xd,r.z),o}static isFrontFacing(e,t,n,s){return Oi.subVectors(n,t),vs.subVectors(e,t),Oi.cross(vs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oi.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),Oi.cross(vs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Wr.subVectors(s,n),Xr.subVectors(r,n),dd.subVectors(e,n);let l=Wr.dot(dd),c=Xr.dot(dd);if(l<=0&&c<=0)return t.copy(n);fd.subVectors(e,s);let u=Wr.dot(fd),d=Xr.dot(fd);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Wr,o);pd.subVectors(e,r);let f=Wr.dot(pd),p=Xr.dot(pd);if(p>=0&&f<=p)return t.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Xr,a);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return l0.subVectors(r,s),a=(d-u)/(d-u+(f-p)),t.copy(s).addScaledVector(l0,a);let g=1/(m+_+h);return o=_*g,a=h*g,t.copy(n).addScaledVector(Wr,o).addScaledVector(Xr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ti=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Bi):Bi.fromBufferAttribute(r,o),Bi.applyMatrix4(e.matrixWorld),this.expandByPoint(Bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nl.copy(n.boundingBox)),Nl.applyMatrix4(e.matrixWorld),this.union(Nl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Bi),Bi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(jo),Ul.subVectors(this.max,jo),qr.subVectors(e.a,jo),Yr.subVectors(e.b,jo),$r.subVectors(e.c,jo),!_d(B_,qr,Yr,$r,Ul)))return!1;zs.subVectors(Yr,qr),Gs.subVectors($r,Yr),dr.subVectors(qr,$r);let t=[0,-zs.z,zs.y,0,-Gs.z,Gs.y,0,-dr.z,dr.y,zs.z,0,-zs.x,Gs.z,0,-Gs.x,dr.z,0,-dr.x,-zs.y,zs.x,0,-Gs.y,Gs.x,0,-dr.y,dr.x,0];return _d(t,qr,Yr,$r,Ul)?(Fl.crossVectors(zs,Gs),t=[Fl.x,Fl.y,Fl.z],_d(t,qr,Yr,$r,Ul)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ms),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ms=[new P,new P,new P,new P,new P,new P,new P,new P],Bi=new P,Nl=new Ti,qr=new P,Yr=new P,$r=new P,zs=new P,Gs=new P,dr=new P,jo=new P,Ul=new P,Fl=new P,fr=new P,B_=[1,0,0,0,1,0,0,0,1];function _d(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fr.fromArray(i,r);let a=s.x*Math.abs(fr.x)+s.y*Math.abs(fr.y)+s.z*Math.abs(fr.z),l=e.dot(fr),c=t.dot(fr),u=n.dot(fr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var fn=new P,Ol=new oe,k_=0,pn=class extends ss{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:k_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=df,this.updateRanges=[],this.gpuType=Jn,this.version=0,this._normalizationScale=e!==void 0?Nu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ol.fromBufferAttribute(this,t),Ol.applyMatrix3(e),this.setXY(t,Ol.x,Ol.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gf(e,this.array)}};var mo=class extends pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var go=class extends pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends pn{constructor(e,t,n){super(new Float32Array(e),t,n)}},z_=new Ti,Qo=new P,vd=new P,ws=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):z_.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qo.subVectors(e,this.center);let t=Qo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Qo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qo.copy(e.center).add(vd)),this.expandByPoint(Qo.copy(e.center).sub(vd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},G_=0,Mi=new Et,yd=new Vt,Zr=new P,ai=new Ti,ea=new Ti,es=new P,Bl=new P,kl=new P,Lt=class i extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:G_++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(u_(e)?go:mo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,t,n){return Mi.makeTranslation(e,t,n),this.applyMatrix4(Mi),this}scale(e,t,n){return Mi.makeScale(e,t,n),this.applyMatrix4(Mi),this}lookAt(e){return yd.lookAt(e),yd.updateMatrix(),this.applyMatrix4(yd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zr).negate(),this.translate(Zr.x,Zr.y,Zr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&st("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Bl.addVectors(this.boundingBox.min,ai.min),kl.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Bl),this.boundingBox.expandByPoint(kl)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ws);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ea.setFromBufferAttribute(a),this.morphTargetsRelative?(Bl.addVectors(ai.min,ea.min),kl.addVectors(ai.max,ea.max),ai.expandByPoint(Bl),ai.expandByPoint(kl)):(ai.expandByPoint(ea.min),ai.expandByPoint(ea.max))}ai.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)es.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(es));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)es.fromBufferAttribute(a,c),l&&(Zr.fromBufferAttribute(e,c),es.add(Zr)),s=Math.max(s,n.distanceToSquared(es))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new P,l[L]=new P;let u=new P,d=new P,h=new P,f=new oe,p=new oe,_=new oe,m=new P,g=new P;function M(L,R,U){c[L]=c[R]=c[U]=1,u.fromBufferAttribute(n,L),d.fromBufferAttribute(n,R),h.fromBufferAttribute(n,U),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,R),_.fromBufferAttribute(r,U),d.sub(u),h.sub(u),p.sub(f),_.sub(f);let F=1/(p.x*_.y-_.x*p.y);isFinite(F)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(F),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(F),a[L].add(m),a[R].add(m),a[U].add(m),l[L].add(g),l[R].add(g),l[U].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let L=0,R=T.length;L<R;++L){let U=T[L],F=U.start,D=U.count;for(let B=F,V=Math.min(e.count,F+D);B<V;B+=3)M(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let S=new P,C=new P,b=new P,x=new P;function y(L){b.fromBufferAttribute(s,L),x.copy(b);let R=a[L];S.copy(R),S.sub(b.multiplyScalar(b.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),C.crossVectors(x,R);let F=C.dot(l[L])<0?-1:1;o.setXYZW(L,S.x,S.y,S.z,F)}for(let L=0,R=n.count;L<R;++L)c[L]&&y(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,u=new P,d=new P;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)es.fromBufferAttribute(e,t),es.normalize(),e.setXYZ(t,es.x,es.y,es.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*u;for(let g=0;g<u;g++)h[p++]=c[f++]}return new pn(h,u,d)}if(this.index===null)return st("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},xa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=df,this.updateRanges=[],this.version=0,this.uuid=Ps()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=c0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=c0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function c0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ps()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Yn=new P,xo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Nu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix4(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyNormalMatrix(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.transformDirection(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){pa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new pn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){pa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gf(e,this.data.array)}},Md=new P,V_=new P,H_=new at,li=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Md.subVectors(n,t).cross(V_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Md),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||H_.getNormalMatrix(e),s=this.coplanarPoint(Md).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},W_=0,rs=class extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:W_++}),this.uuid=Ps(),this.name="",this.type="Material",this.blending=Ro,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xd,this.blendDst=qd,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dc,this.stencilZFail=dc,this.stencilZPass=dc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){st(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){st(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new li().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new oe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_o=class extends rs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jr,ta=new P,Kr=new P,jr=new P,Qr=new oe,na=new oe,vm=new Et,zl=new P,ia=new P,Gl=new P,u0=new oe,Sd=new oe,h0=new oe,_a=class extends Vt{constructor(e=new _o){if(super(),this.isSprite=!0,this.type="Sprite",Jr===void 0){Jr=new Lt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xa(t,5);Jr.setIndex([0,1,2,0,2,3]),Jr.setAttribute("position",new xo(n,3,0,!1)),Jr.setAttribute("uv",new xo(n,2,3,!1))}this.geometry=Jr,this.material=e,this.center=new oe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Kr.setFromMatrixScale(this.matrixWorld),vm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),jr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Kr.multiplyScalar(-jr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Vl(zl.set(-.5,-.5,0),jr,o,Kr,s,r),Vl(ia.set(.5,-.5,0),jr,o,Kr,s,r),Vl(Gl.set(.5,.5,0),jr,o,Kr,s,r),u0.set(0,0),Sd.set(1,0),h0.set(1,1);let a=e.ray.intersectTriangle(zl,ia,Gl,!1,ta);if(a===null&&(Vl(ia.set(-.5,.5,0),jr,o,Kr,s,r),Sd.set(0,1),a=e.ray.intersectTriangle(zl,Gl,ia,!1,ta),a===null))return;let l=e.ray.origin.distanceTo(ta);l<e.near||l>e.far||t.push({distance:l,point:ta.clone(),uv:po.getInterpolation(ta,zl,ia,Gl,u0,Sd,h0,new oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Vl(i,e,t,n,s,r){Qr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(na.x=r*Qr.x-s*Qr.y,na.y=s*Qr.x+r*Qr.y):na.copy(Qr),i.copy(e),i.x+=na.x,i.y+=na.y,i.applyMatrix4(vm)}var Ss=new P,bd=new P,Hl=new P,Wl=new P,vo=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ss.copy(this.origin).addScaledVector(this.direction,t),Ss.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){bd.copy(e).add(t).multiplyScalar(.5),Hl.copy(t).sub(e).normalize(),Wl.copy(this.origin).sub(bd);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Hl),a=Wl.dot(this.direction),l=-Wl.dot(Hl),c=Wl.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*l-a,h=o*a-l,p=r*u,d>=0)if(h>=-p)if(h<=p){let _=1/u;d*=_,h*=_,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(bd).addScaledVector(Hl,h),f}intersectSphere(e,t){if(e.radius<0)return null;Ss.subVectors(e.center,this.origin);let n=Ss.dot(this.direction),s=Ss.dot(Ss)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ss)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,p=t.x-o.x,_=t.y-o.y,m=t.z-o.z,g=n.x-o.x,M=n.y-o.y,T=n.z-o.z,S=Math.abs(l),C=Math.abs(c),b=Math.abs(u),x,y,L,R,U,F,D,B,V,W,H,Z;if(S>=C&&S>=b?(L=l,F=d,V=p,Z=g,l>=0?(x=c,y=u,R=h,U=f,D=_,B=m,W=M,H=T):(x=u,y=c,R=f,U=h,D=m,B=_,W=T,H=M)):C>=b?(L=c,F=h,V=_,Z=M,c>=0?(x=u,y=l,R=f,U=d,D=m,B=p,W=T,H=g):(x=l,y=u,R=d,U=f,D=p,B=m,W=g,H=T)):(L=u,F=f,V=m,Z=T,u>=0?(x=l,y=c,R=d,U=h,D=p,B=_,W=g,H=M):(x=c,y=l,R=h,U=d,D=_,B=p,W=M,H=g)),L===0)return null;let k=x/L,K=y/L,fe=1/L,be=R-k*F,He=U-K*F,j=D-k*V,me=B-K*V,se=W-k*Z,he=H-K*Z,ue=se*me-he*j,Ce=be*he-He*se,bt=j*He-me*be;if(s){if(ue<0||Ce<0||bt<0)return null}else if((ue<0||Ce<0||bt<0)&&(ue>0||Ce>0||bt>0))return null;let Xe=ue+Ce+bt;if(Xe===0)return null;let it=fe*(ue*F+Ce*V+bt*Z);return(Xe>0?it<0:it>0)?null:this.at(it/Xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dt=class extends rs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=Yd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},d0=new Et,pr=new vo,Xl=new ws,f0=new P,ql=new P,Yl=new P,$l=new P,p0=new P,m0=new P,g0=new P,Zl=new oe,Jl=new oe,Kl=new oe,wd=new Gt,jl=new Gt,x0=new P,Ql=new P,Oe=class extends Vt{constructor(e=new Lt,t=new Dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){jl.setScalar(0);for(let c=0,u=o.length;c<u;c++){let d=l[c];d!==0&&(wd.fromBufferAttribute(o[c],t),a?jl.addScaledVector(wd,d):jl.addScaledVector(wd.sub(n),d))}n.add(jl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xl.copy(n.boundingSphere),Xl.applyMatrix4(r),pr.copy(e.ray).recast(e.near),!(Xl.containsPoint(pr.origin)===!1&&(pr.intersectSphere(Xl,f0)===null||pr.origin.distanceToSquared(f0)>(e.far-e.near)**2))&&(d0.copy(r).invert(),pr.copy(e.ray).applyMatrix4(d0),!(n.boundingBox!==null&&pr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,pr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],g=o[m.materialIndex],M=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let S=M,C=T;S<C;S+=3){let b=a.getX(S),x=a.getX(S+1),y=a.getX(S+2);s=ec(this,g,e,n,c,u,d,b,x,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let M=a.getX(m),T=a.getX(m+1),S=a.getX(m+2);s=ec(this,o,e,n,c,u,d,M,T,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],g=o[m.materialIndex],M=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=M,C=T;S<C;S+=3){let b=S,x=S+1,y=S+2;s=ec(this,g,e,n,c,u,d,b,x,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let M=m,T=m+1,S=m+2;s=ec(this,o,e,n,c,u,d,M,T,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function X_(i,e,t,n,s,r,o,a){let l;if(e.side===mn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===as,a),l===null)return null;Ql.copy(a),Ql.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ql);return c<t.near||c>t.far?null:{distance:c,point:Ql.clone(),object:i}}function ec(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ql),i.getVertexAttribute("position",l,Yl),i.getVertexAttribute("position",c,$l);let u=X_(i,e,t,n,ql,Yl,$l,x0);if(u){let d=new P;po.getBarycoord(x0,ql,Yl,$l,d),s&&(i.getVertexAttribute("uv",a,Zl),i.getVertexAttribute("uv",l,Jl),i.getVertexAttribute("uv",c,Kl),u.uv=new oe().addScaledVector(Zl,d.x).addScaledVector(Jl,d.y).addScaledVector(Kl,d.z)),r&&(i.getVertexAttribute("uv1",a,Zl),i.getVertexAttribute("uv1",l,Jl),i.getVertexAttribute("uv1",c,Kl),u.uv1=new oe().addScaledVector(Zl,d.x).addScaledVector(Jl,d.y).addScaledVector(Kl,d.z)),o&&(i.getVertexAttribute("normal",a,p0),i.getVertexAttribute("normal",l,m0),i.getVertexAttribute("normal",c,g0),u.normal=new P().addScaledVector(p0,d.x).addScaledVector(m0,d.y).addScaledVector(g0,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new P,materialIndex:0};po.getNormal(ql,Yl,$l,h.normal),u.face=h,u.barycoord=d}return u}var va=class extends En{constructor(e=null,t=1,n=1,s,r,o,a,l,c=nn,u=nn,d,h){super(null,o,a,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ws=class extends pn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},eo=new Et,_0=new Et,tc=[],v0=new Ti,q_=new Et,sa=new Oe,ra=new ws,yo=class extends Oe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ws(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,q_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,eo),v0.copy(e.boundingBox).applyMatrix4(eo),this.boundingBox.union(v0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ws),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,eo),ra.copy(e.boundingSphere).applyMatrix4(eo),this.boundingSphere.union(ra)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(sa.geometry=this.geometry,sa.material=this.material,sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ra.copy(this.boundingSphere),ra.applyMatrix4(n),e.ray.intersectsSphere(ra)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,eo),_0.multiplyMatrices(n,eo),sa.matrixWorld=_0,sa.raycast(e,tc);for(let o=0,a=tc.length;o<a;o++){let l=tc[o];l.instanceId=r,l.object=this,t.push(l)}tc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new va(new Float32Array(s*this.count),s,this.count,Qc,Jn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},mr=new ws,Y_=new oe(.5,.5),nc=new P,Xs=class{constructor(e=new li,t=new li,n=new li,s=new li,r=new li,o=new li){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Si,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],_=r[9],m=r[10],g=r[11],M=r[12],T=r[13],S=r[14],C=r[15];if(s[0].setComponents(c-o,f-u,g-p,C-M).normalize(),s[1].setComponents(c+o,f+u,g+p,C+M).normalize(),s[2].setComponents(c+a,f+d,g+_,C+T).normalize(),s[3].setComponents(c-a,f-d,g-_,C-T).normalize(),n)s[4].setComponents(l,h,m,S).normalize(),s[5].setComponents(c-l,f-h,g-m,C-S).normalize();else if(s[4].setComponents(c-l,f-h,g-m,C-S).normalize(),t===Si)s[5].setComponents(c+l,f+h,g+m,C+S).normalize();else if(t===ao)s[5].setComponents(l,h,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(e){mr.center.set(0,0,0);let t=Y_.distanceTo(e.center);return mr.radius=.7071067811865476+t,mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(nc.x=s.normal.x>0?e.max.x:e.min.x,nc.y=s.normal.y>0?e.max.y:e.min.y,nc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(nc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},y0=new Et,Ac=class i{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];y0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Xs),n[s].setFromProjectionMatrix(y0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Xs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ec=class extends rs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},M0=new Et,Dd=new vo,ic=new ws,sc=new P,ya=class extends Vt{constructor(e=new Lt,t=new Ec){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ic.copy(n.boundingSphere),ic.applyMatrix4(s),ic.radius+=r,e.ray.intersectsSphere(ic)===!1)return;M0.copy(s).invert(),Dd.copy(e.ray).applyMatrix4(M0);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=h,_=f;p<_;p++){let m=c.getX(p);sc.fromBufferAttribute(d,m),S0(sc,m,l,s,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=h,_=f;p<_;p++)sc.fromBufferAttribute(d,p),S0(sc,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function S0(i,e,t,n,s,r,o){let a=Dd.distanceSqToPoint(i);if(a<t){let l=new P;Dd.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ma=class extends En{constructor(e=[],t=Cs,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ci=class extends En{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ts=class extends En{constructor(e,t,n=Vi,s,r,o,a=nn,l=nn,c,u=is,d=1){if(u!==is&&u!==cs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new uo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Sa=class extends Ts{constructor(e,t=Vi,n=Cs,s,r,o=nn,a=nn,l,c=is){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ba=class extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},gt=class i extends Lt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(d,2));function p(_,m,g,M,T,S,C,b,x,y,L){let R=S/x,U=C/y,F=S/2,D=C/2,B=b/2,V=x+1,W=y+1,H=0,Z=0,k=new P;for(let K=0;K<W;K++){let fe=K*U-D;for(let be=0;be<V;be++){let He=be*R-F;k[_]=He*M,k[m]=fe*T,k[g]=B,c.push(k.x,k.y,k.z),k[_]=0,k[m]=0,k[g]=b>0?1:-1,u.push(k.x,k.y,k.z),d.push(be/x),d.push(1-K/y),H+=1}}for(let K=0;K<y;K++)for(let fe=0;fe<x;fe++){let be=h+fe+V*K,He=h+fe+V*(K+1),j=h+(fe+1)+V*(K+1),me=h+(fe+1)+V*K;l.push(be,He,me),l.push(He,j,me),Z+=6}a.addGroup(f,Z,L),f+=Z,h+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Vn=class i extends Lt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new P,u=new oe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(a,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},vt=class i extends Lt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],p=0,_=[],m=n/2,g=0;M(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new et(d,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(f,2));function M(){let S=new P,C=new P,b=0,x=(t-e)/n;for(let y=0;y<=r;y++){let L=[],R=y/r,U=R*(t-e)+e;for(let F=0;F<=s;F++){let D=F/s,B=D*l+a,V=Math.sin(B),W=Math.cos(B);C.x=U*V,C.y=-R*n+m,C.z=U*W,d.push(C.x,C.y,C.z),S.set(V,x,W).normalize(),h.push(S.x,S.y,S.z),f.push(D,1-R),L.push(p++)}_.push(L)}for(let y=0;y<s;y++)for(let L=0;L<r;L++){let R=_[L][y],U=_[L+1][y],F=_[L+1][y+1],D=_[L][y+1];(e>0||L!==0)&&(u.push(R,U,D),b+=3),(t>0||L!==r-1)&&(u.push(U,F,D),b+=3)}c.addGroup(g,b,0),g+=b}function T(S){let C=p,b=new oe,x=new P,y=0,L=S===!0?e:t,R=S===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,m*R,0),h.push(0,R,0),f.push(.5,.5),p++;let U=p;for(let F=0;F<=s;F++){let B=F/s*l+a,V=Math.cos(B),W=Math.sin(B);x.x=L*W,x.y=m*R,x.z=L*V,d.push(x.x,x.y,x.z),h.push(0,R,0),b.x=V*.5+.5,b.y=W*.5*R+.5,f.push(b.x,b.y),p++}for(let F=0;F<s;F++){let D=C+F,B=U+F;S===!0?u.push(B,B+1,D):u.push(B+1,B,D),y+=3}c.addGroup(g,y,S===!0?1:2),g+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){st("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(o-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new oe:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],o=[],a=new P,l=new Et;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Mt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Mt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Mo=class extends ui{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new oe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Rc=class extends Mo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function xf(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,s(o,a,h,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var b0=new P,w0=new P,Td=new xf,Ad=new xf,Ed=new xf,ki=class extends ui{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(w0.subVectors(s[0],s[1]).add(s[0]),c=w0);let d=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(b0.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=b0),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Td.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,_,m),Ad.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,_,m),Ed.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(Td.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Ad.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Ed.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(Td.calc(l),Ad.calc(l),Ed.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function T0(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function $_(i,e){let t=1-i;return t*t*e}function Z_(i,e){return 2*(1-i)*i*e}function J_(i,e){return i*i*e}function ca(i,e,t,n){return $_(i,e)+Z_(i,t)+J_(i,n)}function K_(i,e){let t=1-i;return t*t*t*e}function j_(i,e){let t=1-i;return 3*t*t*i*e}function Q_(i,e){return 3*(1-i)*i*i*e}function ev(i,e){return i*i*i*e}function ua(i,e,t,n,s){return K_(i,e)+j_(i,t)+Q_(i,n)+ev(i,s)}var wa=class extends ui{constructor(e=new oe,t=new oe,n=new oe,s=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new oe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ua(e,s.x,r.x,o.x,a.x),ua(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cc=class extends ui{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ua(e,s.x,r.x,o.x,a.x),ua(e,s.y,r.y,o.y,a.y),ua(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ta=class extends ui{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pc=class extends ui{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends ui{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ca(e,s.x,r.x,o.x),ca(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ea=class extends ui{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ca(e,s.x,r.x,o.x),ca(e,s.y,r.y,o.y),ca(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(T0(a,l.x,c.x,u.x,d.x),T0(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new oe().fromArray(s))}return this}},Ic=Object.freeze({__proto__:null,ArcCurve:Rc,CatmullRomCurve3:ki,CubicBezierCurve:wa,CubicBezierCurve3:Cc,EllipseCurve:Mo,LineCurve:Ta,LineCurve3:Pc,QuadraticBezierCurve:Aa,QuadraticBezierCurve3:Ea,SplineCurve:Ra}),Lc=class extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ic[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ic[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},_r=class extends Lc{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ta(this.currentPoint.clone(),new oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Aa(this.currentPoint.clone(),new oe(e,t),new oe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new wa(this.currentPoint.clone(),new oe(e,t),new oe(n,s),new oe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ra(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Mo(e,t,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},qs=class extends _r{constructor(e){super(e),this.uuid=Ps(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new _r().fromJSON(s))}return this}};function tv(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=ym(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=ov(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let u=a,d=l;for(let h=t;h<s;h+=t){let f=i[h],p=i[h+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>d&&(d=p)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return Ca(r,o,t,a,l,c,0),o}function ym(i,e,t,n,s){let r;if(s===xv(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=A0(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=A0(o/n|0,i[o],i[o+1],r);return r&&So(r,r.next)&&(Ia(r),r=r.next),r}function vr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(So(t,t.next)||tn(t.prev,t,t.next)===0)){if(Ia(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ca(i,e,t,n,s,r,o){if(!i)return;!o&&r&&hv(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?iv(i,n,s,r):nv(i)){e.push(l.i,i.i,c.i),Ia(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=sv(vr(i),e),Ca(i,e,t,n,s,r,2)):o===2&&rv(i,e,t,n,s,r):Ca(vr(i),e,t,n,s,r,1);break}}}function nv(i){let e=i.prev,t=i,n=i.next;if(tn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),d=Math.min(a,l,c),h=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=d&&p.y<=f&&oa(s,a,r,l,o,c,p.x,p.y)&&tn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function iv(i,e,t,n){let s=i.prev,r=i,o=i.next;if(tn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,d=r.y,h=o.y,f=Math.min(a,l,c),p=Math.min(u,d,h),_=Math.max(a,l,c),m=Math.max(u,d,h),g=Nd(f,p,e,t,n),M=Nd(_,m,e,t,n),T=i.prevZ,S=i.nextZ;for(;T&&T.z>=g&&S&&S.z<=M;){if(T.x>=f&&T.x<=_&&T.y>=p&&T.y<=m&&T!==s&&T!==o&&oa(a,u,l,d,c,h,T.x,T.y)&&tn(T.prev,T,T.next)>=0||(T=T.prevZ,S.x>=f&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&oa(a,u,l,d,c,h,S.x,S.y)&&tn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;T&&T.z>=g;){if(T.x>=f&&T.x<=_&&T.y>=p&&T.y<=m&&T!==s&&T!==o&&oa(a,u,l,d,c,h,T.x,T.y)&&tn(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;S&&S.z<=M;){if(S.x>=f&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&oa(a,u,l,d,c,h,S.x,S.y)&&tn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function sv(i,e){let t=i;do{let n=t.prev,s=t.next.next;!So(n,s)&&Sm(n,t,t.next,s)&&Pa(n,s)&&Pa(s,n)&&(e.push(n.i,t.i,s.i),Ia(t),Ia(t.next),t=i=s),t=t.next}while(t!==i);return vr(t)}function rv(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&pv(o,a)){let l=bm(o,a);o=vr(o,o.next),l=vr(l,l.next),Ca(o,e,t,n,s,r,0),Ca(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ov(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=ym(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(fv(c))}s.sort(av);for(let r=0;r<s.length;r++)t=lv(s[r],t);return t}function av(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function lv(i,e){let t=cv(i,e);if(!t)return e;let n=bm(t,i);return vr(n,n.next),vr(t,t.next)}function cv(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(So(i,t))return t;do{if(So(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Mm(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Pa(t,i)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&uv(o,t)))&&(o=t,u=d)}t=t.next}while(t!==a);return o}function uv(i,e){return tn(i.prev,i,e.prev)<0&&tn(e.next,i,i.next)<0}function hv(i,e,t,n){let s=i;do s.z===0&&(s.z=Nd(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dv(s)}function dv(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Nd(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function fv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Mm(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function oa(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Mm(i,e,t,n,s,r,o,a)}function pv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!mv(i,e)&&(Pa(i,e)&&Pa(e,i)&&gv(i,e)&&(tn(i.prev,i,e.prev)||tn(i,e.prev,e))||So(i,e)&&tn(i.prev,i,i.next)>0&&tn(e.prev,e,e.next)>0)}function tn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function So(i,e){return i.x===e.x&&i.y===e.y}function Sm(i,e,t,n){let s=oc(tn(i,e,t)),r=oc(tn(i,e,n)),o=oc(tn(t,n,i)),a=oc(tn(t,n,e));return!!(s!==r&&o!==a||s===0&&rc(i,t,e)||r===0&&rc(i,n,e)||o===0&&rc(t,i,n)||a===0&&rc(t,e,n))}function rc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function oc(i){return i>0?1:i<0?-1:0}function mv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Sm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Pa(i,e){return tn(i.prev,i,i.next)<0?tn(i,e,i.next)>=0&&tn(i,i.prev,e)>=0:tn(i,e,i.prev)<0||tn(i,i.next,e)<0}function gv(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function bm(i,e){let t=Ud(i.i,i.x,i.y),n=Ud(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function A0(i,e,t,n){let s=Ud(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ia(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ud(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xv(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Fd=class{static triangulate(e,t,n=2){return tv(e,t,n)}},gr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];E0(e),R0(n,e);let o=e.length;t.forEach(E0);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,R0(n,t[l]);let a=Fd.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function E0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function R0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var yr=class i extends Lt{constructor(e=new qs([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new et(s,3)),this.setAttribute("uv",new et(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:_v,T,S=!1,C,b,x,y;if(g){T=g.getSpacedPoints(u),S=!0,h=!1;let le=g.isCatmullRomCurve3?g.closed:!1;C=g.computeFrenetFrames(u,le),b=new P,x=new P,y=new P}h||(m=0,f=0,p=0,_=0);let L=a.extractPoints(c),R=L.shape,U=L.holes;!gr.isClockWise(R)&&(R=R.reverse());for(let le=0,we=U.length;le<we;le++){let xe=U[le];gr.isClockWise(xe)&&(U[le]=xe.reverse())}function D(le){let xe=10000000000000001e-36,Ue=le[0];for(let Ae=1;Ae<=le.length;Ae++){let ot=Ae%le.length,qe=le[ot],mt=qe.x-Ue.x,wt=qe.y-Ue.y,Tt=mt*mt+wt*wt,G=Math.max(Math.abs(qe.x),Math.abs(qe.y),Math.abs(Ue.x),Math.abs(Ue.y)),an=xe*G*G;if(Tt<=an){le.splice(ot,1),Ae--;continue}Ue=qe}}D(R),U.forEach(D);let B=U.length,V=R;for(let le=0;le<B;le++){let we=U[le];R=R.concat(we)}function W(le,we,xe){return we||Qe("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(we,xe)}let H=R.length;function Z(le,we,xe){let Ue,Ae,ot,qe=le.x-we.x,mt=le.y-we.y,wt=xe.x-le.x,Tt=xe.y-le.y,G=qe*qe+mt*mt,an=qe*Tt-mt*wt;if(Math.abs(an)>Number.EPSILON){let St=Math.sqrt(G),Ct=Math.sqrt(wt*wt+Tt*Tt),_e=we.x-mt/St,Jt=we.y+qe/St,Je=xe.x-Tt/Ct,je=xe.y+wt/Ct,I=((Je-_e)*Tt-(je-Jt)*wt)/(qe*Tt-mt*wt);Ue=_e+qe*I-le.x,Ae=Jt+mt*I-le.y;let w=Ue*Ue+Ae*Ae;if(w<=2)return new oe(Ue,Ae);ot=Math.sqrt(w/2)}else{let St=!1;qe>Number.EPSILON?wt>Number.EPSILON&&(St=!0):qe<-Number.EPSILON?wt<-Number.EPSILON&&(St=!0):Math.sign(mt)===Math.sign(Tt)&&(St=!0),St?(Ue=-mt,Ae=qe,ot=Math.sqrt(G)):(Ue=qe,Ae=mt,ot=Math.sqrt(G/2))}return new oe(Ue/ot,Ae/ot)}let k=[];for(let le=0,we=V.length,xe=we-1,Ue=le+1;le<we;le++,xe++,Ue++)xe===we&&(xe=0),Ue===we&&(Ue=0),k[le]=Z(V[le],V[xe],V[Ue]);let K=[],fe,be=k.concat();for(let le=0,we=B;le<we;le++){let xe=U[le];fe=[];for(let Ue=0,Ae=xe.length,ot=Ae-1,qe=Ue+1;Ue<Ae;Ue++,ot++,qe++)ot===Ae&&(ot=0),qe===Ae&&(qe=0),fe[Ue]=Z(xe[Ue],xe[ot],xe[qe]);K.push(fe),be=be.concat(fe)}let He;if(m===0)He=gr.triangulateShape(V,U);else{let le=[],we=[];for(let xe=0;xe<m;xe++){let Ue=xe/m,Ae=f*Math.cos(Ue*Math.PI/2),ot=p*Math.sin(Ue*Math.PI/2)+_;for(let qe=0,mt=V.length;qe<mt;qe++){let wt=W(V[qe],k[qe],ot);Ce(wt.x,wt.y,-Ae),Ue===0&&le.push(wt)}for(let qe=0,mt=B;qe<mt;qe++){let wt=U[qe];fe=K[qe];let Tt=[];for(let G=0,an=wt.length;G<an;G++){let St=W(wt[G],fe[G],ot);Ce(St.x,St.y,-Ae),Ue===0&&Tt.push(St)}Ue===0&&we.push(Tt)}}He=gr.triangulateShape(le,we)}let j=He.length,me=p+_;for(let le=0;le<H;le++){let we=h?W(R[le],be[le],me):R[le];S?(x.copy(C.normals[0]).multiplyScalar(we.x),b.copy(C.binormals[0]).multiplyScalar(we.y),y.copy(T[0]).add(x).add(b),Ce(y.x,y.y,y.z)):Ce(we.x,we.y,0)}for(let le=1;le<=u;le++)for(let we=0;we<H;we++){let xe=h?W(R[we],be[we],me):R[we];S?(x.copy(C.normals[le]).multiplyScalar(xe.x),b.copy(C.binormals[le]).multiplyScalar(xe.y),y.copy(T[le]).add(x).add(b),Ce(y.x,y.y,y.z)):Ce(xe.x,xe.y,d/u*le)}for(let le=m-1;le>=0;le--){let we=le/m,xe=f*Math.cos(we*Math.PI/2),Ue=p*Math.sin(we*Math.PI/2)+_;for(let Ae=0,ot=V.length;Ae<ot;Ae++){let qe=W(V[Ae],k[Ae],Ue);Ce(qe.x,qe.y,d+xe)}for(let Ae=0,ot=U.length;Ae<ot;Ae++){let qe=U[Ae];fe=K[Ae];for(let mt=0,wt=qe.length;mt<wt;mt++){let Tt=W(qe[mt],fe[mt],Ue);S?Ce(Tt.x,Tt.y+T[u-1].y,T[u-1].x+xe):Ce(Tt.x,Tt.y,d+xe)}}}se(),he();function se(){let le=s.length/3;if(h){let we=0,xe=H*we;for(let Ue=0;Ue<j;Ue++){let Ae=He[Ue];bt(Ae[2]+xe,Ae[1]+xe,Ae[0]+xe)}we=u+m*2,xe=H*we;for(let Ue=0;Ue<j;Ue++){let Ae=He[Ue];bt(Ae[0]+xe,Ae[1]+xe,Ae[2]+xe)}}else{for(let we=0;we<j;we++){let xe=He[we];bt(xe[2],xe[1],xe[0])}for(let we=0;we<j;we++){let xe=He[we];bt(xe[0]+H*u,xe[1]+H*u,xe[2]+H*u)}}n.addGroup(le,s.length/3-le,0)}function he(){let le=s.length/3,we=0;ue(V,we),we+=V.length;for(let xe=0,Ue=U.length;xe<Ue;xe++){let Ae=U[xe];ue(Ae,we),we+=Ae.length}n.addGroup(le,s.length/3-le,1)}function ue(le,we){let xe=le.length;for(;--xe>=0;){let Ue=xe,Ae=xe-1;Ae<0&&(Ae=le.length-1);for(let ot=0,qe=u+m*2;ot<qe;ot++){let mt=H*ot,wt=H*(ot+1),Tt=we+Ue+mt,G=we+Ae+mt,an=we+Ae+wt,St=we+Ue+wt;Xe(Tt,G,an,St)}}}function Ce(le,we,xe){l.push(le),l.push(we),l.push(xe)}function bt(le,we,xe){it(le),it(we),it(xe);let Ue=s.length/3,Ae=M.generateTopUV(n,s,Ue-3,Ue-2,Ue-1);xt(Ae[0]),xt(Ae[1]),xt(Ae[2])}function Xe(le,we,xe,Ue){it(le),it(we),it(Ue),it(we),it(xe),it(Ue);let Ae=s.length/3,ot=M.generateSideWallUV(n,s,Ae-6,Ae-3,Ae-2,Ae-1);xt(ot[0]),xt(ot[1]),xt(ot[3]),xt(ot[1]),xt(ot[2]),xt(ot[3])}function it(le){s.push(l[le*3+0]),s.push(l[le*3+1]),s.push(l[le*3+2])}function xt(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return vv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ic[s.type]().fromJSON(s)),new i(n,e.options)}},_v={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new oe(r,o),new oe(a,l),new oe(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[s*3],f=e[s*3+1],p=e[s*3+2],_=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new oe(o,1-l),new oe(c,1-d),new oe(h,1-p),new oe(_,1-g)]:[new oe(a,1-l),new oe(u,1-d),new oe(f,1-p),new oe(m,1-g)]}};function vv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var zi=class i extends Lt{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Mt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,d=new P,h=new oe,f=new P,p=new P,_=new P,m=0,g=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,f.x=g*1,f.y=-m,f.z=g*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let M=0;M<=t;M++){let T=n+M*u*s,S=Math.sin(T),C=Math.cos(T);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*S,d.y=e[b].y,d.z=e[b].x*C,o.push(d.x,d.y,d.z),h.x=M/t,h.y=b/(e.length-1),a.push(h.x,h.y);let x=l[3*b+0]*S,y=l[3*b+1],L=l[3*b+0]*C;c.push(x,y,L)}}for(let M=0;M<t;M++)for(let T=0;T<e.length-1;T++){let S=T+M*e.length,C=S,b=S+e.length,x=S+e.length+1,y=S+1;r.push(C,b,y),r.push(x,y,b)}this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("uv",new et(a,2)),this.setAttribute("normal",new et(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var kt=class i extends Lt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,d=e/a,h=t/l,f=[],p=[],_=[],m=[];for(let g=0;g<u;g++){let M=g*h-o;for(let T=0;T<c;T++){let S=T*d-r;p.push(S,-M,0),_.push(0,0,1),m.push(T/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){let T=M+c*g,S=M+c*(g+1),C=M+1+c*(g+1),b=M+1+c*g;f.push(T,S,b),f.push(S,C,b)}this.setIndex(f),this.setAttribute("position",new et(p,3)),this.setAttribute("normal",new et(_,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Zn=class i extends Lt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new P,h=new P,f=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let M=[],T=g/n,S=o+T*a,C=e*Math.cos(S),b=Math.sqrt(e*e-C*C),x=0;g===0&&o===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let y=0;y<=t;y++){let L=y/t,R=s+L*r;d.x=-b*Math.cos(R),d.y=C,d.z=b*Math.sin(R),p.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),m.push(L+x,1-T),M.push(c++)}u.push(M)}for(let g=0;g<n;g++)for(let M=0;M<t;M++){let T=u[g][M+1],S=u[g][M],C=u[g+1][M],b=u[g+1][M+1];(g!==0||o>0)&&f.push(T,S,b),(g!==n-1||l<Math.PI)&&f.push(S,C,b)}this.setIndex(f),this.setAttribute("position",new et(p,3)),this.setAttribute("normal",new et(_,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var rn=class i extends Lt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new P,f=new P,p=new P;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let g=0;g<=s;g++){let M=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(M),f.y=(e+t*Math.cos(m))*Math.sin(M),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),p.subVectors(f,h).normalize(),u.push(p.x,p.y,p.z),d.push(g/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,M=(s+1)*(_-1)+m-1,T=(s+1)*(_-1)+m,S=(s+1)*_+m;l.push(g,M,S),l.push(M,T,S)}this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var As=class i extends Lt{constructor(e=new Ea(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new oe,u=new P,d=[],h=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new et(d,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(f,2));function _(){for(let T=0;T<t;T++)m(T);m(r===!1?t:0),M(),g()}function m(T){u=e.getPointAt(T/t,u);let S=o.normals[T],C=o.binormals[T];for(let b=0;b<=s;b++){let x=b/s*Math.PI*2,y=Math.sin(x),L=-Math.cos(x);l.x=L*S.x+y*C.x,l.y=L*S.y+y*C.y,l.z=L*S.z+y*C.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let T=1;T<=t;T++)for(let S=1;S<=s;S++){let C=(s+1)*(T-1)+(S-1),b=(s+1)*T+(S-1),x=(s+1)*T+S,y=(s+1)*(T-1)+S;p.push(C,b,y),p.push(b,x,y)}}function M(){for(let T=0;T<=t;T++)for(let S=0;S<=s;S++)c.x=T/t,c.y=S/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ic[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Er(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(C0(s))s.isRenderTargetTexture?(st("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(C0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Hn(i){let e={};for(let t=0;t<i.length;t++){let n=Er(i[t]);for(let s in n)e[s]=n[s]}return e}function C0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function yv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function _f(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rt.workingColorSpace}var $a={clone:Er,merge:Hn},Mv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,un=class extends rs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mv,this.fragmentShader=Sv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Er(e.uniforms),this.uniformsGroups=yv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new oe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new at().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Et().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Dc=class extends un{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ve=class extends rs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Du,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mr=class extends Ve{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Mt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return bi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){bi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Nc=class extends rs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=om,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Uc=class extends rs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function to(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ac(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ys=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fc=class extends Ys{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pd,endingEnd:Pd}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Id:r=e,a=2*t-n;break;case Ld:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Id:o=e,l=2*n-t;break;case Ld:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),_=p*p,m=_*p,g=-h*m+2*h*_-h*p,M=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*p+1,T=(-1-f)*m+(1.5+f)*_+.5*p,S=f*m-f*_;for(let C=0;C!==a;++C)r[C]=g*o[u+C]+M*o[c+C]+T*o[l+C]+S*o[d+C];return r}},Oc=class extends Ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},Bc=class extends Ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},kc=class extends Ys{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-t)/(s-t),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}let h=a*2,f=e-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],g=f*h+p*2,M=d[g],T=d[g+1],S=e*h+p*2,C=u[S],b=u[S+1],x=wv(n,t,M,C,s);r[p]=wm(x,_,T,b,m)}return r}};function wm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function bv(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function wv(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=wm(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=bv(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var hi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=to(t,this.TimeBufferType),this.values=to(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:to(e.times,Array),values:to(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ac(e.settings)&&(n.settings={inTangents:to(e.settings.inTangents,Array),outTangents:to(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new kc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ha:t=this.InterpolantFactoryMethodDiscrete;break;case Sc:t=this.InterpolantFactoryMethodLinear;break;case hc:t=this.InterpolantFactoryMethodSmooth;break;case Cd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return st("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ha;case this.InterpolantFactoryMethodLinear:return Sc;case this.InterpolantFactoryMethodSmooth:return hc;case this.InterpolantFactoryMethodBezier:return Cd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ac(this.settings)&&(P0(this.settings.inTangents,e),P0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ac(this.settings)&&(I0(this.settings.inTangents,e),I0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Qe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&d_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===hc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let _=t[d+p];if(_!==t[h+p]||_!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ac(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function P0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function I0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=Sc;var $s=class extends hi{constructor(e,t,n){super(e,t,n)}};$s.prototype.ValueTypeName="bool";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=ha;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends hi{constructor(e,t,n,s){super(e,t,n,s)}};zc.prototype.ValueTypeName="color";var Gc=class extends hi{constructor(e,t,n,s){super(e,t,n,s)}};Gc.prototype.ValueTypeName="number";var Vc=class extends Ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)sn.slerpFlat(r,0,o,c-a,o,c,l);return r}},La=class extends hi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Vc(this.times,this.values,this.getValueSize(),e)}};La.prototype.ValueTypeName="quaternion";La.prototype.InterpolantFactoryMethodSmooth=void 0;var Zs=class extends hi{constructor(e,t,n){super(e,t,n)}};Zs.prototype.ValueTypeName="string";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=ha;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends hi{constructor(e,t,n,s){super(e,t,n,s)}};Hc.prototype.ValueTypeName="vector";var fc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(L0(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!L0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function L0(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Wc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tm=new Wc,bo=class{constructor(e){this.manager=e!==void 0?e:Tm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var no=new WeakMap,Xc=class extends bo{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=fc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=no.get(o);d===void 0&&(d=[],no.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=lo("img");function l(){u(),t&&t(this);let d=no.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}no.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),fc.remove(`image:${e}`);let h=no.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(d)}no.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),fc.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var os=class extends bo{constructor(e){super(e)}load(e,t,n,s){let r=new En,o=new Xc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},wo=class extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Da=class extends wo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Rd=new Et,D0=new P,N0=new P,Na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xs,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new Gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;D0.setFromMatrixPosition(e.matrixWorld),t.position.copy(D0),N0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(N0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Rd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Rd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ao||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Rd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},lc=new P,cc=new sn,ts=new P,Ua=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(lc,cc,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lc,cc,ts.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(lc,cc,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lc,cc,ts.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Vs=new P,U0=new oe,F0=new oe,Dn=class extends Ua{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xr*2*Math.atan(Math.tan(aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vs.x,Vs.y).multiplyScalar(-e/Vs.z),Vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vs.x,Vs.y).multiplyScalar(-e/Vs.z)}getViewSize(e,t){return this.getViewBounds(e,U0,F0),t.subVectors(F0,U0)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(aa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Od=class extends Na{constructor(){super(new Dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=xr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Sr=class extends wo{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Od}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Bd=class extends Na{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0}},br=class extends wo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},To=class extends Ua{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Fa=class extends Lt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var io=-90,so=1,Ao=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dn(io,so,e,t);s.layers=this.layers,this.add(s);let r=new Dn(io,so,e,t);r.layers=this.layers,this.add(r);let o=new Dn(io,so,e,t);o.layers=this.layers,this.add(o);let a=new Dn(io,so,e,t);a.layers=this.layers,this.add(a);let l=new Dn(io,so,e,t);l.layers=this.layers,this.add(l);let c=new Dn(io,so,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ao)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},qc=class extends Dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var vf="\\[\\]\\.:\\/",Tv=new RegExp("["+vf+"]","g"),yf="[^"+vf+"]",Av="[^"+vf.replace("\\.","")+"]",Ev=/((?:WC+[\/:])*)/.source.replace("WC",yf),Rv=/(WCOD+)?/.source.replace("WCOD",Av),Cv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yf),Pv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yf),Iv=new RegExp("^"+Ev+Rv+Cv+Pv+"$"),Lv=["material","materials","bones","map"],uc=["__proto__","constructor","prototype"],kd=class{constructor(e,t,n){let s=n||qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},qt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Tv,"")}static parseTrackName(e){let t=Iv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){st("PropertyBinding: No target node found for track: "+this.path+".");return}if(uc.includes(n)||uc.includes(t.objectIndex)||uc.includes(s)||uc.includes(r)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=kd;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mw=new Float32Array(1);var O0=new Et,Oa=class{constructor(e,t,n=0,s=1/0){this.ray=new vo(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ho,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return O0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(O0),this}intersectObject(e,t=!0,n=[]){return zd(e,this,n,t),n.sort(B0),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)zd(e[s],this,n,t);return n.sort(B0),n}};function B0(i,e){return i.distance-e.distance}function zd(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)zd(r[o],e,t,!0)}}var Gd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Mf(i,e,t,n){let s=Dv(n);switch(t){case af:return i*e;case Qc:return i*e/s.components*s.byteLength;case eu:return i*e/s.components*s.byteLength;case Ks:return i*e*2/s.components*s.byteLength;case tu:return i*e*2/s.components*s.byteLength;case lf:return i*e*3/s.components*s.byteLength;case Hi:return i*e*4/s.components*s.byteLength;case nu:return i*e*4/s.components*s.byteLength;case Ga:case Va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ha:case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case su:case ou:return Math.max(i,16)*Math.max(e,8)/4;case iu:case ru:return Math.max(i,8)*Math.max(e,8)/2;case au:case lu:case uu:case hu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case cu:case Xa:case du:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case mu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case gu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case xu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case _u:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case vu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case yu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Mu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Su:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case bu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case wu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Tu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Au:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Eu:case Ru:case Cu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Pu:case Iu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case qa:case Lu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dv(i){switch(i){case ni:case nf:return{byteLength:1,components:1};case Po:case sf:case Fn:return{byteLength:2,components:1};case Kc:case jc:return{byteLength:2,components:4};case Vi:case Jc:case Jn:return{byteLength:4,components:1};case rf:case of:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?st("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ym(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Gv(i){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let p=1;p<h.length;p++){let _=h[f],m=h[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++f,h[f]=m)}h.length=f+1;for(let p=0,_=h.length;p<_;p++){let m=h[p];i.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var Vv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hv=`#ifdef USE_ALPHAHASH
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
#endif`,Wv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$v=`#ifdef USE_AOMAP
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
#endif`,Zv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jv=`#ifdef USE_BATCHING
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
#endif`,Kv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ey=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ty=`#ifdef USE_IRIDESCENCE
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
#endif`,ny=`#ifdef USE_BUMPMAP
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
#endif`,iy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ry=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,oy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ay=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ly=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,uy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hy=`#define PI 3.141592653589793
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
} // validated`,dy=`vec3 transformedNormal = objectNormal;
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
#endif`,fy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,py=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,my=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xy="gl_FragColor = linearToOutputTexel( gl_FragColor );",_y=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vy=`#ifdef USE_ENVMAP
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
#endif`,yy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,My=`#ifdef USE_ENVMAP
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
#endif`,Sy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,by=`#ifdef USE_ENVMAP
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
#endif`,wy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ty=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ay=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ey=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ry=`#ifdef USE_GRADIENTMAP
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
}`,Cy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Py=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ly=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dy=`#ifdef USE_ANISOTROPY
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
#endif`,Ny=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Oy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,By=`PhysicalMaterial material;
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
#endif`,ky=`uniform sampler2D dfgLUT;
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
}`,zy=`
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
#endif`,Gy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$y=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ky=`#if defined( USE_POINTS_UV )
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
#endif`,jy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,eM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tM=`#if defined( USE_MORPHCOLORS )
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
#endif`,nM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iM=`#ifdef USE_MORPHTARGETS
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
#endif`,sM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,oM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,aM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,uM=`#ifdef USE_NORMALMAP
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
#endif`,hM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_M=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,MM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,SM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,TM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,AM=`float getShadowMask() {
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
}`,EM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,RM=`#ifdef USE_SKINNING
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
#endif`,CM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,PM=`#ifdef USE_SKINNING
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
#endif`,IM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,LM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,DM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,NM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,UM=`#ifdef USE_TRANSMISSION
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
#endif`,FM=`#ifdef USE_TRANSMISSION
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
#endif`,OM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,BM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,GM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,VM=`uniform sampler2D t2D;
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
}`,HM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,WM=`uniform float backgroundBlurriness;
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
}`,XM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YM=`#include <common>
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
}`,$M=`#if DEPTH_PACKING == 3200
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
}`,ZM=`#define DISTANCE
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
}`,JM=`#define DISTANCE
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
}`,KM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QM=`uniform float scale;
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
}`,eS=`uniform vec3 diffuse;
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
}`,tS=`#include <common>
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
}`,nS=`uniform vec3 diffuse;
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
}`,iS=`#define LAMBERT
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
}`,sS=`#define LAMBERT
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
}`,rS=`#define MATCAP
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
}`,oS=`#define MATCAP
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
}`,aS=`#define NORMAL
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
}`,lS=`#define NORMAL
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
}`,cS=`#define PHONG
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
}`,uS=`#define PHONG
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
}`,hS=`#define STANDARD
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
}`,dS=`#define STANDARD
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
}`,fS=`#define TOON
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
}`,pS=`#define TOON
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
}`,mS=`uniform float size;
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
}`,gS=`uniform vec3 diffuse;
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
}`,xS=`#include <common>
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
}`,_S=`uniform vec3 color;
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
}`,vS=`uniform float rotation;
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
}`,yS=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:Vv,alphahash_pars_fragment:Hv,alphamap_fragment:Wv,alphamap_pars_fragment:Xv,alphatest_fragment:qv,alphatest_pars_fragment:Yv,aomap_fragment:$v,aomap_pars_fragment:Zv,batching_pars_vertex:Jv,batching_vertex:Kv,begin_vertex:jv,beginnormal_vertex:Qv,bsdfs:ey,iridescence_fragment:ty,bumpmap_pars_fragment:ny,clipping_planes_fragment:iy,clipping_planes_pars_fragment:sy,clipping_planes_pars_vertex:ry,clipping_planes_vertex:oy,color_fragment:ay,color_pars_fragment:ly,color_pars_vertex:cy,color_vertex:uy,common:hy,defaultnormal_vertex:dy,displacementmap_pars_vertex:fy,displacementmap_vertex:py,emissivemap_fragment:my,emissivemap_pars_fragment:gy,colorspace_fragment:xy,colorspace_pars_fragment:_y,envmap_fragment:vy,envmap_common_pars_fragment:yy,envmap_pars_fragment:My,envmap_pars_vertex:Sy,envmap_physical_pars_fragment:Dy,envmap_vertex:by,fog_vertex:wy,fog_pars_vertex:Ty,fog_fragment:Ay,fog_pars_fragment:Ey,gradientmap_pars_fragment:Ry,lightmap_pars_fragment:Cy,lights_lambert_fragment:Py,lights_lambert_pars_fragment:Iy,lights_pars_begin:Ly,lights_toon_fragment:Ny,lights_toon_pars_fragment:Uy,lights_phong_fragment:Fy,lights_phong_pars_fragment:Oy,lights_physical_fragment:By,lights_physical_pars_fragment:ky,lights_fragment_begin:zy,lights_fragment_maps:Gy,lights_fragment_end:Vy,lightprobes_pars_fragment:Hy,logdepthbuf_fragment:Wy,logdepthbuf_pars_fragment:Xy,logdepthbuf_pars_vertex:qy,logdepthbuf_vertex:Yy,map_fragment:$y,map_pars_fragment:Zy,map_particle_fragment:Jy,map_particle_pars_fragment:Ky,metalnessmap_fragment:jy,metalnessmap_pars_fragment:Qy,morphinstance_vertex:eM,morphcolor_vertex:tM,morphnormal_vertex:nM,morphtarget_pars_vertex:iM,morphtarget_vertex:sM,normal_fragment_begin:rM,normal_fragment_maps:oM,normal_pars_fragment:aM,normal_pars_vertex:lM,normal_vertex:cM,normalmap_pars_fragment:uM,clearcoat_normal_fragment_begin:hM,clearcoat_normal_fragment_maps:dM,clearcoat_pars_fragment:fM,iridescence_pars_fragment:pM,opaque_fragment:mM,packing:gM,premultiplied_alpha_fragment:xM,project_vertex:_M,dithering_fragment:vM,dithering_pars_fragment:yM,roughnessmap_fragment:MM,roughnessmap_pars_fragment:SM,shadowmap_pars_fragment:bM,shadowmap_pars_vertex:wM,shadowmap_vertex:TM,shadowmask_pars_fragment:AM,skinbase_vertex:EM,skinning_pars_vertex:RM,skinning_vertex:CM,skinnormal_vertex:PM,specularmap_fragment:IM,specularmap_pars_fragment:LM,tonemapping_fragment:DM,tonemapping_pars_fragment:NM,transmission_fragment:UM,transmission_pars_fragment:FM,uv_pars_fragment:OM,uv_pars_vertex:BM,uv_vertex:kM,worldpos_vertex:zM,background_vert:GM,background_frag:VM,backgroundCube_vert:HM,backgroundCube_frag:WM,cube_vert:XM,cube_frag:qM,depth_vert:YM,depth_frag:$M,distance_vert:ZM,distance_frag:JM,equirect_vert:KM,equirect_frag:jM,linedashed_vert:QM,linedashed_frag:eS,meshbasic_vert:tS,meshbasic_frag:nS,meshlambert_vert:iS,meshlambert_frag:sS,meshmatcap_vert:rS,meshmatcap_frag:oS,meshnormal_vert:aS,meshnormal_frag:lS,meshphong_vert:cS,meshphong_frag:uS,meshphysical_vert:hS,meshphysical_frag:dS,meshtoon_vert:fS,meshtoon_frag:pS,points_vert:mS,points_frag:gS,shadow_vert:xS,shadow_frag:_S,sprite_vert:vS,sprite_frag:yS},Ka=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ma(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gt(5,5,5),r=new un({name:"CubemapFromEquirect",uniforms:Er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:Gi});r.uniforms.tEquirect.value=t;let o=new Oe(s,r),a=t.minFilter;return t.minFilter===Tr&&(t.minFilter=$n),new Ao(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ou=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ao(1,10,null),this._boxMesh=new Oe(new gt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Cs||e.mapping===Js?(this._cubemapMaterial===null&&(this._cubemapMaterial=Em(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Am(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Em(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Am(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Bu(i,e,t){return new Ka(i,{minFilter:Tr,generateMipmaps:e,type:Fn,colorSpace:da,depthBuffer:t})}function Do(i,e,t){return new un({name:i,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:mn,blending:Gi,depthTest:!1,depthWrite:!1})}function Am(i){return Do(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Em(i){return Do(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var MS=256,Rm=256,SS=512,wf=class{constructor(e){this._cubeMapGenerator=new Ou(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ya(6/r),16),MS),a=Math.min(2*o,Rm),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Bu(o,!1,!1),n.texture.minFilter=$n);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=bS());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Cs||e.mapping===Js?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ya(s),Rm),SS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function bS(){return Do("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var De={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},hs={basic:{uniforms:Hn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Hn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Hn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Hn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Hn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Ne(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Hn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Hn([De.points,De.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Hn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Hn([De.common,De.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Hn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Hn([De.sprite,De.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:Hn([De.common,De.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:Hn([De.lights,De.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};hs.physical={uniforms:Hn([hs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Uu={r:0,b:0,g:0},wS=new Et,$m=new at;$m.set(-1,0,0,0,1,0,0,0,1);function TS(i,e,t,n,s,r){let o=new Ne(0),a=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,p=null;function _(C){let b=C.isScene===!0?C.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Cs||x===Js||x===ka||x===za)&&C.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(C):b=e.get(b)}return b}function m(C){let b=C.background,x=f.get(C);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(C,x));let y=C.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==y){let L=b.image;if(!(L&&(b.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new wf(i)),x.renderTarget=p.fromTexture(b,y,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function g(C){let b=!1,x=_(C);x===null?T(o,a):x&&x.isColor&&(T(x,1),b=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(C,b){let x=_(b);x&&x.isCubeTexture?(c===void 0&&(c=new Oe(new gt(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:Er(hs.backgroundCube.uniforms),vertexShader:hs.backgroundCube.vertexShader,fragmentShader:hs.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wS.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($m),c.material.toneMapped=Rt.getTransfer(x.colorSpace)!==Ot,(u!==x||d!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Oe(new kt(2,2),new un({name:"BackgroundMaterial",uniforms:Er(hs.background.uniforms),vertexShader:hs.background.vertexShader,fragmentShader:hs.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Rt.getTransfer(x.colorSpace)!==Ot,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function T(C,b){C.getRGB(Uu,_f(i)),t.buffers.color.setClear(Uu.r,Uu.g,Uu.b,b,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(C,b=1){o.set(C),a=b,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(C){a=C,T(o,a)},render:g,addToRenderList:M,dispose:S}}function AS(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(U,F,D,B,V){let W=!1,H=d(U,B,D,F);r!==H&&(r=H,c(r.object)),W=f(U,B,D,V),W&&p(U,B,D,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,S(U,F,D,B),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function u(U){return i.deleteVertexArray(U)}function d(U,F,D,B){let V=B.wireframe===!0,W=n[F.id];W===void 0&&(W={},n[F.id]=W);let H=U.isInstancedMesh===!0?U.id:0,Z=W[H];Z===void 0&&(Z={},W[H]=Z);let k=Z[D.id];k===void 0&&(k={},Z[D.id]=k);let K=k[V];return K===void 0&&(K=h(l()),k[V]=K),K}function h(U){let F=[],D=[],B=[];for(let V=0;V<t;V++)F[V]=0,D[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:B,object:U,attributes:{},index:null}}function f(U,F,D,B){let V=r.attributes,W=F.attributes,H=0,Z=D.getAttributes();for(let k in Z)if(Z[k].location>=0){let fe=V[k],be=W[k];if(be===void 0&&(k==="instanceMatrix"&&U.instanceMatrix&&(be=U.instanceMatrix),k==="instanceColor"&&U.instanceColor&&(be=U.instanceColor)),fe===void 0||fe.attribute!==be||be&&fe.data!==be.data)return!0;H++}return r.attributesNum!==H||r.index!==B}function p(U,F,D,B){let V={},W=F.attributes,H=0,Z=D.getAttributes();for(let k in Z)if(Z[k].location>=0){let fe=W[k];fe===void 0&&(k==="instanceMatrix"&&U.instanceMatrix&&(fe=U.instanceMatrix),k==="instanceColor"&&U.instanceColor&&(fe=U.instanceColor));let be={};be.attribute=fe,fe&&fe.data&&(be.data=fe.data),V[k]=be,H++}r.attributes=V,r.attributesNum=H,r.index=B}function _(){let U=r.newAttributes;for(let F=0,D=U.length;F<D;F++)U[F]=0}function m(U){g(U,0)}function g(U,F){let D=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;D[U]=1,B[U]===0&&(i.enableVertexAttribArray(U),B[U]=1),V[U]!==F&&(i.vertexAttribDivisor(U,F),V[U]=F)}function M(){let U=r.newAttributes,F=r.enabledAttributes;for(let D=0,B=F.length;D<B;D++)F[D]!==U[D]&&(i.disableVertexAttribArray(D),F[D]=0)}function T(U,F,D,B,V,W,H){H===!0?i.vertexAttribIPointer(U,F,D,V,W):i.vertexAttribPointer(U,F,D,B,V,W)}function S(U,F,D,B){_();let V=B.attributes,W=D.getAttributes(),H=F.defaultAttributeValues;for(let Z in W){let k=W[Z];if(k.location>=0){let K=V[Z];if(K===void 0&&(Z==="instanceMatrix"&&U.instanceMatrix&&(K=U.instanceMatrix),Z==="instanceColor"&&U.instanceColor&&(K=U.instanceColor)),K!==void 0){let fe=K.normalized,be=K.itemSize,He=e.get(K);if(He===void 0)continue;let j=He.buffer,me=He.type,se=He.bytesPerElement,he=me===i.INT||me===i.UNSIGNED_INT||K.gpuType===Jc;if(K.isInterleavedBufferAttribute){let ue=K.data,Ce=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,bt=K.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Xe=0;Xe<k.locationSize;Xe++)g(k.location+Xe,ue.meshPerAttribute);U.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Xe=0;Xe<k.locationSize;Xe++)m(k.location+Xe);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Xe=0;Xe<k.locationSize;Xe++)T(k.location+Xe,be/k.locationSize,me,fe,Ce*se,(bt+be/k.locationSize*Xe)*se,he)}else{if(K.isInstancedBufferAttribute){for(let ue=0;ue<k.locationSize;ue++)g(k.location+ue,K.meshPerAttribute);U.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ue=0;ue<k.locationSize;ue++)m(k.location+ue);i.bindBuffer(i.ARRAY_BUFFER,j);for(let ue=0;ue<k.locationSize;ue++)T(k.location+ue,be/k.locationSize,me,fe,be*se,be/k.locationSize*ue*se,he)}}else if(H!==void 0){let fe=H[Z];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(k.location,fe);break;case 3:i.vertexAttrib3fv(k.location,fe);break;case 4:i.vertexAttrib4fv(k.location,fe);break;default:i.vertexAttrib1fv(k.location,fe)}}}}M()}function C(){L();for(let U in n){let F=n[U];for(let D in F){let B=F[D];for(let V in B){let W=B[V];for(let H in W)u(W[H].object),delete W[H];delete B[V]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;let F=n[U.id];for(let D in F){let B=F[D];for(let V in B){let W=B[V];for(let H in W)u(W[H].object),delete W[H];delete B[V]}}delete n[U.id]}function x(U){for(let F in n){let D=n[F];for(let B in D){let V=D[B];if(V[U.id]===void 0)continue;let W=V[U.id];for(let H in W)u(W[H].object),delete W[H];delete V[U.id]}}}function y(U){for(let F in n){let D=n[F],B=U.isInstancedMesh===!0?U.id:0,V=D[B];if(V!==void 0){for(let W in V){let H=V[W];for(let Z in H)u(H[Z].object),delete H[Z];delete V[W]}delete D[B],Object.keys(D).length===0&&delete n[F]}}}function L(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:R,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function ES(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function RS(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Hi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let y=x===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ni&&x!==Jn&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(st("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&st("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&st("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:S,maxSamples:C,samples:b}}function CS(i){let e=this,t=null,n=0,s=!1,r=!1,o=new li,a=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let M=r?0:n,T=M*4,S=g.clippingState||null;l.value=S,S=u(p,h,T,f);for(let C=0;C!==T;++C)S[C]=t[C];g.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,p){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=f+_*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,S=f;T!==_;++T,S+=4)o.copy(d[T]).applyMatrix4(M,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Cm=256,PS=3,IS=20,Zm=256,Jm=16,LS=3,DS=new P,NS=new Ne,Lo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ou(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=DS}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(NS));let m=new Ao(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cm,Ya(e))}_fromTexture(e,t){e.mapping===Cs||e.mapping===Js?this._setSize(e.image.length===0?Cm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Bu(e,!1,!1),n=Math.log2(e)-PS;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=US(),this._integrationMaterial=FS());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Jm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-LS)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Zm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=OS());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function US(){return Do("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zm}u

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
	`)}function FS(){return Do("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jm}},`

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
	`)}function OS(){return Do("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${IS}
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
	`)}function BS(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===ka||f===za)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let _=new Ka(p.height);return _.fromEquirectangularTexture(i,h),e.set(h,_),h.addEventListener("dispose",c),a(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===ka||f===za,_=f===Cs||f===Js;if(p||_){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Lo(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let M=h.image;return p&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new Lo(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,f){return f===ka?h.mapping=Cs:f===za&&(h.mapping=Js),h}function l(h){let f=0,p=6;for(let _=0;_<p;_++)h[_]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function kS(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&bi("WebGLRenderer: "+n+" extension not supported."),s}}}function zS(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function d(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let M=_!==null?_.count:m.count-1,T=m.count>=65535?go:mo,S=new T(Math.ceil(M/3)*6,1),C=S.array;if(_!==null){let x=_.array;g=_.version;for(let y=0,L=0;y<M;y+=3){let R=x[y+0],U=x[y+1],F=x[y+2];C[L++]=R,C[L++]=U,C[L++]=U,C[L++]=F,C[L++]=F,C[L++]=R}}else{g=m.version;for(let x=0,y=0;x<M;x+=3){let L=x+0,R=x+1,U=x+2;C[y++]=L,C[y++]=R,C[y++]=R,C[y++]=U,C[y++]=U,C[y++]=L}}S.version=g;let b=r.get(p);b&&e.remove(b),r.set(p,S)}function h(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function GS(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*o),t.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*o,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=h[m];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function VS(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Qe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function HS(i,e,t){let n=new WeakMap,s=new Gt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let L=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),_===!0&&(T=3);let S=a.attributes.position.count*T,C=1;S>e.maxTextureSize&&(C=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let b=new Float32Array(S*C*4*d),x=new ma(b,S,C,d);x.type=Jn,x.needsUpdate=!0;let y=T*4;for(let R=0;R<d;R++){let U=m[R],F=g[R],D=M[R],B=S*C*4*R;for(let V=0;V<U.count;V++){let W=V*y;f===!0&&(s.fromBufferAttribute(U,V),b[B+W+0]=s.x,b[B+W+1]=s.y,b[B+W+2]=s.z,b[B+W+3]=0),p===!0&&(s.fromBufferAttribute(F,V),b[B+W+4]=s.x,b[B+W+5]=s.y,b[B+W+6]=s.z,b[B+W+7]=0),_===!0&&(s.fromBufferAttribute(D,V),b[B+W+8]=s.x,b[B+W+9]=s.y,b[B+W+10]=s.z,b[B+W+11]=D.itemSize===4?s.w:1)}}h={count:d,texture:x,size:new oe(S,C)},n.set(a,h),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function WS(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var XS={[$d]:"LINEAR_TONE_MAPPING",[Zd]:"REINHARD_TONE_MAPPING",[Jd]:"CINEON_TONE_MAPPING",[Ba]:"ACES_FILMIC_TONE_MAPPING",[jd]:"AGX_TONE_MAPPING",[Qd]:"NEUTRAL_TONE_MAPPING",[Kd]:"CUSTOM_TONE_MAPPING"};function qS(i,e,t,n,s,r){let o=new xn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Lt;u.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new et([0,2,0,0,2,0],2));let d=new Dc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Oe(u,d),f=new To(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,M=null,T=[],S=!1,C=performance.now();this.setSize=function(b,x){o.setSize(b,x),a!==null&&a.setSize(b,x),l!==null&&l.setSize(b,x);for(let y=0;y<T.length;y++){let L=T[y];L.setSize&&L.setSize(b,x)}},this.setEffects=function(b){T=b,S=T.length>0&&T[0].isRenderPass===!0;let x=o.width,y=o.height;T.length>0&&a===null&&(a=new xn(x,y,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),l=new xn(x,y,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&T.some(R=>R.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&c===null&&(c=new Ts(x,y),r===!0&&(c.format=cs,c.type=Ar)),o.dispose(),o.depthTexture=L?c:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let R=0;R<T.length;R++){let U=T[R];U.setSize&&U.setSize(x,y),L&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(b,x){if(m||b.toneMapping===ls&&T.length===0)return!1;if(M=x,x!==null){let y=x.width,L=x.height;(o.width!==y||o.height!==L)&&this.setSize(y,L)}return S===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=ls,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=g,m=!0;let x=performance.now(),y=(x-C)/1e3;C=x;let L=o,R=a;for(let U=0;U<T.length;U++){let F=T[U];F.enabled!==!1&&(F.render(b,R,L,y),F.needsSwap!==!1&&(L=R,R=R===a?l:a))}if(p!==b.outputColorSpace||_!==b.toneMapping){p=b.outputColorSpace,_=b.toneMapping,d.defines={},Rt.getTransfer(p)===Ot&&(d.defines.SRGB_TRANSFER="");let U=XS[_];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,b.setRenderTarget(M),b.render(h,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Km=new En,jm=new Ts(1,1),Qm=new Sa(1),eg=new ma,tg=new Tc,ng=new Ma,Pm=[],Im=[],Lm=new Float32Array(16),Dm=new Float32Array(9),Nm=new Float32Array(4);function No(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Pm[s];if(r===void 0&&(r=new Float32Array(s),Pm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function _n(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function vn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function zu(i,e){let t=Im[e];t===void 0&&(t=new Int32Array(e),Im[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function YS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function $S(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2fv(this.addr,e),vn(t,e)}}function ZS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_n(t,e))return;i.uniform3fv(this.addr,e),vn(t,e)}}function JS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4fv(this.addr,e),vn(t,e)}}function KS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(_n(t,n))return;Nm.set(n),i.uniformMatrix2fv(this.addr,!1,Nm),vn(t,n)}}function jS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(_n(t,n))return;Dm.set(n),i.uniformMatrix3fv(this.addr,!1,Dm),vn(t,n)}}function QS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(_n(t,n))return;Lm.set(n),i.uniformMatrix4fv(this.addr,!1,Lm),vn(t,n)}}function e1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function t1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2iv(this.addr,e),vn(t,e)}}function n1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3iv(this.addr,e),vn(t,e)}}function i1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4iv(this.addr,e),vn(t,e)}}function s1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function r1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2uiv(this.addr,e),vn(t,e)}}function o1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3uiv(this.addr,e),vn(t,e)}}function a1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4uiv(this.addr,e),vn(t,e)}}function Gu(i){return i.version===0&&(i.compareFunction=hf,i.needsUpdate=!0),i}function l1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Gu(jm):r=Km,t.setTexture2D(e||r,s)}function c1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||tg,s)}function u1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Gu(Qm):r=ng,t.setTextureCube(e||r,s)}function h1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||eg,s)}function d1(i){switch(i){case 5126:return YS;case 35664:return $S;case 35665:return ZS;case 35666:return JS;case 35674:return KS;case 35675:return jS;case 35676:return QS;case 5124:case 35670:return e1;case 35667:case 35671:return t1;case 35668:case 35672:return n1;case 35669:case 35673:return i1;case 5125:return s1;case 36294:return r1;case 36295:return o1;case 36296:return a1;case 35678:case 36198:case 36298:case 36306:case 35682:return l1;case 35679:case 36299:case 36307:return c1;case 35680:case 36300:case 36308:case 36293:return u1;case 36289:case 36303:case 36311:case 36292:return h1}}function f1(i,e){i.uniform1fv(this.addr,e)}function p1(i,e){let t=No(e,this.size,2);i.uniform2fv(this.addr,t)}function m1(i,e){let t=No(e,this.size,3);i.uniform3fv(this.addr,t)}function g1(i,e){let t=No(e,this.size,4);i.uniform4fv(this.addr,t)}function x1(i,e){let t=No(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function _1(i,e){let t=No(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function v1(i,e){let t=No(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function y1(i,e){i.uniform1iv(this.addr,e)}function M1(i,e){i.uniform2iv(this.addr,e)}function S1(i,e){i.uniform3iv(this.addr,e)}function b1(i,e){i.uniform4iv(this.addr,e)}function w1(i,e){i.uniform1uiv(this.addr,e)}function T1(i,e){i.uniform2uiv(this.addr,e)}function A1(i,e){i.uniform3uiv(this.addr,e)}function E1(i,e){i.uniform4uiv(this.addr,e)}function R1(i,e,t){let n=this.cache,s=e.length,r=zu(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Gu(jm):o=Km;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function C1(i,e,t){let n=this.cache,s=e.length,r=zu(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||tg,r[o])}function P1(i,e,t){let n=this.cache,s=e.length,r=zu(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Gu(Qm):o=ng;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function I1(i,e,t){let n=this.cache,s=e.length,r=zu(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||eg,r[o])}function L1(i){switch(i){case 5126:return f1;case 35664:return p1;case 35665:return m1;case 35666:return g1;case 35674:return x1;case 35675:return _1;case 35676:return v1;case 5124:case 35670:return y1;case 35667:case 35671:return M1;case 35668:case 35672:return S1;case 35669:case 35673:return b1;case 5125:return w1;case 36294:return T1;case 36295:return A1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return R1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return P1;case 36289:case 36303:case 36311:case 36292:return I1}}var Tf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=d1(t.type)}},Af=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=L1(t.type)}},Ef=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Sf=/(\w+)(\])?(\[|\.)?/g;function Um(i,e){i.seq.push(e),i.map[e.id]=e}function D1(i,e,t){let n=i.name,s=n.length;for(Sf.lastIndex=0;;){let r=Sf.exec(n),o=Sf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Um(t,c===void 0?new Tf(a,i,e):new Af(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Ef(a),Um(t,d)),t=d}}}var Io=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);D1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Fm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var N1=37297,U1=0;function F1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Om=new at;function O1(i){Rt._getMatrix(Om,Rt.workingColorSpace,i);let e=`mat3( ${Om.elements.map(t=>t.toFixed(4))} )`;switch(Rt.getTransfer(i)){case fa:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return st("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Bm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+F1(i.getShaderSource(e),a)}else return r}function B1(i,e){let t=O1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var k1={[$d]:"Linear",[Zd]:"Reinhard",[Jd]:"Cineon",[Ba]:"ACESFilmic",[jd]:"AgX",[Qd]:"Neutral",[Kd]:"Custom"};function z1(i,e){let t=k1[e];return t===void 0?(st("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fu=new P;function G1(){Rt.getLuminanceCoefficients(Fu);let i=Fu.x.toFixed(4),e=Fu.y.toFixed(4),t=Fu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ja).join(`
`)}function H1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function W1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ja(i){return i!==""}function km(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function zm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var X1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rf(i){return i.replace(X1,q1)}function q1(i,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Rf(t)}var Y1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gm(i){return i.replace(Y1,$1)}function $1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Z1={[wr]:"SHADOWMAP_TYPE_PCF",[Eo]:"SHADOWMAP_TYPE_VSM"};function J1(i){return Z1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var K1={[Js]:"ENVMAP_MODE_REFRACTION"};function j1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":K1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Q1={[Yd]:"ENVMAP_BLENDING_MULTIPLY",[im]:"ENVMAP_BLENDING_MIX",[sm]:"ENVMAP_BLENDING_ADD"};function eb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Q1[i.combine]||"ENVMAP_BLENDING_NONE"}function tb(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=J1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=j1(t),d=eb(t),h=V1(t),f=H1(r),p=s.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ja).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ja).join(`
`),m.length>0&&(m+=`
`)):(_=[Vm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ja).join(`
`),m=[Vm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ls?"#define TONE_MAPPING":"",t.toneMapping!==ls?rt.tonemapping_pars_fragment:"",t.toneMapping!==ls?z1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,B1("linearToOutputTexel",t.outputColorSpace),G1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ja).join(`
`)),o=Rf(o),o=km(o,t),o=zm(o,t),a=Rf(a),a=km(a,t),a=zm(a,t),o=Gm(o),a=Gm(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===ff?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ff?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+_+o,T=g+m+a,S=Fm(s,s.VERTEX_SHADER,M),C=Fm(s,s.FRAGMENT_SHADER,T);s.attachShader(p,S),s.attachShader(p,C),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(R){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(S)||"",D=s.getShaderInfoLog(C)||"",B=U.trim(),V=F.trim(),W=D.trim(),H=!0,Z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,C);else{let k=Bm(s,S,"vertex"),K=Bm(s,C,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+k+`
`+K)}else B!==""?st("WebGLProgram: Program Info Log:",B):(V===""||W==="")&&(Z=!1);Z&&(R.diagnostics={runnable:H,programLog:B,vertexShader:{log:V,prefix:_},fragmentShader:{log:W,prefix:m}})}s.deleteShader(S),s.deleteShader(C),x=new Io(s,p),y=W1(s,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,N1)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=U1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=C,this}var nb=0,Cf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Pf(e),t.set(e,n)),n}},Pf=class{constructor(e){this.id=nb++,this.code=e,this.usedTimes=0}};function ib(i){return i===Ks||i===Xa||i===qa}function sb(i,e,t,n,s,r){let o=new ho,a=new Cf,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,y,L,R,U,F){let D=R.fog,B=U.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=e.get(x.envMap||V,W),Z=h[x.type],k=n.precision;x.precision!==null&&(k=n.getMaxPrecision(x.precision),k!==x.precision&&st("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));let K=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,fe=K!==void 0?K.length:0,be=0;B.morphAttributes.position!==void 0&&(be=1),B.morphAttributes.normal!==void 0&&(be=2),B.morphAttributes.color!==void 0&&(be=3);let He,j,me,se;if(Z){let Ie=hs[Z];He=Ie.vertexShader,j=Ie.fragmentShader}else{He=x.vertexShader,j=x.fragmentShader;let Ie=a.getVertexShaderStage(x),ft=a.getFragmentShaderStage(x);a.update(x,Ie,ft),me=Ie.id,se=ft.id}let he=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),Ce=U.isInstancedMesh===!0,bt=U.isBatchedMesh===!0,Xe=!!x.map,it=!!x.matcap,xt=!!H,le=xt&&H.isPMREMTexture===!0,we=!!x.aoMap,xe=!!x.lightMap,Ue=!!x.bumpMap&&x.wireframe===!1,Ae=!!x.normalMap,ot=!!x.displacementMap,qe=!!x.emissiveMap,mt=!!x.metalnessMap,wt=!!x.roughnessMap,Tt=x.anisotropy>0,G=x.clearcoat>0,an=x.diffuseRoughness>0,St=x.dispersion>0,Ct=x.retroreflectivity>0,_e=x.iridescence>0,Jt=x.sheen>0,Je=x.transmission>0,je=Tt&&!!x.anisotropyMap,I=G&&!!x.clearcoatMap,w=G&&!!x.clearcoatNormalMap,X=G&&!!x.clearcoatRoughnessMap,de=an&&!!x.diffuseRoughnessMap,re=_e&&!!x.iridescenceMap,Se=_e&&!!x.iridescenceThicknessMap,Te=Jt&&!!x.sheenColorMap,ne=Jt&&!!x.sheenRoughnessMap,Q=!!x.specularMap,ve=!!x.specularColorMap,Be=!!x.specularIntensityMap,O=Je&&!!x.transmissionMap,ee=Je&&!!x.thicknessMap,ie=!!x.gradientMap,ge=!!x.alphaMap,Ee=x.alphaTest>0,Pe=!!x.alphaHash,tt=!!x.extensions,ce=ls;x.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(ce=i.toneMapping);let lt=le?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,We={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:He,fragmentShader:j,defines:x.defines,customVertexShaderID:me,customFragmentShaderID:se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:bt,batchingColor:bt&&U._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&U.instanceColor!==null,instancingMorph:Ce&&U.morphTexture!==null,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Rt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Xe,matcap:it,envMap:xt,envMapMode:xt&&H.mapping,envMapPMREM:le,envMapMaxLod:le?lt.length-1:null,envMapSize:le?lt[0].width:null,aoMap:we,lightMap:xe,bumpMap:Ue,normalMap:Ae,displacementMap:ot,emissiveMap:qe,normalMapObjectSpace:Ae&&x.normalMapType===am,normalMapTangentSpace:Ae&&x.normalMapType===Du,packedNormalMap:Ae&&x.normalMapType===Du&&ib(x.normalMap.format),metalnessMap:mt,roughnessMap:wt,anisotropy:Tt,anisotropyMap:je,clearcoat:G,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:X,diffuseRoughness:an,diffuseRoughnessMap:de,dispersion:St,retroreflection:Ct,iridescence:_e,iridescenceMap:re,iridescenceThicknessMap:Se,sheen:Jt,sheenColorMap:Te,sheenRoughnessMap:ne,specularMap:Q,specularColorMap:ve,specularIntensityMap:Be,transmission:Je,transmissionMap:O,thicknessMap:ee,gradientMap:ie,opaque:x.transparent===!1&&x.blending===Ro&&x.alphaToCoverage===!1,alphaMap:ge,alphaTest:Ee,alphaHash:Pe,combine:x.combine,mapUv:Xe&&f(x.map.channel),aoMapUv:we&&f(x.aoMap.channel),lightMapUv:xe&&f(x.lightMap.channel),bumpMapUv:Ue&&f(x.bumpMap.channel),normalMapUv:Ae&&f(x.normalMap.channel),displacementMapUv:ot&&f(x.displacementMap.channel),emissiveMapUv:qe&&f(x.emissiveMap.channel),metalnessMapUv:mt&&f(x.metalnessMap.channel),roughnessMapUv:wt&&f(x.roughnessMap.channel),anisotropyMapUv:je&&f(x.anisotropyMap.channel),clearcoatMapUv:I&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:re&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:ne&&f(x.sheenRoughnessMap.channel),specularMapUv:Q&&f(x.specularMap.channel),specularColorMapUv:ve&&f(x.specularColorMap.channel),specularIntensityMapUv:Be&&f(x.specularIntensityMap.channel),transmissionMapUv:O&&f(x.transmissionMap.channel),thicknessMapUv:ee&&f(x.thicknessMap.channel),alphaMapUv:ge&&f(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ae||Tt),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(Xe||ge),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&Ae===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ue,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:be,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:Xe&&x.map.isVideoTexture===!0&&Rt.getTransfer(x.map.colorSpace)===Ot,decodeVideoTextureEmissive:qe&&x.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(x.emissiveMap.colorSpace)===Ot,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Un,flipSided:x.side===mn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:tt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&x.extensions.multiDraw===!0||bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function _(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)y.push(L),y.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(m(y,x),g(y,x)),y.push(x.customProgramCacheKey),y.join()}function m(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function g(x,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function M(x){let y=h[x.type],L;if(y){let R=hs[y];L=$a.clone(R.uniforms)}else L=x.uniforms;return L}function T(x,y){let L=u.get(y);return L!==void 0?++L.usedTimes:(L=new tb(i,y,x,s),c.push(L),u.set(y,L)),L}function S(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function C(x){a.remove(x)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:M,acquireProgram:T,releaseProgram:S,releaseShaderCache:C,programs:c,dispose:b}}function rb(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ob(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Hm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Wm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,p,_,m,g){let M=i[e];return M===void 0?(M={id:h.id,object:h,geometry:f,material:p,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:g},i[e]=M):(M.id=h.id,M.object=h,M.geometry=f,M.material=p,M.materialVariant=o(h),M.groupOrder=_,M.renderOrder=h.renderOrder,M.z=m,M.group=g),e++,M}function l(h,f,p,_,m,g,M){M.reversedDepth===!0&&(m=-m);let T=a(h,f,p,_,m,g);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):t.push(T)}function c(h,f,p,_,m,g){let M=a(h,f,p,_,m,g);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):t.unshift(M)}function u(h,f){t.length>1&&t.sort(h||ob),n.length>1&&n.sort(f||Hm),s.length>1&&s.sort(f||Hm)}function d(){for(let h=e,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function ab(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Wm,i.set(n,[o])):s>=r.length?(o=new Wm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function lb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new Ne};break;case"SpotLight":t={position:new P,direction:new P,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function cb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ub=0;function hb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function db(i){let e=new lb,t=cb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new Et,o=new Et;function a(c){let u=0,d=0,h=0,f=0,p=0,_=0,m=0,g=0,M=0,T=0,S=0,C=0,b=0,x=0,y=0,L=0;c.sort(hb);for(let U=0,F=c.length;U<F;U++){let D=c[U],B=D.color,V=D.intensity,W=D.distance,H=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ks?H=D.shadow.map.texture:H=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=B.r*V,d+=B.g*V,h+=B.b*V;else if(D.isSunLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let k=D.shadow,K=t.get(D);K.shadowIntensity=k.intensity,K.shadowBias=k.bias,K.shadowNormalBias=k.normalBias,K.shadowRadius=k.radius,K.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=H;let fe=k.getViewportCount();for(let be=0;be<fe;be++)n.sunShadowMatrix[_+be]=k.getMatrix(be),n.sunShadowCascade[_+be]=k._cascadeData[be];_+=fe,p++}n.sun[f]=Z,f++}else if(D.isDirectionalLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let k=D.shadow,K=t.get(D);K.shadowIntensity=k.intensity,K.shadowBias=k.bias,K.shadowNormalBias=k.normalBias,K.shadowRadius=k.radius,K.shadowMapSize=k.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=D.shadow.matrix,C++}n.directional[m]=Z,m++}else if(D.isSpotLight){let Z=e.get(D);Z.position.setFromMatrixPosition(D.matrixWorld),Z.color.copy(B).multiplyScalar(V),Z.distance=W,Z.coneCos=Math.cos(D.angle),Z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Z.decay=D.decay,n.spot[M]=Z;let k=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,k.updateMatrices(D),D.castShadow&&L++),n.spotLightMatrix[M]=k.matrix,D.castShadow){let K=t.get(D);K.shadowIntensity=k.intensity,K.shadowBias=k.bias,K.shadowNormalBias=k.normalBias,K.shadowRadius=k.radius,K.shadowMapSize=k.mapSize,n.spotShadow[M]=K,n.spotShadowMap[M]=H,x++}M++}else if(D.isRectAreaLight){let Z=e.get(D);Z.color.copy(B).multiplyScalar(V),Z.halfWidth.set(D.width*.5,0,0),Z.halfHeight.set(0,D.height*.5,0),n.rectArea[T]=Z,T++}else if(D.isPointLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),Z.distance=D.distance,Z.decay=D.decay,D.castShadow){let k=D.shadow,K=t.get(D);K.shadowIntensity=k.intensity,K.shadowBias=k.bias,K.shadowNormalBias=k.normalBias,K.shadowRadius=k.radius,K.shadowMapSize=k.mapSize,K.shadowCameraNear=k.camera.near,K.shadowCameraFar=k.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=D.shadow.matrix,b++}n.point[g]=Z,g++}else if(D.isHemisphereLight){let Z=e.get(D);Z.skyColor.copy(D.color).multiplyScalar(V),Z.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[S]=Z,S++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let R=n.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==M||R.rectAreaLength!==T||R.hemiLength!==S||R.numSunShadows!==p||R.numDirectionalShadows!==C||R.numPointShadows!==b||R.numSpotShadows!==x||R.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=T,n.point.length=g,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-L,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=L,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=M,R.rectAreaLength=T,R.hemiLength=S,R.numSunShadows=p,R.numDirectionalShadows=C,R.numPointShadows=b,R.numSpotShadows=x,R.numSpotMaps=y,n.version=ub++)}function l(c,u){let d=0,h=0,f=0,p=0,_=0,m=0,g=u.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){let S=c[M];if(S.isSunLight){let C=n.sun[d];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(g),d++}else if(S.isDirectionalLight){let C=n.directional[h];C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),h++}else if(S.isSpotLight){let C=n.spot[p];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let C=n.rectArea[_];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),C.halfWidth.set(S.width*.5,0,0),C.halfHeight.set(0,S.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let C=n.hemi[m];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Xm(i){let e=new db(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function fb(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Xm(i),e.set(s,[a])):r>=o.length?(a=new Xm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var pb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mb=`uniform sampler2D shadow_pass;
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
}`,gb=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],xb=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],qm=new Et,Za=new P,bf=new P;function _b(i,e,t){let n=new Xs,s=new oe,r=new oe,o=new Gt,a=new Nc,l=new Uc,c={},u=t.maxTextureSize,d={[as]:mn,[mn]:as,[Un]:Un},h=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:pb,fragmentShader:mb}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new Lt;p.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Oe(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wr;let g=this.type;this.render=function(b,x,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===G0&&(st("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wr);let L=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Gi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=g!==this.type;D&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(V=>V.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,V=b.length;B<V;B++){let W=b[B],H=W.shadow;if(H===void 0){st("WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Z=H.getFrameExtents();s.multiply(Z),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,H.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=k,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Eo){if(W.isPointLight){st("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new xn(s.x,s.y,{format:Ks,type:Fn,minFilter:$n,magFilter:$n,generateMipmaps:!1}),H.map.texture.name=W.name+".shadowMap",H.map.depthTexture=new Ts(s.x,s.y,Jn),H.map.depthTexture.name=W.name+".shadowMapDepth",H.map.depthTexture.format=is,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=nn,H.map.depthTexture.magFilter=nn}else W.isPointLight?(H.map=new Ka(s.x),H.map.depthTexture=new Sa(s.x,Vi)):(H.map=new xn(s.x,s.y),H.map.depthTexture=new Ts(s.x,s.y,Vi)),H.map.depthTexture.name=W.name+".shadowMap",H.map.depthTexture.format=is,this.type===wr?(H.map.depthTexture.compareFunction=k?uf:cf,H.map.depthTexture.minFilter=$n,H.map.depthTexture.magFilter=$n):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=nn,H.map.depthTexture.magFilter=nn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let K=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();W.isPointLight!==!0&&H.updateMatrices(W,y);let fe=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:y.layers;for(let be=0;be<K;be++){let He=H.getCamera(be);if(W.isPointLight){let j=H.camera,me=H.matrix,se=W.distance||j.far;se!==j.far&&(j.far=se,j.updateProjectionMatrix()),Za.setFromMatrixPosition(W.matrixWorld),j.position.copy(Za),bf.copy(j.position),bf.add(gb[be]),j.up.copy(xb[be]),j.lookAt(bf),j.updateMatrixWorld(),me.makeTranslation(-Za.x,-Za.y,-Za.z),qm.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),H._frustum.setFromProjectionMatrix(qm,j.coordinateSystem,j.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,be),i.clear();else{be===0&&(i.setRenderTarget(H.map),i.clear());let j=H.getViewport(be);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),F.viewport(o)}n=H.getFrustum(be),S(x,y,He,W,fe,this.type)}H.isPointLightShadow!==!0&&this.type===Eo&&M(H,y),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(L,R,U)};function M(b,x){let y=e.update(_);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new xn(s.x,s.y,{format:Ks,type:Fn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,y,h,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,y,f,_,null)}function T(b,x,y,L){let R=null,U=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)R=U;else if(R=y.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=R.uuid,D=x.uuid,B=c[F];B===void 0&&(B={},c[F]=B);let V=B[D];V===void 0&&(V=R.clone(),B[D]=V,x.addEventListener("dispose",C)),R=V}if(R.visible=x.visible,R.wireframe=x.wireframe,L===Eo?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=y}return R}function S(b,x,y,L,R,U){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===Eo)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let B=e.update(b),V=b.material;if(Array.isArray(V)){let W=B.groups;for(let H=0,Z=W.length;H<Z;H++){let k=W[H],K=V[k.materialIndex];if(K&&K.visible){let fe=T(b,K,L,U);b.onBeforeShadow(i,b,x,y,B,fe,k),i.renderBufferDirect(y,null,B,fe,b,k),b.onAfterShadow(i,b,x,y,B,fe,k)}}}else if(V.visible){let W=T(b,V,L,U);b.onBeforeShadow(i,b,x,y,B,W,null),i.renderBufferDirect(y,null,B,W,b,null),b.onAfterShadow(i,b,x,y,B,W,null)}}let D=b.children;for(let B=0,V=D.length;B<V;B++)S(D[B],x,y,L,R,U)}function C(b){b.target.removeEventListener("dispose",C);for(let y in c){let L=c[y],R=b.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function vb(i,e){function t(){let O=!1,ee=new Gt,ie=null,ge=new Gt(0,0,0,0);return{setMask:function(Ee){ie!==Ee&&!O&&(i.colorMask(Ee,Ee,Ee,Ee),ie=Ee)},setLocked:function(Ee){O=Ee},setClear:function(Ee,Pe,tt,ce,lt){lt===!0&&(Ee*=ce,Pe*=ce,tt*=ce),ee.set(Ee,Pe,tt,ce),ge.equals(ee)===!1&&(i.clearColor(Ee,Pe,tt,ce),ge.copy(ee))},reset:function(){O=!1,ie=null,ge.set(-1,0,0,0)}}}function n(){let O=!1,ee=!1,ie=null,ge=null,Ee=null;return{setReversed:function(Pe){if(ee!==Pe){let tt=e.get("EXT_clip_control");Pe?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),ee=Pe;let ce=Ee;Ee=null,this.setClear(ce)}},getReversed:function(){return ee},setTest:function(Pe){Pe?ue(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(Pe){ie!==Pe&&!O&&(i.depthMask(Pe),ie=Pe)},setFunc:function(Pe){if(ee&&(Pe=xm[Pe]),ge!==Pe){switch(Pe){case pc:i.depthFunc(i.NEVER);break;case mc:i.depthFunc(i.ALWAYS);break;case gc:i.depthFunc(i.LESS);break;case oo:i.depthFunc(i.LEQUAL);break;case xc:i.depthFunc(i.EQUAL);break;case _c:i.depthFunc(i.GEQUAL);break;case vc:i.depthFunc(i.GREATER);break;case yc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=Pe}},setLocked:function(Pe){O=Pe},setClear:function(Pe){Ee!==Pe&&(Ee=Pe,ee&&(Pe=1-Pe),i.clearDepth(Pe))},reset:function(){O=!1,ie=null,ge=null,Ee=null,ee=!1}}}function s(){let O=!1,ee=null,ie=null,ge=null,Ee=null,Pe=null,tt=null,ce=null,lt=null;return{setTest:function(We){O||(We?ue(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(We){ee!==We&&!O&&(i.stencilMask(We),ee=We)},setFunc:function(We,Ie,ft){(ie!==We||ge!==Ie||Ee!==ft)&&(i.stencilFunc(We,Ie,ft),ie=We,ge=Ie,Ee=ft)},setOp:function(We,Ie,ft){(Pe!==We||tt!==Ie||ce!==ft)&&(i.stencilOp(We,Ie,ft),Pe=We,tt=Ie,ce=ft)},setLocked:function(We){O=We},setClear:function(We){lt!==We&&(i.clearStencil(We),lt=We)},reset:function(){O=!1,ee=null,ie=null,ge=null,Ee=null,Pe=null,tt=null,ce=null,lt=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],_=null,m=!1,g=null,M=null,T=null,S=null,C=null,b=null,x=null,y=new Ne(0,0,0),L=0,R=!1,U=null,F=null,D=null,B=null,V=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Z=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(k)[1]),H=Z>=1):k.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),H=Z>=2);let K=null,fe={},be=i.getParameter(i.SCISSOR_BOX),He=i.getParameter(i.VIEWPORT),j=new Gt().fromArray(be),me=new Gt().fromArray(He);function se(O,ee,ie,ge){let Ee=new Uint8Array(4),Pe=i.createTexture();i.bindTexture(O,Pe),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<ie;tt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(ee+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return Pe}let he={};he[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(i.DEPTH_TEST),o.setFunc(oo),Ae(!1),ot(Vd),ue(i.CULL_FACE),xe(Gi);function ue(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function Ce(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function bt(O,ee){return O===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===ee&&h[i.READ_FRAMEBUFFER]===ee?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ee),h[i.DRAW_FRAMEBUFFER]=ee,h[i.READ_FRAMEBUFFER]=ee,!0):h[O]===ee?!1:(i.bindFramebuffer(O,ee),h[O]=ee,!0)}function Xe(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),h[O]||null}function it(O,ee){let ie=p,ge=!1;if(O){ie=f.get(ee),ie===void 0&&(ie=[],f.set(ee,ie));let Ee=O.textures;if(ie.length!==Ee.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,tt=Ee.length;Pe<tt;Pe++)ie[Pe]=i.COLOR_ATTACHMENT0+Pe;ie.length=Ee.length,ge=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,ge=!0);ge&&i.drawBuffers(ie)}function xt(O){return _!==O?(i.useProgram(O),_=O,!0):!1}let le={[Rs]:i.FUNC_ADD,[V0]:i.FUNC_SUBTRACT,[H0]:i.FUNC_REVERSE_SUBTRACT};le[W0]=i.MIN,le[X0]=i.MAX;let we={[$c]:i.ZERO,[Co]:i.ONE,[q0]:i.SRC_COLOR,[Xd]:i.SRC_ALPHA,[j0]:i.SRC_ALPHA_SATURATE,[J0]:i.DST_COLOR,[$0]:i.DST_ALPHA,[Y0]:i.ONE_MINUS_SRC_COLOR,[qd]:i.ONE_MINUS_SRC_ALPHA,[K0]:i.ONE_MINUS_DST_COLOR,[Z0]:i.ONE_MINUS_DST_ALPHA,[Q0]:i.CONSTANT_COLOR,[em]:i.ONE_MINUS_CONSTANT_COLOR,[tm]:i.CONSTANT_ALPHA,[nm]:i.ONE_MINUS_CONSTANT_ALPHA};function xe(O,ee,ie,ge,Ee,Pe,tt,ce,lt,We){if(O===Gi){m===!0&&(Ce(i.BLEND),m=!1);return}if(m===!1&&(ue(i.BLEND),m=!0),O!==Yc){if(O!==g||We!==R){if((M!==Rs||C!==Rs)&&(i.blendEquation(i.FUNC_ADD),M=Rs,C=Rs),We)switch(O){case Ro:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Es:i.blendFunc(i.ONE,i.ONE);break;case Hd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",O);break}else switch(O){case Ro:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hd:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wd:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",O);break}T=null,S=null,b=null,x=null,y.set(0,0,0),L=0,g=O,R=We}return}Ee=Ee||ee,Pe=Pe||ie,tt=tt||ge,(ee!==M||Ee!==C)&&(i.blendEquationSeparate(le[ee],le[Ee]),M=ee,C=Ee),(ie!==T||ge!==S||Pe!==b||tt!==x)&&(i.blendFuncSeparate(we[ie],we[ge],we[Pe],we[tt]),T=ie,S=ge,b=Pe,x=tt),(ce.equals(y)===!1||lt!==L)&&(i.blendColor(ce.r,ce.g,ce.b,lt),y.copy(ce),L=lt),g=O,R=!1}function Ue(O,ee){O.side===Un?Ce(i.CULL_FACE):ue(i.CULL_FACE);let ie=O.side===mn;ee&&(ie=!ie),Ae(ie),O.blending===Ro&&O.transparent===!1?xe(Gi):xe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let ge=O.stencilWrite;a.setTest(ge),ge&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),mt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(O){U!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),U=O)}function ot(O){O!==k0?(ue(i.CULL_FACE),O!==F&&(O===Vd?i.cullFace(i.BACK):O===z0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),F=O}function qe(O){O!==D&&(H&&i.lineWidth(O),D=O)}function mt(O,ee,ie){O?(ue(i.POLYGON_OFFSET_FILL),(B!==ee||V!==ie)&&(B=ee,V=ie,o.getReversed()&&(ee=-ee,ie=-ie),i.polygonOffset(ee,ie))):Ce(i.POLYGON_OFFSET_FILL)}function wt(O){O?ue(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function Tt(O){O===void 0&&(O=i.TEXTURE0+W-1),K!==O&&(i.activeTexture(O),K=O)}function G(O,ee,ie){ie===void 0&&(K===null?ie=i.TEXTURE0+W-1:ie=K);let ge=fe[ie];ge===void 0&&(ge={type:void 0,texture:void 0},fe[ie]=ge),(ge.type!==O||ge.texture!==ee)&&(K!==ie&&(i.activeTexture(ie),K=ie),i.bindTexture(O,ee||he[O]),ge.type=O,ge.texture=ee)}function an(){let O=fe[K];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function St(){try{i.compressedTexImage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function Ct(){try{i.compressedTexImage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function _e(){try{i.texSubImage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function Jt(){try{i.texSubImage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function Je(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function je(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function I(){try{i.texStorage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function w(){try{i.texStorage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function X(){try{i.texImage2D(...arguments)}catch(O){Qe("WebGLState:",O)}}function de(){try{i.texImage3D(...arguments)}catch(O){Qe("WebGLState:",O)}}function re(O){return d[O]!==void 0?d[O]:i.getParameter(O)}function Se(O,ee){d[O]!==ee&&(i.pixelStorei(O,ee),d[O]=ee)}function Te(O){j.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),j.copy(O))}function ne(O){me.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),me.copy(O))}function Q(O,ee){let ie=c.get(ee);ie===void 0&&(ie=new WeakMap,c.set(ee,ie));let ge=ie.get(O);ge===void 0&&(ge=i.getUniformBlockIndex(ee,O.name),i.uniformBlockBinding(ee,ge,ge),ie.set(O,ge))}function ve(O,ee,ie){let Ee=c.get(ee).get(O);l[Ee]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ee,ie),l[Ee]=ie)}function Be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},K=null,fe={},h={},l={},f=new WeakMap,p=[],_=null,m=!1,g=null,M=null,T=null,S=null,C=null,b=null,x=null,y=new Ne(0,0,0),L=0,R=!1,U=null,F=null,D=null,B=null,V=null,j.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ue,disable:Ce,bindFramebuffer:bt,getBoundFramebuffer:Xe,drawBuffers:it,useProgram:xt,setBlending:xe,setMaterial:Ue,setFlipSided:Ae,setCullFace:ot,setLineWidth:qe,setPolygonOffset:mt,setScissorTest:wt,activeTexture:Tt,bindTexture:G,unbindTexture:an,compressedTexImage2D:St,compressedTexImage3D:Ct,texImage2D:X,texImage3D:de,pixelStorei:Se,getParameter:re,updateUBOMapping:Q,uniformBlockBinding:ve,texStorage2D:I,texStorage3D:w,texSubImage2D:_e,texSubImage3D:Jt,compressedTexSubImage2D:Je,compressedTexSubImage3D:je,scissor:Te,viewport:ne,reset:Be}}function yb(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new oe,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,_=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return m?new OffscreenCanvas(I,w):lo("canvas")}function M(I,w,X){let de=1,re=je(I);if((re.width>X||re.height>X)&&(de=X/Math.max(re.width,re.height)),de<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Se=Math.floor(de*re.width),Te=Math.floor(de*re.height);h===void 0&&(h=g(Se,Te));let ne=w?g(Se,Te):h;return ne.width=Se,ne.height=Te,ne.getContext("2d").drawImage(I,0,0,Se,Te),st("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+Se+"x"+Te+")."),ne}else return"data"in I&&st("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),I;return I}function T(I){return I.type===Jn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function S(I){i.generateMipmap(I)}function C(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(I,w,X,de,re,Se=!1){if(I!==null){if(i[I]!==void 0)return i[I];st("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Te;de&&(Te=e.get("EXT_texture_norm16"),Te||st("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=w;if(w===i.RED&&(X===i.FLOAT&&(ne=i.R32F),X===i.HALF_FLOAT&&(ne=i.R16F),X===i.UNSIGNED_BYTE&&(ne=i.R8),X===i.UNSIGNED_SHORT&&Te&&(ne=Te.R16_EXT),X===i.SHORT&&Te&&(ne=Te.R16_SNORM_EXT)),w===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(ne=i.R8UI),X===i.UNSIGNED_SHORT&&(ne=i.R16UI),X===i.UNSIGNED_INT&&(ne=i.R32UI),X===i.BYTE&&(ne=i.R8I),X===i.SHORT&&(ne=i.R16I),X===i.INT&&(ne=i.R32I)),w===i.RG&&(X===i.FLOAT&&(ne=i.RG32F),X===i.HALF_FLOAT&&(ne=i.RG16F),X===i.UNSIGNED_BYTE&&(ne=i.RG8),X===i.UNSIGNED_SHORT&&Te&&(ne=Te.RG16_EXT),X===i.SHORT&&Te&&(ne=Te.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(ne=i.RG8UI),X===i.UNSIGNED_SHORT&&(ne=i.RG16UI),X===i.UNSIGNED_INT&&(ne=i.RG32UI),X===i.BYTE&&(ne=i.RG8I),X===i.SHORT&&(ne=i.RG16I),X===i.INT&&(ne=i.RG32I)),w===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),X===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),X===i.UNSIGNED_INT&&(ne=i.RGB32UI),X===i.BYTE&&(ne=i.RGB8I),X===i.SHORT&&(ne=i.RGB16I),X===i.INT&&(ne=i.RGB32I)),w===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),X===i.UNSIGNED_INT&&(ne=i.RGBA32UI),X===i.BYTE&&(ne=i.RGBA8I),X===i.SHORT&&(ne=i.RGBA16I),X===i.INT&&(ne=i.RGBA32I)),w===i.RGB&&(X===i.UNSIGNED_SHORT&&Te&&(ne=Te.RGB16_EXT),X===i.SHORT&&Te&&(ne=Te.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),w===i.RGBA){let Q=Se?fa:Rt.getTransfer(re);X===i.FLOAT&&(ne=i.RGBA32F),X===i.HALF_FLOAT&&(ne=i.RGBA16F),X===i.UNSIGNED_BYTE&&(ne=Q===Ot?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&Te&&(ne=Te.RGBA16_EXT),X===i.SHORT&&Te&&(ne=Te.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function x(I,w){let X;return I?w===null||w===Vi||w===Ar?X=i.DEPTH24_STENCIL8:w===Jn?X=i.DEPTH32F_STENCIL8:w===Po&&(X=i.DEPTH24_STENCIL8,st("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Vi||w===Ar?X=i.DEPTH_COMPONENT24:w===Jn?X=i.DEPTH_COMPONENT32F:w===Po&&(X=i.DEPTH_COMPONENT16),X}function y(I,w){return T(I)===!0||I.isFramebufferTexture&&I.minFilter!==nn&&I.minFilter!==$n?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function L(I){let w=new WeakRef(I);n.get(I).__ref=w,p.add(w),_.register(I,w,w)}function R(I){let w=n.get(I).__ref;w!==void 0&&(p.delete(w),_.unregister(w))}function U(I){D(I.target)}function F(I){B(I.target)}function D(I){I.removeEventListener("dispose",U),R(I),W(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&d.delete(I)}function B(I){I.removeEventListener("dispose",F),R(I),Z(I)}function V(){for(let I of p){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?B(w):D(w))}p.clear(),d.clear()}function W(I){let w=n.get(I);if(w.__webglInit===void 0)return;let X=I.source,de=f.get(X);if(de){let re=de[w.__cacheKey];re.usedTimes--,re.usedTimes===0&&H(I),Object.keys(de).length===0&&f.delete(X)}n.remove(I)}function H(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let X=I.source,de=f.get(X);delete de[w.__cacheKey],o.memory.textures--}function Z(I){let w=n.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let X=I.depthTexture;if(X&&X.renderTarget===I&&D(X),I.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(w.__webglFramebuffer[re]))for(let Se=0;Se<w.__webglFramebuffer[re].length;Se++)i.deleteFramebuffer(w.__webglFramebuffer[re][Se]);else i.deleteFramebuffer(w.__webglFramebuffer[re]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[re])}else{if(Array.isArray(w.__webglFramebuffer))for(let re=0;re<w.__webglFramebuffer.length;re++)i.deleteFramebuffer(w.__webglFramebuffer[re]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let re=0;re<w.__webglColorRenderbuffer.length;re++)w.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[re]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let de=I.textures;for(let re=0,Se=de.length;re<Se;re++){let Te=n.get(de[re]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),o.memory.textures--),n.remove(de[re])}n.remove(I)}let k=0;function K(){k=0}function fe(){return k}function be(I){k=I}function He(){let I=k;return I>=s.maxTextures&&st("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,I}function j(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function me(I,w){let X=n.get(I);if(I.isVideoTexture&&Jt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){let de=I.image;if(de===null)st("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)st("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(X,I,w);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+w)}function se(I,w){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){xe(X,I,w);return}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+w)}function he(I,w){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){xe(X,I,w);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+w)}function ue(I,w){let X=n.get(I);if(I.version>0&&X.__version!==I.version){Ue(X,I,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+w)}let Ce={[wi]:i.REPEAT,[ns]:i.CLAMP_TO_EDGE,[Mc]:i.MIRRORED_REPEAT},bt={[nn]:i.NEAREST,[Zc]:i.NEAREST_MIPMAP_NEAREST,[tf]:i.NEAREST_MIPMAP_LINEAR,[$n]:i.LINEAR,[rm]:i.LINEAR_MIPMAP_NEAREST,[Tr]:i.LINEAR_MIPMAP_LINEAR},Xe={[cm]:i.NEVER,[hf]:i.ALWAYS,[um]:i.LESS,[cf]:i.LEQUAL,[hm]:i.EQUAL,[uf]:i.GEQUAL,[dm]:i.GREATER,[fm]:i.NOTEQUAL};function it(I,w){let X=w.magFilter,de=w.minFilter;if(w.type===Jn&&w.format!==is&&w.format!==cs&&e.has("OES_texture_float_linear")===!1&&((X!==nn||de!==nn&&de!==Zc)&&bi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=nn,de=de!==nn&&de!==$n&&w.mipmaps.length>0?Zc:nn),i.texParameteri(I,i.TEXTURE_WRAP_S,Ce[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Ce[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Ce[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,bt[X]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,bt[de]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Xe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===nn||w.minFilter!==tf&&w.minFilter!==Tr||w.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function xt(I,w){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",U),L(w));let de=w.source,re=f.get(de);re===void 0&&(re={},f.set(de,re));let Se=j(w);if(Se!==I.__cacheKey){re[Se]===void 0&&(re[Se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),re[Se].usedTimes++;let Te=re[I.__cacheKey];Te!==void 0&&(re[I.__cacheKey].usedTimes--,Te.usedTimes===0&&H(w)),I.__cacheKey=Se,I.__webglTexture=re[Se].texture}return X}function le(I,w,X){return Math.floor(Math.floor(I/X)/w)}function we(I,w,X,de){let Se=I.updateRanges;if(Se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,X,de,w.data);else{Se.sort((Be,O)=>Be.start-O.start);let Te=0;for(let Be=1;Be<Se.length;Be++){let O=Se[Te],ee=Se[Be],ie=O.start+O.count,ge=le(ee.start,w.width,4),Ee=le(O.start,w.width,4);ee.start<=ie+1&&ge===Ee&&le(ee.start+ee.count-1,w.width,4)===ge?O.count=Math.max(O.count,ee.start+ee.count-O.start):(++Te,Se[Te]=ee)}Se.length=Te+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Be=0,O=Se.length;Be<O;Be++){let ee=Se[Be],ie=Math.floor(ee.start/4),ge=Math.ceil(ee.count/4),Ee=ie%w.width,Pe=Math.floor(ie/w.width),tt=ge,ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(i.TEXTURE_2D,0,Ee,Pe,tt,ce,X,de,w.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function xe(I,w,X){let de=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(de=i.TEXTURE_3D);let re=xt(I,w),Se=w.source;t.bindTexture(de,I.__webglTexture,i.TEXTURE0+X);let Te=n.get(Se);if(Se.version!==Te.__version||re===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ce=Rt.getPrimaries(Rt.workingColorSpace),lt=w.colorSpace===Wi?null:Rt.getPrimaries(w.colorSpace),We=w.colorSpace===Wi||ce===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let Q=M(w.image,!1,s.maxTextureSize);Q=Je(w,Q);let ve=r.convert(w.format,w.colorSpace),Be=r.convert(w.type),O=b(w.internalFormat,ve,Be,w.normalized,w.colorSpace,w.isVideoTexture);it(de,w);let ee,ie=w.mipmaps,ge=w.isVideoTexture!==!0,Ee=Te.__version===void 0||re===!0,Pe=Se.dataReady,tt=y(w,Q);if(w.isDepthTexture)O=x(w.format===cs,w.type),Ee&&(ge?t.texStorage2D(i.TEXTURE_2D,1,O,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,O,Q.width,Q.height,0,ve,Be,null));else if(w.isDataTexture)if(ie.length>0){ge&&Ee&&t.texStorage2D(i.TEXTURE_2D,tt,O,ie[0].width,ie[0].height);for(let ce=0,lt=ie.length;ce<lt;ce++)ee=ie[ce],ge?Pe&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ee.width,ee.height,ve,Be,ee.data):t.texImage2D(i.TEXTURE_2D,ce,O,ee.width,ee.height,0,ve,Be,ee.data);w.generateMipmaps=!1}else ge?(Ee&&t.texStorage2D(i.TEXTURE_2D,tt,O,Q.width,Q.height),Pe&&we(w,Q,ve,Be)):t.texImage2D(i.TEXTURE_2D,0,O,Q.width,Q.height,0,ve,Be,Q.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ge&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,O,ie[0].width,ie[0].height,Q.depth);for(let ce=0,lt=ie.length;ce<lt;ce++)if(ee=ie[ce],w.format!==Hi)if(ve!==null)if(ge){if(Pe)if(w.layerUpdates.size>0){let We=Mf(ee.width,ee.height,w.format,w.type);for(let Ie of w.layerUpdates){let ft=ee.data.subarray(Ie*We/ee.data.BYTES_PER_ELEMENT,(Ie+1)*We/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Ie,ee.width,ee.height,1,ve,ft)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,ee.width,ee.height,Q.depth,ve,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,O,ee.width,ee.height,Q.depth,0,ee.data,0,0);else st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,ee.width,ee.height,Q.depth,ve,Be,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,O,ee.width,ee.height,Q.depth,0,ve,Be,ee.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ge&&Ee&&t.texStorage2D(i.TEXTURE_2D,tt,O,ie[0].width,ie[0].height);for(let ce=0,lt=ie.length;ce<lt;ce++)ee=ie[ce],w.format!==Hi?ve!==null?ge?Pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,ee.width,ee.height,ve,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,O,ee.width,ee.height,0,ee.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Pe&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ee.width,ee.height,ve,Be,ee.data):t.texImage2D(i.TEXTURE_2D,ce,O,ee.width,ee.height,0,ve,Be,ee.data)}else if(w.isDataArrayTexture)if(ge){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,O,Q.width,Q.height,Q.depth),Pe)if(w.layerUpdates.size>0){let ce=Mf(Q.width,Q.height,w.format,w.type);for(let lt of w.layerUpdates){let We=Q.data.subarray(lt*ce/Q.data.BYTES_PER_ELEMENT,(lt+1)*ce/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,Q.width,Q.height,1,ve,Be,We)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ve,Be,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,O,Q.width,Q.height,Q.depth,0,ve,Be,Q.data);else if(w.isData3DTexture)ge?(Ee&&t.texStorage3D(i.TEXTURE_3D,tt,O,Q.width,Q.height,Q.depth),Pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ve,Be,Q.data)):t.texImage3D(i.TEXTURE_3D,0,O,Q.width,Q.height,Q.depth,0,ve,Be,Q.data);else if(w.isFramebufferTexture){if(Ee)if(ge)t.texStorage2D(i.TEXTURE_2D,tt,O,Q.width,Q.height);else{let ce=Q.width,lt=Q.height;for(let We=0;We<tt;We++)t.texImage2D(i.TEXTURE_2D,We,O,ce,lt,0,ve,Be,null),ce>>=1,lt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ce=i.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ce){ce.appendChild(Q),d.add(w),ce.onpaint=ft=>{let Qt=ft.changedElements;for(let Qn of d)Qt.includes(Qn.image)&&(Qn.needsUpdate=!0)},ce.requestPaint();return}let lt;try{lt=ce.getElementImageDefaultSize(Q)}catch(ft){if(ft.name!=="InvalidStateError")throw ft;ce.requestPaint();return}let We=Math.ceil(lt.width),Ie=Math.ceil(lt.height);if(We===0||Ie===0)return;(Ee||I.__width!==We||I.__height!==Ie)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,We,Ie,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=We,I.__height=Ie),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:We,height:Ie}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ie.length>0){if(ge&&Ee){let ce=je(ie[0]);t.texStorage2D(i.TEXTURE_2D,tt,O,ce.width,ce.height)}for(let ce=0,lt=ie.length;ce<lt;ce++)ee=ie[ce],ge?Pe&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ve,Be,ee):t.texImage2D(i.TEXTURE_2D,ce,O,ve,Be,ee);w.generateMipmaps=!1}else if(ge){if(Ee){let ce=je(Q);t.texStorage2D(i.TEXTURE_2D,tt,O,ce.width,ce.height)}Pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,Be,Q)}else t.texImage2D(i.TEXTURE_2D,0,O,ve,Be,Q);T(w)&&w.mipmapsAutoUpdate===!0&&S(de),Te.__version=Se.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Ue(I,w,X){if(w.image.length!==6)return;let de=xt(I,w),re=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+X);let Se=n.get(re);if(re.version!==Se.__version||de===!0){t.activeTexture(i.TEXTURE0+X);let Te=Rt.getPrimaries(Rt.workingColorSpace),ne=w.colorSpace===Wi?null:Rt.getPrimaries(w.colorSpace),Q=w.colorSpace===Wi||Te===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ve=w.isCompressedTexture||w.image[0].isCompressedTexture,Be=w.image[0]&&w.image[0].isDataTexture,O=[];for(let Ie=0;Ie<6;Ie++)!ve&&!Be?O[Ie]=M(w.image[Ie],!0,s.maxCubemapSize):O[Ie]=Be?w.image[Ie].image:w.image[Ie],O[Ie]=Je(w,O[Ie]);let ee=O[0],ie=r.convert(w.format,w.colorSpace),ge=r.convert(w.type),Ee=b(w.internalFormat,ie,ge,w.normalized,w.colorSpace),Pe=w.isVideoTexture!==!0,tt=Se.__version===void 0||de===!0,ce=re.dataReady,lt=y(w,ee);it(i.TEXTURE_CUBE_MAP,w);let We;if(w.isDepthTexture){if(Ee=x(w.format===cs,w.type),tt)if(Pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ee,ee.width,ee.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ee,ee.width,ee.height,0,ie,ge,null)}else if(ve){Pe&&tt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Ee,ee.width,ee.height);for(let Ie=0;Ie<6;Ie++){We=O[Ie].mipmaps;for(let ft=0;ft<We.length;ft++){let Qt=We[ft];w.format!==Hi?ie!==null?Pe?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ft,0,0,Qt.width,Qt.height,ie,Qt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ft,Ee,Qt.width,Qt.height,0,Qt.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ft,0,0,Qt.width,Qt.height,ie,ge,Qt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ft,Ee,Qt.width,Qt.height,0,ie,ge,Qt.data)}}}else{if(We=w.mipmaps,Pe&&tt){We.length>0&&lt++;let Ie=je(O[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Ee,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(Be){Pe?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,O[Ie].width,O[Ie].height,ie,ge,O[Ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ee,O[Ie].width,O[Ie].height,0,ie,ge,O[Ie].data);for(let ft=0;ft<We.length;ft++){let Qn=We[ft].image[Ie].image;Pe?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ft+1,0,0,Qn.width,Qn.height,ie,ge,Qn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ft+1,Ee,Qn.width,Qn.height,0,ie,ge,Qn.data)}}else{Pe?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,ie,ge,O[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ee,ie,ge,O[Ie]);for(let ft=0;ft<We.length;ft++){let Qt=We[ft];Pe?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ft+1,0,0,ie,ge,Qt.image[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ft+1,Ee,ie,ge,Qt.image[Ie])}}}T(w)&&w.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Se.__version=re.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Ae(I,w,X,de,re,Se){let Te=r.convert(X.format,X.colorSpace),ne=r.convert(X.type),Q=b(X.internalFormat,Te,ne,X.normalized,X.colorSpace),ve=n.get(w),Be=n.get(X);if(Be.__renderTarget=w,!ve.__hasExternalTextures){let O=Math.max(1,w.width>>Se),ee=Math.max(1,w.height>>Se);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,Se,Q,O,ee,w.depth,0,Te,ne,null):t.texImage2D(re,Se,Q,O,ee,0,Te,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),_e(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,re,Be.__webglTexture,0,Ct(w)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,re,Be.__webglTexture,Se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(I,w,X){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let de=w.depthTexture,re=de&&de.isDepthTexture?de.type:null,Se=x(w.stencilBuffer,re),Te=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(w),Se,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(w),Se,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Se,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,I)}else{let de=w.textures;for(let re=0;re<de.length;re++){let Se=de[re],Te=r.convert(Se.format,Se.colorSpace),ne=r.convert(Se.type),Q=b(Se.internalFormat,Te,ne,Se.normalized,Se.colorSpace);_e(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(w),Q,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(w),Q,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Q,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qe(I,w,X){let de=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(w.depthTexture);re.__renderTarget=w;let Se=de?w.depthTexture.image[0]:w.depthTexture.image;(!re.__webglTexture||Se.width!==w.width||Se.height!==w.height)&&(Se.width=w.width,Se.height=w.height,w.depthTexture.needsUpdate=!0),de?ue(w.depthTexture,0):me(w.depthTexture,0);let Te=re.__webglTexture,ne=Ct(w),Q=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,ve=w.depthTexture.format===cs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===is)_e(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,Q,Te,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,ve,Q,Te,0);else if(w.depthTexture.format===cs)_e(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,Q,Te,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,ve,Q,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(I){let w=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let de=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),de){let re=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,de.removeEventListener("dispose",re)};de.addEventListener("dispose",re),w.__depthDisposeCallback=re}w.__boundDepthTexture=de}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(X)for(let de=0;de<6;de++)qe(w.__webglFramebuffer[de],I,de);else I.texture.mipmaps.length>0?qe(w.__webglFramebuffer[0],I,0):qe(w.__webglFramebuffer,I,0);else if(X){w.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[de]),w.__webglDepthbuffer[de]===void 0)w.__webglDepthbuffer[de]=i.createRenderbuffer(),ot(w.__webglDepthbuffer[de],I,!1);else{let re=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=w.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,Se)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ot(w.__webglDepthbuffer,I,!1);else{let re=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,Se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(I,w,X){let de=n.get(I);w!==void 0&&Ae(de.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&mt(I)}function Tt(I){let w=I.texture,X=n.get(I),de=n.get(w);I.addEventListener("dispose",F),L(I);let re=I.textures,Se=I.isWebGLCubeRenderTarget===!0,Te=re.length>1;if(Te||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=w.version,o.memory.textures++),Se){X.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(w.mipmaps.length>0){X.__webglFramebuffer[ne]=[];for(let Q=0;Q<w.mipmaps.length;Q++)X.__webglFramebuffer[ne][Q]=i.createFramebuffer()}else X.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(w.mipmaps.length>0){X.__webglFramebuffer=[];for(let ne=0;ne<w.mipmaps.length;ne++)X.__webglFramebuffer[ne]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Te)for(let ne=0,Q=re.length;ne<Q;ne++){let ve=n.get(re[ne]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&_e(I)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ne=0;ne<re.length;ne++){let Q=re[ne];X.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[ne]);let ve=r.convert(Q.format,Q.colorSpace),Be=r.convert(Q.type),O=b(Q.internalFormat,ve,Be,Q.normalized,Q.colorSpace,I.isXRRenderTarget===!0),ee=Ct(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,O,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,X.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(X.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Se){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),it(i.TEXTURE_CUBE_MAP,w);for(let ne=0;ne<6;ne++)if(w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)Ae(X.__webglFramebuffer[ne][Q],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Q);else Ae(X.__webglFramebuffer[ne],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);T(w)?S(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let ne=0,Q=re.length;ne<Q;ne++){let ve=re[ne],Be=n.get(ve),O=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(O=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,Be.__webglTexture),it(O,ve),Ae(X.__webglFramebuffer,I,ve,i.COLOR_ATTACHMENT0+ne,O,0),T(ve)&&S(O)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ne=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,de.__webglTexture),it(ne,w),w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)Ae(X.__webglFramebuffer[Q],I,w,i.COLOR_ATTACHMENT0,ne,Q);else Ae(X.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,ne,0);T(w)?S(ne):w.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&mt(I)}function G(I){let w=I.textures;for(let X=0,de=w.length;X<de;X++){let re=w[X];if(T(re)&&re.mipmapsAutoUpdate===!0){let Se=C(I),Te=n.get(re).__webglTexture;t.bindTexture(Se,Te),S(Se),t.unbindTexture()}}}let an=[];function St(I){if(I.samples>0){if(_e(I)===!1){let w=I.textures,X=I.width,de=I.height,re=i.COLOR_BUFFER_BIT,Se=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(I),ne=w.length>1;if(ne)for(let ve=0;ve<w.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let ve=0;ve<w.length;ve++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ve]);let Be=n.get(w[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Be,0)}i.blitFramebuffer(0,0,X,de,0,0,X,de,re,i.NEAREST),l===!0&&(an.length=0,an.push(i.COLOR_ATTACHMENT0+ve),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&an.push(Se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,an))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let ve=0;ve<w.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ve]);let Be=n.get(w[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,Be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ct(I){return Math.min(s.maxSamples,I.samples)}function _e(I){let w=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Jt(I){let w=o.render.frame;u.get(I)!==w&&(u.set(I,w),I.update())}function Je(I,w){let X=I.colorSpace,de=I.format,re=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==da&&X!==Wi&&(Rt.getTransfer(X)===Ot?(de!==Hi||re!==ni)&&st("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",X)),w}function je(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=He,this.resetTextureUnits=K,this.getTextureUnits=fe,this.setTextureUnits=be,this.setTexture2D=me,this.setTexture2DArray=se,this.setTexture3D=he,this.setTextureCube=ue,this.rebindTextures=wt,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=_e,this.dispose=V}function Mb(i,e){function t(n,s=Wi){let r,o=Rt.getTransfer(s);if(n===ni)return i.UNSIGNED_BYTE;if(n===Kc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===of)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nf)return i.BYTE;if(n===sf)return i.SHORT;if(n===Po)return i.UNSIGNED_SHORT;if(n===Jc)return i.INT;if(n===Vi)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===Fn)return i.HALF_FLOAT;if(n===af)return i.ALPHA;if(n===lf)return i.RGB;if(n===Hi)return i.RGBA;if(n===is)return i.DEPTH_COMPONENT;if(n===cs)return i.DEPTH_STENCIL;if(n===Qc)return i.RED;if(n===eu)return i.RED_INTEGER;if(n===Ks)return i.RG;if(n===tu)return i.RG_INTEGER;if(n===nu)return i.RGBA_INTEGER;if(n===Ga||n===Va||n===Ha||n===Wa)if(o===Ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===iu||n===su||n===ru||n===ou)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===iu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===su)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ru)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ou)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===au||n===lu||n===cu||n===uu||n===hu||n===Xa||n===du)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===au||n===lu)return o===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cu)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===uu)return r.COMPRESSED_R11_EAC;if(n===hu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Xa)return r.COMPRESSED_RG11_EAC;if(n===du)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fu||n===pu||n===mu||n===gu||n===xu||n===_u||n===vu||n===yu||n===Mu||n===Su||n===bu||n===wu||n===Tu||n===Au)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fu)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pu)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mu)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gu)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xu)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_u)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vu)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yu)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mu)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Su)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bu)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wu)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tu)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Au)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Eu||n===Ru||n===Cu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Eu)return o===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ru)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pu||n===Iu||n===qa||n===Lu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Iu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Sb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bb=`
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

}`,If=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ba(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new un({vertexShader:Sb,fragmentShader:bb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oe(new kt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lf=class extends ss{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new If,g={},M=t.getContextAttributes(),T=null,S=null,C=[],b=[],x=new oe,y=null,L=null,R=new Dn;R.viewport=new Gt;let U=new Dn;U.viewport=new Gt;let F=[R,U],D=new qc,B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let me=C[j];return me===void 0&&(me=new fo,C[j]=me),me.getTargetRaySpace()},this.getControllerGrip=function(j){let me=C[j];return me===void 0&&(me=new fo,C[j]=me),me.getGripSpace()},this.getHand=function(j){let me=C[j];return me===void 0&&(me=new fo,C[j]=me),me.getHandSpace()};function W(j){let me=b.indexOf(j.inputSource);if(me===-1)return;let se=C[me];se!==void 0&&(se.update(j.inputSource,j.frame,c||o),se.dispatchEvent({type:j.type,data:j.inputSource}))}function H(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Z);for(let j=0;j<C.length;j++){let me=b[j];me!==null&&(b[j]=null,C[j].disconnect(me))}B=null,V=null,m.reset();for(let j in g)delete g[j];if(e.setRenderTarget(T),f=null,h=null,d=null,s=null,S=null,He.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(x.width,x.height,!1),L!==null){let j=L.camera;j.fov=L.fov,j.zoom=L.zoom,j.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&st("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&st("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Z),M.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,he=null,ue=null;M.depth&&(ue=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=M.stencil?cs:is,he=M.stencil?Ar:Vi);let Ce={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Ce),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new xn(h.textureWidth,h.textureHeight,{format:Hi,type:ni,depthTexture:new Ts(h.textureWidth,h.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let se={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new xn(f.framebufferWidth,f.framebufferHeight,{format:Hi,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),He.setContext(s),He.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(j){for(let me=0;me<j.removed.length;me++){let se=j.removed[me],he=b.indexOf(se);he>=0&&(b[he]=null,C[he].disconnect(se))}for(let me=0;me<j.added.length;me++){let se=j.added[me],he=b.indexOf(se);if(he===-1){for(let Ce=0;Ce<C.length;Ce++)if(Ce>=b.length){b.push(se),he=Ce;break}else if(b[Ce]===null){b[Ce]=se,he=Ce;break}if(he===-1)break}let ue=C[he];ue&&ue.connect(se)}}function k(j,me){me===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(me.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let me=j.near,se=j.far;m.texture!==null&&(m.depthNear>0&&(me=m.depthNear),m.depthFar>0&&(se=m.depthFar)),D.near=U.near=R.near=me,D.far=U.far=R.far=se,(B!==D.near||V!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,V=D.far),D.layers.mask=j.layers.mask|6,R.layers.mask=D.layers.mask&-5,U.layers.mask=D.layers.mask&-3;let he=j.parent,ue=D.cameras;k(D,he);for(let Ce=0;Ce<ue.length;Ce++)k(ue[Ce],he);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&j.isPerspectiveCamera&&(L={camera:j,fov:j.fov,zoom:j.zoom}),K(j,D,he)};function K(j,me,se){se===null?j.matrix.copy(me.matrixWorld):(j.matrix.copy(se.matrixWorld),j.matrix.invert(),j.matrix.multiply(me.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(me.projectionMatrix),j.projectionMatrixInverse.copy(me.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=xr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(j){l=j,h!==null&&(h.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(j){return g[j]};let fe=null;function be(j,me){if(u=me.getViewerPose(c||o),p=me,u!==null){let se=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let he=!1;se.length!==D.cameras.length&&(D.cameras.length=0,he=!0);for(let Xe=0;Xe<se.length;Xe++){let it=se[Xe],xt=null;if(f!==null)xt=f.getViewport(it);else{let we=d.getViewSubImage(h,it);xt=we.viewport,Xe===0&&(e.setRenderTargetTextures(S,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(S))}let le=F[Xe];le===void 0&&(le=new Dn,le.layers.enable(Xe),le.viewport=new Gt,F[Xe]=le),le.matrix.fromArray(it.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(it.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(xt.x,xt.y,xt.width,xt.height),Xe===0&&(D.matrix.copy(le.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),he===!0&&D.cameras.push(le)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Xe=d.getDepthInformation(se[0]);Xe&&Xe.isValid&&Xe.texture&&m.init(Xe,s.renderState)}if(ue&&ue.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let Xe=0;Xe<se.length;Xe++){let it=se[Xe].camera;if(it){let xt=g[it];xt||(xt=new ba,g[it]=xt);let le=d.getCameraImage(it);xt.sourceTexture=le}}}}for(let se=0;se<C.length;se++){let he=b[se],ue=C[se];he!==null&&ue!==void 0&&ue.update(he,me,c||o)}fe&&fe(j,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),p=null}let He=new Ym;He.setAnimationLoop(be),this.setAnimationLoop=function(j){fe=j},this.dispose=function(){}}},wb=new Et,ig=new at;ig.set(-1,0,0,0,1,0,0,0,1);function Tb(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,_f(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,T,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&f(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,M,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===mn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===mn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=e.get(g),T=M.envMap,S=M.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(wb.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ig),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===mn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let M=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ab(i,e,t,n){let s={},r={};function o(M,T){let S=T.program;n.uniformBlockBinding(M,S,s[M.id])}function a(M,T){let S=s[M.id];S===void 0&&(p(M),S=l(M),s[M.id]=S,M.addEventListener("dispose",m));let C=T.program;n.updateUBOMapping(M,C);let b=e.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function l(M){let T=i.createBuffer(),S=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,S,C),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(M){let T=s[M.id],S=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,x=S.length;b<x;b++){let y=S[b];if(Array.isArray(y))for(let L=0,R=y.length;L<R;L++)u(y[L],b,L,C);else u(y,b,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,T,S,C){if(h(M,T,S,C)===!0){let b=M.__offset,x=M.value;if(Array.isArray(x)){let y=0;for(let L=0;L<x.length;L++){let R=x[L],U=_(R,!0);d(R,M.__data,y),y+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function d(M,T,S){typeof M=="number"||typeof M=="boolean"?T[S]=M:M.isMatrix3?(T[S]=M.elements[0],T[S+1]=M.elements[1],T[S+2]=M.elements[2],T[S+3]=0,T[S+4]=M.elements[3],T[S+5]=M.elements[4],T[S+6]=M.elements[5],T[S+7]=0,T[S+8]=M.elements[6],T[S+9]=M.elements[7],T[S+10]=M.elements[8],T[S+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-S),S):M.toArray(T,S)}function h(M,T,S,C){let b=M.value,x=T+"_"+S;if(Array.isArray(b)){C[x]===void 0&&(C[x]=[]);let y=C[x],L=!1;for(let R=0;R<b.length;R++)f(b[R],y,R)===!0&&(L=!0);return L}return f(b,C,x)}function f(M,T,S){if(T[S]===void 0)return typeof M=="number"||typeof M=="boolean"?T[S]=M:ArrayBuffer.isView(M)?T[S]=M.slice():T[S]=M.clone(),!0;{let C=T[S];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return T[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(C.equals(M)===!1)return C.copy(M),!0}}return!1}function p(M){let T=M.uniforms,S=0,C=16;for(let x=0,y=T.length;x<y;x++){let L=Array.isArray(T[x])?T[x]:[T[x]];for(let R=0,U=L.length;R<U;R++){let F=L[R],D=Array.isArray(F.value)?F.value:[F.value],B=Array.isArray(T[x])||Array.isArray(F.value),V=S;for(let H=0,Z=D.length;H<Z;H++){let k=D[H],K=_(k,B),fe=S%C,be=fe%K.boundary,He=fe+be;S+=be,He!==0&&C-He<K.storage&&(S+=C-He),H===0&&(V=S),S+=K.storage}let W=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new W((S-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}let b=S%C;return b>0&&(S+=C-b),M.__size=S,M.__cache={},this}function _(M,T){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?st("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):st("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(M){let T=M.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:g}}var Eb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),us=null;function Rb(){return us===null&&(us=new va(Eb,16,16,Ks,Fn),us.name="DFG_LUT",us.minFilter=$n,us.magFilter=$n,us.wrapS=ns,us.wrapT=ns,us.generateMipmaps=!1,us.needsUpdate=!0),us}var ku=class{constructor(e={}){let{canvas:t=pm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=ni}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=f,m=new Set([nu,tu,eu]),g=new Set([ni,Vi,Po,Ar,Kc,jc]),M=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,b=null,x=[],y=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,F=null,D=null,B=null,V=null;this._outputColorSpace=Ft;let W=0,H=0,Z=null,k=-1,K=null,fe=new Gt,be=new Gt,He=null,j=new Ne(0),me=0,se=t.width,he=t.height,ue=1,Ce=null,bt=null,Xe=new Gt(0,0,se,he),it=new Gt(0,0,se,he),xt=!1,le=new Xs,we=new Ac,xe=!1,Ue=!1,Ae=new Et,ot=new P,qe=new Gt,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wt=!1;function Tt(){return Z===null?ue:1}let G=n;function an(A,z){return t.getContext(A,z)}let St,Ct,_e,Jt,Je,je,I,w,X,de,re,Se,Te,ne,Q,ve,Be,O,ee,ie,ge,Ee,Pe;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",lt,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),G===null){let z="webgl2";if(G=an(z,A),G===null)throw an(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(A){throw t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),Qe("WebGLRenderer: "+A.message),A}function tt(){St=new kS(G),St.init(),ge=new Mb(G,St),Ct=new RS(G,St,e,ge),_e=new vb(G,St),Ct.reversedDepthBuffer&&h&&_e.buffers.depth.setReversed(!0),D=G.createFramebuffer(),B=G.createFramebuffer(),V=G.createFramebuffer(),Jt=new VS(G),Je=new rb,je=new yb(G,St,_e,Je,Ct,ge,Jt),I=new BS(R),w=new Gv(G),Ee=new AS(G,w),X=new zS(G,w,Jt,Ee),de=new WS(G,X,w,Ee,Jt),O=new HS(G,Ct,je),Q=new CS(Je),re=new sb(R,I,St,Ct,Ee,Q),Se=new Tb(R,Je),Te=new ab,ne=new fb(St),Be=new TS(R,I,_e,de,p,l),ve=new _b(R,de,Ct),Pe=new Ab(G,Jt,Ct,_e),ee=new ES(G,St,Jt),ie=new GS(G,St,Jt),Jt.programs=re.programs,R.capabilities=Ct,R.extensions=St,R.properties=Je,R.renderLists=Te,R.shadowMap=ve,R.state=_e,R.info=Jt}_!==ni&&(L=new qS(_,t.width,t.height,a,s,r));let ce=new Lf(R,G);this.xr=ce,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let A=St.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=St.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(A){A===void 0||A===ue||(ue=A,this.setSize(se,he,!1))},this.getSize=function(A){return A.set(se,he)},this.setSize=function(A,z,J=!0){if(ce.isPresenting){st("WebGLRenderer: Can't change size while VR device is presenting.");return}se=A,he=z,t.width=Math.floor(A*ue),t.height=Math.floor(z*ue),J===!0&&(t.style.width=A+"px",t.style.height=z+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(se*ue,he*ue).floor()},this.setDrawingBufferSize=function(A,z,J){se=A,he=z,ue=J,t.width=Math.floor(A*J),t.height=Math.floor(z*J),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(_===ni){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){st("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(fe)},this.getViewport=function(A){return A.copy(Xe)},this.setViewport=function(A,z,J,q){A.isVector4?Xe.set(A.x,A.y,A.z,A.w):Xe.set(A,z,J,q),_e.viewport(fe.copy(Xe).multiplyScalar(Tt()).round())},this.getScissor=function(A){return A.copy(it)},this.setScissor=function(A,z,J,q){A.isVector4?it.set(A.x,A.y,A.z,A.w):it.set(A,z,J,q),_e.scissor(be.copy(it).multiplyScalar(Tt()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(A){_e.setScissorTest(xt=A)},this.setOpaqueSort=function(A){Ce=A},this.setTransparentSort=function(A){bt=A},this.getClearColor=function(A){return A.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,J=!0){let q=0;if(A){let $=!1;if(Z!==null){let Re=Z.texture.format;$=m.has(Re)}if($){let Re=Z.texture.type,Fe=g.has(Re),Me=Be.getClearColor(),Le=Be.getClearAlpha(),$e=Me.r,nt=Me.g,yt=Me.b;Fe?(M[0]=$e,M[1]=nt,M[2]=yt,M[3]=Le,G.clearBufferuiv(G.COLOR,0,M)):(T[0]=$e,T[1]=nt,T[2]=yt,T[3]=Le,G.clearBufferiv(G.COLOR,0,T))}else q|=G.COLOR_BUFFER_BIT}z&&(q|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&G.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),L!==null&&L.dispose(),Be.dispose(),Te.dispose(),ne.dispose(),je.dispose(),Je.dispose(),I.dispose(),de.dispose(),X.dispose(),Ee.dispose(),Pe.dispose(),re.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Ls),ce.removeEventListener("sessionend",Bt),Li.stop()};function lt(A){A.preventDefault(),pa("WebGLRenderer: Context Lost."),U=!0}function We(){pa("WebGLRenderer: Context Restored."),U=!1;let A=Jt.autoReset,z=ve.enabled,J=ve.autoUpdate,q=ve.needsUpdate,$=ve.type;tt(),Jt.autoReset=A,ve.enabled=z,ve.autoUpdate=J,ve.needsUpdate=q,ve.type=$}function Ie(A){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ft(A){let z=A.target;z.removeEventListener("dispose",ft),Qt(z)}function Qt(A){Qn(A),Je.remove(A)}function Qn(A){let z=Je.get(A).programs;z!==void 0&&(z.forEach(function(J){re.releaseProgram(J)}),(A.isShaderMaterial||A.isNodeMaterial)&&re.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,J,q,$,Re){z===null&&(z=mt);let Fe=$.isMesh&&$.matrixWorld.determinantAffine()<0,Me=Rh(A,z,J,q,$);_e.setMaterial(q,Fe);let Le=J.index,$e=1;if(q.wireframe===!0){if(Le=X.getWireframeAttribute(J),Le===void 0)return;$e=2}let nt=J.drawRange,yt=J.attributes.position,ze=nt.start*$e,_t=(nt.start+nt.count)*$e;Re!==null&&(ze=Math.max(ze,Re.start*$e),_t=Math.min(_t,(Re.start+Re.count)*$e)),Le!==null?(ze=Math.max(ze,0),_t=Math.min(_t,Le.count)):yt!=null&&(ze=Math.max(ze,0),_t=Math.min(_t,yt.count));let zt=_t-ze;if(zt<0||zt===1/0)return;Ee.setup($,q,Me,J,Le);let Nt,ht=ee;if(Le!==null&&(Nt=w.get(Le),ht=ie,ht.setIndex(Nt)),$.isMesh)q.wireframe===!0?(_e.setLineWidth(q.wireframeLinewidth*Tt()),ht.setMode(G.LINES)):ht.setMode(G.TRIANGLES);else if($.isLine){let bn=q.linewidth;bn===void 0&&(bn=1),_e.setLineWidth(bn*Tt()),$.isLineSegments?ht.setMode(G.LINES):$.isLineLoop?ht.setMode(G.LINE_LOOP):ht.setMode(G.LINE_STRIP)}else $.isPoints?ht.setMode(G.POINTS):$.isSprite&&ht.setMode(G.TRIANGLES);if($.isBatchedMesh)if(St.get("WEBGL_multi_draw"))ht.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let bn=$._multiDrawStarts,ke=$._multiDrawCounts,wn=$._multiDrawCount,Pt=Le?w.get(Le).bytesPerElement:1,Bn=Je.get(q).currentProgram.getUniforms();for(let en=0;en<wn;en++)Bn.setValue(G,"_gl_DrawID",en),ht.render(bn[en]/Pt,ke[en])}else if($.isInstancedMesh)ht.renderInstances(ze,zt,$.count);else if(J.isInstancedBufferGeometry){let bn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,ke=Math.min(J.instanceCount,bn);ht.renderInstances(ze,zt,ke)}else ht.render(ze,zt)};function fi(A,z,J,q){F!==null&&A.isNodeMaterial&&F.setObject(q,A),xe===!0&&Q.setState(A,J,!1),A.transparent===!0&&A.side===Un&&A.forceSinglePass===!1?(A.side=mn,A.needsUpdate=!0,Ki(A,z,q),A.side=as,A.needsUpdate=!0,Ki(A,z,q),A.side=Un):Ki(A,z,q)}this.compile=function(A,z,J=null){J===null&&(J=A),F!==null&&F.renderStart(A,z,J),b=ne.get(J),b.init(z),y.push(b),J.traverseVisible(function($){$.isLight&&$.layers.test(z.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),A!==J&&A.traverseVisible(function($){$.isLight&&$.layers.test(z.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),Ue=this.localClippingEnabled,xe=Q.init(this.clippingPlanes,Ue),xe===!0&&Q.setGlobalState(this.clippingPlanes,z),F!==null&&ve.render(b.state.shadowsArray,J,z);let q=new Set;return A.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Re=$.material;if(Re)if(Array.isArray(Re))for(let Fe=0;Fe<Re.length;Fe++){let Me=Re[Fe];fi(Me,J,z,$),q.add(Me)}else fi(Re,J,z,$),q.add(Re)}),b=y.pop(),F!==null&&F.renderEnd(),q},this.compileAsync=function(A,z,J=null){let q=this.compile(A,z,J);return new Promise($=>{function Re(){if(q.forEach(function(Fe){let Le=Je.get(Fe).currentProgram;(Le===void 0||Le.isReady())&&q.delete(Fe)}),q.size===0){$(A);return}setTimeout(Re,10)}St.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let sr=null;function Dr(A){sr&&sr(A)}function Ls(){Li.stop()}function Bt(){Li.start()}let Li=new Ym;Li.setAnimationLoop(Dr),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(A){sr=A,ce.setAnimationLoop(A),A===null?Li.stop():Li.start()},ce.addEventListener("sessionstart",Ls),ce.addEventListener("sessionend",Bt),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;F!==null&&F.renderStart(A,z);let J=ce.enabled===!0&&ce.isPresenting===!0,q=L!==null&&(Z===null||J)&&L.begin(R,Z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(z),z=ce.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,z,Z),b=ne.get(A,y.length),b.init(z),b.state.textureUnits=je.getTextureUnits(),y.push(b),Ae.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?we.setFromArrayCamera(z):le.setFromProjectionMatrix(Ae,Si,z.reversedDepth),Ue=this.localClippingEnabled,xe=Q.init(this.clippingPlanes,Ue),C=Te.get(A,x.length),C.init(),x.push(C),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Fe=R.xr.getDepthSensingMesh();Fe!==null&&Go(Fe,z,-1/0,R.sortObjects)}Go(A,z,0,R.sortObjects),C.finish(),F!==null&&F.updateLights(b.state.lightsArray),R.sortObjects===!0&&C.sort(Ce,bt),wt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,wt&&Be.addToRenderList(C,A),this.info.autoReset===!0&&this.info.reset(),xe===!0&&Q.beginShadows();let $=b.state.shadowsArray;if(ve.render($,A,z),xe===!0&&Q.endShadows(),(q&&L.hasRenderPass())===!1){let Fe=C.opaque,Me=C.transmissive;if(b.setupLights(),z.isArrayCamera){let Le=z.cameras;if(Me.length>0)for(let $e=0,nt=Le.length;$e<nt;$e++){let yt=Le[$e];Sn(Fe,Me,A,yt)}wt&&Be.render(A);for(let $e=0,nt=Le.length;$e<nt;$e++){let yt=Le[$e];ln(C,A,yt,yt.viewport)}}else Me.length>0&&Sn(Fe,Me,A,z),wt&&Be.render(A),ln(C,A,z)}Z!==null&&H===0&&(je.updateMultisampleRenderTarget(Z),je.updateRenderTargetMipmap(Z)),q&&L.end(R),A.isScene===!0&&A.onAfterRender(R,A,z),Ee.resetDefaultState(),k=-1,K=null,y.pop(),y.length>0?(b=y[y.length-1],je.setTextureUnits(b.state.textureUnits),xe===!0&&Q.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,F!==null&&F.renderEnd()};function Go(A,z,J,q){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let Fe=z.isArrayCamera?we:le;if(!A.frustumCulled||A.intersectsFrustum(Fe)){q&&qe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ae);let Me=de.update(A),Le=A.material;Le.visible&&C.push(A,Me,Le,J,qe.z,null,z)}}else if(A.isMesh||A.isLine||A.isPoints){let Fe=z.isArrayCamera?we:le;if(!A.frustumCulled||A.intersectsFrustum(Fe)){let Me=de.update(A),Le=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),qe.copy(A.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),qe.copy(Me.boundingSphere.center)),qe.applyMatrix4(A.matrixWorld).applyMatrix4(Ae)),Array.isArray(Le)){let $e=Me.groups;for(let nt=0,yt=$e.length;nt<yt;nt++){let ze=$e[nt],_t=Le[ze.materialIndex];_t&&_t.visible&&C.push(A,Me,_t,J,qe.z,ze,z)}}else Le.visible&&C.push(A,Me,Le,J,qe.z,null,z)}}}let Re=A.children;for(let Fe=0,Me=Re.length;Fe<Me;Fe++)Go(Re[Fe],z,J,q)}function ln(A,z,J,q){let{opaque:$,transmissive:Re,transparent:Fe}=A;b.setupLightsView(J),xe===!0&&Q.setGlobalState(R.clippingPlanes,J),q&&_e.viewport(fe.copy(q)),$.length>0&&On($,z,J),Re.length>0&&On(Re,z,J),Fe.length>0&&On(Fe,z,J),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Sn(A,z,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[q.id]===void 0){let ze=St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[q.id]=new xn(1,1,{generateMipmaps:!0,type:ze?Fn:ni,minFilter:Tr,samples:Math.max(4,Ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Rt.workingColorSpace})}let Re=b.state.transmissionRenderTarget[q.id],Fe=q.viewport||fe;Re.setSize(Fe.z*R.transmissionResolutionScale,Fe.w*R.transmissionResolutionScale);let Me=R.getRenderTarget(),Le=R.getActiveCubeFace(),$e=R.getActiveMipmapLevel();R.setRenderTarget(Re),R.getClearColor(j),me=R.getClearAlpha(),me<1&&R.setClearColor(16777215,.5),R.clear(),wt&&Be.render(J);let nt=R.toneMapping;R.toneMapping=ls;let yt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),b.setupLightsView(q),xe===!0&&Q.setGlobalState(R.clippingPlanes,q),On(A,J,q),je.updateMultisampleRenderTarget(Re),je.updateRenderTargetMipmap(Re),St.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let _t=0,zt=z.length;_t<zt;_t++){let Nt=z[_t],{object:ht,geometry:bn,material:ke,group:wn}=Nt;if(ke.side===Un&&ht.layers.test(q.layers)){let Pt=ke.side;ke.side=mn,ke.needsUpdate=!0,pi(ht,J,q,bn,ke,wn),ke.side=Pt,ke.needsUpdate=!0,ze=!0}}ze===!0&&(je.updateMultisampleRenderTarget(Re),je.updateRenderTargetMipmap(Re))}R.setRenderTarget(Me,Le,$e),R.setClearColor(j,me),yt!==void 0&&(q.viewport=yt),R.toneMapping=nt}function On(A,z,J){let q=z.isScene===!0?z.overrideMaterial:null;for(let $=0,Re=A.length;$<Re;$++){let Fe=A[$],{object:Me,geometry:Le,group:$e}=Fe,nt=Fe.material;nt.allowOverride===!0&&q!==null&&(nt=q),Me.layers.test(J.layers)&&pi(Me,z,J,Le,nt,$e)}}function pi(A,z,J,q,$,Re){F!==null&&$.isNodeMaterial&&F.setObject(A,$),A.onBeforeRender(R,z,J,q,$,Re),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),$.onBeforeRender(R,z,J,q,A,Re),$.transparent===!0&&$.side===Un&&$.forceSinglePass===!1?($.side=mn,$.needsUpdate=!0,R.renderBufferDirect(J,z,q,$,A,Re),$.side=as,$.needsUpdate=!0,R.renderBufferDirect(J,z,q,$,A,Re),$.side=Un):R.renderBufferDirect(J,z,q,$,A,Re),A.onAfterRender(R,z,J,q,$,Re)}function Ds(A){let z=0;for(let J of A)J.texture!==null&&z++;return z}function Ki(A,z,J){z.isScene!==!0&&(z=mt);let q=Je.get(A),$=b.state.lights,Re=b.state.shadowsArray,Fe=$.state.version,Me=re.getParameters(A,$.state,Re,z,J,b.state.lightProbeGridArray),Le=re.getProgramCacheKey(Me),$e=q.programs;q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;let nt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;q.envMap=I.get(A.envMap||q.environment,nt),q.envMapRotation=q.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,$e===void 0&&(A.addEventListener("dispose",ft),$e=new Map,q.programs=$e,q.programVariants=new Map);let yt=$e.get(Le);if(yt!==void 0){if(q.currentProgram===yt&&q.lightsStateVersion===Fe)return rr(A,Me),yt}else Me.uniforms=re.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,J,Me),A.onBeforeCompile(Me,R),yt=re.acquireProgram(Me,Le),$e.set(Le,yt),q.uniforms=Me.uniforms;let ze=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ze.clippingPlanes=Q.uniform),rr(A,Me),q.needsLights=ml(A),q.lightsStateVersion=Fe,q.needsLights&&(ze.ambientLightColor.value=$.state.ambient,ze.sunLights.value=$.state.sun,ze.sunLightShadows.value=$.state.sunShadow,ze.directionalLights.value=$.state.directional,ze.directionalLightShadows.value=$.state.directionalShadow,ze.spotLights.value=$.state.spot,ze.spotLightShadows.value=$.state.spotShadow,ze.rectAreaLights.value=$.state.rectArea,ze.ltc_1.value=$.state.rectAreaLTC1,ze.ltc_2.value=$.state.rectAreaLTC2,ze.pointLights.value=$.state.point,ze.pointLightShadows.value=$.state.pointShadow,ze.hemisphereLights.value=$.state.hemi,ze.sunShadowMatrix.value=$.state.sunShadowMatrix,ze.sunShadowCascade.value=$.state.sunShadowCascade,ze.directionalShadowMatrix.value=$.state.directionalShadowMatrix,ze.spotLightMatrix.value=$.state.spotLightMatrix,ze.spotLightMap.value=$.state.spotLightMap,ze.pointShadowMatrix.value=$.state.pointShadowMatrix),q.numLightProbeGrids=Ds(b.state.lightProbeGridArray),q.currentProgram=yt,q.uniformsList=null,yt}function Vo(A,z,J,q,$){let Re=Je.get(A),Fe=Re.currentProgram.id+","+q+","+$,Me=Re.programVariants.get(Fe);return Me===void 0?(Me=Ki(A,z,J),Re.programVariants.set(Fe,Me)):(Re.currentProgram=Me,Re.uniformsList=null,Re.outputColorSpace=q,Re.toneMapping=$),Me}function fl(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=Io.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function rr(A,z){let J=Je.get(A);J.outputColorSpace=z.outputColorSpace,J.batching=z.batching,J.batchingColor=z.batchingColor,J.instancing=z.instancing,J.instancingColor=z.instancingColor,J.instancingMorph=z.instancingMorph,J.skinning=z.skinning,J.morphTargets=z.morphTargets,J.morphNormals=z.morphNormals,J.morphColors=z.morphColors,J.morphTargetsCount=z.morphTargetsCount,J.numClippingPlanes=z.numClippingPlanes,J.numIntersection=z.numClipIntersection,J.vertexAlphas=z.vertexAlphas,J.vertexTangents=z.vertexTangents,J.toneMapping=z.toneMapping}function Rh(A,z,J,q,$){z.isScene!==!0&&(z=mt),je.resetTextureUnits();let Re=z.fog,Fe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,Me=Z===null?R.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Rt.workingColorSpace,Le=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,$e=I.get(q.envMap||Fe,Le),nt=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,yt=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),ze=!!J.morphAttributes.position,_t=!!J.morphAttributes.normal,zt=!!J.morphAttributes.color,Nt=ls;q.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Nt=R.toneMapping);let ht=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,bn=ht!==void 0?ht.length:0,ke=Je.get(q),wn=b.state.lights;if(xe===!0&&(Ue===!0||A!==K)){let Ut=A===K&&q.id===k;Q.setState(q,A,Ut)}let Pt=!1,Bn=!1;q.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==wn.state.version||$.isBatchedMesh&&ke.batching===!1||!$.isBatchedMesh&&ke.batching===!0||$.isBatchedMesh&&ke.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&ke.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&ke.instancing===!1||!$.isInstancedMesh&&ke.instancing===!0||$.isSkinnedMesh&&ke.skinning===!1||!$.isSkinnedMesh&&ke.skinning===!0||$.isInstancedMesh&&ke.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&ke.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&ke.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&ke.instancingMorph===!1&&$.morphTexture!==null||ke.envMap!==$e||q.fog===!0&&ke.fog!==Re||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==Q.numPlanes||ke.numIntersection!==Q.numIntersection)||ke.vertexAlphas!==nt||ke.vertexTangents!==yt||ke.morphTargets!==ze||ke.morphNormals!==_t||ke.morphColors!==zt||ke.morphTargetsCount!==bn||ke.numLightProbeGrids!==Ds(b.state.lightProbeGridArray)?Pt=!0:(ke.outputColorSpace!==Me||ke.toneMapping!==Nt)&&(Bn=!0):(Pt=!0,ke.__version=q.version);let en=ke.currentProgram;(Pt===!0||Bn===!0)&&(en=Bn===!0?Vo(q,z,$,Me,Nt):Ki(q,z,$),F&&q.isNodeMaterial&&F.onUpdateProgram(q,en,ke));let Nr=!1,mi=!1,ji=!1,At=en.getUniforms(),hn=ke.uniforms;if(_e.useProgram(en.program)&&(Nr=!0,mi=!0,ji=!0),q.id!==k&&(k=q.id,mi=!0),Nr||K!==A){_e.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),At.setValue(G,"projectionMatrix",A.projectionMatrix),At.setValue(G,"viewMatrix",A.matrixWorldInverse);let Kt=At.map.cameraPosition;Kt!==void 0&&Kt.setValue(G,ot.setFromMatrixPosition(A.matrixWorld)),Ct.logarithmicDepthBuffer&&At.setValue(G,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&At.setValue(G,"isOrthographic",A.isOrthographicCamera===!0),K!==A&&(K=A,mi=!0,ji=!0)}if(ke.needsLights&&(wn.state.sunShadowMap.length>0&&At.setValue(G,"sunShadowMap",wn.state.sunShadowMap,je),wn.state.directionalShadowMap.length>0&&At.setValue(G,"directionalShadowMap",wn.state.directionalShadowMap,je),wn.state.spotShadowMap.length>0&&At.setValue(G,"spotShadowMap",wn.state.spotShadowMap,je),wn.state.pointShadowMap.length>0&&At.setValue(G,"pointShadowMap",wn.state.pointShadowMap,je)),$.isSkinnedMesh){At.setOptional(G,$,"bindMatrix"),At.setOptional(G,$,"bindMatrixInverse");let Ut=$.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),At.setValue(G,"boneTexture",Ut.boneTexture,je))}$.isBatchedMesh&&(At.setOptional(G,$,"batchingTexture"),At.setValue(G,"batchingTexture",$._matricesTexture,je),At.setOptional(G,$,"batchingIdTexture"),At.setValue(G,"batchingIdTexture",$._indirectTexture,je),At.setOptional(G,$,"batchingColorTexture"),$._colorsTexture!==null&&At.setValue(G,"batchingColorTexture",$._colorsTexture,je));let ei=J.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&O.update($,J,en),(mi||ke.receiveShadow!==$.receiveShadow)&&(ke.receiveShadow=$.receiveShadow,At.setValue(G,"receiveShadow",$.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&(hn.envMapIntensity.value=z.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=Rb()),mi){if(At.setValue(G,"toneMappingExposure",R.toneMappingExposure),ke.needsLights&&pl(hn,ji),Re&&q.fog===!0&&Se.refreshFogUniforms(hn,Re),Se.refreshMaterialUniforms(hn,q,ue,he,b.state.transmissionRenderTarget[A.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Ut=S,Kt=0;for(let gi of b.state.lightProbeGridArray)gi.texture!==null&&(Ut.textures[Kt]=gi.texture,Ut.min[Kt]=gi.boundingBox.min,Ut.max[Kt]=gi.boundingBox.max,Ut.resolution[Kt]=gi.resolution,Ut.intensity[Kt]=gi.intensity,Kt++);for(let gi in Ut)Ut[gi].length=Kt;hn.probesSH.value=Ut.textures,hn.probesMin.value=Ut.min,hn.probesMax.value=Ut.max,hn.probesResolution.value=Ut.resolution,hn.probesIntensity.value=Ut.intensity}Io.upload(G,fl(ke),hn,je)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Io.upload(G,fl(ke),hn,je),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&At.setValue(G,"center",$.center),At.setValue(G,"modelViewMatrix",$.modelViewMatrix),At.setValue(G,"normalMatrix",$.normalMatrix),At.setValue(G,"modelMatrix",$.matrixWorld),q.uniformsGroups!==void 0){let Ut=q.uniformsGroups;for(let Kt=0,gi=Ut.length;Kt<gi;Kt++){let Ho=Ut[Kt];Pe.update(Ho,en),Pe.bind(Ho,en)}}return en}function pl(A,z){A.ambientLightColor.needsUpdate=z,A.sunLights.needsUpdate=z,A.sunLightShadows.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function ml(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(A,z,J){let q=Je.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Je.get(A.texture).__webglTexture=z,Je.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let J=Je.get(A);J.__webglFramebuffer=z,J.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,J=0){Z=A,W=z,H=J;let q=null,$=!1,Re=!1;if(A){let Me=Je.get(A);if(Me.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(G.FRAMEBUFFER,Me.__webglFramebuffer),fe.copy(A.viewport),be.copy(A.scissor),He=A.scissorTest,_e.viewport(fe),_e.scissor(be),_e.setScissorTest(He),k=-1;return}else if(Me.__webglFramebuffer===void 0)je.setupRenderTarget(A);else if(Me.__hasExternalTextures)je.rebindTextures(A,Je.get(A.texture).__webglTexture,Je.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let nt=A.depthTexture;if(Me.__boundDepthTexture!==nt){if(nt!==null&&Je.has(nt)&&(A.width!==nt.image.width||A.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(A)}}let Le=A.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Re=!0);let $e=Je.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($e[z])?q=$e[z][J]:q=$e[z],$=!0):A.samples>0&&je.useMultisampledRTT(A)===!1?q=Je.get(A).__webglMultisampledFramebuffer:Array.isArray($e)?q=$e[J]:q=$e,fe.copy(A.viewport),be.copy(A.scissor),He=A.scissorTest}else fe.copy(Xe).multiplyScalar(ue).round(),be.copy(it).multiplyScalar(ue).round(),He=xt;if(J!==0&&(q=D),_e.bindFramebuffer(G.FRAMEBUFFER,q)&&_e.drawBuffers(A,q),_e.viewport(fe),_e.scissor(be),_e.setScissorTest(He),$){let Me=Je.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+z,Me.__webglTexture,J)}else if(Re){let Me=z;for(let Le=0;Le<A.textures.length;Le++){let $e=Je.get(A.textures[Le]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Le,$e.__webglTexture,J,Me)}}else if(A!==null&&J!==0){let Me=Je.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Me.__webglTexture,J)}k=-1};function Rn(A){let z=Je.get(A);return(z.__readFormat!==A.format||z.__readType!==A.type)&&(z.__readFormat=A.format,z.__readType=A.type,z.__formatReadable=Ct.textureFormatReadable(A.format),z.__typeReadable=Ct.textureTypeReadable(A.type)),z}this.readRenderTargetPixels=function(A,z,J,q,$,Re,Fe,Me=0){if(!(A&&A.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Je.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Fe!==void 0&&(Le=Le[Fe]),Array.isArray(Le)&&(Le=Le[0]),Le){let $e=_e.getBoundFramebuffer(G.READ_FRAMEBUFFER);_e.bindFramebuffer(G.READ_FRAMEBUFFER,Le);try{let nt=A.textures[Me],yt=nt.format,ze=nt.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Me);let _t=Rn(nt);if(_t.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_t.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-q&&J>=0&&J<=A.height-$&&G.readPixels(z,J,q,$,ge.convert(yt),ge.convert(ze),Re)}finally{_e.bindFramebuffer(G.READ_FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(A,z,J,q,$,Re,Fe,Me=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Je.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Fe!==void 0&&(Le=Le[Fe]),Array.isArray(Le)&&(Le=Le[0]),Le)if(z>=0&&z<=A.width-q&&J>=0&&J<=A.height-$){let $e=_e.getBoundFramebuffer(G.READ_FRAMEBUFFER);_e.bindFramebuffer(G.READ_FRAMEBUFFER,Le);let nt=A.textures[Me],yt=nt.format,ze=nt.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Me);let _t=Rn(nt);if(_t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let zt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,zt),G.bufferData(G.PIXEL_PACK_BUFFER,Re.byteLength,G.STREAM_READ),G.readPixels(z,J,q,$,ge.convert(yt),ge.convert(ze),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(G.READ_FRAMEBUFFER,$e);let Nt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await gm(G,Nt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,zt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Re),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(zt),G.deleteSync(Nt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,J=0){let q=Math.pow(2,-J),$=Math.floor(A.image.width*q),Re=Math.floor(A.image.height*q),Fe=z!==null?z.x:0,Me=z!==null?z.y:0;je.setTexture2D(A,0),_e.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,J,0,0,Fe,Me,$,Re),_e.unbindTexture()},this.copyTextureToTexture=function(A,z,J=null,q=null,$=0,Re=0){let Fe,Me,Le,$e,nt,yt,ze,_t,zt,Nt=A.isCompressedTexture?A.mipmaps[Re]:A.image;if(J!==null)Fe=J.max.x-J.min.x,Me=J.max.y-J.min.y,Le=J.isBox3?J.max.z-J.min.z:1,$e=J.min.x,nt=J.min.y,yt=J.isBox3?J.min.z:0;else{let At=Math.pow(2,-$);Fe=Math.floor(A.width*At),Me=Math.floor(A.height*At),A.isDataArrayTexture?Le=Nt.depth:A.isData3DTexture?Le=Math.floor(Nt.depth*At):Le=1,$e=0,nt=0,yt=0}q!==null?(ze=q.x,_t=q.y,zt=q.z):(ze=0,_t=0,zt=0);let ht=ge.convert(z.format),bn=ge.convert(z.type),ke;z.isData3DTexture?(je.setTexture3D(z,0),ke=G.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(je.setTexture2DArray(z,0),ke=G.TEXTURE_2D_ARRAY):(je.setTexture2D(z,0),ke=G.TEXTURE_2D),_e.activeTexture(G.TEXTURE0),_e.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,z.flipY),_e.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),_e.pixelStorei(G.UNPACK_ALIGNMENT,z.unpackAlignment);let wn=_e.getParameter(G.UNPACK_ROW_LENGTH),Pt=_e.getParameter(G.UNPACK_IMAGE_HEIGHT),Bn=_e.getParameter(G.UNPACK_SKIP_PIXELS),en=_e.getParameter(G.UNPACK_SKIP_ROWS),Nr=_e.getParameter(G.UNPACK_SKIP_IMAGES);_e.pixelStorei(G.UNPACK_ROW_LENGTH,Nt.width),_e.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Nt.height),_e.pixelStorei(G.UNPACK_SKIP_PIXELS,$e),_e.pixelStorei(G.UNPACK_SKIP_ROWS,nt),_e.pixelStorei(G.UNPACK_SKIP_IMAGES,yt);let mi=A.isDataArrayTexture||A.isData3DTexture,ji=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let At=Je.get(A),hn=Je.get(z),ei=Je.get(At.__renderTarget),Ut=Je.get(hn.__renderTarget);_e.bindFramebuffer(G.READ_FRAMEBUFFER,ei.__webglFramebuffer),_e.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Kt=0;Kt<Le;Kt++)mi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Je.get(A).__webglTexture,$,yt+Kt),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Je.get(z).__webglTexture,Re,zt+Kt)),G.blitFramebuffer($e,nt,$e+Fe,nt+Me,ze,_t,ze+Fe,_t+Me,G.DEPTH_BUFFER_BIT,G.NEAREST);_e.bindFramebuffer(G.READ_FRAMEBUFFER,null),_e.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if($!==0||A.isRenderTargetTexture||Je.has(A)){let At=Je.get(A),hn=Je.get(z);_e.bindFramebuffer(G.READ_FRAMEBUFFER,B),_e.bindFramebuffer(G.DRAW_FRAMEBUFFER,V);for(let ei=0;ei<Le;ei++)mi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,At.__webglTexture,$,yt+ei):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,At.__webglTexture,$),ji?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,hn.__webglTexture,Re,zt+ei):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,hn.__webglTexture,Re),$!==0?G.blitFramebuffer($e,nt,$e+Fe,nt+Me,ze,_t,ze+Fe,_t+Me,G.COLOR_BUFFER_BIT,G.NEAREST):ji?G.copyTexSubImage3D(ke,Re,ze,_t,zt+ei,$e,nt,Fe,Me):G.copyTexSubImage2D(ke,Re,ze,_t,$e,nt,Fe,Me);_e.bindFramebuffer(G.READ_FRAMEBUFFER,null),_e.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else ji?A.isDataTexture||A.isData3DTexture?G.texSubImage3D(ke,Re,ze,_t,zt,Fe,Me,Le,ht,bn,Nt.data):z.isCompressedArrayTexture?G.compressedTexSubImage3D(ke,Re,ze,_t,zt,Nt.width,Nt.height,Le,ht,Nt.data):G.texSubImage3D(ke,Re,ze,_t,zt,Fe,Me,Le,ht,bn,Nt):A.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Re,ze,_t,Fe,Me,ht,bn,Nt.data):A.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Re,ze,_t,Nt.width,Nt.height,ht,Nt.data):G.texSubImage2D(G.TEXTURE_2D,Re,ze,_t,Fe,Me,ht,bn,Nt);_e.pixelStorei(G.UNPACK_ROW_LENGTH,wn),_e.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Pt),_e.pixelStorei(G.UNPACK_SKIP_PIXELS,Bn),_e.pixelStorei(G.UNPACK_SKIP_ROWS,en),_e.pixelStorei(G.UNPACK_SKIP_IMAGES,Nr),Re===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&G.generateMipmap(ke),_e.unbindTexture()},this.initRenderTarget=function(A){Je.get(A).__webglFramebuffer===void 0&&je.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?je.setTextureCube(A,0):A.isData3DTexture?je.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?je.setTexture2DArray(A,0):je.setTexture2D(A,0),_e.unbindTexture()},this.resetState=function(){W=0,H=0,Z=null,_e.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}};function sg(i,e,{base:t,glow:n,lamp:s,art:r=1,length:o=8}){return new un({blending:Gi,uniforms:{uHalf:{value:new oe(i/2,e/2)},uLen:{value:o},uArt:{value:r},uBase:{value:new Ne(t)},uGlow:{value:new Ne(n)},uLamp:{value:new Ne(s)}},vertexShader:`varying vec3 vP, vEye;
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
      }`})}function rg(i,e,t,n){let s=(r,o,a,l,c,u)=>{let d=new Oe(new gt(r,o,a),n);d.position.set(l,c,u),d.castShadow=d.receiveShadow=!0,i.add(d)};for(let r of[-1,1])s(.07,t,.2,r*(e/2+.035),t/2,.08),s(.13,t+.07,.36,r*(e/2+.135),(t+.07)/2,.12),s(.17,.26,.42,r*(e/2+.135),.13,.13);s(e+.14,.07,.2,0,t+.035,.08),s(e+.4,.13,.36,0,t+.135,.12),s(e+.52,.05,.46,0,t+.225,.14),s(e,.035,.34,0,.0175,.15)}var ja=new P;function Ai(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ja.copy(e),ja[n]=0,ja.normalize();let c=.5*o/(o+a),u=1-ja.angleTo(i)/l;return Math.sign(ja[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Ei=class i extends gt{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new P,c=new P,u=new P(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,_=new P,m=.5/o;for(let g=0,M=0;g<d.length;g+=3,M+=2)switch(l.fromArray(d,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[g+0]=u.x*Math.sign(l.x)+c.x*r,d[g+1]=u.y*Math.sign(l.y)+c.y*r,d[g+2]=u.z*Math.sign(l.z)+c.z*r,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/p)){case 0:_.set(1,0,0),f[M+0]=Ai(_,c,"z","y",r,n),f[M+1]=1-Ai(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),f[M+0]=1-Ai(_,c,"z","y",r,n),f[M+1]=1-Ai(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),f[M+0]=1-Ai(_,c,"x","z",r,e),f[M+1]=Ai(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[M+0]=1-Ai(_,c,"x","z",r,e),f[M+1]=1-Ai(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[M+0]=1-Ai(_,c,"x","y",r,e),f[M+1]=1-Ai(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),f[M+0]=Ai(_,c,"x","y",r,e),f[M+1]=1-Ai(_,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function js(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Lt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let d=i[u],h=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,d=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+u);u+=i[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=og(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let _=0;_<o[u].length;++_)f.push(o[u][_][h]);let p=og(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function og(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?Jn:u.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new pn(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let h=0,f=u.count;h<f;h++)for(let p=0;p<t;p++){let _=u.getComponent(h,p);a.setComponent(h+d,p,_)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var Cb=new Float64Array(1),yA=new Int32Array(Cb.buffer);rt.lights_fragment_begin=rt.lights_fragment_begin.replace(/get(Point|Spot|Directional)LightInfo\([^;]*;/g,`$&
		#ifndef USE_CLEARCOAT
		directLight.visible = directLight.visible && dot( geometryNormal, directLight.direction ) > 0.0;
		#endif`).replace(/RE_Direct\( directLight/g,"if ( directLight.visible && directLight.color != vec3( 0.0 ) ) RE_Direct( directLight");var Pb={shelf:1,bezel:2,inner:2,floor:3,wall:4,ceiling:5,outside:6},Qa=(i,e)=>(i.renderOrder=Pb[e],i);function Hu(i){let e=i.clone();return e.index||e.setIndex(Array.from({length:e.attributes.position.count},(t,n)=>n)),e}function Wu(i){let{geometry:e,material:t}=i,n=[...new Set(t)],s=[],r=n.map((o,a)=>{let l=s.length;return e.groups.forEach(c=>{if(t[c.materialIndex]===o)for(let u=0;u<c.count;u++)s.push(e.index.array[c.start+u])}),[l,s.length-l,a]});return e.setIndex(s),e.clearGroups(),r.forEach(o=>e.addGroup(...o)),i.material=n,i}var Vu=1;function ag(i,e,t,n,s,r){let o=i.getContext(),a=e.shadow.camera.layers,l=e.shadow.mapSize,c=p=>i.properties.get(p).__webglFramebuffer,u=null,d=!1,h=!1,f=new Oe(new Lt().setAttribute("position",new et(new Float32Array(9),3)),new Dt);return f.layers.set(Vu),f.castShadow=!0,f.frustumCulled=!1,f.onBeforeShadow=()=>{let p=c(e.shadow.map),_=c(u);o.bindFramebuffer(o.READ_FRAMEBUFFER,h?p:_),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,h?_:p),o.blitFramebuffer(0,0,l.x,l.y,0,0,l.x,l.y,o.DEPTH_BUFFER_BIT,o.NEAREST),o.bindFramebuffer(o.FRAMEBUFFER,p)},s.add(f),{redraw(p){if(e.shadow.needsUpdate=!0,!p||!e.shadow.map){d=!1,a.set(0);return}h=!d,h?(u||(u=e.shadow.map.clone(),i.initRenderTarget(u)),t.add(n),n.add(s),s.add(f,...r),r.forEach(_=>_.traverse(m=>m.layers.enable(Vu))),a.enable(Vu),a.enable(0)):a.set(Vu),d=!0},stale(){d=!1}}}var Xu=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ib=new To(-1,1,1,-1,0,1),Df=class extends Lt{constructor(){super(),this.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new et([0,2,0,0,2,0],2))}},Lb=new Df,Uo=class{constructor(e){this._mesh=new Oe(Lb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ib)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var qu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var lg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ne(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Qs=class i extends Xu{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new oe(e.x,e.y):new oe(256,256),this.clearColor=new Ne(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new xn(r,o,{type:Fn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new xn(r,o,{type:Fn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let h=new xn(r,o,{type:Fn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),o=Math.round(o/2)}let a=lg;this.highPassUniforms=$a.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new un({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new oe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=$a.clone(qu.uniforms),this.blendMaterial=new un({uniforms:this.copyUniforms,vertexShader:qu.vertexShader,fragmentShader:qu.fragmentShader,premultipliedAlpha:!0,blending:Es,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ne,this._oldClearAlpha=1,this._basic=new Dt,this._fsQuad=new Uo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new oe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new un({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new oe(.5,.5)},direction:{value:new oe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new un({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Qs.BlurDirectionX=new oe(1,0);Qs.BlurDirectionY=new oe(0,1);rt.bumpmap_pars_fragment=rt.bumpmap_pars_fragment.replace("return normalize( abs( fDet ) * surf_norm - vGrad );",`vec3 bent = abs( fDet ) * surf_norm - vGrad;
		return dot( bent, bent ) > 1e-20 ? normalize( bent ) : surf_norm;`);rt.opaque_fragment=`if ( ! ( dot( outgoingLight, vec3( 1.0 ) ) < 1000.0 ) ) outgoingLight = vec3( 0.0 );
`+rt.opaque_fragment;var Nf=[{px:1,bloom:!0},{px:.8,bloom:!0},{px:.66,bloom:!1}];function cg(i,e,t,{small:n,vignette:s=.62,onLevel:r=()=>{},onResize:o=()=>{}}){let a=Math.min(devicePixelRatio,2);i.setPixelRatio(a);let l=new xn(4,4,{type:Fn,samples:n||a>1.4?2:4,resolveDepthBuffer:!1}),c=new Qs(new oe(256,256),.35,.55,.85),u=new Uo,d=(R,U)=>{i.setRenderTarget(R),u.material=U,u.render(i)};function h(){let{highPassUniforms:R,materialHighPassFilter:U,renderTargetBright:F,separableBlurMaterials:D,renderTargetsHorizontal:B,renderTargetsVertical:V,compositeMaterial:W}=c;R.tDiffuse.value=l.texture,d(F,U);let H=F;D.forEach((Z,k)=>{Z.uniforms.colorTexture.value=H.texture,Z.uniforms.direction.value=Qs.BlurDirectionX,d(B[k],Z),Z.uniforms.colorTexture.value=B[k].texture,Z.uniforms.direction.value=Qs.BlurDirectionY,d(V[k],Z),H=V[k]}),W.uniforms.bloomStrength.value=c.strength,W.uniforms.bloomRadius.value=c.radius,d(B[0],W)}let f=new un({uniforms:{tDiffuse:{value:l.texture},tGlow:{value:c.renderTargetsHorizontal[0].texture},uGlow:{value:1},uTime:{value:0},uVig:{value:s},uGrain:{value:.026}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse, tGlow; uniform float uTime, uVig, uGrain, uGlow; varying vec2 vUv;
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
      }`}),p=new URLSearchParams(location.search).get("quality"),_=p?pt.clamp(+p||0,0,2):0,m=4,g=4,M=0,T={sum:0,n:0,hold:0,first:0,done:!1},S=()=>{M=0,T.sum=T.n=T.hold=0};function C(R=m,U=g){m=R,g=U;let F=Math.min(a,Math.sqrt(45e5/(R*U))),D=Math.max(F*Nf[_].px,Math.min(F,.8));i.setPixelRatio(D),i.setSize(R,U,!1),l.setSize(Math.floor(R*D),Math.floor(U*D)),c.setSize(R*D/2,U*D/2),o(R,U,U*D)}function b(R){_=R,f.uniforms.uGlow.value=Nf[R].bloom?1:0,r(R),C()}function x(R,U){if(p||T.done||R>1500||(T.hold||(T.hold=U+1500),U<T.hold)||(T.sum+=R,T.n++,T.n<45&&(T.sum<2e3||T.n<4)))return;let F=T.sum/T.n;T.sum=T.n=0,_===2?(T.done=!0,F>T.first*.85&&b(0)):F>21&&(_===0&&(T.first=F),b(_+1),T.hold=U+1e3)}let y=!1;function L(){let R=[];e.traverse(U=>{U.frustumCulled&&(R.push(U),U.frustumCulled=!1)}),i.render(e,t),R.forEach(U=>{U.frustumCulled=!0})}return{get level(){return _},resize:C,start(R,U){m=R,g=U,b(_)},compile(R){let U=new kt(2,2).deleteAttribute("normal"),F=(W,H)=>(i.setRenderTarget(W),i.compileAsync(H,t,H===D?e:null).catch(()=>{})),D=R&&{traverse:W=>R.forEach(W),traverseVisible(){}},B=(...W)=>{let H=new Hs;return W.forEach(Z=>H.add(new Oe(U,Z))),H},V=[F(l,D||e),F(c.renderTargetBright,B(c.materialHighPassFilter,...c.separableBlurMaterials,c.compositeMaterial)),F(null,B(f))];return i.setRenderTarget(null),Promise.all(V)},joined(){y=!1},render(R){if(f.uniforms.uTime.value=R%1e4/1e3,i.setRenderTarget(l),y?i.render(e,t):(y=!0,L()),Nf[_].bloom&&h(),d(null,f),document.querySelector("dialog[open]")){S();return}M&&x(R-M,R),M=R},pause:S}}function el(i,e=16777215,t=!0,n=null){let s=new Dt({map:i,color:e,fog:t,blending:Gi});return s.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.a = 0.0;`),n?.(r)},s.customProgramCacheKey=()=>n?`screen-${n.name}`:"screen",s}var Yu={transparent:!0,depthWrite:!1,blending:Yc,blendEquation:Rs,blendSrc:Co,blendDst:Co,blendSrcAlpha:$c,blendDstAlpha:Co},ug=`
  uniform vec3 uA, uU, uV, uC; uniform float uMouth;
  vec3 place(vec2 uv, float z) { float h = uMouth + z * (1.0 - uMouth); return uA + z * uC + uv.x * h * uU + uv.y * h * uV; }`;function Uf({noise:i,color:e,power:t,falloff:n=3,core:s=0,mouth:r=.03,soft:o=[.6,.2],haze:a=.7,streaks:l=.5,steps:c=8,radius:u,floorY:d,inner:h=0}){let f={uA:{value:new P},uU:{value:new P},uV:{value:new P},uC:{value:new P},uInv:{value:new at},uMouth:{value:r},uTime:{value:0},uPower:{value:t},uColor:{value:new Ne(e)},uFalloff:{value:n},uCore:{value:s},uSoft:{value:o},uHaze:{value:a},uStreaks:{value:l},uNoise:{value:i},uR:{value:u},uFloor:{value:d}},p=new Lt;p.setAttribute("position",new et([-1,-1,0,1,-1,0,1,1,0,-1,1,0,-1,-1,1,1,-1,1,1,1,1,-1,1,1],3)),p.setIndex([0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,3,7,6,3,6,2,0,4,7,0,7,3,1,2,6,1,6,5]);let _=new un({...Yu,defines:h?{STEPS:c,INNER:h.toFixed(3)}:{STEPS:c},depthTest:!h,uniforms:f,vertexShader:`${ug}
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
      }`}),m=new Oe(p,_);m.frustumCulled=!1;let g=new at;function M(T,S,C=1.06){f.uA.value.copy(T),f.uU.value.copy(S[1]).add(S[2]).sub(S[0]).sub(S[3]).multiplyScalar(.25*C),f.uV.value.copy(S[0]).add(S[1]).sub(S[2]).sub(S[3]).multiplyScalar(.25*C),f.uC.value.copy(S[0]).add(S[1]).add(S[2]).add(S[3]).multiplyScalar(.25).sub(T);let b=f.uU.value,x=f.uV.value,y=f.uC.value;g.set(b.x,x.x,y.x,b.y,x.y,y.y,b.z,x.z,y.z),_.side=g.determinant()>0!=!!h?as:mn,f.uInv.value.copy(g).invert()}return{mesh:m,uniforms:f,material:_,set:M}}function hg(i,e,t,n){let s=[],r=[];for(let m=0;m<e;m++)s.push(Math.pow(t(),.75),t(),t()),r.push(t(),t()*6.283);let o=new Lt;o.setAttribute("position",new et(s,3)),o.setAttribute("extra",new et(r,2));let{uA:a,uU:l,uV:c,uC:u,uMouth:d,uTime:h,uColor:f}=i.uniforms,p=new un({...Yu,uniforms:{uA:a,uU:l,uV:c,uC:u,uMouth:d,uTime:h,uColor:f,uPx:{value:800},uSize:{value:n},uGain:{value:1}},vertexShader:`${ug}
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
      }`}),_=new ya(o,p);return _.frustumCulled=!1,_}function $t(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ht(i,e,t,n,s){let r=new Float32Array(i*i),o=$t(s),a=new Int32Array(i),l=new Int32Array(i),c=new Float64Array(i),u=new Float64Array(i),d=1,h=0;for(let f=0;f<n;f++){let p=Math.min(i/2,e<<f),_=Math.min(i/2,t<<f),m=new Float32Array(p*_),g=new Float32Array(p*_);for(let M=0;M<m.length;M++){let T=o()*Math.PI*2;m[M]=Math.cos(T),g[M]=Math.sin(T)}for(let M=0;M<i;M++){let T=M/i*p,S=Math.floor(T),C=T-S;a[M]=S,l[M]=(S+1)%p,c[M]=C,u[M]=C*C*C*(C*(C*6-15)+10)}for(let M=0;M<i;M++){let T=M/i*_,S=Math.floor(T),C=T-S,b=(S+1)%_,x=C*C*C*(C*(C*6-15)+10),y=S*p,L=b*p,R=C-1,U=M*i;for(let F=0;F<i;F++){let D=a[F],B=l[F],V=c[F],W=u[F],H=y+D,Z=y+B,k=L+D,K=L+B,fe=m[H]*V+g[H]*C,be=m[Z]*(V-1)+g[Z]*C,He=m[k]*V+g[k]*R,j=m[K]*(V-1)+g[K]*R,me=fe+(be-fe)*W;r[U+F]+=(me+(He+(j-He)*W-me)*x)*d}}h+=d,d*=.5}for(let f=0;f<r.length;f++)r[f]=r[f]/h*1.6;return r}function Yt(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new ci(s);return r.colorSpace=n?Ft:Wi,r.anisotropy=8,r}function Xi(i,e,t,n){let s=Yt(i,i,r=>{let o=r.createImageData(i,i),a=o.data,l=[0,0,0];for(let c=0,u=0;c<i*i;c++,u+=4)e(c,l),a[u]=l[0],a[u+1]=l[1],a[u+2]=l[2],a[u+3]=255;r.putImageData(o,0,0),n?.(r,i)},t);return s.wrapS=s.wrapT=wi,s}var ii=i=>i<0?0:i>1?1:i;function dg(i){let e=Ht(i,3,3,4,101),t=Ht(i,4,14,3,102),n=Ht(i,48,48,2,103),s=r=>(o,a)=>{let l=$t(104);for(let c=0;c<5;c++){let u=l()*a,d=l()*a,h=l()*6.28;o.strokeStyle=`rgba(0,30,0,${r})`,o.lineWidth=.8*(a/512),o.beginPath(),o.moveTo(u,d);for(let f=0;f<14;f++)h+=(l()-.5)*1.1,u+=Math.cos(h)*a*.02,d+=Math.sin(h)*a*.02,o.lineTo(u,d);o.stroke()}};return{map:Xi(i,(r,o)=>{let a=150+e[r]*62+t[r]*26+n[r]*14;o[0]=a*.97,o[1]=a,o[2]=a*1.05},!0,s(.35)),surf:Xi(i,(r,o)=>{let a=n[r]>.42?-.35:0;o[0]=255*ii(.5+t[r]*.3+e[r]*.22+n[r]*.12+a),o[1]=255*ii(.9+e[r]*.12-t[r]*.06),o[2]=255},!1,s(.6))}}function fg(i){let e=Ht(i,3,3,4,111),t=Ht(i,9,9,3,112),n=Ht(i,64,64,2,113),s=$t(114),r=(o,a)=>(l,c)=>{l.strokeStyle=o,l.lineWidth=a*(c/512),l.beginPath(),l.moveTo(0,c/2),l.lineTo(c,c/2),l.moveTo(c/2,0),l.lineTo(c/2,c),l.stroke()};return{map:Xi(i,(o,a)=>{let l=128+e[o]*58+t[o]*26+n[o]*16+(s()-.5)*12;a[0]=l*1.01,a[1]=l,a[2]=l*.98},!0,r("rgba(14,14,16,.7)",2.4)),surf:Xi(i,(o,a)=>{let l=ii(.5+e[o]*.9+t[o]*.35);a[0]=255*ii(.55+t[o]*.16+n[o]*.14),a[1]=255*ii(.42+l*.42+n[o]*.1),a[2]=255},!1,r("rgba(20,240,0,.8)",3))}}function Rr(i){let e=Ht(i,2,4,3,121),t=Ht(i,3,64,3,122),n=Ht(i,8,128,1,123),s=Ht(i,4,4,3,124),r=new Float32Array(i*i);for(let o=0;o<r.length;o++){let a=Math.floor(o/i)/i;r[o]=.5+.5*Math.sin((a*9+e[o]*1.5)*Math.PI*2)}return{map:Xi(i,(o,a)=>{let l=ii(.42+r[o]*.3+t[o]*.4+s[o]*.12-(n[o]>.3?.18:0));a[0]=48+l*84,a[1]=33+l*60,a[2]=24+l*42},!0),surf:Xi(i,(o,a)=>{a[0]=255*ii(.6+t[o]*.35-(n[o]>.3?.35:0)),a[1]=255*ii(.55+s[o]*.34-r[o]*.12+(n[o]>.3?.18:0)),a[2]=255},!1)}}function $u(i){let e=Ht(i,2,128,2,131),t=Ht(i,4,4,3,132),n=Ht(i,6,200,1,133),s=r=>(o,a)=>{let l=$t(134);for(let c=0;c<95;c++){let u=l()*a,d=l()*a,h=l()<.16,f=(l()-.5)*(h?2.4:.9),p=a*(h?.04+l()*.12:.05+l()*.3);o.strokeStyle=r?`rgba(255,252,244,${h?.5:.06+l()*.16})`:`rgba(${h?0:60},${h?40:90},0,${h?.8:.25})`,o.lineWidth=(h?1.3:.7)*(a/512),o.beginPath(),o.moveTo(u,d),o.lineTo(u+Math.cos(f)*p,d+Math.sin(f)*p),o.stroke()}};return{map:Xi(i,(r,o)=>{let a=190+e[r]*20+n[r]*12-Math.max(0,t[r])*60;o[0]=a,o[1]=a,o[2]=a*.99},!0,s(!0)),surf:Xi(i,(r,o)=>{o[0]=255*ii(.6+e[r]*.2+n[r]*.1),o[1]=255*ii(.56+t[r]*.42+e[r]*.14),o[2]=255},!1,s(!1))}}function Zu(i){let e=Ht(i,40,40,2,141),t=Ht(i,3,3,3,142);return{surf:Xi(i,(n,s)=>{let r=1-Math.min(1,Math.abs(e[n])*2.4);s[0]=255*ii(.85-r*.6),s[1]=255*ii(.62+t[n]*.4+r*.14),s[2]=255},!1)}}function pg(i){let e=Ht(i,2,i/2,1,151),t=Ht(i,2,2,3,152);return Xi(i,(n,s)=>{let r=.8+e[n]*.28+t[n]*.16;s[0]=224*r,s[1]=209*r,s[2]=180*r},!0)}function mg(i){let e=Ht(i,4,4,4,161),t=Ht(i,9,9,3,162);return Xi(i,(n,s)=>{s[0]=255*ii(.5+e[n]*.75),s[1]=255*ii(.5+t[n]*.8),s[2]=0},!1)}function Ju(i){let n=$t(171),s=Array.from({length:240},()=>[n()*96,n()*512,60+n()*300,n()]),r=i.length>9?62:66,o=(h,f,p=0)=>{h.fillStyle=f,h.font=`800 ${r}px "Big Shoulders", "Arial Narrow", sans-serif`,h.textAlign="center",h.textBaseline="middle",h.letterSpacing="5px",h.fillText(i.toUpperCase(),512/2,96/2+3+p)},a=(h,f,p)=>{for(let _ of[30,482])h.fillStyle=f,h.beginPath(),h.arc(_,96/2,9,0,7),h.fill(),h.strokeStyle=p,h.lineWidth=2.5,h.beginPath(),h.moveTo(_-6,96/2-4),h.lineTo(_+6,96/2+4),h.stroke()},l=h=>{let f=h.createLinearGradient(0,0,512,96);f.addColorStop(0,"#a88a4e"),f.addColorStop(.45,"#c2a566"),f.addColorStop(1,"#977b45"),h.fillStyle=f,h.fillRect(0,0,512,96),s.forEach(([p,_,m,g])=>{h.fillStyle=g>.5?"rgba(214,190,134,.10)":"rgba(38,28,10,.13)",h.fillRect(_-m/2,p,m,1)}),h.strokeStyle="rgba(34,24,8,.65)",h.lineWidth=3,h.strokeRect(9,9,494,78),o(h,"rgba(255,238,190,.6)",2),o(h,"#0b0703"),a(h,"#8d7748","#2a1f0c")},c=h=>{h.fillStyle="rgb(170,100,255)",h.fillRect(0,0,512,96),s.forEach(([f,p,_,m])=>{h.fillStyle=`rgba(${m>.5?190:150},${m>.5?85:135},255,.4)`,h.fillRect(p-_/2,f,_,1)}),h.strokeStyle="rgb(70,170,255)",h.lineWidth=3,h.strokeRect(9,9,494,78),o(h,"rgb(110,240,0)"),a(h,"rgb(230,90,255)","rgb(60,200,255)")},u=Yt(512,96,l),d=Yt(512,96,c,!1);return document.fonts?.ready.then(()=>{l(u.image.getContext("2d")),c(d.image.getContext("2d")),u.needsUpdate=d.needsUpdate=!0}),{map:u,surf:d}}var Ku=8;function gg(i){let e=["#2c261d","#1f2833","#3a2122","#222e27","#40341f","#2b2436","#473a2a","#1a252d"],t=$t(181),n=i/Ku;return Yt(i,i,s=>{e.forEach((r,o)=>{let a=o*n;s.fillStyle=r,s.fillRect(a,0,n,i);let l=s.createLinearGradient(a,0,a+n,0);l.addColorStop(0,"rgba(0,0,0,.5)"),l.addColorStop(.3,"rgba(255,240,215,.10)"),l.addColorStop(.7,"rgba(0,0,0,0)"),l.addColorStop(1,"rgba(0,0,0,.55)"),s.fillStyle=l,s.fillRect(a,0,n,i);for(let h=0;h<160;h++)s.fillStyle=`rgba(${t()<.5?"0,0,0":"235,215,180"},${t()*.1})`,s.fillRect(a+t()*n,t()*i,1+t()*3,1+t()*12);let c=`rgba(176,146,88,${.35+t()*.3})`,u=2+Math.floor(t()*4);for(let h=0;h<u;h++){let f=i*(.1+h/Math.max(1,u-1)*.8);s.fillStyle="rgba(0,0,0,.45)",s.fillRect(a,f+3*i/512,n,5*i/512),s.fillStyle=c,s.fillRect(a+1,f,n-2,2*i/512)}o%3!==1&&(s.fillStyle="rgba(0,0,0,.35)",s.fillRect(a+n*.12,i*.24,n*.76,i*.16),s.strokeStyle=c,s.lineWidth=1.2,s.strokeRect(a+n*.16,i*.25,n*.68,i*.14));let d=s.createLinearGradient(0,0,0,i);d.addColorStop(0,"rgba(210,190,150,.22)"),d.addColorStop(.03,"rgba(0,0,0,0)"),d.addColorStop(.97,"rgba(0,0,0,0)"),d.addColorStop(1,"rgba(0,0,0,.5)"),s.fillStyle=d,s.fillRect(a,0,n,i)})})}function tl(i,e=256){return Yt(e,e,t=>{for(let[n,s,r,o]of i){let a=t.createRadialGradient(n*e,s*e,0,n*e,s*e,r*e);a.addColorStop(0,`rgba(0,0,0,${o})`),a.addColorStop(.45,`rgba(0,0,0,${o*.45})`),a.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=a,t.fillRect(0,0,e,e)}})}var Db={},er=(i,e)=>Db[i]??=e(),Nb={brass:()=>new Ve({color:11569736,roughness:.36,metalness:.92,bumpMap:er("steel",()=>$u(256)).surf,bumpScale:.15}),darkBrass:()=>new Ve({color:5915942,roughness:.5,metalness:.85}),oak:()=>{let i=er("wood",()=>Rr(256));return new Ve({color:10849656,map:i.map,bumpMap:i.surf,bumpScale:1,roughnessMap:i.surf,roughness:1})},pine:()=>{let i=er("wood",()=>Rr(256));return new Ve({color:new Ne(15913636).multiplyScalar(2.4),map:i.map,bumpMap:i.surf,bumpScale:1.4,roughness:.85,emissive:1839626})},pineDark:()=>{let i=gn("pine").clone();return i.color.multiplyScalar(.74),i.emissive.set(1182470),i},iron:()=>new Ve({color:2434858,roughness:.55,metalness:.7}),stone:()=>new Ve({color:1776932,roughness:.34,metalness:.15}),hide:()=>{let i=er("leather",()=>Zu(256)).surf;return new Ve({color:5054742,bumpMap:i,bumpScale:.8,roughness:.52})}},gn=i=>er(`m-${i}`,Nb[i]);function yn(){let i=new Map;return{add:(n,s,r=0,o=0,a=0,l=0,c=0,u=0)=>{let d=Hu(s);for(let h of Object.keys(d.attributes))["position","normal","uv","color"].includes(h)||d.deleteAttribute(h);return l&&d.rotateX(l),c&&d.rotateY(c),u&&d.rotateZ(u),d.translate(r,o,a),i.has(n)||i.set(n,[]),i.get(n).push(d),d},done:()=>{let n=new Nn;return i.forEach((s,r)=>{let o=new Oe(js(s),r);o.castShadow=o.receiveShadow=!0,n.add(o)}),n}}}var ds=(i,e,t=40,n=8)=>new As(new ki(i.map(s=>new P(...s))),t,e,n),Ub=()=>er("cats",()=>fetch("models/cats.bin").then(i=>{if(!i.ok)throw new Error("cats");return i.arrayBuffer()}).then(i=>{let e=new DataView(i),t=[],n=0;for(let s=0;s<4;s++){let r=e.getUint32(n,!0),o=e.getUint32(n+4,!0);n+=8;let a=new Int16Array(i,n,r*3);n+=r*6+(4-r*6%4)%4;let l=new Uint16Array(i,n,o);n+=o*2+(o%2?2:0);let c=new Lt;c.setAttribute("position",new pn(Float32Array.from(a,u=>u/5e4),3)),c.setAttribute("uv",new pn(new Float32Array(r*2),2)),c.setIndex(new pn(l,1)),c.computeVertexNormals(),t.push(c)}return{sitting:{skin:t[0],fur:t[2]},lying:{skin:t[1],fur:t[3]}}})),yg={sitting:{at:[0,.358,.043],yaw:0,pitch:0,roll:0},lying:{at:[-.15,.146,.062],yaw:-.12,pitch:.2,roll:.07}},xg={wrapped:[[.03,.03,-.13],[.09,.022,-.115],[.115,.018,-.03],[.095,.016,.055],[.045,.016,.098],[0,.02,.105]],hanging:[[.2,.075,-.012],[.262,.06,-.006],[.284,.034,.045],[.278,-.02,.095],[.272,-.11,.105],[.27,-.2,.105],[.262,-.27,.108],[.235,-.31,.112]],sill:[[0,.04,-.13],[-.03,.022,-.16],[-.1,.016,-.17],[-.19,.008,-.16],[-.222,-.03,-.155],[-.224,-.11,-.15],[-.222,-.2,-.145],[-.224,-.26,-.13],[-.226,-.285,-.1]]},Fb={lamp:{sheenColor:16766115,sheen:.95,bloom:.09,roughness:.92,rim:16766115,rimGain:.1,rimEdge:2.6},moon:{sheenColor:12112127,sheen:.9,bloom:.22,roughness:.93,rim:12112127,rimGain:.1,rimEdge:3}},Ff=globalThis.matchMedia?.("(pointer: coarse)").matches?3:4,Ob=()=>er("strands",()=>{let i=Yt(256,256,(e,t)=>{let n=$t(31);e.fillStyle="#6a6a6a",e.fillRect(0,0,t,t);for(let s=0;s<5200;s++){let r=n()*t,o=n()*t,a=10+n()*22,l=(n()-.5)*7,c=Math.round(255*n());e.strokeStyle=`rgba(${c},${c},${c},.75)`,e.lineWidth=.7+n()*1;for(let[u,d]of[[0,0],[t,0],[-t,0],[0,-t]])e.beginPath(),e.moveTo(r+u,o+d),e.quadraticCurveTo(r+u+l*.2,o+d+a/2,r+u+l,o+d+a),e.stroke()}},!1);return i.wrapS=i.wrapT=wi,i.anisotropy=4,i}),Bb=`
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
}`,kb=`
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
}`;function _g(i,e,t){let n=js([i,e].map(f=>{let p=new Lt;return p.setAttribute("position",f.attributes.position),p.setAttribute("normal",f.attributes.normal),p.setIndex(f.index),p})),s=n.attributes.position,r=i.attributes.position.count,o=new Float32Array(s.count*4),a=new Float32Array(s.count*2),l=yg[t],c=new Et().makeRotationFromEuler(new ti(l.pitch,l.yaw,l.roll,"YXZ")).invert(),u=new P(...l.at),d=new P,h=pt.smoothstep;for(let f=0;f<s.count;f++){if(f>=r){let S=e.attributes.along.array[f-r];o[f*4+3]=S,a[f*2]=.0085*h(S,.02,.2),a[f*2+1]=h(S,.25,.4);continue}d.fromBufferAttribute(s,f);let p=d.y,_=d.distanceTo(u);d.sub(u).applyMatrix4(c);let m=h(d.y,.03,.05)*h(Math.abs(d.x),.008,.018),g=1-h(_-Math.max(0,d.y)*.8,.05,.088);o[f*4]=g,o[f*4+1]=m*Math.sign(d.x),o[f*4+2]=h(p,.02,.09)*(1-Math.min(1,g*1.6))*(1-m);let M=Math.hypot(Math.abs(d.x)-.0212,d.y-.0055,(d.z-.045)*.7),T=Math.hypot(d.x,d.y+.008,d.z-.06);a[f*2+1]=Math.max(h(g,.4,.9),(1-h(p,.005,.045))*(1-h(d.x,.12,.16))),a[f*2]=pt.lerp(.0075*(.35+.65*h(p,.01,.06)),.0042,g)*(1-.35*m)*h(M,.0125,.024)*h(T,.007,.02)}return n.setAttribute("aLife",new pn(o,4)),n.setAttribute("aFur",new pn(a,2)),n}function vg(i,e=56,t=12){let n=ds(i,1,e,t),s=n.attributes.position,r=n.parameters.path,o=[],a=new P,l=new P;for(let c=0;c<s.count;c++){let u=Math.floor(c/(t+1))/e,d=Math.min(1,(1-u)/.035);o.push(u);let h=pt.lerp(.0205,.0125,pt.smoothstep(u,0,.3))*(1-.3*u)*Math.sqrt(Math.max(4e-4,1-(1-d)**2));r.getPointAt(u,a),l.fromBufferAttribute(s,c).sub(a).multiplyScalar(h).add(a),s.setXYZ(c,l.x,l.y,l.z)}return n.setAttribute("along",new et(o,1)),n}var zb={sill:{sway:[0,0,.03],curl:[-.02,.05,.012],period:9,head:.105,from:0},hanging:{sway:[.04,0,0],curl:[-.012,.03,0],period:12,head:.07,from:2.1},wrapped:{sway:[0,0,0],curl:[0,0,0],period:10,head:0,from:0}};function Mg({pose:i="sitting",tail:e="wrapped",bronze:t=!1,light:n="lamp",after:s=null}={}){let r=new Nn,o=new Nn,a=yg[i],l=zb[e],c=Fb[n];r.add(o);let u={uBreath:{value:0},uHead:{value:0},uEar:{value:new oe},uTail:{value:new oe(l.from,0)},uChest:{value:new P(...i==="sitting"?[0,.03,-.03]:[.08,0,-.01])},uNeck:{value:new P(...a.at)},uEarAt:{value:new P(.03,.034,-.006)},uSway:{value:new P(...l.sway)},uCurl:{value:new P(...l.curl)},uFlow:{value:new P(...i==="sitting"?[0,-.9,-.2]:[.8,-.4,0])},uRim:{value:new Ne(c.rim).multiplyScalar(c.rimGain)},uRimEdge:{value:c.rimEdge},tStrand:{value:t?null:Ob()}},d=y=>{let L=new Mr({color:1315092,roughness:c.roughness,sheen:c.sheen,sheenRoughness:.65,sheenColor:new Ne(c.sheenColor).multiplyScalar(c.bloom),specularIntensity:.5});return L.defines={...L.defines,...y&&{FUR_SHELL:""},...i==="lying"&&{FUR_ALONG_X:""}},y&&(L.transparent=!0,L.depthWrite=!1),L.onBeforeCompile=R=>{Object.assign(R.uniforms,u),R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>${Bb}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
          vec3 furAt = position; vFurP = position; vFurN = normal; vFurL = aFur; vShell = 0.0;
          #ifdef FUR_SHELL
          vShell = aShell; furAt += (normal + uFlow * aShell) * aFur.x * aShell;
          #endif
          live(furAt, objectNormal);`).replace("#include <begin_vertex>","vec3 transformed = furAt;"),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>${kb}`).replace("#include <color_fragment>",`#include <color_fragment>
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
          #include <opaque_fragment>`)},L.customProgramCacheKey=()=>`fur${i}${y}`,L},h=new Nn,f=[];if(h.position.set(...a.at),h.rotation.set(a.pitch,a.yaw,a.roll,"YXZ"),!t){let y=new Dt({map:er("iris",()=>Yt(64,64,(F,D)=>{let B=F.createRadialGradient(D/2,D/2,3,D/2,D/2,D/2);B.addColorStop(0,"#ffe08a"),B.addColorStop(.5,"#f2a33a"),B.addColorStop(.85,"#8a4a10"),B.addColorStop(1,"#1a0c04"),F.fillStyle=B,F.fillRect(0,0,D,D),F.fillStyle="#050302",F.beginPath(),F.ellipse(D/2,D/2,D*.13,D*.36,0,0,7),F.fill(),F.fillStyle="rgba(255,255,255,.9)",F.beginPath(),F.arc(D*.62,D*.34,3.4,0,7),F.fill()}))});for(let F of[-1,1]){let D=new Oe(new Vn(.0108,24),y);D.position.set(F*.0212,.0055,.0452),D.rotation.set(-.08,F*.38,F*.12),D.scale.y=.86,h.add(D),f.push(D)}let L=new Oe(new Zn(.0052,10,8),new Ve({color:3810082,roughness:.4}));L.position.set(0,-.0075,.0598),L.scale.set(1.1,.7,.6),h.add(L);let R=yn(),U=new Dt({color:5919568});for(let F of[-1,1])for(let D=0;D<3;D++)R.add(U,ds([[F*.013,-.014-D*.003,.054],[F*.034,-.012-D*.006,.055],[F*.056,-.017-D*.01,.046]],42e-5,8,3));h.add(R.done())}o.add(h);let p=new Ve({color:t?14726236:13145660,roughness:.3,metalness:.95,emissive:3810312}),_=yn();if(i==="sitting")_.add(p,new rn(t?.047:.0445,t?.006:.0038,10,40),0,.3,.026,Math.PI/2+.24),t&&(_.add(p,new rn(.056,.0042,8,40),0,.28,.027,Math.PI/2+.26),_.add(p,new rn(.0085,.0017,8,20),.047,.388,.036,0,.4)),_.add(p,new vt(.009,.009,.003,20),0,.284,.079,Math.PI/2-.3);else{let y=new P(-.874,.404,.269),L=new P(-.1,.113,.022),R=new P(-.3,-1,.7).projectOnPlane(y).normalize();_.add(p,new rn(.0505,.0036,10,40).applyQuaternion(new sn().setFromUnitVectors(new P(0,0,1),y)),...L.toArray()),_.add(p,new vt(.0095,.0095,.003,20).applyQuaternion(new sn().setFromUnitVectors(new P(0,1,0),new P(-.35,.1,.93).normalize())),...L.addScaledVector(R,.062).toArray())}o.add(_.done()),o.traverse(y=>{y.isMesh&&!y.material.isMeshBasicMaterial&&(y.castShadow=!0,y.receiveShadow=!t)}),o.visible=!1;let m=Promise.resolve(s).then(Ub).then(y=>{let L=_g(y[i].skin,vg(xg[e]),i),R=new Oe(L,t?new Ve({color:7031334,roughness:.38,metalness:.88}):d(!1));if(R.castShadow=R.receiveShadow=!0,o.add(R),!t){let U=_g(y[i].fur,vg(xg[e],32,8),i),F=new Fa;F.setIndex(U.index);for(let B of Object.keys(U.attributes))F.setAttribute(B,U.attributes[B]);F.setAttribute("aShell",new Ws(Float32Array.from({length:Ff},(B,V)=>(V+1)/Ff),1)),F.instanceCount=Ff;let D=new Oe(F,d(!0));D.receiveShadow=!0,o.add(D)}return o.visible=!0,R}).catch(()=>null),g=0,M=0,T=l.from,S=2,C=!1,b=3+Math.random()*4,x=1;return{group:r,ready:m,pet(y){M=y/1e3+3.2},step(y){let L=y/1e3,R=Math.min(.1,Math.max(0,L-g)),U=M>L;g=L,u.uBreath.value=.02*Math.sin(L*1.4+l.from),T=(T+R*(Math.PI*2/l.period)*(U?2.2:1))%(Math.PI*2),u.uTail.value.x=T;let F=l.head*(.65*Math.sin(L*.23+l.from)+.35*Math.sin(L*.61));u.uHead.value=F,h.rotation.y=a.yaw+F;let D=(L-b)/.42;D>1&&(b=L+5+Math.random()*5,x=Math.random()<.5?0:1);let B=D>0&&D<1?.5*Math.sin(D*Math.PI)*Math.abs(Math.cos(D*Math.PI*1.5)):0;u.uEar.value.set(x?B:0,x?0:B);let V=1;if(U)V=1-Math.min(1,pt.smoothstep(M-L,0,.5)*pt.smoothstep(3.2-(M-L),0,.6))*.93;else if(L>S){let W=(L-S)/(C?1.8:.24);V=W<1?pt.smoothstep(Math.abs(W*2-1),0,C?.8:1):1,W>1&&(S=L+2.5+Math.random()*4,C=Math.random()<.3)}f.forEach(W=>{W.scale.y=.86*Math.max(.05,V)})},hold({ear:y=0,open:L=1}={}){u.uEar.value.set(y,0),f.forEach(R=>{R.scale.y=.86*Math.max(.05,L)})}}}function Sg(){let i=yn(),e=new Nn,t=gn("brass");i.add(gn("oak"),new zi([[0,0],[.085,0],[.088,.012],[.07,.022],[.03,.032],[.016,.05],[0,.05]].map(c=>new oe(...c)),40)),i.add(t,new vt(.008,.011,.05,16),0,.07,0),i.add(t,new rn(.131,.0045,8,64,Math.PI*1.06),0,.222,0,0,0,-Math.PI/2-.41-.095),e.add(i.done());let n=new os().load("img/globe.webp");n.colorSpace=Ft,n.anisotropy=4;let s=new Nn;s.position.y=.222,s.rotation.z=-.41;let r=new Oe(new Zn(.12,48,32),new Ve({map:n,roughness:.42,metalness:.05,emissive:16777215,emissiveMap:n,emissiveIntensity:.12}));r.castShadow=r.receiveShadow=!0,r.rotation.y=-3.4;let o=yn();for(let c of[-1,1])o.add(t,new vt(.005,.005,.02,12),0,c*.127,0);let a=(c,u,d)=>{let h=pt.degToRad(c+180),f=pt.degToRad(u);return new P(-Math.cos(h)*Math.cos(f),Math.sin(f),Math.sin(h)*Math.cos(f)).multiplyScalar(d)},l=new Oe(new Zn(.0052,12,10),new Ve({color:14169899,roughness:.3,emissive:4852230}));return l.position.copy(a(103.8,1.3,.123)),r.add(l),s.add(r,o.done()),e.add(s),{group:e,ball:r}}function bg(){let i=yn(),e=new Ve({color:9187106,roughness:.45}),t=new Ve({color:1583164,roughness:.42}),n=new Ve({color:14209732,roughness:.5}),s=(u,d)=>{let h=new qs;return h.moveTo(-u,-d),h.lineTo(u*.72,-d),h.quadraticCurveTo(u*.95,-d*.7,u*1.06,0),h.quadraticCurveTo(u*.95,d*.7,u*.72,d),h.lineTo(-u,d),h.closePath(),h},r=(u,d,h,f,p)=>i.add(u,new yr(s(d,h),{depth:f,bevelEnabled:!1,curveSegments:10}),0,p,0,-Math.PI/2);r(e,.186,.026,.014,.05),r(t,.194,.0295,.026,.064),r(n,.194,.0298,.0022,.09);let o=u=>Yt(128,32,(d,h,f)=>{d.fillStyle=u?"#e6e6e6":"#999",d.fillRect(0,0,h,f);for(let p=6;p<h-6;p+=9)d.fillStyle=u?"rgba(0,0,0,.42)":"#111",d.fillRect(p,3,3,f-6),d.fillStyle=u?"rgba(255,255,255,.5)":"#fff",d.fillRect(p+4,3,3,f-6);d.strokeStyle=u?"rgba(0,0,0,.6)":"#333",d.lineWidth=3,d.strokeRect(1,1,h-2,f-2)},u),a=new Ve({vertexColors:!0,roughness:.62,map:o(!0),bumpMap:o(!1),bumpScale:.8}),l=$t(8),c=["#c8662c","#2f6f73","#d9b46a","#355a92","#a63a32","#cfc8ba","#41724e"].map(u=>new Ne(u));for(let u=0;u<8;u++)for(let d=0;d<4;d++)for(let h=0;h<3+(u%3===1?1:0)-(u>6?1:0);h++){let f=new gt(.0305,.0118,.0128),p=c[Math.floor(l()*c.length)],_=[];for(let m=0;m<f.attributes.position.count;m++)_.push(p.r,p.g,p.b);f.setAttribute("color",new et(_,3)),i.add(a,f,-.098+u*.0318,.0985+h*.0123,-.0202+d*.0135)}i.add(n,new gt(.022,.062,.05),-.15,.122,0),i.add(n,new gt(.018,.009,.066),-.149,.157,0),i.add(t,new gt(.0225,.007,.0505),-.1498,.145,0),i.add(e,new gt(.016,.032,.02),-.176,.118,0),i.add(gn("darkBrass"),new vt(.0012,.0012,.03,6),-.15,.176,0),i.add(gn("oak"),new gt(.3,.018,.075),0,.009,0);for(let u of[-.09,.09])i.add(gn("brass"),new vt(.005,.007,.036,12),u,.035,0);return i.done()}function wg(i){let e=yn(),t=gn("pine"),n=(c,u,d,h,f,p)=>{let _=Math.cos(f),m=Math.sin(f),g=(y,L,R,U,F=t)=>{y.rotateY(f),e.add(F,y,u+L*_+U*m,d+R,h-L*m+U*_)},M=$t(p),T=c/5,S=c*.03,C=(y,L,R)=>new Ei(y,L,R,1,c*.006),b=(y,L)=>{let R=y.attributes.position,U=y.attributes.normal,F=y.attributes.uv,D=M(),B=M();for(let V=0;V<F.count;V++){let W=[R.getX(V),R.getY(V),R.getZ(V)],H=[0,1,2].filter(Z=>Z!==L).sort((Z,k)=>Math.abs(U.getComponent(V,Z))-Math.abs(U.getComponent(V,k)))[0];F.setXY(V,D+W[L]*1.4,B+W[H]*1.6)}return y},x=gn("pineDark");g(new gt(c*.86,c*.94,c*.86),0,c/2,0,gn("iron"));for(let y=0;y<5;y++)for(let L of[-1,1])g(b(C(c*.86,T*.9,S),0),0,T*(y+.5),L*c*.45,x),g(b(C(S,T*.9,c*.86),2),L*c*.45,T*(y+.5),0,x);for(let y of[-1,1])for(let L of[.065,.935])g(b(C(c*.86,c*.12,c*.05),0),0,c*L,y*c*.478),g(b(C(c*.05,c*.12,c*.86),2),y*c*.478,c*L,0);for(let y of[-1,1])for(let L of[-1,1])g(b(C(c*.1,c,c*.1),1),y*c*.462,c/2,L*c*.462);for(let y=0;y<5;y++)g(b(C(c*1.03,c*.036,T*.92),0),0,c,-c/2+T*(y+.5))};n(.56,0,0,0,.32,5),n(.35,.05,.575,-.02,-.18,9);let s=e.done(),r=(c,u)=>Yt(256,128,d=>{d.fillStyle="rgba(246,232,204,.95)",d.textAlign="center",d.font='800 58px "Big Shoulders", sans-serif',d.fillText(c.toUpperCase(),128,62,236),d.font='600 21px "Big Shoulders", sans-serif',d.fillText(u,128,98,236),d.fillRect(20,74,216,3),d.globalCompositeOperation="destination-out";let h=$t(c.length);for(let f=0;f<260;f++)d.globalAlpha=h()*.6,d.fillRect(h()*256,h()*128,1+h()*5,1+h()*2)}),o=(c,u,d)=>new Oe(new kt(d,d*.5),new Ve({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,roughness:1,emissive:16777215,emissiveIntensity:.16,emissiveMap:r(c,u),map:r(c,u)})),a=o(i[0],"THIS SIDE UP",.36),l=o(i[1]||i[0],"HANDLE WITH CARE",.22);return a.position.set(Math.sin(.32)*.2635,.28,Math.cos(.32)*.2635),a.rotation.y=.32,l.position.set(.05+Math.sin(-.18)*.166,.75,-.02+Math.cos(-.18)*.166),l.rotation.y=-.18,s.add(a,l),s}var ju=(i,e,t,n=!0)=>{let s=Yt(64,32,r=>{r.fillStyle=t,r.fillRect(0,0,64,32);for(let o=-1;o<5;o++)for(let a of[0,1]){let l=o*16+a*8;r.save(),r.translate(l+8,a?23:9),r.rotate(a?-.62:.62),r.fillStyle=e,r.beginPath(),r.ellipse(0,0,12,5.4,0,0,7),r.fill(),r.fillStyle=i;for(let c of[-2.6,0,2.6])r.fillRect(-8,c-.6,16,1.2);r.restore()}},n);return s.wrapS=s.wrapT=1e3,s};function Tg(){let i=yn(),e=new Ve({side:Un,roughness:.75,color:16777215,emissive:1839622,map:Yt(512,256,(r,o,a)=>{let l=$t(3);r.fillStyle="#d9c08a",r.fillRect(0,0,o,a);for(let c=0;c<260;c++)r.fillStyle=`rgba(${l()>.5?"255,238,190":"120,86,40"},${.05+l()*.16})`,r.fillRect(l()*o,0,1+l()*5,a);for(let c=1;c<15;c++)r.fillStyle="rgba(92,62,28,.55)",r.fillRect(0,c/15*a,o,1.6),r.fillStyle="rgba(255,240,200,.35)",r.fillRect(0,c/15*a+2,o,1.2)}),bumpScale:1.6,bumpMap:Yt(512,256,(r,o,a)=>{let l=$t(5);r.fillStyle="#777",r.fillRect(0,0,o,a);for(let c=0;c<o;c+=4)r.fillStyle=`rgba(255,255,255,${.1+l()*.35})`,r.fillRect(c,0,2,a),r.fillStyle=`rgba(0,0,0,${.2+l()*.35})`,r.fillRect(c+3,0,1,a);for(let c=1;c<16;c++){let u=c/16*a;r.fillStyle="rgba(255,255,255,.6)",r.fillRect(0,u-2,o,3),r.fillStyle="rgba(0,0,0,.6)",r.fillRect(0,u+1,o,2);for(let d=c%2?0:4;d<o;d+=8)r.fillStyle="rgba(0,0,0,.45)",r.fillRect(d,u-2,3,3)}},!1)});i.add(e,new vt(.004,.2,.15,64,6,!0),0,.075,0);let t=ju("#c79a5a","#8f6630","#2c1a0a"),n=ju("#fff","#999","#222",!1);t.repeat.set(26,1),n.repeat.set(26,1),i.add(new Ve({map:t,bumpMap:n,bumpScale:1.5,roughness:.7}),new rn(.2,.0056,8,72),0,0,0,Math.PI/2);let s=new Ve({color:10893898,roughness:.6,side:Un});return i.add(s,ds([[-.13,.045,.02],[-.09,-.05,.08],[-.02,-.1,.1],[.06,-.06,.08],[.13,.045,.02]],.004,30,5)),i.done()}function Ag(i=4){let e=yn(),t=$t(i),n={value:0};e.add(gn("stone"),new zi([[0,0],[.13,0],[.17,.05],[.19,.27],[.2,.3],[.18,.3],[.17,.26],[0,.25]].map(o=>new oe(...o)),40)),e.add(gn("brass"),new rn(.186,.006,8,48),0,.22,0,Math.PI/2),e.add(new Ve({color:1182728,roughness:1}),new Vn(.172,24),0,.262,0,-Math.PI/2);let s=new Ve({color:5209418,roughness:.55,side:Un,emissive:264709}),r=new Ve({color:4872756,roughness:.8});s.onBeforeCompile=o=>{o.uniforms.uT=n,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float lift = max(0.0, position.y - 0.4); transformed.x += lift * 0.02 * sin(uT * 0.7 + position.z * 5.0); transformed.z += lift * 0.016 * sin(uT * 0.9 + position.x * 6.0);`)};for(let o=0;o<11;o++){let a=o*2.4+t()*.5,l=.55+t()*.75,c=.14+t()*.24,u=[Math.cos(a)*c,.26+l,Math.sin(a)*c];e.add(r,ds([[Math.cos(a)*.03,.25,Math.sin(a)*.03],[Math.cos(a)*c*.35,.25+l*.6,Math.sin(a)*c*.35],u],.0055,12,6));let d=13,h=.22+t()*.1,f=.55+t()*.5;for(let p=0;p<d;p++){let _=(p/(d-1)-.5)*3.5,m=h*(.72+.28*Math.cos(_)),g=.017,M=[],T=[0,.35,.7,1].map(C=>[Math.sin(_)*m*C,Math.cos(_)*m*C,-.35*m*C*C,g*(C===0?.25:C===1?.02:C<.5?1:.75)]);for(let C=0;C<3;C++){let[b,x,y,L]=T[C],[R,U,F,D]=T[C+1],B=Math.cos(_),V=Math.sin(_);for(let W of[-1,1]){let H=[b,x,y],Z=[R,U,F],k=[R+B*D*W,U-V*D*W,F+D*.6],K=[b+B*L*W,x-V*L*W,y+L*.6];M.push(...(W>0?[H,k,Z,H,K,k]:[H,Z,k,H,k,K]).flat())}}let S=new Lt;S.setAttribute("position",new et(M,3)),S.setAttribute("uv",new et(new Float32Array(M.length/3*2),2)),S.computeVertexNormals(),S.rotateX(f),S.rotateY(Math.PI/2-a),S.translate(...u),e.add(s,S)}}return{group:e.done(),step:o=>{n.value=o/1e3%3600}}}function Eg(i){let t=Yt(512,512,p=>{let g=(y,L,R)=>{p.strokeStyle=L,p.lineWidth=R,p.beginPath(),p.arc(256,256,y,0,7),p.stroke()};p.fillStyle="#3a1512",p.beginPath(),p.arc(256,256,252,0,7),p.fill(),g(242,"#b98a45",5),g(228,"#16202f",16),g(214,"#b98a45",3),p.fillStyle="#c9a05c";for(let y=0;y<72;y++){let L=y/72*Math.PI*2;p.save(),p.translate(256+Math.cos(L)*228,256+Math.sin(L)*228),p.rotate(L+Math.PI/4);let R=y%6?3:7;p.fillRect(-R/2,-R/2,R,R),p.restore()}p.fillStyle="#1b2a3c",p.beginPath(),p.arc(256,256,190,0,7),p.fill(),g(190,"#b98a45",3),g(140,"rgba(201,160,92,.45)",1.5);let M=(y,L,R,U,F,D)=>{for(let B=0;B<y;B++){let V=L+B/y*Math.PI*2,W=[256+Math.sin(V)*R,256-Math.cos(V)*R];[[1,F],[-1,D]].forEach(([H,Z])=>{p.fillStyle=Z,p.beginPath(),p.moveTo(256,256),p.lineTo(...W),p.lineTo(256+Math.sin(V+H*Math.PI/y)*U,256-Math.cos(V+H*Math.PI/y)*U),p.fill()})}};M(8,Math.PI/8,134,40,"#6d2a20","#4a1a16"),M(4,Math.PI/4,160,46,"#9a7236","#5d4420"),M(4,0,184,42,"#ecd9a8","#b98a45"),p.fillStyle="#3a1512",p.beginPath(),p.arc(256,256,13,0,7),p.fill(),g(13,"#ecd9a8",3),p.fillStyle="#ecd9a8",p.font='900 44px "Big Shoulders", sans-serif',p.textAlign="center",p.textBaseline="middle",["N","E","S","W"].forEach((y,L)=>{let R=L*Math.PI/2;p.fillText(y,256+Math.sin(R)*204,256-Math.cos(R)*204)});let T=p.getImageData(0,0,512,512),S=p.createImageData(512,512),C=$t(21),b=T.data,x=S.data;for(let y=0;y<512;y+=3)for(let L=0;L<512;L+=2){let R=Math.min(511,Math.max(0,L+Math.round((C()-.5)*2.2))),U=Math.min(511,Math.max(0,y+Math.round((C()-.5)*2.2))),F=(U*512+R)*4,D=.54+C()*.3,B=(b[F]*.3+b[F+1]*.55+b[F+2]*.15)*.3;for(let V=0;V<3;V++)for(let W=0;W<2;W++){if(y+V>=512)continue;let H=((y+V)*512+L+W)*4,Z=D*(V===2?.7:1);for(let k=0;k<3;k++)x[H+k]=(b[F+k]*.7+B)*Z;x[H+3]=255}}p.putImageData(S,0,0)}),n=Yt(128,128,p=>{let _=$t(8);for(let m=0;m<128;m+=8)for(let g=0;g<128;g+=8){let M=90+_()*70,T=m/8%2?4:0;p.fillStyle="#1c1c1c",p.fillRect(g,m,8,8),p.fillStyle=`rgb(${M},${M},${M})`,p.beginPath(),p.ellipse(g+4,m+4,(g+T)%16?3.8:3,3.4,0,0,7),p.fill(),p.fillStyle="rgba(255,255,255,.5)",p.fillRect(g+2,m+2,3,2)}},!1);n.wrapS=n.wrapT=1e3,n.repeat.set(14,14);let s=.014,r=.03,o=i-r,a=new Oe(new Vn(o,96).rotateX(-Math.PI/2),new Ve({map:t,bumpMap:n,bumpScale:2.2,roughness:.94}));a.position.y=s;let l=ju("#7d4c2c","#4a2013","#120705"),c=ju("#fff","#999","#111",!1);l.repeat.set(58,2),c.repeat.set(58,2);let u=new Oe(new rn(o+r/2,r*.62,10,160).rotateX(Math.PI/2).scale(1,.5,1),new Ve({map:l,bumpMap:c,bumpScale:2,roughness:.92}));u.position.y=.0085,a.receiveShadow=u.receiveShadow=!0;let d=i*2.3,h=new Oe(new kt(d,d).rotateX(-Math.PI/2),new Dt({transparent:!0,depthWrite:!1,map:Yt(256,256,(p,_)=>{let m=i/d*_,g=p.createRadialGradient(_/2,_/2,m*.9,_/2,_/2,m*1.13);g.addColorStop(0,"rgba(0,0,0,.9)"),g.addColorStop(.45,"rgba(0,0,0,.8)"),g.addColorStop(.62,"rgba(0,0,0,.38)"),g.addColorStop(1,"rgba(0,0,0,0)"),p.fillStyle=g,p.fillRect(0,0,_,_)})}));h.position.set(.012,.003,.02),h.renderOrder=-1;let f=new Nn;return f.add(h,a,u),f}var Of={},Ri=(i,e)=>Of[i]??=new Ve(e),Gb=()=>Ri("tin",{color:4869456,roughness:.55,metalness:.75}),nl=()=>Ri("paper",{color:10128496,roughness:.95}),Qu=()=>Ri("rubber",{color:789518,roughness:.85}),th=()=>Ri("dullBrass",{color:7164976,roughness:.52,metalness:.85}),fs=i=>(i.traverse(e=>{e.isMesh&&(e.castShadow=!1)}),i),eh=(i,e=32)=>new zi(i.map(t=>new oe(...t)),e);function Bf(i,e=i,t=.75){let n=new Oe(new kt(i,e).rotateX(-Math.PI/2),new Dt({map:Of.ground??=tl([[.5,.5,.5,.8],[.5,.5,.32,.7]],128),transparent:!0,opacity:t,depthWrite:!1}));return n.position.y=.005,n.renderOrder=-1,n}function Rg(){let i=yn(),e=$t(31),t=0,n=(r,o,a,l,c=0,u=0)=>{i.add(Gb(),eh([[0,0],[r-.004,0],[r,.004],[r,.02],[r+.004,.021],[r+.004,.036],[r-.004,.041],[r*.72,.041],[r*.7,.037],[0,.037]],40),o,a,l,c,0,u)};for(let r=0;r<6;r++){let o=r<4?.17:.125,a=(e()-.5)*.025,l=(e()-.5)*.025;n(o,a,t,l),r%2&&i.add(nl(),new vt(o+.0048,o+.0048,.012,10,1,!0,.3+r*.2,.5),a,t+.029,l),t+=.0425}n(.17,.215,.165,.05,0,-1.32);let s=fs(i.done());return s.add(Bf(.8)),s}function Cg(i,e,t){let n=yn(),s=.15,r=[];for(let l=0;l<=90;l++){let c=l*.22,u=s+.014*Math.sin(l*.37);r.push([e[0]+Math.cos(c)*u,.012+.0095*(c/6.283),e[1]+Math.sin(c)*u])}n.add(Qu(),ds(r,.0085,260,5)),n.add(Qu(),ds([...i.in.map(([l,c])=>[l,.01,c]),r[0]],.0085,60,5)),n.add(Qu(),ds([r.at(-1),...i.out.map(([l,c])=>[l,.01,c]),[t[0]*.985,.05,t[2]*.985],[t[0]*.985,t[1]-.05,t[2]*.985]],.0085,90,5));let o=fs(n.done()),a=Bf(.62,.62,.6);return a.position.set(e[0],.005,e[1]),o.add(a),o}function Pg(i){let e=yn();e.add(gn("iron"),new Ei(.12,.12,.035,2,.006),0,0,.018),e.add(Qu(),new vt(.022,.026,.045,14),0,0,.055,Math.PI/2),e.add(th(),new vt(.014,.014,i,10),0,i/2+.05,.022);for(let t=.4;t<i;t+=.75)e.add(gn("iron"),new gt(.07,.022,.016),0,t,.018);return fs(e.done())}function Ig(i,e,t){let n=yn(),s=t-e;n.add(th(),new rn(i,.014,6,60,s),0,0,0,Math.PI/2,-e);let r=Math.round(s*i/.85);for(let o=0;o<=r;o++){let a=e+s*o/r,l=o%3===0;n.add(gn("iron"),l?new Ei(.05,.085,.085,2,.006):new gt(.03,.06,.02),Math.cos(a)*i,0,Math.sin(a)*i,0,-a)}return fs(n.done())}function kf(i,e,t){let n=yn(),s=.022,r=Ri("frame",{color:1839884,roughness:.6});for(let c of[-1,1])n.add(r,new gt(e+s*2,s,.03),0,c*(t+s)/2,.015),n.add(r,new gt(s,t,.03),c*(e+s)/2,0,.015);let o=fs(n.done()),a=new os().load(i);a.colorSpace=Ft,a.anisotropy=4;let l=new Oe(new kt(e,t),new Ve({map:a,color:12103840,roughness:.95,emissive:16777215,emissiveMap:a,emissiveIntensity:.035}));return l.position.z=.008,o.add(l),o}function Lg(i){let e=i.length,t=512,n=128,s=102,r=new Nn;if(!e)return{group:r,fill(){}};let o,a=Yt(t,n,M=>{o=M,M.fillStyle="#d2cab8",M.fillRect(0,0,t,n);for(let T=0;T<5;T++)M.fillStyle="#23201c",M.fillRect(T*s+13,13,s-26,76)}),l=new Ve({map:a,color:11117206,roughness:.7,emissive:16777215,emissiveMap:a,emissiveIntensity:.05}),c=yn(),u=Ri("tape",{color:9272408,roughness:.9,transparent:!0,opacity:.82}),d=Ri("pin",{color:10122292,roughness:.35,metalness:.9}),h=new Dt({transparent:!0,depthWrite:!1,map:Yt(64,64,(M,T)=>{M.filter="blur(5px)",M.fillStyle="rgba(0,0,0,.85)",M.fillRect(11,11,T-22,T-22)})}),f=[.045,-.075,.07,-.03,.085],p=[-4.2,3.4,-3.1,5.6,-5],_=[0,.235,.44,.7,.925],m=(M,T,S,C,b,x,y,L)=>{let R=x*Math.PI/180,U=y/2-.012,F=S-Math.sin(R)*U,D=C+Math.cos(R)*U,B=T.parameters.width;c.add(h,new kt(B*1.42,y*1.36),S+.012,C-.016,b-.004,0,0,R),c.add(M,T,S,C,b,0,0,R),L?c.add(u,new kt(.075,.026),F,D+.006,b+.002,0,0,R+.12):(c.add(d,new vt(.0085,.0085,.003,12),F,D,b+.004,Math.PI/2),c.add(d,new Zn(.0055,10,6),F,D,b+.007))},g=_[e-1]/2;return i.forEach((M,T)=>{let S=new kt(.18,.226),C=S.attributes.uv;for(let b=0;b<4;b++)C.setX(b,(T+C.getX(b))*s/t);m(l,S,_[T]-g,f[T],.008+T*.0012,p[T],.226,T%2===0)}),m(nl(),new kt(.13,.13),-g-.2,-.05,.008,5.2,.13,!1),m(nl(),new kt(.12,.14),g+.19,-.04,.008,-3.6,.14,!0),r.add(fs(c.done())),{group:r,fill(){i.forEach((M,T)=>{let S=new Image;S.onload=()=>{let C=s-26,b=76,x=Math.max(C/S.width,b/S.height),y=T*s+13;o.save(),o.beginPath(),o.rect(y,13,C,b),o.clip(),o.filter="sepia(.35) brightness(.85)",o.drawImage(S,y+(C-S.width*x)/2,13+(b-S.height*x)*.3,S.width*x,S.height*x),o.restore(),a.needsUpdate=!0},S.src=M})}}}function Dg(){let i=yn(),e=gn("oak"),t=.46,n=Ri("mug",{color:3228234,roughness:.4});i.add(e,new vt(.17,.16,.032,32),0,t,0);for(let r=0;r<4;r++){let o=r*Math.PI/2+.6,a=Math.cos(o),l=Math.sin(o);i.add(e,ds([[a*.11,t-.01,l*.11],[a*.165,0,l*.165]],.013,1,8))}i.add(e,new rn(.142,.008,6,28),0,.17,0,Math.PI/2),i.add(n,eh([[0,.006],[.03,0],[.036,.006],[.037,.085],[.034,.085],[.033,.012],[0,.012]],24),.075,t+.016,.02),i.add(n,new rn(.022,.0055,8,16,Math.PI),.075,t+.06,.056,0,-Math.PI/2,-Math.PI/2),i.add(Ri("coffee",{color:1707270,roughness:.15}),new Vn(.0335,20),.075,t+.088,.02,-Math.PI/2),i.add(gn("hide"),new gt(.2,.006,.14),-.055,t+.02,0,0,.35),i.add(nl(),new gt(.092,.012,.13),-.1,t+.028,.0165,0,.35,.05),i.add(nl(),new gt(.092,.01,.13),-.01,t+.027,-.0165,0,.35,-.04),i.add(gn("iron"),new vt(.0035,.0035,.13,6),-.01,t+.036,-.01,Math.PI/2,.9);let s=fs(i.done());return s.add(Bf(.62)),s}function zf(){let i=yn(),e=gn("iron");return i.add(e,new Ei(.012,.19,.13,2,.004),0,.095,0),i.add(e,new gt(.1,.008,.13),.05,.004,0),i.add(th(),new Zn(.032,20,14),.045,.04,0),fs(i.done())}function Ng(){let i=yn(),e=Ri("blueprint",{color:2769494,roughness:.9,side:2}),t=(n,s,r,o,a,l,c)=>{let u=new vt(r,r,s,20,1,!0);i.add(n,u,o,a,l,0,c,Math.PI/2);for(let d of[.45,.75])i.add(n,new vt(r*d,r*d,s*.996,16,1,!0),o,a,l,0,c,Math.PI/2);i.add(gn("hide"),new vt(r+.0015,r+.0015,.008,20,1,!0),o,a,l,0,c,Math.PI/2)};return t(e,.34,.024,0,.024,.03,.08),t(Ri("tracing",{color:10128496,roughness:.95,side:2}),.3,.02,.01,.02,-.025,-.05),fs(i.done())}function Ug(){let i=yn(),e=th();i.add(e,eh([[0,0],[.055,0],[.055,.006],[.045,.014],[.012,.02],[0,.02]]),0,0,0),i.add(e,ds([[0,.015,0],[0,.14,-.01],[.004,.235,.01],[.02,.265,.045]],.0048,24,8)),i.add(Ri("shade",{color:1915440,roughness:.35,metalness:.3,side:2}),eh([[.012,.045],[.022,.04],[.052,0]],28),.022,.222,.05);let t=fs(i.done()),n=new Oe(new Zn(.014,12,8),new Dt({color:new Ne(1.5,.95,.5)}));n.position.set(.022,.228,.05),t.add(n);let s=Of.glow??=Yt(64,64,(a,l)=>{let c=a.createRadialGradient(l/2,l/2,0,l/2,l/2,l/2);c.addColorStop(0,"#ffb465"),c.addColorStop(.4,"#7a4a1e"),c.addColorStop(1,"#000"),a.fillStyle=c,a.fillRect(0,0,l,l)}),r=(a,l,c)=>{let u=new Oe(new kt(a,l),new Dt({map:s,transparent:!0,opacity:c,blending:Es,depthWrite:!1,fog:!1}));return t.add(u),u},o=r(.34,.28,.5);return o.rotation.x=-Math.PI/2,o.position.set(.02,.003,.05),r(.42,.42,.22).position.set(.02,.13,-.13),t}var Vb=()=>new Promise((i,e)=>{let t=indexedDB.open("portfolio-editor",1);t.onupgradeneeded=()=>t.result.createObjectStore("kv"),t.onsuccess=()=>i(t.result),t.onerror=()=>e(t.error)});async function Hb(i,e){let t=await Vb();try{return await new Promise((n,s)=>{let r=t.transaction("kv",i),o=e(r.objectStore("kv"));r.oncomplete=()=>n(o?.result),r.onerror=r.onabort=()=>s(r.error)})}finally{t.close()}}var Wb=i=>Hb("readonly",e=>e.get(i));async function Fg(){let i=await Wb("draft");if(!i)return null;let e=new Map(Object.entries(i.files).map(([n,s])=>[n,URL.createObjectURL(s)])),t=n=>typeof n=="string"?e.get(n)??n:Array.isArray(n)?n.map(t):n&&typeof n=="object"?Object.fromEntries(Object.entries(n).map(([s,r])=>[s,t(r)])):n;return t(i.content)}var Gf=!1;async function Xb(){let i=!1;try{new URLSearchParams(location.search).has("preview")&&sessionStorage.setItem("draft","1"),i=!!sessionStorage.getItem("draft")}catch{}if(i){let n=await Fg().catch(()=>null);if(n)return Gf=!0,n}let e=n=>{if(!n.ok)throw new Error(`content.json: ${n.status}`);return n.json()},t=()=>fetch("content.json",{cache:"no-cache"}).then(e);return(window.early?window.early.then(e):t()).catch(t)}var tr;try{tr=await Xb()}catch(i){throw document.documentElement.classList.remove("is3d","plain-open"),document.documentElement.classList.add("no3d"),i}var qi=tr.projects.filter(i=>i.slides.length),Og=tr.artworks.filter(i=>i.src),nE=tr.contact,iE=tr.gallery.commissions,nh=[{id:"experience",label:"Experiences"}],Is=tr.books.map(i=>({...i,shelf:"experience"})).sort((i,e)=>i.title.localeCompare(e.title,"en",{sensitivity:"base"}));var ih=(i,e)=>e.split(".").reduce((t,n)=>t?.[n],i);function Bg(i,e){let t=(r,o,a)=>{let l=i.createElement(r);return o!=null&&(l.textContent=o),a&&(l.className=a),l},n=(r,o,a)=>{let l=i.querySelector(`[data-list="${r}"]`);l&&l.replaceChildren(...o.map(a))};i.querySelectorAll("[data-text]").forEach(r=>{let o=String(ih(e,r.dataset.text)??"");r.replaceChildren(...o.split(`
`).flatMap((a,l)=>l?[i.createElement("br"),a]:[a]))}),i.querySelectorAll("[data-if]").forEach(r=>{let o=ih(e,r.dataset.if);r.hidden=Array.isArray(o)?!o.length:!o}),i.querySelectorAll("[data-href]").forEach(r=>{let o=r.dataset.href;r.setAttribute("href",o==="mail"?`mailto:${e.contact.email}`:o==="commission"?`mailto:${e.contact.email}?subject=Art%20commission`:ih(e,o)||"#")}),i.querySelectorAll("[data-meta]").forEach(r=>r.setAttribute("content",ih(e,r.dataset.meta))),n("facts",e.about.facts,r=>{let o=t("div");return o.append(t("dt",r.label),t("dd",r.value)),o}),n("exposure",e.exposure.items,r=>{let o=t("li"),a=t("div");return a.append(t("h3",r.title),t("p",r.text)),o.append(t("span",r.when,"t-when"),a),o}),n("highlights",e.highlights.items,r=>{let o=t("article");return o.append(t("h3",r.title),t("p",r.text)),o}),n("reels",e.projects.filter(r=>r.slides.length),r=>{let o=t("button"),a=t("i");return o.type="button",o.dataset.project=r.id,o.setAttribute("aria-pressed","false"),a.setAttribute("style",`--c:${r.color}`),o.append(a,r.short||r.name),o});let s=e.artworks.filter(r=>r.src);n("thumbs",s.length>1?[s[0],s.at(-1)]:s,r=>{let o=t("img");for(let[a,l]of Object.entries({src:r.src,alt:r.alt||r.title,loading:"lazy",width:r.w,height:r.h}))o.setAttribute(a,l);return o})}Bg(document,tr);if(Gf){let i=document.createElement("div");i.className="draft-bar",i.append("Preview: only you can see this. ");let e=document.createElement("button");e.type="button",e.textContent="See the live site",e.addEventListener("click",()=>{sessionStorage.removeItem("draft"),location.href=location.pathname}),i.append(e),document.body.append(i)}var kg=new Set(["img/epd-01.webp","img/epd-02.webp","img/epd-03.webp","img/epd-10.webp","img/epd-04.webp","img/epd-05.webp","img/epd-06.webp","img/epd-07.webp","img/epd-08.webp","img/epd-09.webp","img/wfp-01.webp","img/wfp-02.webp","img/wfp-03.webp","img/delta-01-client.webp","img/delta-02.webp","img/delta-03.webp"]);var qb=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Singapore",hourCycle:"h23",day:"2-digit",month:"2-digit",year:"2-digit",weekday:"long",hour:"2-digit",minute:"2-digit"});function Yb(i=new Date){let e=Object.fromEntries(qb.formatToParts(i).map(t=>[t.type,t.value]));return[`${e.day}/${e.month}/${e.year}`,e.weekday.toUpperCase(),`${e.hour}:${e.minute}`]}var ps=512,nr=288,zg=["Date","Day","Singapore time"];function $b(i,e,t){i.fillStyle="#0a0f17",i.fillRect(0,0,ps,nr);let n=i.createRadialGradient(ps/2,nr*.5,20,ps/2,nr*.5,ps*.62);n.addColorStop(0,"rgba(242,163,58,.16)"),n.addColorStop(1,"rgba(242,163,58,0)"),i.fillStyle=n,i.fillRect(0,0,ps,nr),i.textAlign="center",i.textBaseline="middle";let s=176,r=()=>{i.font=`700 ${s}px "Big Shoulders", "Arial Narrow", sans-serif`};for(r();i.measureText(e).width>ps*.84;)s-=4,r();i.shadowColor="rgba(255,170,80,.55)",i.shadowBlur=16,i.fillStyle="#ffd49a",i.fillText(e,ps/2,nr*.44),i.shadowBlur=0,i.font='500 27px "Plex", sans-serif',i.fillStyle="rgba(255,212,154,.72)",i.fillText(t,ps/2,nr*.85),i.fillStyle="rgba(0,0,0,.14)";for(let o=0;o<nr;o+=4)i.fillRect(0,o,ps,1)}function Gg(){let i=zg.map(()=>Object.assign(document.createElement("canvas"),{width:ps,height:nr})),e=i.map(r=>{let o=new ci(r);return o.colorSpace=Ft,o.anisotropy=8,o}),t=[],n=-1,s=()=>Yb().forEach((r,o)=>{t[o]!==r&&(t[o]=r,$b(i[o].getContext("2d"),r,zg[o]),e[o].needsUpdate=!0)});return s(),document.fonts?.ready.then(()=>{t=[],s()}),{textures:e,step(){let r=Math.floor(Date.now()/6e4);r!==n&&(n=r,s())}}}function Hg(i,e,t="image/jpeg"){let n=document.createElement("canvas");n.width=n.height=i;let s=n.getContext("2d"),r=s.createImageData(i,i),o=r.data,a=[0,0,0];for(let l=0,c=0;l<i*i;l++,c+=4)e(l,a),o[c]=a[0],o[c+1]=a[1],o[c+2]=a[2],o[c+3]=255;return s.putImageData(r,0,0),`url(${n.toDataURL(t,.86)})`}function Vg(i,e,t){let n=new Float32Array(i*i);for(let s=0;s<n.length;s++)n[s]=e(s%i,Math.floor(s/i),s);return Hg(i,(s,r)=>{let o=s%i,a=Math.floor(s/i),l=n[s]-n[(a+i-1)%i*i+(o+i-1)%i];r[0]=r[1]=r[2]=128+l*t})}function Wg(i){let t=Ht(256,6,64,2,301),n=Ht(256,64,6,2,302),s=Ht(256,36,36,2,303),r=Ht(256,3,3,3,304),o=Vg(256,(f,p,_)=>{let g=(Math.floor(f/4)+Math.floor(p/4)&1)===0,M=Math.sin(((g?p:f)%4+.5)/4*Math.PI),T=Math.sin(((g?f:p)%4+.5)/4*Math.PI);return M*(.55+.45*T)*(.8+(g?t[_]:n[_])*.9)},62),a=Vg(256,(f,p,_)=>Math.min(1,Math.abs(s[_])*2.6)*(.75+r[_]*.5),105),l=128,c=Ht(l,2,l/2,1,305),u=Ht(l,2,2,3,306),d=f=>Hg(l,(p,_)=>{let m=f?p%l*l+Math.floor(p/l):p,g=.86+c[m]*.34+u[p]*.1;_[0]=236*g,_[1]=221*g,_[2]=190*g}),h=(f,p)=>i.style.setProperty(f,p);h("--linen",o),h("--hide",a),h("--stack-h",d(!1)),h("--stack-v",d(!0)),h("--walnut",`url(${Rr(256).map.image.toDataURL("image/jpeg",.84)})`)}var sl=document.documentElement,ah=matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<600,Fo=matchMedia("(orientation: portrait)"),ol=matchMedia("(orientation: landscape) and (max-height: 500px) and (pointer: coarse)"),Yg=!1,Vf=()=>ah&&!Yg&&document.fullscreenEnabled&&typeof screen.orientation?.lock=="function",$g="upright",lh=!1;try{lh=!!sessionStorage.getItem($g)}catch{}function Zg(){lh=!0;try{sessionStorage.setItem($g,"1")}catch{}}var Kn=null,Yi=null,Hf=null,Jg="",Wf="",ch=!1,rh=null,rl=(()=>{try{return window!==parent&&typeof parent.closeOver=="function"}catch{return!1}})(),Oo=!1;async function Kg(){try{await sl.requestFullscreen({navigationUI:"hide"}),Oo=!0,await screen.orientation.lock("landscape")}catch{return Yg=!0,jg(),!1}return Fo.matches&&await Promise.race([new Promise(i=>Fo.addEventListener("change",i,{once:!0})),new Promise(i=>setTimeout(i,900))]),!Fo.matches}function jg(){Oo=!1;let i=(rl?parent:window).document;i.fullscreenElement&&i.exitFullscreen().catch(()=>{})}document.addEventListener("fullscreenchange",()=>{document.fullscreenElement||!Oo||(Oo=!1,setTimeout(()=>{!document.hidden&&(Kn||!document.querySelector(".leaving"))&&Zg()},300))});var si,oh;function sh(){si?.classList.remove("on");let i=oh;oh=null,i?.()}function uh(){return!ah||lh||!Fo.matches||sl.classList.contains("plain-open")?Promise.resolve():(si||(si=document.createElement("div"),si.className="turn",si.setAttribute("role","dialog"),si.setAttribute("aria-labelledby","turn-title"),si.innerHTML=`
      <svg viewBox="0 0 120 120" aria-hidden="true"><rect x="38" y="16" width="44" height="88" rx="8"/><path d="M54 95h12"/></svg>
      <h2 id="turn-title">Turn your phone sideways</h2>
      <p></p>
      <button type="button" class="btn btn-solid" data-turn-now>Turn it for me</button>
      <button type="button" class="btn btn-line" data-stay>Stay upright</button>`,document.body.append(si),si.querySelector("[data-turn-now]").addEventListener("click",async i=>{await Kg()?sh():(i.target.hidden=!0,si.querySelector("p").textContent=Xg)}),si.querySelector("[data-stay]").addEventListener("click",()=>{Zg(),sh()}),Fo.addEventListener("change",()=>{Fo.matches||sh()})),si.querySelector("[data-turn-now]").hidden=!Vf(),si.querySelector("p").textContent=Vf()?"This room is built wide.":Xg,si.classList.add("on"),new Promise(i=>{let e=oh;oh=()=>{e?.(),i()}}))}var Xg="This room is built wide. If nothing happens when you turn it, switch off rotation lock.";async function Qg(){!ah||lh||Vf()&&await Kg()||await uh()}var Xf=()=>Oo?!!document.fullscreenElement:matchMedia("(pointer: fine)").matches,il=i=>i.pathname.split("/").pop()||"index.html",qg=i=>{try{sessionStorage.setItem(i,"1")}catch{}},hh=i=>{try{let e=!!sessionStorage.getItem(i);return sessionStorage.removeItem(i),e}catch{return!1}},Zb=hh("door"),Jb=history.length;function dh(i,e){let t=new URL(i,location.href);if(rl){parent.closeOver(t.hash);return}if(!Kn){if(!Xf()||il(t)!=="art.html"){if(Zb&&history.length===Jb){qg("land"),history.back();return}il(t)==="art.html"&&!sl.classList.contains("plain-open")&&qg("door"),location.href=i;return}Hf=e,al(i),Kn=Yi,Yi=null,Kn.classList.remove("waiting"),Kn.inert=!1,ch?Kn.contentWindow.focus():Kn.addEventListener("load",()=>Kn?.contentWindow.focus()),rh?.(),rh=null,Jg=location.href,Wf=document.title,document.title="The art hallway | "+Wf,history.pushState({over:!0},"",t.pathname)}}function al(i){rl||Kn||Yi||!Xf()||(ch=!1,rh=null,Yi=document.createElement("iframe"),Yi.className="over waiting",Yi.allow="fullscreen",Yi.title="Art gallery",Yi.inert=!0,Yi.src=i,document.body.append(Yi))}var ex=()=>!Yi||ch;window.overLoaded=()=>(ch=!0,Kn?null:new Promise(i=>{rh=i}));async function tx(i,e=[]){if(navigator.connection?.saveData)return;let t=(s,r="arrayBuffer")=>fetch(s,{priority:"low"}).then(o=>o[r]()).catch(()=>"");new DOMParser().parseFromString(await t(i,"text"),"text/html").querySelectorAll('link[rel="modulepreload"], link[rel="stylesheet"]').forEach(s=>t(s.getAttribute("href"))),e.forEach(s=>t(s))}var nx=()=>!!Kn;window.closeOver=(i="")=>{Kn&&(Kn.remove(),Kn=null,history.state?.over&&history.replaceState(null,"",Jg),document.title=Wf,window.focus(),Hf?.(),Hf=null,i&&i!=="#fall-end"&&(location.hash=i))};addEventListener("popstate",()=>{Kn&&!history.state?.over&&window.closeOver()});document.addEventListener("click",i=>{let e=i.target.closest?.("a[href]");if(!e||i.defaultPrevented||i.metaKey||i.ctrlKey||i.shiftKey||e.hasAttribute("download"))return;let t=new URL(e.href);if(t.origin!==location.origin){rl&&t.protocol.startsWith("http")&&(e.target="_top");return}!["index.html","art.html"].includes(il(t))||il(t)===il(location)||(rl||Oo&&Xf())&&(i.preventDefault(),dh(e.href))});ah&&addEventListener("hashchange",()=>{sl.classList.contains("plain-open")?(sh(),jg()):sl.classList.contains("falling")&&uh()});var Ir=nh[0].id,ms=Is.filter(i=>i.shelf===Ir),ph=!1,Kf=()=>ol.matches?Math.min(innerWidth*.3,(innerHeight-78)/1.42):innerWidth<700?Math.min(160,(innerWidth-48)/2):Math.min(420,innerWidth*.23,(innerHeight-230)/1.42),ix=["#2b2723","#3a2f26","#22303a","#3b3a33","#2e2a36","#40291f","#26352c","#333"],ct,Pr,di,$i,Kb,ux,xh,Mn,mh,vh,hx,ll,ri,Ci,Zi,on="row",jn=0,$f=null,ko=[],Zt=0,Pi={x:-8,y:-24},cl=new Map;function jf(i){let e=t=>{let n=Math.sin((i+1)*91.7+t*12.9)*43758.5;return n-Math.floor(n)};return{h:1+e(1)*.14,t:.15+e(2)*.09}}var Qf=i=>(nh.find(e=>e.id===i.shelf)?.label||"").replace(/s$/,"");function ut(i,e,t){let n=document.createElement(i);return e&&(n.className=e),t!=null&&(n.textContent=t),n}function dx(i,e="face front"){let t=ut("div",e);if(t.style.setProperty("--c",i.color),i.cover){let n=ut("img");n.src=i.cover,n.alt="",n.draggable=!1,t.append(n)}else t.append(ut("span","kind",Qf(i)),ut("strong","",i.title),ut("span","yr",i.year));return t}function sx(i,e){let t=jf(e),n=ut("div","b3");n.style.setProperty("--c",i.color),n.style.setProperty("--hk",t.h),n.style.setProperty("--tk",t.t);let s=ut("div","face spine");return s.append(ut("span","st",i.title),ut("span","sy",i.year)),n.classList.add(Math.abs(e)%2?"hide":"linen"),n.append(dx(i),ut("div","face back"),s,ut("div","face edge"),ut("div","face top")),n}function rx(i,e){let t=jf(e),n=ut("div","refl"),s=ut("div","contact");n.setAttribute("aria-hidden","true");for(let r of[n,s])r.style.setProperty("--c",i.color),r.style.setProperty("--tk",t.t);return n.append(ut("span","sy",i.year)),[n,s]}function fx(){ct=ut("dialog","library"),Wg(ct),ct.setAttribute("aria-label","Certificates and events"),ct.innerHTML=`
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
    <button type="button" class="lib-zoom" hidden aria-label="Close the picture"><img alt=""><span></span></button>`,document.body.appendChild(ct),Zi=ct.querySelector(".lib-zoom"),Zi.addEventListener("click",Yf),Pr=ct.querySelector(".rail-in"),$i=ct.querySelector(".lib-row"),di=ct.querySelector(".row-in"),Kb=ct.querySelector(".lib-foot"),ux=ct.querySelector(".lib-cur"),xh=ct.querySelector(".lib-detail"),Mn=ct.querySelector(".tome"),mh=ct.querySelector(".lib-panel"),vh=ct.querySelector(".lib-tools"),hx=ct.querySelector(".lib-count"),ll=ct.querySelector(".hi"),nh.forEach(s=>{let r=ut("button","lib-tab",s.label);r.type="button",r.dataset.shelf=s.id,r.setAttribute("role","tab"),r.addEventListener("click",()=>{ep(s.id),Cr(0)}),ct.querySelector(".lib-tabs").append(r)}),xx(),ct.querySelector(".lib-close").addEventListener("click",()=>ct.close()),ct.querySelector(".lib-back").addEventListener("click",cx),ct.querySelectorAll(".lib-act").forEach(s=>s.addEventListener("click",()=>{s.dataset.act==="open"?Zf():zo("details")})),ct.querySelector(".open-pill").addEventListener("click",_h),ct.querySelectorAll("[data-turn]").forEach(s=>s.addEventListener("click",()=>ul(+s.dataset.turn))),ct.querySelector("[data-shut]").addEventListener("click",vx),ll.addEventListener("click",()=>{let s=ll.getAttribute("aria-pressed")!=="true";ll.setAttribute("aria-pressed",s),xh.classList.toggle("hi-on",s)}),ct.addEventListener("cancel",s=>{Zi.hidden?on!=="row"&&(s.preventDefault(),cx()):(s.preventDefault(),Yf())}),ct.addEventListener("close",()=>{clearTimeout(Mh),Yf(),document.documentElement.classList.remove("viewer-open");let s=$f;$f=null,s&&s()}),ct.addEventListener("keydown",s=>{Zi.hidden&&(on==="row"?(s.key==="ArrowRight"&&(s.preventDefault(),Cr(jn+1)),s.key==="ArrowLeft"&&(s.preventDefault(),Cr(jn-1)),s.key==="Enter"&&s.target===$i&&(s.preventDefault(),Zf())):on==="open"?(s.key==="ArrowRight"&&(s.preventDefault(),ul(1)),s.key==="ArrowLeft"&&(s.preventDefault(),ul(-1))):s.key==="Enter"&&s.target===ct&&_h())});let i=0,e=0;$i.addEventListener("wheel",s=>{s.preventDefault(),i+=Math.abs(s.deltaX)>Math.abs(s.deltaY)?s.deltaX:s.deltaY;let r=performance.now();Math.abs(i)>60&&r-e>140&&(Cr(jn+Math.sign(i)),i=0,e=r)},{passive:!1}),$i.addEventListener("pointermove",s=>{s.pointerType==="mouse"&&di.querySelector(".slot.active")?.style.setProperty("--foil",`${Math.round(15+s.clientX/innerWidth*70)}%`)});let t=0,n=!1;$i.addEventListener("pointerdown",s=>{n=!0,ph=!1,t=s.clientX}),addEventListener("pointermove",s=>{if(!n||on!=="row")return;let r=s.clientX-t;Math.abs(r)>60&&(Cr(jn-Math.sign(r)),t=s.clientX,ph=!0)}),addEventListener("pointerup",()=>{n=!1,setTimeout(()=>{ph=!1},0)}),iw(),addEventListener("resize",()=>{ct.open&&(tp(),_x())})}var px=[["hat",/vietnam/i,.46,512/452],["ship",/maritime|logistics|supply|shipping/i,.34,512/284],["belt",/taekwondo|karate|judo|belt/i,.27,512/341],["trophy",/place|competition|award|champion/i,.44,415/512],["globe",/asean|diplomacy|international/i,.62,361/512],["brushes",/portfolio|design|art\b/i,.46,212/512]],ox={cat:"Bastet",hat:"Vietnam",ship:"Logistics",belt:"Martial arts",trophy:"Awards",globe:"World",brushes:"Portfolio"},mx=i=>{let e=ut("div","lip",i);return e.setAttribute("aria-hidden","true"),e},ax=[];function gx(){if(ax.length||navigator.connection?.saveData)return;let i=px.filter(([,e])=>ms.some(t=>e.test(t.title))).map(([e])=>e);for(let e of["cat","cat-ear","cat-shut","stack1","stack2",...i]){let t=new Image;t.src=`img/keep/${e}.webp`,t.decode().catch(()=>{}),ax.push(t)}}var qf="",jb=512/257,Qb=512/205;function ew(){if(!qf){let e=document.createElement("canvas"),t=e.getContext("2d"),n=s=>{let r=Math.sin(s*127.1)*43758.5;return r-Math.floor(r)};e.width=1024,e.height=256,t.filter="blur(1.6px)";for(let s=0,r=1;s<1024;r++){let o=Math.min(1024-s,22+n(r)*26),a=170+n(r+50)*70,l=[14,28,205,150,350][Math.floor(n(r+90)*5)];if(n(r+200)>.12){let c=t.createLinearGradient(s,0,s+o,0);c.addColorStop(0,`hsl(${l} 26% 4%)`),c.addColorStop(.45,`hsl(${l} 26% ${11+n(r+7)*5}%)`),c.addColorStop(1,`hsl(${l} 26% 4%)`),t.fillStyle=c,t.fillRect(s+1,256-a,o-2,a),t.fillStyle="rgba(190,150,86,.22)",t.fillRect(s+3,256-a+16,o-6,2),t.fillRect(s+3,226,o-6,2)}s+=o}qf=`url(${e.toDataURL("image/webp",.8)})`}let i=ut("div","behind");return i.style.backgroundImage=qf,i.setAttribute("aria-hidden","true"),i}function fh(i,e,t){let n=ut("div","slot prop");return n.setAttribute("aria-hidden","true"),n.dataset.w=e*t,n.style.setProperty("--ph-k",e),n.append(...["","mirror"].map(s=>{let r=ut("img",s);return r.src=`img/keep/${i}.webp`,r.alt="",r.draggable=!1,r}),ut("div","contact")),i==="cat"&&(n.classList.add("cat"),n.firstChild.classList.add("rest"),n.firstChild.after(...["ear","shut"].map(s=>{let r=ut("img",s);return r.src=`img/keep/cat-${s}.webp`,r.alt="",r.draggable=!1,r}))),ox[i]&&n.append(mx(ox[i])),n}function xx(){Pr.replaceChildren(),di.replaceChildren(),$i.querySelectorAll(".plank, .behind").forEach(t=>t.remove());let i=[...px];ms.length&&di.append(fh("cat",.8,277/512)),ms.forEach((t,n)=>{let s=ut("button","rail-t",t.title);s.type="button",s.tabIndex=-1,s.addEventListener("click",()=>Cr(n)),Pr.append(s);let r=ut("div","slot");r.setAttribute("role","option"),r.setAttribute("aria-label",`${t.title}, ${t.year}`),r.append(...rx(t,n),sx(t,n)),t.title[0]!==ms[n-1]?.title[0]&&r.append(mx(t.title[0].toUpperCase())),r.addEventListener("click",()=>{ph||(n===jn?Zf():Cr(n))}),di.append(r);let o=i.findIndex(([,a])=>a.test(t.title));if(o>=0){let[a,,l,c]=i.splice(o,1)[0];di.append(fh(a,l,c))}else n%5===2&&di.append(n%2?fh("stack2",.23,Qb):fh("stack1",.31,jb))});let e=t=>{let n=ut("div","slot filler");n.setAttribute("aria-hidden","true"),n.dataset.k=t;let s={title:"",year:"",color:ix[Math.abs(t)%ix.length]};return n.append(...rx(s,20+t),sx(s,20+t)),n};for(let t=1;t<=9;t++)di.prepend(e(-t)),di.append(e(t));$i.prepend(ew(),ut("div","plank")),ct.querySelectorAll(".lib-tab").forEach(t=>t.setAttribute("aria-selected",t.dataset.shelf===Ir))}function ep(i){i===Ir&&di.children.length||(Ir=i,ms=Is.filter(e=>e.shelf===Ir),jn=0,xx())}function tp(){let i=ol.matches?(innerHeight-100)*.72:Kf()*1.05*1.42,e=i/1.42;ct.style.setProperty("--W",`${e}px`),ct.style.setProperty("--H",`${i}px`);let t=4,n=0,s=0,r=[],o=0;[...di.children].forEach(u=>{let d=u.classList.contains("prop"),h=!d&&!u.classList.contains("filler"),f=h?o++:20+ +(u.dataset.k||0),p=jf(f),_=h&&f===jn,m=d?i*u.dataset.w+26:_?e+34:e*p.t;u.style.width=`${m}px`,u.classList.toggle("active",_),h&&u.setAttribute("aria-selected",_),_&&(s=n+m/2),r.push(n+m/2),n+=m+t});let a=Math.max(e*1.15,$i.clientWidth*.27);[...di.children].forEach((u,d)=>{let h=(r[d]-s)/a;u.style.setProperty("--lit",(1/(1+Math.pow(Math.abs(h),2.6))).toFixed(3)),u.style.setProperty("--side",Math.max(-1,Math.min(1,h*1.6)).toFixed(3))}),$i.querySelector(".behind").style.transform=`translateX(${-s*.35-40}px)`,di.style.transform=`translateX(${$i.clientWidth/2-s}px)`;let l=Pr.children[jn];Pr.style.transform=`translateX(${Pr.parentElement.clientWidth/2-(l.offsetLeft+l.offsetWidth/2)}px)`,[...Pr.children].forEach((u,d)=>u.classList.toggle("on",d===jn));let c=ms[jn];c&&(ux.textContent=`${c.title} \xB7 ${c.year}`,ct.style.setProperty("--tint",c.color))}function Cr(i){jn=Math.max(0,Math.min(ms.length-1,i)),tp()}function tw(i){let e=[{kind:"cover"},{kind:"inside"}];(i.certs||[]).forEach(t=>e.push({kind:"photo",items:[t]}));for(let t=0;t<i.photos.length;t++){let n=i.photos[t],s=i.photos[t+1];n.wide&&s?.wide?(e.push({kind:"photo",items:[n,s]}),t++):e.push({kind:"photo",items:[n]})}if(e.length===2)for(let t=1;t<=4;t++)e.push({kind:"empty",n:t});return e.length%2&&e.push({kind:"end"}),e}function lx(i,e,t){if(e.kind==="cover")return dx(i,"pg cover");let n=ut("div",`pg ${t}`);if(n.style.setProperty("--c",i.color),e.kind==="inside")n.classList.add("inside"),n.append(ut("span","kind",Qf(i)),ut("strong","",i.title),ut("p","",i.note),ut("span","yr",i.year));else if(e.kind==="photo"){n.classList.add("paper");for(let s of e.items){let r=ut("figure"),o=ut("img");o.src=s.src,o.alt=s.caption||i.title,o.draggable=!1,r.append(o,ut("figcaption","cap",s.caption||"")),n.append(r)}}else if(e.kind==="empty"){n.classList.add("paper");let s=ut("div","slot");s.append(ut("span","",`Photo ${e.n}`),ut("small","",`img/books/${i.id}/${e.n}.webp`)),n.append(s,ut("p","cap","Caption for this photo"))}else n.classList.add("end");return n}function nw(){let i=ms[jn],e=tw(i);Mn.replaceChildren(),Mn.style.setProperty("--c",i.color);let t=ut("div","board"),n=ut("div","tspine");n.append(ut("span","st",i.title)),Mn.classList.toggle("hide",jn%2===1),Mn.append(t,n,ut("div","wad fore"),ut("div","wad head"),ut("div","wad tail")),ko=[];for(let s=0;s<e.length;s+=2){let r=ut("div","leaf");r.append(lx(i,e[s],"r"),lx(i,e[s+1],"l")),r.lastChild.classList.add("backside");let o=ut("div","shade");r.append(o),Mn.append(r),ko.push(r)}Zt=0,cl=new Map,ri=ut("canvas","ink"),Mn.append(ri),Ci=ri.getContext("2d"),_x(),Bo()}function _x(){if(!ri)return;let i=Kf(),e=i*1.42;ct.style.setProperty("--pw",`${i}px`),ct.style.setProperty("--ph",`${e}px`),ri.width=i*2*devicePixelRatio,ri.height=e*devicePixelRatio,ip()}function Bo(i=-1,e=0){let t=ko.length,n=Zt===0&&i<0?13:0;ko.forEach((r,o)=>{let a=o<Zt?-180:0,l=(o<Zt?o*.6:(t-o)*.6)+n;o===i&&(a=e,l=t*.6+2),r.style.transform=`translateZ(${l}px) rotateY(${a}deg)`,r.style.setProperty("--s",Math.abs(Math.sin(a*Math.PI/180)).toFixed(3)),r.classList.toggle("moving",o===i)});let s=Zt>0||i>=0;Mn.classList.toggle("is-open",s),Mn.style.setProperty("--shift",s?"0px":"calc(var(--pw) * -0.5)"),hx.textContent=Zt===0?"Cover":Zt>=t?"Back cover":`Pages ${Zt*2-1}\u2013${Zt*2} of ${t*2-2}`,ct.querySelector('[data-turn="-1"]').disabled=Zt===0,ct.querySelector('[data-turn="1"]').disabled=Zt>=t-1,ip()}function yh(){Mn.style.setProperty("--rx",`${on==="open"?4:Pi.x}deg`),Mn.style.setProperty("--ry",`${on==="open"?0:Pi.y}deg`),Mn.style.setProperty("--foil",`${Math.round(62+Pi.y*1.3+Pi.x*.6)}%`)}var np=!1,Mh=0;function Zf(){on==="row"&&(zo("details"),np=!0,Mh=setTimeout(_h,380))}function _h(){on==="row"&&zo("details"),on="open",ct.dataset.view="open",vh.hidden=!1,yh(),sp(),Zt===0&&setTimeout(()=>ul(1),260),ct.querySelector('[data-turn="1"]').focus({preventScroll:!0})}function vx(){Zt=0,ll.setAttribute("aria-pressed","false"),xh.classList.remove("hi-on"),Bo(),on="details",ct.dataset.view="details",vh.hidden=!0,Pi={x:-8,y:-24},yh(),sp(),np&&(Mh=setTimeout(()=>zo("row"),420))}function ul(i){let e=Zt+i;e<0||e>ko.length-1||(Zt=e,Bo())}function iw(){let i=null;Mn.addEventListener("pointerdown",t=>{if(on==="open"&&xh.classList.contains("hi-on")){rw(t);return}let n=Mn.getBoundingClientRect();i={pic:t.target.closest?.("figure img"),x:t.clientX,y:t.clientY,sx:Pi.x,sy:Pi.y,right:t.clientX>n.left+n.width/2,a:0,live:!1},Mn.setPointerCapture(t.pointerId)}),Mn.addEventListener("pointermove",t=>{if(gh){ow(t);return}if(!i)return;let n=t.clientX-i.x,s=t.clientY-i.y;if(on==="details"){Pi.y=i.sy+n*.5,Pi.x=Math.max(-50,Math.min(50,i.sx-s*.3)),yh();return}let r=Kf();i.right&&Zt<ko.length-1?(i.a=Math.max(-180,Math.min(0,n/(r*1.6)*180)),i.live=!0,Bo(Zt,i.a)):!i.right&&Zt>0&&(i.a=Math.max(-180,Math.min(0,-180+n/(r*1.6)*180)),i.live=!0,Bo(Zt-1,i.a))});let e=()=>{if(gh){gh=!1;return}i&&(on==="open"?i.live?(i.right&&i.a<-60?Zt++:!i.right&&i.a>-120&&Zt--,Bo()):i.pic?sw(i.pic):ul(i.right?1:-1):on==="details"&&Math.abs(Pi.y-i.sy)<3&&Math.abs(Pi.x-i.sx)<3&&_h(),i=null)};Mn.addEventListener("pointerup",e),Mn.addEventListener("pointercancel",e)}function sw(i){Zi.querySelector("img").src=i.src,Zi.querySelector("img").alt=i.alt,Zi.querySelector("span").textContent=i.alt,Zi.hidden=!1,Zi.focus({preventScroll:!0})}function Yf(){Zi&&(Zi.hidden=!0)}var gh=!1,Jf=null;function yx(i){let e=ri.getBoundingClientRect();return[(i.clientX-e.left)/e.width,(i.clientY-e.top)/e.height]}function rw(i){gh=!0,Mn.setPointerCapture(i.pointerId),Jf=[yx(i)],cl.has(Zt)||cl.set(Zt,[]),cl.get(Zt).push(Jf)}function ow(i){Jf.push(yx(i)),ip()}function ip(){if(!Ci)return;Ci.clearRect(0,0,ri.width,ri.height);let i=cl.get(Zt)||[];Ci.globalCompositeOperation="multiply",Ci.strokeStyle="rgba(255, 214, 10, 0.55)",Ci.lineCap="round",Ci.lineJoin="round",Ci.lineWidth=ri.height*.03,i.forEach(e=>{Ci.beginPath(),e.forEach(([t,n],s)=>s?Ci.lineTo(t*ri.width,n*ri.height):Ci.moveTo(t*ri.width,n*ri.height)),Ci.stroke()})}function zo(i){if(clearTimeout(Mh),np=!1,i==="details"&&on==="row"){nw();let e=ms[jn];mh.querySelector(".lab").textContent=`${Qf(e)} \xB7 ${e.year}`,mh.querySelector("h2").textContent=e.title,mh.querySelector(".note").textContent=e.note,Pi={x:-8,y:-24}}on=i,ct.dataset.view=i,vh.hidden=i!=="open",yh(),sp(),i==="row"&&(tp(),$i.focus({preventScroll:!0}))}function sp(){ct.querySelector(".lib-back span").textContent=on==="row"?"Back to the well":on==="details"?"Back to the shelf":"Close the book",ct.querySelector(".lib-hint").textContent=on==="row"?"Scroll, drag or use the arrow keys to look along the shelf. Click the front book to open it.":on==="details"?"Click the book to open it, or drag to turn it over.":"Click a picture to see it full size. Drag a page or use the arrows to turn it."}function cx(){if(on==="open"){vx();return}if(on==="details"){zo("row");return}ct.close()}function rp(){ct||(fx(),ep(Ir))}function Sh(i,{closed:e}={}){ct||fx(),$f=e||null;let t=Is.find(s=>s.id===i);ep(t?t.shelf:Ir);let n=ms.findIndex(s=>s.id===i);jn=n<0?0:n,on="row",document.documentElement.classList.add("viewer-open"),ct.showModal(),zo("row")}var jt,dl,Mx,Sx,bx,wx,op,ap,wh,Ji=null,ir=0,lp=null,bh=null;function aw(){jt=document.createElement("dialog"),jt.className="viewer",jt.setAttribute("aria-labelledby","viewer-title"),jt.innerHTML=`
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
    </div>`,document.body.appendChild(jt),dl=jt.querySelector("img"),Mx=jt.querySelector(".viewer-cap"),Sx=jt.querySelector(".viewer-count"),bx=jt.querySelector("h2"),wx=jt.querySelector(".viewer-sub"),op=jt.querySelector(".viewer-result"),ap=jt.querySelector(".viewer-prev"),wh=jt.querySelector(".viewer-next");let i=jt.querySelector(".viewer-tabs");qi.forEach(t=>{let n=document.createElement("button");n.type="button",n.textContent=t.name,n.dataset.id=t.id,n.addEventListener("click",()=>Ax(t.id,0)),i.appendChild(n)}),jt.querySelector(".viewer-close").addEventListener("click",()=>jt.close()),ap.addEventListener("click",()=>hl(-1)),wh.addEventListener("click",()=>hl(1)),jt.addEventListener("click",t=>{t.target===jt&&jt.close()}),jt.addEventListener("keydown",t=>{t.key==="ArrowRight"&&(t.preventDefault(),hl(1)),t.key==="ArrowLeft"&&(t.preventDefault(),hl(-1))});let e=null;dl.addEventListener("pointerdown",t=>{e=t.clientX}),dl.addEventListener("pointerup",t=>{if(e===null)return;let n=t.clientX-e;e=null,Math.abs(n)>40&&hl(n<0?1:-1)}),jt.addEventListener("close",()=>{document.documentElement.classList.remove("viewer-open");let t=lp;lp=null,t&&t(),bh&&bh.focus&&bh.focus({preventScroll:!0})})}function Tx(){let i=Ji.slides[ir];dl.src=i.src,dl.alt=i.alt||i.caption,Mx.textContent=i.caption,Sx.textContent=`${ir+1} of ${Ji.slides.length}`,ap.disabled=ir===0,wh.disabled=ir===Ji.slides.length-1;let e=Ji.slides[ir+1];if(e){let t=new Image;t.src=e.src}}function hl(i){let e=ir+i;e<0||e>=Ji.slides.length||(ir=e,Tx())}function Ax(i,e){Ji=qi.find(t=>t.id===i),ir=Math.max(0,Math.min(e,Ji.slides.length-1)),bx.textContent=Ji.name,wx.textContent=Ji.module,op.textContent=Ji.result||"",op.hidden=!Ji.result,jt.querySelectorAll(".viewer-tabs button").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.id===i))),Tx()}function Th(i,e=0,{closed:t}={}){jt||aw(),qi.some(n=>n.id===i)&&(Ax(i,e),lp=t||null,bh=document.activeElement,document.documentElement.classList.add("viewer-open"),jt.showModal(),wh.focus({preventScroll:!0}))}function Ex({off:i=!1}={}){let e=0,t=0,n=0,s=0,r=0,o=0;return{step(a,l,{still:c=!1,most:u=1,stride:d=.75}={}){if(i||!(l>0))return;let h=Math.abs(a),f=h/l,p=Math.min(1,Math.max(0,(f-.1)/.7));t=Math.min(u,t+((c?0:p*p*(3-2*p))-t)*(1-Math.exp(-l/.22))),t<1e-4&&(t=0);let _=Math.floor(e/Math.PI);e+=h/Math.max(d,f/2.6)*Math.PI;let m=Math.floor(e/Math.PI);m!==_&&t>.15&&dispatchEvent(new CustomEvent("footstep",{detail:{foot:m%2?"left":"right",strength:t}}));let g=Math.sin(e),M=Math.hypot(Math.sin(e-.3*g*g),.12);s=(M-.62)*2*.032*t,n=g*.018*t,r=-g*.005*t,o=-(1-Math.min(1,M))*.003*t},shift(a,l){a.position.addScaledVector(l,n),a.position.y+=s},tilt(a){t&&(a.rotateX(o),a.rotateZ(r))},get now(){return{x:n,y:s,roll:r,pitch:o,amp:t,phase:e}}}}var Cx=.185,lw=12,cw=document.getElementById("project-list");for(let i of qi){let e=document.createElement("article");e.className="project",e.innerHTML=`
    <button class="project-media" type="button"><img loading="lazy"></button>
    <div>
      <h3></h3>
      <p class="module"></p>
      <p></p>
      <p class="project-result"></p>
      <button class="btn btn-line" type="button"></button>
    </div>`;let t=i.slides.length,n=t===1?"slide":`${t} slides`,[s,r,o,a]=e.querySelectorAll("h3, p");s.textContent=i.name,r.textContent=i.module,o.textContent=i.summary,a.textContent=i.result||"",a.hidden=!i.result,Object.assign(e.querySelector("img"),{src:i.slides[0].src,alt:i.slides[0].alt||i.slides[0].caption}),e.querySelector(".project-media").setAttribute("aria-label",`Open the ${n} of ${i.name}`),e.querySelector(".btn").textContent=`See the ${n}`,e.querySelectorAll("button").forEach(l=>l.addEventListener("click",()=>Th(i.id))),cw.appendChild(e)}var Rx=document.querySelector(".nav"),Eh=document.getElementById("fall");function Px(){if(document.documentElement.classList.contains("is3d")){Rx.classList.add("solid");return}let e=Eh.offsetTop+Eh.offsetHeight-innerHeight;Rx.classList.toggle("solid",document.documentElement.classList.contains("no3d")?scrollY>40:scrollY>e-10)}addEventListener("scroll",Px,{passive:!0});Px();var Ii=document.querySelector(".stage");document.querySelectorAll(".hero .mask").forEach((i,e)=>i.style.setProperty("--i",e));document.documentElement.classList.contains("no3d")||uw();function uw(){let l=pt.degToRad(212),c=-Math.PI/2-.4,u=document.getElementById("well"),d=new ku({canvas:u,antialias:!1,depth:!1,powerPreference:"high-performance"});d.debug.checkShaderErrors=!1,d.outputColorSpace=Ft,d.toneMapping=Ba,d.toneMappingExposure=1.2,d.shadowMap.enabled=!0,d.shadowMap.type=wr;let h=Math.min(innerWidth,innerHeight)<600,f=matchMedia("(prefers-reduced-motion: reduce)").matches,p=h?256:512,_=new Hs;_.background=new Ne(329483),_.fog=new ga(395793,.05);let m=new Dn(55,1,.05,140);_.environment=fw(d),_.environmentIntensity=.55,_.add(new Da(4018293,1708555,.85));let g=66,M=dg(p);M.map.repeat.set(12,19),M.surf.repeat.set(12,19);let T=new Oe(new vt(6.5+.06,6.5+.06,g,96,1,!0),new Ve({color:8225678,map:M.map,bumpMap:M.surf,bumpScale:1.5,roughnessMap:M.surf,roughness:1,side:mn}));T.position.y=-54+g/2-.5,T.receiveShadow=!0,_.add(Qa(T,"wall"));function S(v,E,N){let Y=document.createElement("canvas");Y.width=v,Y.height=E,N(Y.getContext("2d"),v,E);let te=new ci(Y);return te.colorSpace=Ft,te}let C=new P(-1.45,-54,.8),b=new P(2.25,-54,.5),x={a0:-2.97,a1:-1.05,h:4.6},y=document.createElement("canvas");y.width=512,y.height=256;let L=new ci(y);L.colorSpace=Ft;let R={uStrip:{value:L},uGlow:{value:1},uPJ:{value:new oe(C.x,C.z)},uShelf:{value:new oe(b.x,b.z)}},U=fg(p);U.map.repeat.set(4,4),U.surf.repeat.set(4,4);let F=new Ve({color:7301732,map:U.map,bumpMap:U.surf,bumpScale:.3,roughnessMap:U.surf,roughness:1,metalness:0});F.onBeforeCompile=v=>{Object.assign(v.uniforms,R),v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vFl;`).replace("#include <project_vertex>",`#include <project_vertex>
vFl = (modelMatrix * vec4(transformed, 1.0)).xyz;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vFl; uniform sampler2D uStrip; uniform vec2 uPJ, uShelf; uniform float uGlow;`).replace("#include <map_fragment>",`#include <map_fragment>
        // light dies where the floor meets the wall
        diffuseColor.rgb *= mix(0.3, 1.0, smoothstep(${6.5.toFixed(2)}, ${(6.5-1.1).toFixed(2)}, length(vFl.xz)));
        // shadows are crisp at the feet of things and soften with distance from them
        float away = min(distance(vFl.xz, uPJ), distance(vFl.xz, uShelf) - 0.4);
        float penumbra = mix(0.5, 3.2, smoothstep(0.3, 2.2, away));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        // worn smooth around the projector and under the screens
        float worn = smoothstep(5.2, 1.2, distance(vFl.xz, uPJ + vec2(0.4, -1.8)));
        roughnessFactor = mix(roughnessFactor, roughnessFactor * 0.55, worn);`).replace("#include <lights_fragment_begin>",rt.lights_fragment_begin.replace("spotLightShadow.shadowRadius","spotLightShadow.shadowRadius * penumbra")).replace("#include <opaque_fragment>",`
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
        #include <opaque_fragment>`)};let D=new Oe(new Vn(6.5+.1,96),F);D.receiveShadow=!0,D.rotation.x=-Math.PI/2,D.position.y=-54,_.add(Qa(D,"floor"));{let E=Math.PI/2-l+.13,N=new Oe(new vt(6.5-.02,6.5-.02,.16,96,1,!0,E,Math.PI*2-.13*2),new Ve({color:1316635,roughness:.5,metalness:.6,side:mn}));N.position.y=-54+.08,_.add(N)}let B=new Sr(16758906,80,12,.5,1,1.6);B.position.set(C.x-2.5,-54+5.4,C.z-1.5),B.target.position.copy(C).add(new P(.35,.3,.2)),B.castShadow=!0,B.shadow.mapSize.set(h?1024:2048,h?1024:2048),B.shadow.camera.near=2,B.shadow.camera.far=13,B.shadow.bias=-4e-4,B.shadow.normalBias=.02,B.shadow.radius=4,B.shadow.autoUpdate=!1,B.shadow.needsUpdate=!0,_.add(B,B.target);let V=S(256,512,(v,E,N)=>{let Y=v.createLinearGradient(0,0,0,N);Y.addColorStop(0,"#0a1830"),Y.addColorStop(.45,"#143c5c"),Y.addColorStop(.8,"#1f6777"),Y.addColorStop(1,"#123743"),v.fillStyle=Y,v.fillRect(0,0,E,N),v.fillStyle="rgba(3,10,20,.42)",v.beginPath(),v.moveTo(0,0),v.lineTo(E*.36,N*.3),v.lineTo(E*.36,N*.72),v.lineTo(0,N),v.fill(),v.fillStyle="rgba(3,10,20,.28)",v.beginPath(),v.moveTo(E,0),v.lineTo(E*.68,N*.3),v.lineTo(E*.68,N*.72),v.lineTo(E,N),v.fill();let te=v.createRadialGradient(E*.52,N*.46,0,E*.52,N*.46,N*.42);te.addColorStop(0,"rgba(176,226,236,.75)"),te.addColorStop(.35,"rgba(96,170,196,.32)"),te.addColorStop(1,"rgba(60,130,160,0)"),v.fillStyle=te,v.fillRect(0,0,E,N);let ae=v.createLinearGradient(0,N*.72,0,N);ae.addColorStop(0,"rgba(150,214,224,.38)"),ae.addColorStop(1,"rgba(150,214,224,0)"),v.fillStyle=ae,v.beginPath(),v.moveTo(E*.36,N*.72),v.lineTo(E*.68,N*.72),v.lineTo(E,N),v.lineTo(0,N),v.fill()}),W=new Vt,H=1.35,Z=2.6,k=new Oe(new kt(H,Z),sg(H,Z,{base:1788520,glow:8177368,lamp:16756838}));k.position.y=Z/2,W.add(k);let K=new Ve({color:2303788,roughness:.55,metalness:.5});rg(W,H,Z,K);let fe=new Vt;{let{map:v,surf:E}=Ju("Art gallery"),N=new Ve({map:v,bumpMap:E,bumpScale:1.6,roughnessMap:E,roughness:1,metalnessMap:E,metalness:.7,emissive:16767392,emissiveMap:v,emissiveIntensity:.55}),Y=new Ve({color:9072704,roughness:.45,metalness:.9}),te=Wu(new Oe(new gt(1.36,.255,.035),[Y,Y,Y,Y,N,Y]));fe.add(te);let ae=new Oe(new vt(.035,.035,.8,20,1,!1,Math.PI,Math.PI),K);ae.rotation.z=Math.PI/2,ae.position.set(0,.2,.14),fe.add(ae);let ye=new Oe(new gt(.72,.012,.03),new Dt({color:new Ne(1.1,.72,.38)}));ye.position.set(0,.186,.14),fe.add(ye);for(let pe of[-.28,.28]){let Ze=new Oe(new gt(.014,.014,.15),K);Ze.position.set(pe,.2,.07),fe.add(Ze)}fe.position.set(0,Z+.43,.09),W.add(fe)}let be=new P(Math.cos(l),0,Math.sin(l));W.position.copy(be).multiplyScalar(6.5-.02).setY(-54),W.lookAt(0,-54,0),_.add(W),W.updateMatrixWorld(!0);let He=new Sr(7320790,95,16,.42,.6,1.5);He.position.copy(be).multiplyScalar(6.5+3).setY(-54+4.3),He.target.position.copy(be).multiplyScalar(6.5-2.5).setY(-54),He.map=S(256,256,(v,E)=>{v.fillStyle="#000",v.fillRect(0,0,E,E),v.filter="blur(7px)",v.fillStyle="#fff",v.fillRect(E*.27,E*.1,E*.46,E*.84)}),_.add(He,He.target);let j=new br(5216184,2.4,4.5,1.8);j.position.copy(be).multiplyScalar(6.5-.7).setY(-54+1.5),_.add(j);let me=[],se=Math.floor((54-1.6)/1.55);for(let v=0;v<se;v++){let E=-52.38+v*1.55,N=v%2*.5;for(let Y=0;Y<16;Y++){let te=(Y+N)/16*Math.PI*2;if(v<2){let ae=Math.atan2(Math.sin(te-l),Math.cos(te-l));if(Math.abs(ae)<.3)continue}me.push({ring:v,a:te,y:E})}}let he=[];qi.forEach(v=>v.slides.forEach((E,N)=>he.push({project:v.id,slide:N,src:E.src})));let ue=$t(7),Ce=new Map,Xe=me.filter(v=>v.ring<2).map(v=>({s:v,d:Math.abs(Math.atan2(Math.sin(v.a-c),Math.cos(v.a-c)))})).sort((v,E)=>v.d-E.d).map(v=>v.s),it=qi.map(v=>he.filter(E=>E.project===v.id)),xt=[];for(let v=0;xt.length<he.length;v++)it.forEach(E=>{E[v]&&xt.push(E[v])});let le=me.filter(v=>v.ring>=3),we=he.length>24?xt.slice(0,24):he;for(let v=0;v<2;v++)we.forEach(E=>{for(let N=0;N<40;N++){let Y=le[Math.floor(ue()*le.length)];if(Ce.has(Y))continue;let te=!1;for(let[ae,ye]of Ce)if(ye.src===E.src&&Math.abs(ae.y-Y.y)<12){te=!0;break}if(!te){Ce.set(Y,E);break}}});let xe=new Vt,Ue=(v,E,N=0)=>{let Y=6.5-N;v.position.set(Math.cos(E.a)*Y,E.y,Math.sin(E.a)*Y),v.lookAt(0,E.y,0)},Ae=new yo(new gt(1.9+.1,1.07+.1,.06),new Ve({color:724240,roughness:.42,metalness:.4}),me.length);me.forEach((v,E)=>{Ue(xe,v,.03),xe.updateMatrix(),Ae.setMatrixAt(E,xe.matrix)}),_.add(Qa(Ae,"bezel"));let ot=[],qe=[[],[],[],[]],mt=v=>Math.atan2(Math.sin(v.a+Math.PI/2),Math.cos(v.a+Math.PI/2)),wt=me.filter(v=>v.ring===2).sort((v,E)=>Math.abs(mt(v))-Math.abs(mt(E))).slice(0,3).sort((v,E)=>mt(v)-mt(E));me.forEach(v=>{if(!Ce.has(v)&&v.ring>=2){let E=Math.floor(ue()*4);wt.includes(v)||qe[E].push(v)}}),qe.forEach((v,E)=>{let N=S(256,512,(te,ae,ye)=>yw(te,ae,ye,$t(31+E)));N.wrapT=wi,N.repeat.set(1,.5),N.offset.y=E*.27,ot.push(N);let Y=new yo(new kt(1.9,1.07),el(N),v.length);v.forEach((te,ae)=>{Ue(xe,te,.065),xe.updateMatrix(),Y.setMatrixAt(ae,xe.matrix)}),_.add(Y)});let Tt=15392714,G=9406066,an=new Ne(.96,.92,.84),St=new os,Ct=new Map,_e=location.hash!=="#fall-end"&&!hh("land"),Jt=5,Je=new Map,je=new Map,I=null,w=_e?new Promise(v=>{I=v}):null,X=[],de=new kt(1.9,1.07),re=[];for(let[v,E]of[...Ce].sort(([N],[Y])=>Y.y-N.y)){if(!Ct.has(E.src)){let Y=new En;Y.colorSpace=Ft,Y.anisotropy=Math.min(8,d.capabilities.getMaxAnisotropy());let te=pe=>{let Ze=new Image;return Ze.src=pe,Ze.decode().then(()=>{Y.dispose(),Y.image=Ze,Y.needsUpdate=!0,ee(),d.initTexture(Y)},()=>{})},ae=_e&&kg.has(E.src)?E.src.replace("img/","img/small/"):null;ae&&je.set(E.src,()=>te(E.src));let ye=()=>te(ae||E.src);_e&&Ct.size>=Jt?Je.set(E.src,ye):X.push(ye()),Ct.set(E.src,Y)}let N=new Oe(de,el(Ct.get(E.src),Tt));Ue(N,v,.065),N.userData=E,_.add(N),re.push(N)}async function Se(){let v=(N,Y)=>Promise.all(Y.map(te=>{let ae=N.get(te);return N.delete(te),ae?.()})),E=xt.slice(0,6).map(N=>N.src);await v(Je,E),await v(Je,[...Je.keys()]),await v(je,E),I?.();for(let N of[...je.keys()])await v(je,[N])}let Te=Gg();wt.forEach((v,E)=>{let N=new Oe(de,el(Te.textures[E]));Ue(N,v,.065),_.add(N)});let ne=v=>{if(!Ct.has(v)){let E=St.load(v,()=>ee());E.colorSpace=Ft,E.anisotropy=8,Ct.set(v,E)}return Ct.get(v)},Q=Xe.map((v,E)=>{let N=new Oe(de,el(ot[E%4],Tt));return Ue(N,v,.065),N.userData={},N.base=N.position.clone(),N.pop=0,_.add(N),N}),ve={corners:[0,1,2,3].map(()=>new P),glow:new P};function Be(){let v=[];if(Q.forEach(dt=>{if(!dt.userData.src)return;let It=new P(dt.base.x,0,dt.base.z).normalize(),Wt=new P(-It.z,0,It.x);for(let An of[-1,1])for(let vi of[-1,1])v.push(dt.base.clone().addScaledVector(Wt,An*1.9*.54).add(new P(0,vi*1.07*.56,0)))}),!v.length)return;let E=C.clone().setY(-54+1.4),N=v.reduce((dt,It)=>dt.add(It.clone().sub(E).normalize()),new P).normalize(),Y=new P().crossVectors(N,new P(0,1,0)).normalize(),te=new P().crossVectors(Y,N),ae=9,ye=-9,pe=9,Ze=-9,Ye=0;v.forEach(dt=>{let It=dt.clone().sub(E),Wt=It.dot(N),An=It.dot(Y)/Wt,vi=It.dot(te)/Wt;ae=Math.min(ae,An),ye=Math.max(ye,An),pe=Math.min(pe,vi),Ze=Math.max(Ze,vi),Ye=Math.max(Ye,Wt)}),[[ae,Ze],[ye,Ze],[ye,pe],[ae,pe]].forEach(([dt,It],Wt)=>ve.corners[Wt].copy(E).addScaledVector(N,Ye).addScaledVector(Y,dt*Ye).addScaledVector(te,It*Ye));let Ge=v.reduce((dt,It)=>dt.add(It),new P).divideScalar(v.length);ve.glow.set(Ge.x,0,Ge.z).setLength(6.5-2.1).setY(Ge.y)}function O(v){Q.forEach((E,N)=>{let Y=N<6?v[N]:null;E.material.map=Y?ne(Y.src):ot[N%4],E.userData=Y||{}}),Be(),ee()}function ee(){let v=y.getContext("2d"),E=y.width,N=y.height;v.fillStyle="#000",v.fillRect(0,0,E,N);let Y=(te,ae,ye,pe,Ze)=>{let Ye=pe/6.5/(x.a1-x.a0)*E,Ge=(ae-x.a0)/(x.a1-x.a0)*E;v.drawImage(te,Ge-Ye/2,N-(ye+Ze/2)/x.h*N,Ye,Ze/x.h*N)};Y(V.image,l-Math.PI*2,Z/2,H,Z),Q.forEach((te,ae)=>{let ye=te.material.map.image;ae<6&&te.userData.src&&ye?.width&&Y(ye,Math.atan2(te.base.z,te.base.x),te.base.y- -54,1.9,1.07)}),L.needsUpdate=!0}O(xt);let ie=pw(C,p,_.environment);_.add(ie.group);let ge=ag(d,B,_,ie.group,ie.head,ie.reels),Ee={corners:ve.corners.map(v=>v.clone())},Pe=[0,1,2,3].map(()=>new P),tt=[[-1,1],[1,1],[1,-1],[-1,-1]],ce=0,lt=0,We=new br(15131872,2.4,2.8,1.6);We.position.copy(C).add(new P(.7,1.5,1.3)),_.add(We);let Ie=14,ft=new br(16760704,Ie,8.5,1.6);ft.position.copy(ve.glow),_.add(ft);let Qt=mg(256),Qn=.4,fi=Uf({noise:Qt,color:16760184,power:Qn,falloff:3.4,core:6,mouth:.022,soft:[.8,.16],haze:.72,streaks:.6,steps:h?6:9,radius:6.5-.02,floorY:-54});_.add(fi.mesh);let sr=Uf({noise:Qt,color:6271180,power:.1,falloff:1.2,mouth:.02,soft:[.5,.45],haze:.8,streaks:.7,steps:h?4:5,radius:6.5-.05,floorY:-54});sr.set(He.position,[[-1,1],[1,1],[1,0],[-1,0]].map(([v,E])=>W.localToWorld(new P(v*H/2,E*Z,0)).sub(He.position).multiplyScalar(1.75).add(He.position)),1.1),_.add(sr.mesh);let Dr=hg(fi,h?170:380,$t(41),.013);Dr.material.uniforms.uGain.value=1.4,_.add(Dr);let Ls=new _a(new _o({...Yu,fog:!1,color:new Ne(16760954).multiplyScalar(2.2),map:S(128,128,(v,E)=>{v.fillStyle="#000",v.fillRect(0,0,E,E);let N=v.createRadialGradient(E/2,E/2,0,E/2,E/2,E/2);N.addColorStop(0,"#fff"),N.addColorStop(.12,"#9a8a72"),N.addColorStop(.4,"#1d1710"),N.addColorStop(1,"#000"),v.fillStyle=N,v.fillRect(0,0,E,E)})}));Ls.scale.setScalar(.62),_.add(Ls);let Bt=new Vt,Li=Rr(p),Go=new Ve({color:9273464,map:Li.map,bumpMap:Li.surf,bumpScale:1.4,roughnessMap:Li.surf,roughness:1,metalness:0}),ln=1.7,Sn=2.32,On=.36,pi=[.3,.95,1.6,2.28];{let v=$t(17),E=[],N=(Y,te,ae,ye,pe,Ze)=>{let Ye=new gt(Y,te,ae),Ge=Ye.attributes.uv;[[ae,te],[ae,te],[Y,ae],[Y,ae],[Y,te],[Y,te]].forEach(([It,Wt],An)=>{let vi=v(),yi=v();for(let Ni=An*4;Ni<An*4+4;Ni++){let ur=Ge.getX(Ni)*It,xs=Ge.getY(Ni)*Wt;Ge.setXY(Ni,vi+(Wt>It?xs:ur)*.75,yi+(Wt>It?ur:xs)*1.1)}}),Ye.translate(ye,pe,Ze),E.push(Ye)};N(.05,Sn,On,-ln/2,Sn/2,0),N(.05,Sn,On,ln/2,Sn/2,0),N(ln,Sn,.02,0,Sn/2,-On/2),N(ln+.08,.13,On+.04,0,.065,.005),N(ln+.06,.02,On+.03,0,.14,.005),N(ln+.1,.035,On+.06,0,Sn+.012,.01),N(ln+.07,.03,On+.035,0,Sn-.02,.006);for(let Y of[-ln/2,ln/2])N(.07,Sn-.18,.02,Y,Sn/2+.05,On/2+.005);pi.forEach(Y=>N(ln+.02,.04,On,0,Y,0)),Bt.add(Qa(new Oe(js(E),Go),"shelf"))}let Ds=[],Ki=Zu(256).surf;Ki.repeat.set(1.5,5);let Vo=Ki.clone();Vo.repeat.set(9,4);let fl=pg(128),rr=new Ve({color:13616820,map:fl,roughness:.95}),Rh=new Ve({map:gg(p),bumpMap:Vo,bumpScale:.8,roughnessMap:Vo,roughness:1,vertexColors:!0}),pl=[],ml=[],Rn=$t(99),A=(v,E,N)=>{let Y=new gt(v,E,N,6,1,1),te=Y.attributes.position,ae=Y.attributes.normal,ye=Math.min(.02,v*.2);for(let pe=0;pe<te.count;pe++){if(te.getZ(pe)<N/2-1e-4)continue;let Ze=te.getX(pe)*2/v;if(te.setZ(pe,N/2-ye*Ze*Ze),ae.getZ(pe)>.5){let Ye=4*ye*Ze/v,Ge=Math.hypot(Ye,1);ae.setXYZ(pe,Ye/Ge,0,1/Ge)}}return Y},z=(v,E)=>{let{start:N,count:Y}=v.groups[E],te=new Lt,ae=v.index.array.slice(N,N+Y);for(let ye of["position","normal","uv"]){let pe=v.attributes[ye],Ze=new Float32Array(Y*pe.itemSize);ae.forEach((Ye,Ge)=>{for(let dt=0;dt<pe.itemSize;dt++)Ze[Ge*pe.itemSize+dt]=pe.array[Ye*pe.itemSize+dt]}),te.setAttribute(ye,new et(Ze,pe.itemSize))}return te},J=(v,E,N)=>{let Y=A(v,E,.25),te=Math.floor(Rn()*Ku),ae=.6+Rn()*.5;for(let ye=0;ye<6;ye++){let pe=z(Y,ye),Ze=ye<2||ye===4;if(Ze){let Ye=pe.attributes.uv;for(let Ge=0;Ge<Ye.count;Ge++)Ye.setX(Ge,(te+(ye===4?.03+Ye.getX(Ge)*.94:.4+Ye.getX(Ge)*.2))/Ku);pe.setAttribute("color",new et(new Float32Array(Ye.count*3).fill(ae),3))}(Ze?pl:ml).push(pe.applyMatrix4(N))}},q=(v,E,N,Y,te)=>{let ae=N,ye=null;for(let pe of E){let Ze=Math.tan(pe.lean);if(ye){let It=Math.min(ye.h,pe.h),Wt=Math.tan(ye.lean);ae=Math.max(ae,ae+It*(Ze-Wt))}if(ae+pe.t+Math.max(0,-Ze*pe.h)>Y)break;let Ye=Math.cos(pe.lean),Ge=Math.sin(pe.lean),dt=new P(ae+pe.t/2*Ye-pe.h/2*Ge,pi[v]+.021+pe.h/2*Ye+pe.t/2*Math.abs(Ge),pe.z);te(pe,dt,new ti(0,pe.turn,pe.lean)),ae+=pe.t/Ye+.003,ye=pe}return ae},$=new Et,Re=new P(1,1,1),Fe=(v,E,N)=>J(v.t,v.h,$.compose(E,new sn().setFromEuler(N),Re)),Me=v=>({h:.33+Rn()*.2,t:.032+Rn()*.05,lean:v,turn:(Rn()-.5)*.06,z:.005+Rn()*.03}),Le=(v,E)=>{let N=[Me(E),Me(E)];for(;N.length<v;){let Y=Rn()<.45?.012*(Rn()-.5):(Rn()-.35)*.2;for(let te=1+Math.floor(Rn()*4);te>0&&N.length<v;te--)N.push(Me(Y+(Rn()-.5)*.015))}return N},$e=(v,E)=>{let{map:N,surf:Y}=Ju(v),te=new Ve({map:N,bumpMap:Y,bumpScale:1.6,roughnessMap:Y,roughness:1,metalnessMap:Y,metalness:.7,emissive:16769712,emissiveMap:N,emissiveIntensity:.34}),ae=new Ve({color:7166002,roughness:.45,metalness:.9}),ye=Wu(new Oe(new gt(.5,.094,.01),[ae,ae,ae,ae,te,ae]));ye.position.set(0,E,On/2+.02),Bt.add(ye)};$e("Experiences",pi[3]-.062),$e("Projects",pi[1]-.062);let nt=[.012,.05,.044,-.01,-.012,.035,.04,.01],yt=[],ze=null,_t=Math.ceil(Is.length/2),zt=ln-.07;[2,1].forEach((v,E)=>{let N=Is.slice(E*_t,(E+1)*_t).map((pe,Ze)=>{let Ye=E*_t+Ze;return{b:pe,h:.42+Ye*37%7*.016,t:.084+Ye*13%4*.012,lean:nt[Ye%nt.length],turn:(Ye*29%5-2)*.012,z:.018+Ye*17%4*.007}}),Y=N.reduce((pe,Ze)=>pe+Ze.t+.012,0),te=E===1&&Y<zt-.54?.54:0,ae=E===0&&Y<zt-.36?.36:0;if(Y>zt-.06){let pe=(zt-.06-N.length*.005)/N.reduce((Ze,Ye)=>Ze+Ye.t,0);N.forEach(Ze=>{Ze.t*=pe,Ze.lean=.012})}let ye=q(v,[...N,...Le(30,N.at(-1)?.lean??.02)],-ln/2+.035,ln/2-.035-te-ae,(pe,Ze,Ye)=>{if(!pe.b){Fe(pe,Ze,Ye);return}let Ge={bumpMap:Ki,bumpScale:.7,roughnessMap:Ki,roughness:.95},dt=new Ve({map:hw(pe.b),...Ge}),It=new Ve({map:dw(pe.b),...Ge}),Wt=new Ve({color:new Ne(pe.b.color).multiplyScalar(.6),...Ge}),An=Wu(new Oe(A(pe.t,pe.h,.28),[It,Wt,rr,rr,dt,rr]));An.position.copy(Ze),An.rotation.copy(Ye),An.userData={book:pe.b.id,slot:Ze.clone(),rot:Ye.clone(),pop:0},Bt.add(An),Ds.push(An)});if(ae&&yt.push([zf(),ye+.01,pi[v]+.021,.03],[Ug(),Math.max(ye+.17,ln/2-.2),pi[v]+.021,.02]),te){yt.push([zf(),ye+.01,pi[v]+.021,0]);let pe=pi[v]+.021,Ze=Math.min(ln/2-.25,ye+.3);for(let Ye=0;Ye<4;Ye++){let Ge=Me(0);Ge.h=.36+Rn()*.06,Fe(Ge,new P(Ze+(Rn()-.5)*.03,pe+Ge.t/2,Ge.z),new ti(0,(Rn()-.5)*.12,Math.PI/2,"YXZ")),pe+=Ge.t+.001}ze={x:Ze,y:pe}}});let Nt=qi.slice(0,lw);Nt.length<=3&&q(0,Array.from({length:7},(v,E)=>Me(-.02-.012*E)),ln/2-.4,ln/2-.03,Fe),Bt.add(new Oe(js(pl),Rh),new Oe(js(ml),rr)),Bt.position.copy(b),Bt.rotation.y=-1.05,_.add(Bt),Bt.traverse(v=>{v.isMesh&&(v.castShadow=!0,v.receiveShadow=!0)});{let v=Yt(256,128,(N,Y,te)=>{N.filter="blur(13px)",N.fillStyle="rgba(0,0,0,.95)",N.fillRect(Y*.12,te*.26,Y*.76,te*.48)}),E=new Oe(new kt(ln*1.34,On*2.5),new Dt({map:v,transparent:!0,depthWrite:!1}));E.rotation.x=-Math.PI/2,E.position.y=.006,E.renderOrder=-1,Bt.add(E)}Bt.updateMatrixWorld(!0);let ht=new Sr(16758902,26,7,.56,.9,1.5);ht.position.copy(Bt.position).add(new P(-1.9,3.3,1.5)),ht.target.position.copy(Bt.position).setY(-54+1.05);let bn=ht.intensity;ht.castShadow=!0,ht.shadow.mapSize.set(1024,1024),ht.shadow.bias=-5e-4,ht.shadow.normalBias=.012,ht.shadow.radius=3,ht.shadow.autoUpdate=!1,ht.shadow.needsUpdate=!0,_.add(ht,ht.target);let ke=[],wn=(v,E,N,Y)=>{let te=new Oe(new gt(...E));te.position.set(...N),te.visible=!1,te.userData.toy=Y,v.add(te),ke.push(te)},Pt=(v,E,N,Y,te=1,ae=0,ye=.8)=>{if(v.position.set(E,-54,N),v.rotation.y=Y,v.scale.setScalar(te),_.add(v),!ae)return;let pe=new Oe(new kt(ae,ae),new Dt({map:tl([[.5,.5,.5,ye],[.5,.5,.3,ye]]),transparent:!0,depthWrite:!1}));pe.rotation.x=-Math.PI/2,pe.position.set(E,-54+.007,N),pe.renderOrder=-1,_.add(pe)},Bn=Mg({pose:"lying",tail:"hanging",after:w});Bn.group.position.set(.4,Sn+.031,.075),Bn.group.scale.setScalar(1.3),Bt.add(Bn.group),wn(Bt,[.68,.32,.3],[.4,Sn+.17,.08],()=>Bn.pet(performance.now()));let en=Sg(),Nr=en.ball.rotation.y;en.group.position.set(-.56,Sn+.03,.02),en.group.rotation.y=.55,en.group.scale.setScalar(1.1),Bt.add(en.group);let mi=-1e9;if(wn(Bt,[.3,.4,.3],[-.56,Sn+.23,.02],()=>{performance.now()-mi>3e3&&(mi=performance.now())}),ze){let v=bg();v.position.set(ze.x,ze.y,.03),v.rotation.y=.1,Bt.add(v)}Pt(Eg(1.15),.3,-.45,0);let ji=wg(["Singapore","Da Nang"]),At=Tg();At.position.set(.05,.945,-.02),At.rotation.set(.05,.4,-.06),ji.add(At),Pt(ji,1.6,-3.1,-.3,.95,1.4);let hn=Ag();Pt(hn.group,Math.cos(l-.2)*(6.5-.75),Math.sin(l-.2)*(6.5-.75),.6,.95,.9),yt.push([Ng(),-.2,Sn+.031,.02]),yt.forEach(([v,E,N,Y])=>{v.position.set(E,N,Y),Bt.add(v)});let ei=(v,E,N,Y)=>(v.position.set(E,-54,N),v.rotation.y=Y,_.add(v),v),Ut=(v,E,N,Y)=>(v.position.set(Math.cos(E)*(6.5-Y),-54+N,Math.sin(E)*(6.5-Y)),v.lookAt(0,-54+N,0),_.add(v),v);ei(Rg(),-2.52,.3,2.4),ei(Dg(),-3.2,-1.15,.4);let Kt=pt.degToRad(223.5),gi=.94;Ut(Pg(4.6),Kt,.36,.01);let Ho=Cg({in:[[-2.7,1.85],[-3.35,1.2],[-3.2,.5]],out:[[-3.45,-.5],[-3.75,-1.7],[-4.2,-2.8],[-4.4,-3.8]]},[-3.2,0],[Math.cos(Kt)*6.5,.36,Math.sin(Kt)*6.5]);Ho.position.y=-54,_.add(Ho);let hp=Ig(6.5-.03,Kt,pt.degToRad(312));hp.position.y=-54+gi,_.add(hp),Ut(kf("img/map-sea.webp",.42,.56),pt.degToRad(228),1.82,.015),Ut(kf("img/map-world.webp",.72,.414),pt.degToRad(234.3),1.82,.02);let dp=v=>/vietnam|batam|asean|maritime|logistics/i.test(v.title)?0:1,fp=Lg(Is.filter(v=>v.photos?.length).sort((v,E)=>dp(v)-dp(E)).slice(0,5).map(v=>v.photos[0].src));Ut(fp.group,pt.degToRad(279.6),.6,.045);function Lx(v){let E=(v-mi)/4200;E<1.1&&(en.ball.rotation.y=Nr+(f?0:Math.PI*6*(1-Math.pow(1-Math.min(1,E),3)))),f||(Bn.step(v),hn.step(v))}let Qi=null;function Dx(v){if(Os.off(),Qi||qn)return;let E=pp(v);_.attach(v);let N={pos:v.position.clone(),quat:v.quaternion.clone()},Y={pos:E.pos.clone().add(new P(0,-.04,-.95).applyQuaternion(E.quat)),quat:E.quat.clone().multiply(new sn().setFromAxisAngle(new P(0,1,0),-Math.PI/2))};Qi={m:v,from:N,to:Y,t0:performance.now()+E.dur-300,dur:900,back:!1}}function pp(v,E){let N=v?pt.clamp(v.userData.slot.x,-.5,.5):0,Y=v?v.userData.slot.y:1.25,te=Bt.localToWorld(new P(N*.8,0,1.75)).setY(Uh-.12),ae=Bt.localToWorld(new P(N,Y,0)),ye=new sn().setFromRotationMatrix(new Et().lookAt(te,ae,new P(0,1,0))),pe=Oh({pos:te,dir:ae.sub(te).normalize()},Fh,{then:E,shelf:!0});return Fs.classList.remove("on"),Tn=null,u.style.cursor="",setTimeout(rp,0),{pos:te,quat:ye,dur:pe}}function mp(){let v=wp(1,{pos:new P,dir:new P});Oh(v,Fh*1.5,{then:()=>{qn=null}})}function Nx(v){if(Ds.forEach(te=>{if(Qi?.m===te||te.parent!==Bt)return;let ae=Tn===te?1:0;Math.abs(ae-te.userData.pop)<.002||(te.userData.pop+=(ae-te.userData.pop)*(1-Math.exp(-.016/.08)),ht.shadow.needsUpdate=!0,te.position.z=te.userData.slot.z+.12*te.userData.pop)}),!Qi)return;ht.shadow.needsUpdate=!0;let E=Qi,N=pt.clamp((performance.now()-E.t0)/E.dur,0,1),Y=E.back?Lr(N):1-Math.pow(1-N,3);E.m.position.lerpVectors(E.from.pos,E.to.pos,Y),E.m.quaternion.slerpQuaternions(E.from.quat,E.to.quat,Y),!(N<1)&&(Qi=null,E.back?(Bt.attach(E.m),E.m.position.copy(E.m.userData.slot),E.m.rotation.copy(E.m.userData.rot),E.m.userData.pop=1):Sh(E.m.userData.book,{closed:()=>{mp(),Qi={m:E.m,from:E.to,to:E.from,t0:performance.now(),dur:f?1:550,back:!0}}}))}document.querySelector("[data-shelf]").addEventListener("click",()=>{if(Os.off(),dn<.95){Sh(null);return}!qn&&!Qi&&pp(null,()=>Sh(null,{closed:mp}))});let Ch=Math.min(.4,1.14/Math.max(1,Nt.length-1)),Ux=Ch>.37?0:Math.asin(Math.min(.97,.105/Ch))+.06,xi=Nt.map((v,E)=>{let N=_w(v.color,v.reel,ie.steel,_.environment),Y=new P(-ln/2+.3+E*Ch,pi[0]+.02+.194,.09).applyMatrix4(Bt.matrixWorld);return N.position.copy(Y),Object.assign(N.userData,{project:v.id,home:Y,homeQ:null}),_.add(N),N}),Fx=[.42,.36,.3];xi.forEach((v,E)=>{v.quaternion.copy(Bt.quaternion),v.rotateY(Math.max(Fx[E]??.3,Ux)),v.rotateX(-.08),v.userData.homeQ=v.quaternion.clone()});let kn=null,or=null,Wo=document.querySelector(".landing-hint"),Ox=document.querySelectorAll("[data-project]"),_i=ie.reels[0],Ph=new sn().setFromAxisAngle(new P(0,1,0),Math.PI/2),gp=1.12,xp=.32,Xo=new P(0,0,1).transformDirection(Bt.matrixWorld),qo=new P(0,1,0),Ur=new Vt;for(;_i.children.length;)Ur.add(_i.children[0]);_i.add(Ur);let Ih=v=>v.set(-1,0,0).transformDirection(_i.matrixWorld),Lh=v=>_i.getWorldQuaternion(v).multiply(Ph),Bx=ie.glass.material.color.clone(),Wn={motor:1,lamp:1,bump:0},kx=ie.head.position.y,gl=v=>v*v*v*(v*(6*v-15)+10),Yo=v=>Math.min(1,Math.max(0,v)),_p=new P,vp=new P,$o=new P,ar=new sn,Zo=new P,xl=new sn,Dh=new P(0,0,1);function _l(v,{goal:E,size:N,leave:Y,arrive:te,dur:ae,delay:ye=0,roll:pe=0}){v.parent!==_&&_.attach(v),v.userData.fly={p0:v.position.clone(),q0:v.quaternion.clone(),s0:v.scale.x,goal:E,size:N,leave:Y,arrive:te,roll:pe,t0:performance.now()+ye,dur:f?1:ae}}function yp(v,E){let N=v.userData.fly,Y=Yo((E-N.t0)/N.dur),te=gl(Y),ae=1-te;return N.goal($o,ar),_p.copy(N.p0).add(N.leave),vp.copy($o).add(N.arrive),v.position.set(0,0,0).addScaledVector(N.p0,ae*ae*ae).addScaledVector(_p,3*ae*ae*te).addScaledVector(vp,3*ae*te*te).addScaledVector($o,te*te*te),v.quaternion.slerpQuaternions(N.q0,ar,gl(Yo(Y*1.15))),N.roll&&v.quaternion.multiply(xl.setFromAxisAngle(Dh,N.roll*Math.PI*2*te)),v.scale.setScalar(N.s0+(N.size-N.s0)*te),Y===1&&(v.userData.fly=null),Y===1}let Mp=v=>(E,N)=>{E.copy(v.userData.home),N.copy(v.userData.homeQ)},Nh=()=>Xo.clone().multiplyScalar(.5).addScaledVector(qo,.12);function vl(v){if(or||kn===v)return;Os.off(),ie.group.updateMatrixWorld(!0);let E=Ih(new P),N=E.clone().multiplyScalar(.55);_l(Ur,{goal:(ae,ye)=>{ae.copy(v.userData.home),ye.copy(v.userData.homeQ).multiply(xl.copy(Ph).invert())},size:Cx/.2,dur:1150,delay:kn?0:60,leave:kn?Xo.clone().multiplyScalar(.4):N.clone().addScaledVector(qo,-.1),arrive:Nh()}),kn&&(kn.userData.tail.visible=!0,_l(kn,{goal:Mp(kn),size:1,dur:1150,leave:N.clone().addScaledVector(qo,-.05),arrive:Nh(),roll:1}),kn=null),ie.leader.visible=!1,_i.getWorldPosition($o);let Y=Yo(v.position.distanceTo($o)/3),te=v.position.distanceTo(v.userData.home)<.3;_l(v,{goal:(ae,ye)=>{_i.getWorldPosition(ae).addScaledVector(Ih(Zo),xp),Lh(ye)},size:gp*ie.group.scale.x,dur:520+680*Y,leave:te?Xo.clone().multiplyScalar(.7).addScaledVector(qo,.45):new P(0,.12,0),arrive:E.clone().multiplyScalar(.35).addScaledVector(qo,.4*Y),roll:te?-1:0}),or={tape:v,stage:"fly",t0:0},Wo.textContent="Loading the reel\u2026",Wo.classList.add("status")}function zx(v){_l(v,{goal:Mp(v),size:1,dur:800,leave:new P(0,.1,0),arrive:Nh()})}let Sp=0;function Gx(v){let E=Math.min(.05,(v-Sp)/1e3);Sp=v;let N=or;Ur.userData.fly&&yp(Ur,v),xi.forEach(Ge=>{if(Ge.userData.fly){yp(Ge,v)&&N?.tape===Ge&&(N.stage="seat",N.t0=v);return}if(Ge===kn||N?.tape===Ge)return;if(cn?.tape===Ge){cn.moved&&Vx(Ge,E);return}let dt=Ge.userData,It=Tn===Ge?1:0;dt.out=(dt.out||0)+(It-(dt.out||0))*(1-Math.exp(-E/.11)),Math.abs(dt.out-It)<.001&&(dt.out=It),Ge.position.copy(dt.home).addScaledVector(Xo,.11*dt.out),Ge.quaternion.copy(dt.homeQ).multiply(xl.setFromAxisAngle(Dh,-.22*dt.out))});let Y=!!N;Wn.motor+=((Y?0:1)-Wn.motor)*(1-Math.exp(-E/(Y?.16:.5))),Wn.lamp+=((Y?.12:1)-Wn.lamp)*(1-Math.exp(-E/(Y?.2:.28))),Wn.bump=Math.max(0,Wn.bump-E);let te=.45-Wn.bump;if(ie.head.position.y=kx-(Wn.bump>0?.012*Math.exp(-te*11)*Math.cos(te*46):0),!N||N.stage==="fly")return;let ae=qi.find(Ge=>Ge.id===N.tape.userData.project);if(N.stage==="seat"){let Ge=f?1:Yo((v-N.t0-70)/260),dt=Ge*Ge*(2.2-1.2*Ge);if(_i.getWorldPosition(N.tape.position).addScaledVector(Ih(Zo),xp*(1-dt)),Lh(N.tape.quaternion),Ge<1)return;_i.attach(N.tape),N.tape.position.set(0,0,0),N.tape.quaternion.copy(Ph),N.tape.scale.setScalar(gp),N.tape.userData.tail.visible=!1,f||(Wn.bump=.45);let It=ie.leader;It.material.color.set(ae.color),It.geometry.setDrawRange(0,0),It.visible=!0,N.stage="thread",N.t0=v;return}let ye=f?1:Yo((v-N.t0-120)/420),pe=gl(ye),Ze=ie.leader.geometry,Ye=Ze.index.count;Ze.setDrawRange(0,Math.floor(Ye*pe/36)*36),_i.rotation.x-=(pe-(N.paid||0))*2.1,N.paid=pe,!(ye<1)&&(or=null,kn=N.tape,O(ae.slides.map((Ge,dt)=>({project:ae.id,slide:dt,src:Ge.src}))),f||(ce=.28),Wo.classList.add("status"),Wo.textContent=`Now playing: ${ae.name}. Click a screen to read it.`,Ox.forEach(Ge=>Ge.setAttribute("aria-pressed",String(Ge.dataset.project===ae.id))))}function Vx(v,E){let N=1-Math.exp(-E/.055);Zo.copy(cn.at).sub(v.position),v.position.addScaledVector(Zo,N),cn.near=(cn.near||0)+((bp(cn.at)<220?1:0)-(cn.near||0))*(1-Math.exp(-E/.13)),Lh(ar),ar.slerpQuaternions(v.userData.homeQ,ar,gl(cn.near)*.85),ar.multiply(xl.setFromAxisAngle(Dh,pt.clamp(-Zo.dot(Xo)*.8,-.5,.5))),v.quaternion.slerp(ar,1-Math.exp(-E/.09))}function bp(v){let E=_i.getWorldPosition(new P).project(m),N=v.clone().project(m);return Math.hypot((E.x-N.x)*innerWidth/2,(E.y-N.y)*innerHeight/2)}let Hx=new Dt({color:9064984});for(let v=2;v<se;v+=4){let E=new Oe(new rn(6.47,.014,4,120),Hx);E.rotation.x=Math.PI/2,E.position.y=-54+1.62+v*1.55+1.55/2,_.add(E)}let Wx=-1.2,Uh=-54+1.72,Xx=Math.PI*3,yl=()=>innerWidth<innerHeight;function wp(v,E){let N=pt.smoothstep(v,0,.84),Y=pt.smoothstep(v,.78,1),te=Math.PI/2+Xx*(1-Lr(N)),ae=pt.lerp(2.1,yl()?6:4.3,N),ye=pt.lerp(Wx,Uh+1.4,vw(N))-1.05*Y,pe=pt.lerp(pt.lerp(-1.05,-.42,N),yl()?-.16:-.09,Y),Ze=yl()?0:-.04*Y,Ye=te+Math.PI+Ze;return E.pos.set(Math.cos(te)*ae,ye,Math.sin(te)*ae),E.dir.set(Math.cos(Ye)*Math.cos(pe),Math.sin(pe),Math.sin(Ye)*Math.cos(pe)),E.roll=Math.sin(N*Math.PI)*.16*(1-Y),E.fov=yl()?pt.lerp(68,88,Y):55,E}let Cn={pos:new P,dir:new P,roll:0};function qx(v){let E=Lr(gs)*(1-pt.smoothstep(v,0,.18)),N=Cn.dir,Y=Math.hypot(N.x,N.z),te=N.x/Y,ae=N.z/Y,ye=Math.atan2(N.y,Y)-.36*E;Cn.pos.x+=te*.6*E,Cn.pos.z+=ae*.6*E,N.set(te*Math.cos(ye),Math.sin(ye),ae*Math.cos(ye))}let Xn=0,dn=-1,Jo=0,Fh=1.2,Yx=5500,$x=1.7,qn=null,Fr=0,Tp=()=>({pos:Cn.pos.clone(),dir:Cn.dir.clone()});function Oh(v,E,{then:N,until:Y,shelf:te}={}){let ae=Tp(),ye=ae.pos.distanceTo(v.pos),pe=pt.clamp(ye/E/(1-lr)*1e3,1200,Yx),Ze=Math.max(.75,ye/(pe/1e3)/(1-lr)/$x);return qn={from:ae,to:v,k:0,dur:pe,stride:Ze,then:N,until:Y,shelf:te},pe}let lr=.2;function Bh(v){return v>.5?1-Bh(1-v):v<lr?v*v/(2*lr*(1-lr)):(v-lr/2)/(1-lr)}function Zx(v){let E=qn,N=Bh(E.k);if(E.k<1){let te=!E.until||E.until()?1:pt.clamp((.93-E.k)/.35,.02,1);E.k=Math.min(1,E.k+Math.min(v,100)/E.dur*te)}let Y=Bh(E.k);if(Cn.pos.lerpVectors(E.from.pos,E.to.pos,Y),Ml.step(E.from.pos.distanceTo(E.to.pos)*(Y-N),v/1e3,{stride:E.stride,most:Math.min(1,(1-E.k)*5)}),Cn.dir.lerpVectors(E.from.dir,E.to.dir,pt.smootherstep(E.k,0,.6)).normalize(),Cn.roll=0,E.k===1&&E.then){let te=E.then;E.then=null,te()}}let Jx=new P(0,0,-1),Ap=new sn,Ml=Ex({off:f}),Ep=0,Sl={x:0,y:0},Or={x:0,y:0};f||addEventListener("pointermove",v=>{v.pointerType==="mouse"&&(Sl.x=v.clientX/innerWidth*2-1,Sl.y=v.clientY/innerHeight*2-1)},{passive:!0});let kh=new P,Rp=new P;function Kx(v){let E=pt.smoothstep(dn,.94,1)*(qn?0:1);if(!cn&&!In&&!Qi){let N=1-Math.exp(-v/.45);Or.x+=(Sl.x*E-Or.x)*N,Or.y+=(Sl.y*E-Or.y)*N}kh.set(-Cn.dir.z,0,Cn.dir.x).normalize(),m.position.copy(Cn.pos).addScaledVector(kh,Or.x*.16),m.position.y-=Or.y*.07,Ml.shift(m,kh),Rp.copy(Cn.pos).addScaledVector(Cn.dir,7),m.lookAt(Rp),Ap.setFromAxisAngle(Jx,Cn.roll),m.quaternion.multiply(Ap),Ml.tilt(m)}let jx=1500,zh=!1,Gh=1,gs=0,Pn=null,Qx=4600;function Vh(){Pn||Xn>0||(Pn={step:0,p:0,at:performance.now()},gs=0,document.documentElement.classList.add("falling"))}let Hh=!1;async function Wh(){Hh||Pn||Xn>0||(Hh=!0,await Qg(),Hh=!1,Vh())}let Ns=null,Cp=2400;function Pp(){Ns||qn||Xn===0||(Pn=null,Ns={t0:performance.now(),from:Xn},f&&(Ns.t0-=Cp,dn=0))}document.querySelector("[data-rise]").addEventListener("click",Pp),document.querySelector(".brand").addEventListener("click",Pp);function bl(){if(Ns){let v=Math.min(1,(performance.now()-Ns.t0)/Cp);Xn=Ns.from*(1-Lr(v)),v===1&&(Ns=null,Xn=0,document.documentElement.classList.remove("falling"))}if(Pn){let v=performance.now(),E=v-Pn.at;if(Pn.step<1){gs=Pn.step=Math.min(1,Pn.step+Math.min(E,100)/jx),Pn.at=v;return}Gh=zh?Math.min(1,Gh+E/500):pt.clamp((.42-Pn.p)/.12,0,1),Pn.p+=E/Qx*Gh,Pn.at=v,Xn=Math.min(1,Pn.p)}}document.querySelector("[data-start]")?.addEventListener("click",Wh),u.addEventListener("click",()=>{Xn===0&&Wh()}),addEventListener("wheel",v=>{Xn===0&&scrollY<4&&v.deltaY>0&&(v.preventDefault(),Vh())},{passive:!1}),addEventListener("keydown",v=>{Xn===0&&scrollY<4&&["ArrowDown","PageDown"," "].includes(v.key)&&v.target===document.body&&(v.preventDefault(),Vh())});let wl=null;addEventListener("touchstart",v=>{wl=v.touches[0].clientY},{passive:!0}),addEventListener("touchmove",v=>{Xn===0&&scrollY<4&&wl!=null&&wl-v.touches[0].clientY>30&&(Wh(),wl=null)},{passive:!0});let Di=cg(d,_,m,{small:h,onLevel(v){fi.material.defines.STEPS=v===0&&!h?9:v<2?6:4,fi.material.needsUpdate=!0},onResize(v,E,N){m.aspect=v/E,m.fov=v<E?68:55,m.updateProjectionMatrix(),Dr.material.uniforms.uPx.value=N/2/Math.tan(pt.degToRad(m.fov/2))}});function e_(){Ii.clientWidth&&(Di.resize(Ii.clientWidth,Ii.clientHeight),bl())}addEventListener("resize",e_),Di.start(Ii.clientWidth||innerWidth,Ii.clientHeight||innerHeight),bl();let Xh=document.querySelector(".hero"),Us=document.querySelector(".landing"),Fs=document.querySelector(".pull-pill"),qh=!1,Os=(()=>{let v=document.querySelector(".guide"),E=document.querySelector("[data-guide]"),[N,Y,te,ae]=v.querySelectorAll(".guide-path > path"),ye=v.querySelector(".g-reel"),pe=[...v.querySelectorAll("p")],Ze=matchMedia("(hover: none)").matches;Ze&&(Wo.textContent="Tap a film to play it, or tap any lit screen."),Ze&&pe.forEach(Xt=>{Xt.firstChild.textContent=Xt.firstChild.textContent.replace(/^(Click|Drag)/,"Tap"),Xt.dataset.at==="reel"&&(Xt.lastChild.textContent=" to play that project")});let Ye=!1,Ge=!1,dt=0,It=0;try{Ge=!!localStorage.getItem("guide")}catch{}let Wt=Xt=>{Xt!==Ye&&(Ye=Xt,Xt?dt=performance.now():clearTimeout(It),v.classList.toggle("on",Xt),Us.classList.toggle("guided",Xt),E.classList.toggle("open",Xt),E.lastElementChild.textContent=Xt?"Hide instructions":"Show instructions",!Xt&&qh&&(E.classList.remove("pulse"),E.offsetWidth,E.classList.add("pulse")))};E.addEventListener("click",()=>{clearTimeout(It),Wt(!Ye)});let An=Q.slice(0,6).reduce((Xt,Ke,Ln)=>Ke.base.y<Q[Xt].base.y-.1||Math.abs(Ke.base.y-Q[Xt].base.y)<.1&&Math.abs(Ke.base.x+.4)<Math.abs(Q[Xt].base.x+.4)?Ln:Xt,0),vi=new P,yi=Xt=>(vi.copy(Xt).project(m),[(vi.x*.5+.5)*Ii.clientWidth,(.5-vi.y*.5)*Ii.clientHeight]),Ni=new P,ur=W.localToWorld(new P(0,Z*.5,0)),xs=new P;return{off(){Wt(!1)},arrive(){if(!Ge){Ge=!0;try{localStorage.setItem("guide","1")}catch{}Wt(!0),It=setTimeout(()=>Wt(!1),8e3)}},leave(){Wt(!1)},step(Xt){if(!Ye)return;let Ke=Ii.clientWidth,Ln=Ke>820||ol.matches,kr=yi(xi[0]?.userData.home??b),Pl=yi(_i.getWorldPosition(xs)),a_={reel:[(kr[0]+Pl[0])/2,Math.max(kr[1],Pl[1])-26],screen:yi(vi.copy(Q[An].base).setY(Q[An].base.y-.6634)),book:yi((Ds[5]??Ds.at(-1)??Bt).getWorldPosition(Ni)),door:yi(ur)};if(pe.forEach(Bs=>{let[nd,c_]=a_[Bs.dataset.at],$p=nd>60&&nd<Ke-40&&(Ln||Bs.dataset.at==="screen");if(Bs.hidden=!$p,$p){let Zp=Bs.offsetWidth/2+12;Bs.style.transform=`translate(${pt.clamp(nd,Zp,Ke-Zp)}px, ${c_}px) translate(-50%, 0)`}}),v.classList.toggle("narrow",!Ln),!Ln)return;let jh=[kr[0]-46,kr[1]-6],Qh=[Pl[0]+74,Pl[1]+20],l_=`M${jh} C${jh[0]-210},${jh[1]-120} ${Qh[0]+250},${Qh[1]+70} ${Qh}`;[N,Y,te].forEach(Bs=>Bs.setAttribute("d",l_));let ed=N.getTotalLength(),Il=N.getPointAtLength(ed),Xp=N.getPointAtLength(ed-12);ae.setAttribute("transform",`translate(${Il.x} ${Il.y}) rotate(${pt.radToDeg(Math.atan2(Il.y-Xp.y,Il.x-Xp.x))})`);let td=f?.5:(Xt-dt)/3400%1,qp=Lr(Math.min(1,td/.72)),Yp=N.getPointAtLength(ed*qp);ye.setAttribute("transform",`translate(${Yp.x} ${Yp.y}) rotate(${-qp*540})`),ye.style.opacity=f?1:Math.min(1,td*9,(1-td)*7)}}})();function t_(v){let E=(1-pt.smoothstep(v,.02,.12))*(v<.2&&Pn?1-pt.smoothstep(gs,.02,.4):1);Xh.style.opacity=E,Xh.style.transform=`translateY(${(1-E)*-30}px)`,Xh.style.visibility=E<.01?"hidden":"";let N=v>.95;N!==qh&&(qh=N,Us.classList.toggle("on",N),N&&!Us.dataset.seen&&(Us.dataset.seen="1",fp.fill()),N?Os.arrive():Os.leave(),Us.setAttribute("aria-hidden",String(!N)),Us.querySelectorAll("a,button").forEach(Y=>N?Y.removeAttribute("tabindex"):Y.setAttribute("tabindex","-1")))}Us.querySelectorAll("a,button").forEach(v=>v.setAttribute("tabindex","-1")),Us.querySelectorAll("[data-project]").forEach(v=>v.addEventListener("click",()=>{let E=xi.find(N=>N.userData.project===v.dataset.project);!E||kn===E?Th(v.dataset.project):vl(E)}));let Ip=v=>{for(;v;){if(xi.includes(v))return v;v=v.parent}return null},Tl=new Oa,Al=new oe,Tn=null,In=null,cr=null,El=0;function n_(v,E,N){let Y=null,te=26;return xi.forEach(ae=>{let ye=ae.getWorldPosition(new P).project(m),pe=Math.hypot((ye.x*.5+.5)*N.width-v,(.5-ye.y*.5)*N.height-E);pe<te&&(te=pe,Y=ae)}),Y}function Yh(v,E,N=!1){let Y=u.getBoundingClientRect();Al.set((v-Y.left)/Y.width*2-1,-((E-Y.top)/Y.height)*2+1),Tl.setFromCamera(Al,m);let ae=Tl.intersectObjects([...re,...Q,k,fe.children[0],...xi,...Ds,...ke],!0).find(ye=>ye.distance<16&&(ye.object===k||ye.object===fe.children[0]||ye.object.userData.src||ye.object.userData.book||ye.object.userData.toy||Ip(ye.object)));return ae?ae.object===fe.children[0]?k:Ip(ae.object)||ae.object:N?n_(v-Y.left,E-Y.top,Y):null}let cn=null,Lp=new li,Dp=new P;u.addEventListener("pointermove",v=>{if(cn){if(!cn.moved&&Math.hypot(v.clientX-cn.x,v.clientY-cn.y)>6&&(cn.moved=!0),cn.moved){let E=u.getBoundingClientRect();Al.set((v.clientX-E.left)/E.width*2-1,-((v.clientY-E.top)/E.height)*2+1),Tl.setFromCamera(Al,m),Tl.ray.intersectPlane(Lp,Dp)&&cn.at.copy(Dp)}return}In||qn||(Tn=Yh(v.clientX,v.clientY),El=performance.now(),Tn===k&&al("art.html"),u.style.cursor=Tn?xi.includes(Tn)?"grab":"pointer":"",Fs.classList.toggle("on",!!Tn&&!Tn.userData.toy&&v.pointerType==="mouse"),Fs.textContent=Tn===k?"Enter the art hallway":xi.includes(Tn)?`Drag onto the projector: ${qi.find(E=>E.id===Tn.userData.project).name}`:Tn?.userData.book?`Open: ${Is.find(E=>E.id===Tn.userData.book).title}`:"Open this slide",Fs.style.left=v.clientX+"px",Fs.style.top=v.clientY+"px")}),u.addEventListener("pointerleave",()=>{Fs.classList.remove("on"),Tn=null}),u.addEventListener("pointerdown",v=>{if(cr={x:v.clientX,y:v.clientY},In||qn||or)return;let E=Yh(v.clientX,v.clientY,v.pointerType==="touch");if(E&&xi.includes(E)&&E!==kn){cn={tape:E,x:v.clientX,y:v.clientY,moved:!1,at:E.position.clone()};let N=new P;m.getWorldDirection(N),Lp.setFromNormalAndCoplanarPoint(N.negate(),E.position),E.userData.fly=null,u.setPointerCapture(v.pointerId),u.style.cursor="grabbing",Fs.classList.remove("on")}}),u.addEventListener("pointerup",v=>{if(cn){let N=cn;if(cn=null,cr=null,u.style.cursor="",!N.moved){vl(N.tape);return}bp(N.at)<220?vl(N.tape):zx(N.tape);return}if(!cr||Math.hypot(v.clientX-cr.x,v.clientY-cr.y)>8){cr=null;return}if(cr=null,In||qn)return;let E=Yh(v.clientX,v.clientY);E&&(Fs.classList.remove("on"),El=performance.now(),E===k?Fp():xi.includes(E)?vl(E):E.userData.toy?E.userData.toy():E.userData.book?Dx(E):i_(E))});let Np=new sn,Up=new sn;function i_(v){Os.off();let E={pos:v.position.clone(),quat:v.quaternion.clone(),scale:v.scale.x},N=1.5,Y=2*Math.tan(pt.degToRad(m.fov/2))*N,te=Math.min(Y*.62/1.07,Y*m.aspect*.8/1.9),ae={pos:m.position.clone().add(new P(0,0,-N).applyQuaternion(m.quaternion)),quat:m.quaternion.clone(),scale:te};v.renderOrder=10,v.material.depthTest=!1,v.material.transparent=!0,In={mesh:v,from:E,to:ae,t0:performance.now(),dur:620,back:!1},In.done=()=>{Th(v.userData.project,v.userData.slide,{closed:()=>{In={mesh:v,from:ae,to:E,t0:performance.now(),dur:480,back:!0}}})}}function s_(v){if(!In)return;let{mesh:E,from:N,to:Y}=In,te=Math.min(1,(v-In.t0)/In.dur),ae=In.back?Lr(te):1-Math.pow(1-te,3);if(E.position.lerpVectors(N.pos,Y.pos,ae),Np.copy(N.quat),Up.copy(Y.quat),E.quaternion.slerpQuaternions(Np,Up,ae),E.scale.setScalar(pt.lerp(N.scale,Y.scale,ae)),E.material.color.setHex(Tt).lerp(new Ne(16777215),In.back?1-ae:ae),te===1){let ye=In;In=null,ye.back?(E.renderOrder=0,E.material.depthTest=!0,E.material.transparent=!1,E.material.color.setHex(Tt)):ye.done()}}function $h(){if(d.getContext().isContextLost()){location.href="index.html#fall-end",location.reload();return}qn=null,Ii.classList.remove("leaving")}function Fp(){if(Os.off(),qn)return;al("art.html");let v=Tp(),E=W.position.clone().setY(Uh),N=performance.now()+9e3,Y=E.clone().sub(v.pos).normalize(),te=()=>ex()||performance.now()>N;Oh({pos:v.pos.clone().lerp(E,.93),dir:Y},Fh,{until:te,then:()=>{Ii.classList.add("leaving"),setTimeout(()=>dh("art.html",$h),420)}})}document.querySelectorAll("[data-door]").forEach(v=>v.addEventListener("click",E=>{E.metaKey||E.ctrlKey||E.shiftKey||(E.preventDefault(),dn>.9?Fp():(Ii.classList.add("leaving"),setTimeout(()=>dh("art.html",$h),600)))})),addEventListener("pageshow",v=>{v.persisted&&(hh("land")&&Gp(),$h())});let Rl=performance.now(),Op=0,Cl=0,Bp=0,kp=!1,Br={pos:new P,dir:new P,roll:0,fov:55};function zp(v){let E=Math.min(.05,(v-Rl)/1e3),N=Math.min(.25,(v-Rl)/1e3);Rl=v;let Y=scrollY<Eh.offsetTop+Eh.offsetHeight;if(Cl=document.querySelector("dialog.library[open]")?Cl||v:0,Y&&!document.hidden&&!nx()&&!(Cl&&v-Cl>700)){bl();let ae=dn<0?Xn:dn;dn=dn<0?Xn:dn+(Xn-dn)*(1-Math.exp(-N/.5));let ye=Math.abs(dn-ae)/Math.max(E,.001);if(Jo+=(ye-Jo)*Math.min(1,E*6),qn)Zx(N*1e3);else{let Ke=.6*Lr(gs);Ml.step(Ke-Ep,N,{stride:.3,most:gs>0?Math.min(1,(1-gs)*5):1}),Ep=Ke,wp(dn,Br),Cn.pos.copy(Br.pos),Cn.dir.copy(Br.dir),Cn.roll=Br.roll,gs>0&&dn<.2&&qx(dn),Math.abs(m.fov-Br.fov)>.01&&(m.fov=Br.fov,m.updateProjectionMatrix())}Kx(E),t_(dn);let pe=.02+Jo*1.6;ot.forEach((Ke,Ln)=>{Ke.offset.y=(Ke.offset.y+E*pe*(.8+Ln*.15))%1});let Ze=1.4+Jo*40+(kn?2:0);ie.reels.forEach(Ke=>{Ke.rotation.x-=E*Ze*Wn.motor}),Op++;let Ye=v/1e3;ie.leds[0].material.color.setHex(Math.sin(Ye*3.1)>0?16726832:3803912),ie.leds[1].material.color.setHex(kn||Math.sin(Ye*.9)>0?15901498:3810824),ie.leds[2].material.color.setHex(kn?3461208:731666),ie.leds.forEach(Ke=>Ke.material.color.multiplyScalar(4)),ce=Math.max(0,ce-E);let Ge=Math.min(ie.levels.length,Math.round(1+Jo*60+(kn?2:0)+Math.abs(Math.sin(Ye*7))*1.5+ce*12));ie.levels.forEach((Ke,Ln)=>Ke.material.color.setHex(Ln<Ge?Ke.userData.on:1382428).multiplyScalar(Ln<Ge?2.4:1));let dt=Tn&&Tn.userData.src?Tn:null,It=ve.corners;dt&&(dt.updateMatrixWorld(),tt.forEach(([Ke,Ln],kr)=>dt.localToWorld(Pe[kr].set(Ke*1.9*.53,Ln*1.07*.54,.01))),It=Pe);let Wt=1-Math.exp(-E/.1);Ee.corners.forEach((Ke,Ln)=>Ke.lerp(It[Ln],Wt));let An=mw(ie,Ee,E);fi.set(up,Ee.corners,1.14-.09*lt),fi.uniforms.uSoft.value[1]=.24-.09*lt;let yi=(ce>0?.35+Math.random()*.4:f?1:1-.035*(.5+.5*Math.sin(ie.reels[0].rotation.x*5))-.03*(.5+.5*Math.sin(Ye*23.1)*Math.sin(Ye*7.7)))*Wn.lamp;lt+=((dt?1:0)-lt)*Wt;let Ni=gs>0&&Pn?pt.smoothstep(dn,.1,.24):1;Dr.visible=Ni>0,fi.uniforms.uPower.value=Ni*Qn*yi*(.72+.98*lt),fi.uniforms.uFalloff.value=2.1+.4*lt,ft.intensity=Ie*yi,ft.position.lerp(ve.glow,Wt),R.uGlow.value=yi,Ls.position.copy(up),Ls.material.opacity=Wn.lamp*Ni,ie.glass.material.color.copy(Bx).multiplyScalar(.15+.85*Wn.lamp),Ls.scale.setScalar(.62*(.94+.06*yi)),fi.uniforms.uTime.value=sr.uniforms.uTime.value=Ye%1e4;let ur=or||cn||ce>0||Wn.bump>0||Ur.userData.fly||xi.some(Ke=>Ke.userData.fly||Ke.userData.out>0&&Ke.userData.out<1);ur&&(ht.shadow.needsUpdate=!0),Q.forEach(Ke=>{if(In?.mesh===Ke)return;Ke.pop+=((dt===Ke?1:0)-Ke.pop)*(1-Math.exp(-E/.1)),Ke.position.set(Ke.base.x*(1-.012*Ke.pop),Ke.base.y,Ke.base.z*(1-.012*Ke.pop)),Ke.scale.setScalar(1+.16*Ke.pop);let Ln=!dt||dt===Ke;Ke.material.color.setHex(ce>0?G:Ln?Tt:G),Ln&&Ke.userData.src&&Ke.material.color.lerp(an,Ke.pop),Ke.userData.src&&Ke.material.color.multiplyScalar(.3+.7*Wn.lamp)}),Gx(v),Os.step(v),Te.step(),Lx(v),Nx(v);let xs=qn?.shelf?1:0;Fr!==xs&&(Fr+=(xs-Fr)*(1-Math.exp(-E/.3)),Math.abs(xs-Fr)<.002&&(Fr=xs),ht.intensity=bn*(1-.6*Fr)),s_(v);let Xt=ie.group.rotation.y+ie.head.rotation.x;if((ht.shadow.needsUpdate||Math.abs(Xt-Bp)>2e-5)&&(ge.stale(),Bp=Xt),ur||An?ge.redraw(!1):Di.level===0&&dn>.6&&Op%2===0&&ge.redraw(!0),Di.render(v),dn>.98&&zh&&Di.level===0&&!In&&!Qi&&!qn&&!cn&&!or){El||=performance.now();let Ke=performance.now()-El;Ke>1500&&rp(),Ke>3500&&al("art.html")}!kp&&dn>.98&&(kp=!0,gx(),setTimeout(tx,1500,"art.html",Og.slice(0,6).map(Ke=>Ke.src)))}else Di.pause();requestAnimationFrame(zp)}function Gp(){Pn=Ns=null,Xn=1,dn=1,document.documentElement.classList.add("falling"),uh()}_e||(history.replaceState(null,"",location.pathname),Gp()),Bn.group.visible=!1;let Zh=[],Vp=[],r_=new Ti;_e&&(_.updateMatrixWorld(!0),_.traverse(v=>{v.material&&(r_.setFromObject(v).max.y<-54+4.5?Zh:Vp).push([v,v.layers.mask])}),Zh.forEach(([v])=>{v.layers.mask=0}));let Jh=Di.compile(_e?Vp.map(([v])=>v):null);X.push(Jh);let Hp=null,Wp=_e?new Promise(v=>{Hp=()=>setTimeout(v,60)}).then(()=>Di.compile()).then(()=>{Zh.forEach(([v,E])=>{v.layers.mask=E}),ht.shadow.needsUpdate=!0,ge.redraw(!1),Di.joined()}):Jh;Wp.then(()=>{zh=!0});let o_=Promise.all([Bn.ready,Wp]).then(()=>Di.compile()).then(()=>{Bn.group.visible=!0,ht.shadow.needsUpdate=!0,ge.redraw(!1),Di.joined()}).catch(()=>{});_e||X.push(o_);let Kh=v=>new Promise(E=>setTimeout(E,v));Promise.race([Promise.all(X),_e?Jh.then(()=>Kh(250)):Kh(4e3),Kh(4e3)]).then(()=>{bl(),requestAnimationFrame(v=>{Rl=v,zp(v),Ii.classList.add("ready"),Hp?.(),Promise.all(X).then(Se)})})}function hw(i){let n=document.createElement("canvas");n.width=128,n.height=512;let s=n.getContext("2d"),r=()=>{let a=$t(i.title.length*97+i.title.charCodeAt(0));s.fillStyle=i.color,s.fillRect(0,0,128,512),s.fillStyle="rgba(22,15,9,.44)",s.fillRect(0,0,128,512);for(let d=0;d<420;d++)s.fillStyle=`rgba(${a()<.55?"0,0,0":"240,220,185"},${a()*.07})`,s.fillRect(a()*128,a()*512,1+a()*3,2+a()*16);let l=s.createLinearGradient(0,0,128,0);l.addColorStop(0,"rgba(0,0,0,.6)"),l.addColorStop(.16,"rgba(0,0,0,.12)"),l.addColorStop(.42,"rgba(255,238,210,.14)"),l.addColorStop(.8,"rgba(0,0,0,.12)"),l.addColorStop(1,"rgba(0,0,0,.6)"),s.fillStyle=l,s.fillRect(0,0,128,512);for(let d of[34,58,446,470])s.fillStyle="rgba(0,0,0,.4)",s.fillRect(0,d+4,128,4),s.fillStyle="rgba(201,170,108,.75)",s.fillRect(4,d,120,2.5);s.save(),s.translate(128*.62,434),s.rotate(-Math.PI/2),s.font='700 42px "Big Shoulders", "Arial Narrow", sans-serif',s.letterSpacing="1px";let c=i.title.toUpperCase();for(;s.measureText(c).width>360&&c.length>4;)c=c.slice(0,-2);c!==i.title.toUpperCase()&&(c=c.trim()+"\u2026"),s.fillStyle="rgba(0,0,0,.55)",s.fillText(c,1.5,2),s.fillStyle="#ecdcb8",s.fillText(c,0,0),s.restore(),s.fillStyle="#d3b980",s.font='500 23px "Plex", sans-serif',s.textAlign="center",s.fillText(i.year,128/2,498),s.textAlign="left";let u=s.createLinearGradient(0,0,0,512);u.addColorStop(0,"rgba(220,196,150,.3)"),u.addColorStop(.025,"rgba(0,0,0,0)"),u.addColorStop(.97,"rgba(0,0,0,0)"),u.addColorStop(1,"rgba(0,0,0,.55)"),s.fillStyle=u,s.fillRect(0,0,128,512)};r();let o=new ci(n);return o.colorSpace=Ft,o.anisotropy=8,document.fonts?.ready.then(()=>{r(),o.needsUpdate=!0}),o}function dw(i){let e=document.createElement("canvas");e.width=512,e.height=400;let t=e.getContext("2d"),n=()=>{t.fillStyle=i.color,t.fillRect(0,0,512,400),t.fillStyle="rgba(22,15,9,.36)",t.fillRect(0,0,512,400);let r=t.createRadialGradient(256,180,60,256,200,340);r.addColorStop(0,"rgba(255,238,210,.12)"),r.addColorStop(.5,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(0,0,0,.45)"),t.fillStyle=r,t.fillRect(0,0,512,400),t.strokeStyle="rgba(201,170,108,.7)",t.lineWidth=3,t.strokeRect(24,24,464,352),t.lineWidth=1,t.strokeRect(32,32,448,336),t.fillStyle="#ecdcb8",t.font='800 44px "Big Shoulders", "Arial Narrow", sans-serif';let o=i.title.toUpperCase().split(" "),a="",l=120;for(let c of o)t.measureText(a+c).width>400&&(t.fillText(a.trim(),56,l),l+=48,a=""),a+=c+" ";t.fillText(a.trim(),56,l),t.fillStyle="#d3b980",t.font='500 24px "Plex", sans-serif',t.fillText(i.year,56,338)};n();let s=new ci(e);return s.colorSpace=Ft,i.cover&&new os().load(i.cover,r=>{s.image=r.image,s.needsUpdate=!0}),document.fonts?.ready.then(()=>{i.cover||(n(),s.needsUpdate=!0)}),s}function fw(i){let e=new Hs;e.background=new Ne(263690);let t=(a,l,c,u,d,h,f=6)=>{let p=new Oe(new kt(a,l),new Dt({color:new Ne(c).multiplyScalar(u)}));p.position.set(Math.cos(d)*f,h,Math.sin(d)*f),p.lookAt(0,h*.4,0),e.add(p)},n=-Math.PI/2-.4;for(let[a,l]of[[-.42,.7],[0,.7],[.42,.7],[-.42,2.3],[0,2.3],[.42,2.3]])t(2,1.1,16767398,3.2,n+a,l);t(1.4,2.6,5809860,3,212*Math.PI/180,.4),t(3,1.2,16757354,1.5,Math.PI*.62,5,4),t(7,.7,3823734,.9,Math.PI*.95,2.2);let s=new Oe(new Vn(6,24),new Dt({color:1839883}));s.rotation.x=-Math.PI/2,s.position.y=-1.2,e.add(s);let r=new Lo(i),o=r.fromScene(e,.03).texture;return r.dispose(),o}function Ah(i,e=new Set){i.updateMatrixWorld(!0);let t=i.matrixWorld.clone().invert(),n=new Map,s=[];(function r(o){if(!e.has(o)){if(o.isMesh){let a=Hu(o.geometry);a.applyMatrix4(new Et().multiplyMatrices(t,o.matrixWorld)),n.has(o.material)||n.set(o.material,[]),n.get(o.material).push(a),s.push(o)}o.children.forEach(r)}})(i),s.forEach(r=>{r.removeFromParent(),r.geometry.dispose()}),n.forEach((r,o)=>i.add(new Oe(js(r),o)))}function pw(i,e,t){let n=new Vt,s=$u(e),r=se=>new Ve({map:s.map,bumpMap:s.surf,roughnessMap:s.surf,bumpScale:.3,envMap:t,envMapIntensity:1.5,...se}),o=r({color:5858156,roughness:.85,metalness:.9}),a=r({color:4871261,roughness:.75,metalness:.85}),l=r({color:1908771,roughness:.95,metalness:.65}),c=new Ve({color:723724,roughness:.92,metalness:0}),u=r({color:9409689,roughness:.62,metalness:1,bumpScale:.2}),d=r({color:8094346,roughness:.7,metalness:.95}),h=(se,he,ue,Ce,bt,Xe)=>{let it=new Oe(he,ue);return it.position.set(Ce,bt,Xe),se.add(it),it},f=(se,he,ue,Ce,bt=n)=>{let Xe=se.distanceTo(he),it=h(bt,new vt(ue,ue,Xe,12),Ce,(se.x+he.x)/2,(se.y+he.y)/2,(se.z+he.z)/2);return it.quaternion.setFromUnitVectors(new P(0,1,0),he.clone().sub(se).normalize()),it},p=.62;h(n,new vt(.16,.18,.035,32),l,0,p,0),h(n,new vt(.19,.19,.012,32),u,0,p-.022,0),h(n,new vt(.028,.028,.32,16),u,0,p-.18,0),h(n,new vt(.05,.05,.06,16),l,0,p-.3,0);let _=h(n,new gt(.1,.012,.012),u,.06,p-.3,0);h(_,new vt(.012,.012,.03,10),c,.05,.015,0);for(let se=0;se<3;se++){let he=se/3*Math.PI*2+.5,ue=new P(Math.cos(he)*.04,p-.3,Math.sin(he)*.04),Ce=new P(Math.cos(he)*.22,.2,Math.sin(he)*.22),bt=new P(Math.cos(he)*.4,.02,Math.sin(he)*.4);f(ue,Ce,.016,l),f(Ce,bt,.011,u),h(n,new vt(.02,.02,.03,12),u,Ce.x,Ce.y,Ce.z),h(n,new Zn(.024,12,8),c,bt.x,.02,bt.z),f(new P(0,p-.42,0),ue.clone().lerp(Ce,.55),.006,u)}let m=new Vt;m.position.y=p+.015,n.add(m);let g=.34,M=.62,T=.44,S=h(m,new Ei(T,g*.72,M,4,.035),o,0,g*.36,0);h(m,new Ei(T-.03,g*.32,M-.05,4,.04),a,0,g*.84,-.01),h(m,new gt(T+.006,.012,M+.006),u,0,g*.72,0);for(let se of[-1,1])h(m,new gt(.008,g*.6,.012),u,se*(T/2+.002),g*.37,M/2-.03);let C=h(m,new rn(.09,.012,10,24,Math.PI),l,0,g+0,-.06);C.rotation.y=Math.PI/2;for(let se of[-.15,.03])h(m,new vt(.018,.022,.02,12),u,0,g,se);for(let se of[-1,1]){h(m,new gt(.01,.13,.26),l,se*(T/2+.002),g*.38,-.08);for(let he=0;he<8;he++)h(m,new gt(.014,.006,.24),u,se*(T/2+.004),g*.38-.052+he*.015,-.08)}for(let[se,he]of[[.13,.03],[.2,.022]]){let ue=h(m,new vt(he,he,.03,24),l,-T/2-.016,g*.42,se);ue.rotation.z=Math.PI/2;let Ce=h(m,new vt(he*.55,he*.55,.034,16),u,-T/2-.018,g*.42,se);Ce.rotation.z=Math.PI/2}let b=h(m,new vt(.004,.006,.04,8),u,-T/2-.02,g*.2,.17);b.rotation.z=Math.PI/2+.4;let x=h(m,new kt(.16,.045),new Ve({map:xw(),color:12102026,roughness:.42,metalness:.8}),-T/2-.003,g*.18,-.08);x.rotation.y=-Math.PI/2;let y=g*.55,L=[[0,0],[.09,0],[.09,.02],[.078,.03],[.078,.1],[.082,.1],[.082,.16],[.074,.165],[.074,.23],[.09,.25],[.094,.28],[.07,.28]].map(([se,he])=>new oe(se,he)),R=h(m,new zi(L,40),l,0,y,M/2-.01);R.rotation.x=Math.PI/2;let U=h(m,new vt(.085,.085,.055,64,1,!0),new Ve({color:1711135,roughness:.5,metalness:.7,map:gw()}),0,y,M/2+.12);U.rotation.x=Math.PI/2;for(let se of[.02,.2]){let he=h(m,new rn(.08,.004,8,40),u,0,y,M/2+se)}h(m,new Vn(.068,32),new Mr({color:791576,roughness:.05,metalness:.2,clearcoat:1,clearcoatRoughness:.05}),0,y,M/2+.262);let F=h(m,new Vn(.05,32),new Dt({color:new Ne(16769716).multiplyScalar(4)}),0,y,M/2+.264),D=h(m,new kt(.24,.1),new Dt({color:new Ne(16757596).multiplyScalar(.9),transparent:!0,opacity:.5,blending:Es,depthWrite:!1}),T/2+.006,g*.38,-.08);D.rotation.y=Math.PI/2;let B=[],V=new Ve({color:2759954,roughness:.35,metalness:.2});for(let[se,he]of[[.17,.2],[-.2,.22]]){f(new P(-.04,g-.01,se),new P(-.06,g+.24,se),.012,u,m),h(m,new vt(.02,.02,.03,12),l,-.04,g+.005,se);let ue=new Vt;ue.position.set(-.07,g+.24+he-.12,se),m.add(ue);let Ce=Ix(he);for(let it of[.02,-.02]){let xt=h(ue,Ce,d,it,0,0);xt.rotation.y=Math.PI/2}let bt=h(ue,new vt(he*.74,he*.74,.03,48),V,0,0,0);bt.rotation.z=Math.PI/2;let Xe=h(ue,new vt(.03,.03,.06,16),l,0,0,0);Xe.rotation.z=Math.PI/2,B.push(ue)}let W,H=[[-.07,g+.02,.08],[-.07,g+.02,-.1]];H.forEach(([se,he,ue])=>{let Ce=h(m,new vt(.022,.022,.04,16),u,se,he,ue);Ce.rotation.z=Math.PI/2}),[[.17,.2,0],[-.2,.22,1]].forEach(([se,he,ue])=>{let Ce=g+.24+he-.12,bt=[new P(0,Ce-he*.74,se+(ue?.04:-.04)),new P(0,(Ce+H[ue][1])/2,(se+H[ue][2])/2),new P(0,H[ue][1]+.022,H[ue][2])],Xe=h(m,new As(new ki(bt),16,.004,4),V,-.07,0,0);Xe.scale.x=2.5,ue||(W=h(m,new As(new ki(bt),40,.0052,6),new Ve({roughness:.35,metalness:.1}),-.07,0,0),W.scale.x=2.7,W.visible=!1)});let Z=new As(new ki([new P(.12,p+.08,-.32),new P(.18,p-.05,-.42),new P(.22,.04,-.55),new P(.5,.012,-.8),new P(1.1,.012,-.9)]),48,.009,6);h(n,Z,c,0,0,0);let k=-M/2-.004;h(m,new Ei(.32,.18,.016,2,.006),u,0,.17,k+.004),h(m,new gt(.3,.16,.01),new Ve({color:460810,roughness:.25,metalness:.3}),0,.17,k-.002);let K=[16726832,15901498,3461208].map((se,he)=>(h(m,new rn(.017,.004,8,20),u,-.09+he*.05,.215,k-.008),h(m,new Zn(.013,16,10),new Dt({color:se}),-.09+he*.05,.215,k-.008))),fe=[];for(let se=0;se<7;se++){let he=se<4?3461208:se<6?15901498:16726832,ue=h(m,new gt(.026,.014,.006),new Dt({color:he}),-.105+se*.035,.13,k-.008);ue.userData.on=he,fe.push(ue)}B.forEach(se=>Ah(se)),Ah(m,new Set([...B,...K,...fe,F,D,W])),Ah(n,new Set([m])),n.traverse(se=>{se.isMesh&&se!==F&&se!==D&&(se.castShadow=!0,se.receiveShadow=!0)}),n.position.copy(i),n.scale.setScalar(1.15);let be=1.7,He=[[.5,.5,.46,.5]];for(let se=0;se<3;se++){let he=se/3*Math.PI*2+.5;He.push([.5+Math.cos(he)*.4/be,.5+Math.sin(he)*.4/be,.075,.95],[.5+Math.cos(he)*.4/be,.5+Math.sin(he)*.4/be,.03,.9])}let j=new Oe(new kt(be,be),new Dt({map:tl(He),transparent:!0,depthWrite:!1}));j.rotation.x=-Math.PI/2,j.position.y=.005,j.renderOrder=-1,n.add(j);let me=(p+.015+g*.55)*1.15;return{group:n,head:m,glass:F,reels:B,leds:K,levels:fe,lensY:me,leader:W,steel:s}}var up=new P,cp=new P;function mw(i,e,t){let{group:n,head:s,glass:r,lensY:o}=i;e.target=cp.set(0,0,0),e.corners.forEach(f=>cp.add(f)),cp.multiplyScalar(.25);let a=e.target.x-n.position.x,l=e.target.z-n.position.z,c=Math.atan2(a,l),u=-Math.atan2(e.target.y-(n.position.y+o),Math.hypot(a,l)),d=1-Math.exp(-t/.12),h=Math.atan2(Math.sin(c-n.rotation.y),Math.cos(c-n.rotation.y));return n.rotation.y+=h*d,s.rotation.x+=(u-s.rotation.x)*d,n.updateMatrixWorld(!0),r.getWorldPosition(up),Math.abs(h)>.002||Math.abs(u-s.rotation.x)>.002}function gw(){let i=Yt(256,32,(e,t,n)=>{e.fillStyle="#9a9a9a",e.fillRect(0,0,t,n);for(let s=0;s<t;s+=4)e.fillStyle="#3a3a3a",e.fillRect(s,0,2,n);e.fillStyle="#d0d0d0",e.fillRect(0,0,t,3),e.fillRect(0,n-3,t,3)});return i.wrapS=wi,i.repeat.set(4,1),i}function xw(){return Yt(256,72,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#e9cf8f"),n.addColorStop(1,"#a8823f"),i.fillStyle=n,i.fillRect(0,0,e,t),i.strokeStyle="#5a4318",i.lineWidth=3,i.strokeRect(5,5,e-10,t-10),i.fillStyle="#2a1c08",i.font='700 34px "Big Shoulders", "Arial Narrow", sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText("LUMEN 16",e/2,t/2+2)})}function Ix(i,e=.3){let t=new qs;t.absarc(0,0,i,0,Math.PI*2,!1);for(let s=0;s<5;s++){let r=s/5*Math.PI*2+.18,o=r+Math.PI*2/5-.36,a=new _r;a.absarc(0,0,i*.86,r,o,!1),a.absarc(0,0,i*e,o,r,!0),t.holes.push(a)}let n=new yr(t,{depth:.006,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:1,curveSegments:40});return n.translate(0,0,-.003),n}function _w(i,[e,t],n,s){let r=new Vt,o=Cx,a=.042,l=k=>new Ve({map:n.map,roughnessMap:n.surf,envMap:s,envMapIntensity:1.5,...k}),c=l({color:11844288,roughness:.62,metalness:.68}),u=l({color:11120050,roughness:.5,metalness:1}),d=new Ve({color:new Ne(i).multiplyScalar(.8),roughness:.3,metalness:.25,envMap:s,envMapIntensity:1.2,emissive:i,emissiveIntensity:.07}),h=new Ve({color:7030054,roughness:.36,metalness:.2,envMap:s,side:Un}),f=new Ve({color:526602,roughness:.8}),p=(k,K,fe,be,He,j=!1)=>{let me=new Oe(k,K);return me.position.set(fe,be,He),j&&(me.rotation.x=Math.PI/2),r.add(me),me},_=[],m=13,g=o*.3,M=o*.8;for(let k=0;k<=m*2;k++)_.push(new oe(g+(M-g)*k/(m*2),a-.009-k%2*.0022));let T=_.map(k=>new oe(k.x,-k.y)).reverse();p(new zi([...T,..._,T[0]],56),h,0,0,0,!0);let S=Ix(o,.64);for(let k of[-1,1]){p(S,c,0,0,k*a),p(new rn(o,.0078,10,72),d,0,0,k*a),p(new vt(o*.645,o*.665,.006,56),u,0,0,k*(a+.006),!0);for(let K=0;K<5;K++){let fe=K/5*Math.PI*2;p(new Zn(.0058,10,6),u,Math.cos(fe)*o*.9,Math.sin(fe)*o*.9,k*(a+.004))}p(new rn(.0165,.0042,8,28),u,0,0,k*(a+.0105)),p(new Vn(.0155,24),f,0,0,k*(a+.0112)).rotation.y=k<0?Math.PI:0}let C=document.createElement("canvas");C.width=C.height=256;let b=C.getContext("2d"),x=new ci(C);x.colorSpace=Ft,x.anisotropy=8;let y=()=>{b.fillStyle=i,b.fillRect(0,0,256,256),b.fillStyle="#0d1116",b.beginPath(),b.arc(128,128,119,0,Math.PI*2),b.fill(),b.strokeStyle=i,b.globalAlpha=.5,b.lineWidth=2,b.beginPath(),b.arc(128,128,107,0,Math.PI*2),b.stroke(),b.globalAlpha=1,b.textAlign="center",b.fillStyle="#ede6d8",b.font='800 72px "Big Shoulders", "Arial Narrow", sans-serif',b.fillText(e,128,99,176),b.fillStyle=i,b.font='600 29px "Plex", sans-serif',t.split(" ").slice(0,2).forEach((k,K)=>b.fillText(k,128,177+K*29,124)),x.needsUpdate=!0};y(),document.fonts?.ready.then(y);let L=new Ve({map:x,roughness:.55,metalness:.1,emissive:16777215,emissiveMap:x,emissiveIntensity:.16});for(let k of[-1,1])p(new Vn(o*.63,56),L,0,0,k*(a+.0094)).rotation.y=k<0?Math.PI:0;Ah(r);let R=new ki([[-.02,-.146],[.05,-.155],[.12,-.166],[.19,-.172],[.235,-.15],[.225,-.118],[.2,-.122]].map(([k,K])=>new P(k,K,0))),U=40,F=.056,D=[],B=[],V=[];R.getSpacedPoints(U).forEach((k,K)=>{D.push(k.x,k.y,-F/2,k.x,k.y,F/2),B.push(K/2,0,K/2,1),K<U&&V.push(K*2,K*2+1,K*2+2,K*2+1,K*2+3,K*2+2)});let W=new Lt;W.setAttribute("position",new et(D,3)),W.setAttribute("uv",new et(B,2)),W.setIndex(V),W.computeVertexNormals();let H=Yt(32,128,k=>{k.fillStyle="#fff",k.fillRect(0,0,32,128),k.fillStyle="#000",k.fillRect(9,8,14,14),k.fillRect(9,106,14,14)});H.wrapS=wi;let Z=new Oe(W,new Ve({color:5913120,roughness:.3,metalness:.2,envMap:s,side:Un,alphaMap:H,alphaTest:.5}));return r.add(Z),r.traverse(k=>{k.isMesh&&(k.castShadow=!0,k.receiveShadow=!0)}),r.userData.tail=Z,r}function Lr(i){return i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2}function vw(i){return i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2}function yw(i,e,t,n){i.fillStyle="#0a0e13",i.fillRect(0,0,e,t);let s=10;for(;s<t-10;){let r=n(),o=n()<.25;if(i.fillStyle=o?"rgba(242,163,58,0.11)":"rgba(150,175,200,0.075)",r<.25)i.fillRect(14,s,e*(.35+n()*.4),14),s+=26;else if(r<.55){for(let a=0;a<3;a++)i.fillRect(14,s+a*9,e*(.5+n()*.4),4);s+=34}else if(r<.8){let a=(e-40)/3;for(let l=0;l<3;l++)i.fillRect(14+l*(a+6),s,a,46);s+=58}else i.fillRect(14,s,e-28,70),s+=82}}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
