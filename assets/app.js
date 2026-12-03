var Iu=0,Xc=1,Lu=2;var La=1,Du=2,Br=3,Di=0,qn=1,Un=2,Ys=0,zr=1,Da=2,jc=3,Kc=4,Fu=5;var Js=100,Nu=101,Uu=102,Ou=103,ku=104,Bu=200,zu=201,Gu=202,Vu=203,Yc=204,Jc=205,Hu=206,Wu=207,qu=208,Xu=209,ju=210,Ku=211,Yu=212,Ju=213,Zu=214,Io=0,Lo=1,Do=2,Sr=3,Fo=4,No=5,Uo=6,Oo=7,Zc=0,$u=1,Qu=2,Fi=0,$c=1,Qc=2,eh=3,th=4,nh=5,Fa=6,ih=7,Fc="attached",ef="detached",sh=300,Zs=301,Gr=302,nl=303,il=304,Kn=1e3,jn=1001,wr=1002,Xt=1003,sl=1004;var $s=1005;var jt=1006,Vr=1007;var wn=1008;var Qn=1009,rh=1010,ah=1011,Hr=1012,rl=1013,ei=1014,bn=1015,Rn=1016,al=1017,ol=1018,Qs=1020,oh=35902,lh=35899,ch=1021,hh=1022,On=1023,$i=1026,as=1027,Ni=1028,ll=1029,Ui=1030,cl=1031;var hl=1033,Na=33776,Ua=33777,Oa=33778,ka=33779,dl=35840,ul=35841,fl=35842,pl=35843,ml=36196,gl=37492,bl=37496,xl=37488,vl=37489,Ba=37490,yl=37491,_l=37808,Ml=37809,Sl=37810,wl=37811,Tl=37812,Al=37813,El=37814,Rl=37815,Cl=37816,Pl=37817,Il=37818,Ll=37819,Dl=37820,Fl=37821,Nl=36492,Ul=36494,Ol=36495,kl=36283,Bl=36284,za=36285,zl=36286;var zs=2300,Gs=2301,Co=2302,Nc=2303,Uc=2400,Oc=2401,kc=2402,tf=2500;var dh=0,Ga=1,Wr=2,nf=3200;var Gl=0,sf=1,Si="",ln="srgb",Gn="srgb-linear",ca="linear",Gt="srgb";var Po=7680;var rf=519,af=512,of=513,lf=514,uh=515,cf=516,hf=517,fh=518,ph=519,mh=35044,gh=35048;var Va="300 es",hi=2e3,Tr=2001;function y0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function _0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function df(){let i=Ar("canvas");return i.style.display="block",i}var qd={},Er=null;function ha(...i){let e="THREE."+i.shift();Er?Er("log",e,...i):console.log(e,...i)}function uf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function We(...i){i=uf(i);let e="THREE."+i.shift();if(Er)Er("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ht(...i){i=uf(i);let e="THREE."+i.shift();if(Er)Er("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Bs(...i){let e=i.join(" ");e in qd||(qd[e]=!0,We(...i))}function ff(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var pf={[Io]:Io,[Do]:Uo,[Fo]:Fo,[Sr]:No,[Lo]:Lo,[Uo]:Do,[Oo]:Oo,[No]:Sr},Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xd=1234567,oa=Math.PI/180,Vs=180/Math.PI;function Oi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function Pt(i,e,t){return Math.max(e,Math.min(t,i))}function bh(i,e){return(i%e+e)%e}function M0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function S0(i,e,t){return i!==e?(t-i)/(e-i):0}function la(i,e,t){return(1-t)*i+t*e}function w0(i,e,t,n){return la(i,e,1-Math.exp(-t*n))}function T0(i,e=1){return e-Math.abs(bh(i,e*2)-e)}function A0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function E0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function R0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function C0(i,e){return i+Math.random()*(e-i)}function P0(i){return i*(.5-Math.random())}function I0(i){i!==void 0&&(Xd=i);let e=Xd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function L0(i){return i*oa}function D0(i){return i*Vs}function F0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function N0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function xh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function U0(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*h,o*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vh(i,e){if(e.constructor===Float32Array)return i;let t=Vl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function yh(i,e){if(e.constructor===Float32Array)return i;let t=Vl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var os={DEG2RAD:oa,RAD2DEG:Vs,generateUUID:Oi,clamp:Pt,euclideanModulo:bh,mapLinear:M0,inverseLerp:S0,lerp:la,damp:w0,pingpong:T0,smoothstep:A0,smootherstep:E0,randInt:R0,randFloat:C0,randFloatSpread:P0,seededRandom:I0,degToRad:L0,radToDeg:D0,isPowerOfTwo:F0,ceilPowerOfTwo:N0,floorPowerOfTwo:xh,setQuaternionFromProperEuler:U0,normalize:yh,denormalize:vh},Th=class Th{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Th.prototype.isVector2=!0;var He=Th,ai=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(u!==v||l!==d||c!==p||h!==g){let f=l*d+c*p+h*g+u*v;f<0&&(d=-d,p=-p,g=-g,v=-v,f=-f);let m=1-o;if(f<.9995){let y=Math.acos(f),_=Math.sin(y);m=Math.sin(m*y)/_,o=Math.sin(o*y)/_,l=l*m+d*o,c=c*m+p*o,h=h*m+g*o,u=u*m+v*o}else{l=l*m+d*o,c=c*m+p*o,h=h*m+g*o,u=u*m+v*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-o*p,e[t+2]=c*g+h*p+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ah=class Ah{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hc.copy(this).projectOnVector(e),this.sub(hc)}reflect(e){return this.sub(hc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ah.prototype.isVector3=!0;var K=Ah,hc=new K,jd=new ai,Eh=class Eh{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],v=s[0],f=s[3],m=s[6],y=s[1],_=s[4],x=s[7],M=s[2],w=s[5],b=s[8];return r[0]=a*v+o*y+l*M,r[3]=a*f+o*_+l*w,r[6]=a*m+o*x+l*b,r[1]=c*v+h*y+u*M,r[4]=c*f+h*_+u*w,r[7]=c*m+h*x+u*b,r[2]=d*v+p*y+g*M,r[5]=d*f+p*_+g*w,r[8]=d*m+p*x+g*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=t*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Bs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dc.makeScale(e,t)),this}rotate(e){return Bs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dc.makeRotation(-e)),this}translate(e,t){return Bs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Eh.prototype.isMatrix3=!0;var ut=Eh,dc=new ut,Kd=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yd=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function O0(){let i={enabled:!0,workingColorSpace:Gn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Gt&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Gt&&(s.r=Mr(s.r),s.g=Mr(s.g),s.b=Mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?ca:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gn]:{primaries:e,whitePoint:n,transfer:ca,toXYZ:Kd,fromXYZ:Yd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:n,transfer:Gt,toXYZ:Kd,fromXYZ:Yd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var Tt=O0();function Zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var lr,ko=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{lr===void 0&&(lr=Ar("canvas")),lr.width=e.width,lr.height=e.height;let s=lr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=lr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ar("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zi(t[n]/255)*255):t[n]=Zi(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},k0=0,Rr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(uc(s[a].image)):r.push(uc(s[a]))}else r=uc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function uc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var B0=0,fc=new K,Sn=class i extends Pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=jn,s=jn,r=jt,a=wn,o=On,l=Qn,c=i.DEFAULT_ANISOTROPY,h=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Oi(),this.name="",this.source=new Rr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fc).x}get height(){return this.source.getSize(fc).y}get depth(){return this.source.getSize(fc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kn:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case wr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kn:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case wr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=sh;Sn.DEFAULT_ANISOTROPY=1;var Rh=class Rh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],v=l[2],f=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,x=(p+1)/2,M=(m+1)/2,w=(h+d)/4,b=(u+v)/4,S=(g+f)/4;return _>x&&_>M?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=b/n):x>M?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=S/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=b/r,s=S/r),this.set(n,s,r,t),this}let y=Math.sqrt((f-g)*(f-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(f-g)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this.w=Pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this.w=Pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Rh.prototype.isVector4=!0;var Ut=Rh,Bo=class extends Pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Rr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends Bo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},da=class extends Sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var zo=class extends Sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var tl=class tl{constructor(e,t,n,s,r,a,o,l,c,h,u,d,p,g,v,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,v,f)}set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,v,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=g,m[11]=v,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/cr.setFromMatrixColumn(e,0).length(),r=1/cr.setFromMatrixColumn(e,1).length(),a=1/cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,v=c*u;t[0]=d+v*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(z0,e,G0)}lookAt(e,t,n){let s=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),ps.crossVectors(n,si),ps.lengthSq()===0&&(Math.abs(n.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),ps.crossVectors(n,si)),ps.normalize(),io.crossVectors(si,ps),s[0]=ps.x,s[4]=io.x,s[8]=si.x,s[1]=ps.y,s[5]=io.y,s[9]=si.y,s[2]=ps.z,s[6]=io.z,s[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],v=n[6],f=n[10],m=n[14],y=n[3],_=n[7],x=n[11],M=n[15],w=s[0],b=s[4],S=s[8],F=s[12],I=s[1],T=s[5],L=s[9],k=s[13],P=s[2],N=s[6],W=s[10],H=s[14],se=s[3],Z=s[7],re=s[11],oe=s[15];return r[0]=a*w+o*I+l*P+c*se,r[4]=a*b+o*T+l*N+c*Z,r[8]=a*S+o*L+l*W+c*re,r[12]=a*F+o*k+l*H+c*oe,r[1]=h*w+u*I+d*P+p*se,r[5]=h*b+u*T+d*N+p*Z,r[9]=h*S+u*L+d*W+p*re,r[13]=h*F+u*k+d*H+p*oe,r[2]=g*w+v*I+f*P+m*se,r[6]=g*b+v*T+f*N+m*Z,r[10]=g*S+v*L+f*W+m*re,r[14]=g*F+v*k+f*H+m*oe,r[3]=y*w+_*I+x*P+M*se,r[7]=y*b+_*T+x*N+M*Z,r[11]=y*S+_*L+x*W+M*re,r[15]=y*F+_*k+x*H+M*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],v=e[7],f=e[11],m=e[15],y=l*p-c*d,_=o*p-c*u,x=o*d-l*u,M=a*p-c*h,w=a*d-l*h,b=a*u-o*h;return t*(v*y-f*_+m*x)-n*(g*y-f*M+m*w)+s*(g*_-v*M+m*b)-r*(g*x-v*w+f*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],v=e[13],f=e[14],m=e[15],y=t*o-n*a,_=t*l-s*a,x=t*c-r*a,M=n*l-s*o,w=n*c-r*o,b=s*c-r*l,S=h*v-u*g,F=h*f-d*g,I=h*m-p*g,T=u*f-d*v,L=u*m-p*v,k=d*m-p*f,P=y*k-_*L+x*T+M*I-w*F+b*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/P;return e[0]=(o*k-l*L+c*T)*N,e[1]=(s*L-n*k-r*T)*N,e[2]=(v*b-f*w+m*M)*N,e[3]=(d*w-u*b-p*M)*N,e[4]=(l*I-a*k-c*F)*N,e[5]=(t*k-s*I+r*F)*N,e[6]=(f*x-g*b-m*_)*N,e[7]=(h*b-d*x+p*_)*N,e[8]=(a*L-o*I+c*S)*N,e[9]=(n*I-t*L-r*S)*N,e[10]=(g*w-v*x+m*y)*N,e[11]=(u*x-h*w-p*y)*N,e[12]=(o*F-a*T-l*S)*N,e[13]=(t*T-n*F+s*S)*N,e[14]=(v*_-g*M-f*y)*N,e[15]=(h*M-u*_+d*y)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,v=a*h,f=a*u,m=o*u,y=l*c,_=l*h,x=l*u,M=n.x,w=n.y,b=n.z;return s[0]=(1-(v+m))*M,s[1]=(p+x)*M,s[2]=(g-_)*M,s[3]=0,s[4]=(p-x)*w,s[5]=(1-(d+m))*w,s[6]=(f+y)*w,s[7]=0,s[8]=(g+_)*b,s[9]=(f-y)*b,s[10]=(1-(d+v))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=cr.set(s[0],s[1],s[2]).length(),o=cr.set(s[4],s[5],s[6]).length(),l=cr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),vi.copy(this);let c=1/a,h=1/o,u=1/l;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=u,vi.elements[9]*=u,vi.elements[10]*=u,t.setFromRotationMatrix(vi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=hi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===hi)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Tr)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=hi,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===hi)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Tr)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};tl.prototype.isMatrix4=!0;var Qe=tl,cr=new K,vi=new Qe,z0=new K(0,0,0),G0=new K(1,1,1),ps=new K,io=new K,si=new K,Jd=new Qe,Zd=new ai,Qi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Jd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zd.setFromEuler(this),this.setFromQuaternion(Zd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qi.DEFAULT_ORDER="XYZ";var ua=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},V0=0,$d=new K,hr=new ai,qi=new Qe,so=new K,$r=new K,H0=new K,W0=new ai,Qd=new K(1,0,0),eu=new K(0,1,0),tu=new K(0,0,1),nu={type:"added"},q0={type:"removed"},dr={type:"childadded",child:null},pc={type:"childremoved",child:null},an=class i extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new K,t=new Qi,n=new ai,s=new K(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new ut}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(Qd,e)}rotateY(e){return this.rotateOnAxis(eu,e)}rotateZ(e){return this.rotateOnAxis(tu,e)}translateOnAxis(e,t){return $d.copy(e).applyQuaternion(this.quaternion),this.position.add($d.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qd,e)}translateY(e){return this.translateOnAxis(eu,e)}translateZ(e){return this.translateOnAxis(tu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?so.copy(e):so.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt($r,so,this.up):qi.lookAt(so,$r,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(qi),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nu),dr.child=e,this.dispatchEvent(dr),dr.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(q0),pc.child=e,this.dispatchEvent(pc),pc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nu),dr.child=e,this.dispatchEvent(dr),dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,e,H0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,W0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};an.DEFAULT_UP=new K(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},X0={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,n),m=this._getHandJoint(c,v);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(X0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},ro={h:0,s:0,l:0};function mc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Tt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Tt.workingColorSpace){if(e=bh(e,1),t=Pt(t,0,1),n=Pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=mc(a,r,e+1/3),this.g=mc(a,r,e),this.b=mc(a,r,e-1/3)}return Tt.colorSpaceToWorking(this,s),this}setStyle(e,t=ln){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){let n=mf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return Tt.workingToColorSpace(Fn.copy(this),e),Math.round(Pt(Fn.r*255,0,255))*65536+Math.round(Pt(Fn.g*255,0,255))*256+Math.round(Pt(Fn.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.workingToColorSpace(Fn.copy(this),t);let n=Fn.r,s=Fn.g,r=Fn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Tt.workingColorSpace){return Tt.workingToColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=ln){Tt.workingToColorSpace(Fn.copy(this),e);let t=Fn.r,n=Fn.g,s=Fn.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ms),this.setHSL(ms.h+e,ms.s+t,ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ms),e.getHSL(ro);let n=la(ms.h,ro.h,t),s=la(ms.s,ro.s,t),r=la(ms.l,ro.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new Ke;Ke.NAMES=mf;var _s=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yi=new K,Xi=new K,gc=new K,ji=new K,ur=new K,fr=new K,iu=new K,bc=new K,xc=new K,vc=new K,yc=new Ut,_c=new Ut,Mc=new Ut,ys=class i{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),yi.subVectors(e,t),s.cross(yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){yi.subVectors(s,t),Xi.subVectors(n,t),gc.subVectors(e,t);let a=yi.dot(yi),o=yi.dot(Xi),l=yi.dot(gc),c=Xi.dot(Xi),h=Xi.dot(gc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ji.x),l.addScaledVector(a,ji.y),l.addScaledVector(o,ji.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return yc.setScalar(0),_c.setScalar(0),Mc.setScalar(0),yc.fromBufferAttribute(e,t),_c.fromBufferAttribute(e,n),Mc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(yc,r.x),a.addScaledVector(_c,r.y),a.addScaledVector(Mc,r.z),a}static isFrontFacing(e,t,n,s){return yi.subVectors(n,t),Xi.subVectors(e,t),yi.cross(Xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),yi.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ur.subVectors(s,n),fr.subVectors(r,n),bc.subVectors(e,n);let l=ur.dot(bc),c=fr.dot(bc);if(l<=0&&c<=0)return t.copy(n);xc.subVectors(e,s);let h=ur.dot(xc),u=fr.dot(xc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(ur,a);vc.subVectors(e,r);let p=ur.dot(vc),g=fr.dot(vc);if(g>=0&&p<=g)return t.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(fr,o);let f=h*g-p*u;if(f<=0&&u-h>=0&&p-g>=0)return iu.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(iu,o);let m=1/(f+v+d);return a=v*m,o=d*m,t.copy(n).addScaledVector(ur,a).addScaledVector(fr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oi=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,_i):_i.fromBufferAttribute(r,a),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ao.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ao.copy(n.boundingBox)),ao.applyMatrix4(e.matrixWorld),this.union(ao)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qr),oo.subVectors(this.max,Qr),pr.subVectors(e.a,Qr),mr.subVectors(e.b,Qr),gr.subVectors(e.c,Qr),gs.subVectors(mr,pr),bs.subVectors(gr,mr),Ns.subVectors(pr,gr);let t=[0,-gs.z,gs.y,0,-bs.z,bs.y,0,-Ns.z,Ns.y,gs.z,0,-gs.x,bs.z,0,-bs.x,Ns.z,0,-Ns.x,-gs.y,gs.x,0,-bs.y,bs.x,0,-Ns.y,Ns.x,0];return!Sc(t,pr,mr,gr,oo)||(t=[1,0,0,0,1,0,0,0,1],!Sc(t,pr,mr,gr,oo))?!1:(lo.crossVectors(gs,bs),t=[lo.x,lo.y,lo.z],Sc(t,pr,mr,gr,oo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ki=[new K,new K,new K,new K,new K,new K,new K,new K],_i=new K,ao=new oi,pr=new K,mr=new K,gr=new K,gs=new K,bs=new K,Ns=new K,Qr=new K,oo=new K,lo=new K,Us=new K;function Sc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Us.fromArray(i,r);let o=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),l=e.dot(Us),c=t.dot(Us),h=n.dot(Us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var hn=new K,co=new He,j0=0,dn=class extends Pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:j0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=mh,this.updateRanges=[],this.gpuType=bn,this.version=0,this._normalizationScale=e!==void 0?Vl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXY(t,co.x,co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix3(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):vh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):yh(e,this.array)}};var fa=class extends dn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var pa=class extends dn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var rn=class extends dn{constructor(e,t,n){super(new Float32Array(e),t,n)}},K0=new oi,ea=new K,wc=new K,Yn=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):K0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ea.subVectors(e,this.center);let t=ea.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ea,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ea.copy(e.center).add(wc)),this.expandByPoint(ea.copy(e.center).sub(wc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Y0=0,ci=new Qe,Tc=new an,br=new K,ri=new oi,ta=new oi,Mn=new K,gn=class i extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(y0(e)?pa:fa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,t,n){return ci.makeTranslation(e,t,n),this.applyMatrix4(ci),this}scale(e,t,n){return ci.makeScale(e,t,n),this.applyMatrix4(ci),this}lookAt(e){return Tc.lookAt(e),Tc.updateMatrix(),this.applyMatrix4(Tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){let n=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ta.setFromBufferAttribute(o),this.morphTargetsRelative?(Mn.addVectors(ri.min,ta.min),ri.expandByPoint(Mn),Mn.addVectors(ri.max,ta.max),ri.expandByPoint(Mn)):(ri.expandByPoint(ta.min),ri.expandByPoint(ta.max))}ri.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Mn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Mn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Mn.fromBufferAttribute(o,c),l&&(br.fromBufferAttribute(e,c),Mn.add(br)),s=Math.max(s,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new dn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new K,l[F]=new K;let h=new K,u=new K,d=new K,p=new He,g=new He,v=new He,f=new K,m=new K;function y(F,I,T){c[F]=c[I]=c[T]=1,h.fromBufferAttribute(n,F),u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,T),p.fromBufferAttribute(r,F),g.fromBufferAttribute(r,I),v.fromBufferAttribute(r,T),u.sub(h),d.sub(h),g.sub(p),v.sub(p);let L=1/(g.x*v.y-v.x*g.y);isFinite(L)&&(f.copy(u).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(L),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(L),o[F].add(f),o[I].add(f),o[T].add(f),l[F].add(m),l[I].add(m),l[T].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let F=0,I=_.length;F<I;++F){let T=_[F],L=T.start,k=T.count;for(let P=L,N=L+k;P<N;P+=3)y(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let x=new K,M=new K,w=new K,b=new K;function S(F){w.fromBufferAttribute(s,F),b.copy(w);let I=o[F];x.copy(I),x.sub(w.multiplyScalar(w.dot(I))).normalize(),M.crossVectors(b,I);let L=M.dot(l[F])<0?-1:1;a.setXYZW(F,x.x,x.y,x.z,L)}for(let F=0,I=n.count;F<I;++F)c[F]&&S(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new dn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new K,r=new K,a=new K,o=new K,l=new K,c=new K,h=new K,u=new K;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),v=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,f),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let v=0,f=l.length;v<f;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let m=0;m<h;m++)d[g++]=c[p++]}return new dn(d,h,u)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=mh,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=su(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=su(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function su(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Oi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var zn=new K,Ir=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Vl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.applyMatrix4(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.applyNormalMatrix(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.transformDirection(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ha("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new dn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ha("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):vh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):yh(e,this.data.array)}},Ac=new K,J0=new K,Z0=new ut,Mi=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ac.subVectors(n,t).cross(J0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ac),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Z0.getNormalMatrix(e),s=this.coplanarPoint(Ac).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},$0=0,Jn=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=zr,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=Jc,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Po,this.stencilZFail=Po,this.stencilZPass=Po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Mi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new He().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Yi=new K,Ec=new K,ho=new K,uo=new K,Hs=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yi.copy(this.origin).addScaledVector(this.direction,t),Yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ec.copy(e).add(t).multiplyScalar(.5),ho.copy(t).sub(e).normalize(),uo.copy(this.origin).sub(Ec);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ho),o=uo.dot(this.direction),l=-uo.dot(ho),c=uo.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ec).addScaledVector(ho,d),p}intersectSphere(e,t){if(e.radius<0)return null;Yi.subVectors(e.center,this.origin);let n=Yi.dot(this.direction),s=Yi.dot(Yi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Yi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,p=e.z-a.z,g=t.x-a.x,v=t.y-a.y,f=t.z-a.z,m=n.x-a.x,y=n.y-a.y,_=n.z-a.z,x=Math.abs(l),M=Math.abs(c),w=Math.abs(h),b,S,F,I,T,L,k,P,N,W,H,se;if(x>=M&&x>=w?(F=l,L=u,N=g,se=m,l>=0?(b=c,S=h,I=d,T=p,k=v,P=f,W=y,H=_):(b=h,S=c,I=p,T=d,k=f,P=v,W=_,H=y)):M>=w?(F=c,L=d,N=v,se=y,c>=0?(b=h,S=l,I=p,T=u,k=f,P=g,W=_,H=m):(b=l,S=h,I=u,T=p,k=g,P=f,W=m,H=_)):(F=h,L=p,N=f,se=_,h>=0?(b=l,S=c,I=u,T=d,k=g,P=v,W=m,H=y):(b=c,S=l,I=d,T=u,k=v,P=g,W=y,H=m)),F===0)return null;let Z=b/F,re=S/F,oe=1/F,ve=I-Z*L,ue=T-re*L,ae=k-Z*N,be=P-re*N,Ae=W-Z*se,Ie=H-re*se,Te=Ae*be-Ie*ae,Ge=ve*Ie-ue*Ae,De=ae*ue-be*ve;if(s){if(Te<0||Ge<0||De<0)return null}else if((Te<0||Ge<0||De<0)&&(Te>0||Ge>0||De>0))return null;let Fe=Te+Ge+De;if(Fe===0)return null;let tt=oe*(Te*L+Ge*N+De*se);return(Fe>0?tt<0:tt>0)?null:this.at(tt/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vn=class extends Jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=Zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ru=new Qe,Os=new Hs,fo=new Yn,au=new K,po=new K,mo=new K,go=new K,Rc=new K,bo=new K,ou=new K,xo=new K,Vt=class extends an{constructor(e=new gn,t=new Vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){bo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Rc.fromBufferAttribute(u,e),a?bo.addScaledVector(Rc,h):bo.addScaledVector(Rc.sub(t),h))}t.add(bo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(r),Os.copy(e.ray).recast(e.near),!(fo.containsPoint(Os.origin)===!1&&(Os.intersectSphere(fo,au)===null||Os.origin.distanceToSquared(au)>(e.far-e.near)**2))&&(ru.copy(r).invert(),Os.copy(e.ray).applyMatrix4(ru),!(n.boundingBox!==null&&Os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Os)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let f=d[g],m=a[f.materialIndex],y=Math.max(f.start,p.start),_=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let x=y,M=_;x<M;x+=3){let w=o.getX(x),b=o.getX(x+1),S=o.getX(x+2);s=vo(this,m,e,n,c,h,u,w,b,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let f=g,m=v;f<m;f+=3){let y=o.getX(f),_=o.getX(f+1),x=o.getX(f+2);s=vo(this,a,e,n,c,h,u,y,_,x),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let f=d[g],m=a[f.materialIndex],y=Math.max(f.start,p.start),_=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let x=y,M=_;x<M;x+=3){let w=x,b=x+1,S=x+2;s=vo(this,m,e,n,c,h,u,w,b,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let f=g,m=v;f<m;f+=3){let y=f,_=f+1,x=f+2;s=vo(this,a,e,n,c,h,u,y,_,x),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Q0(i,e,t,n,s,r,a,o){let l;if(e.side===qn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Di,o),l===null)return null;xo.copy(o),xo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(xo);return c<t.near||c>t.far?null:{distance:c,point:xo.clone(),object:i}}function vo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,po),i.getVertexPosition(l,mo),i.getVertexPosition(c,go);let h=Q0(i,e,t,n,po,mo,go,ou);if(h){let u=new K;ys.getBarycoord(ou,po,mo,go,u),s&&(h.uv=ys.getInterpolatedAttribute(s,o,l,c,u,new He)),r&&(h.uv1=ys.getInterpolatedAttribute(r,o,l,c,u,new He)),a&&(h.normal=ys.getInterpolatedAttribute(a,o,l,c,u,new K),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new K,materialIndex:0};ys.getNormal(po,mo,go,d.normal),h.face=d,h.barycoord=u}return h}var na=new Ut,lu=new Ut,cu=new Ut,em=new Ut,hu=new Qe,yo=new K,Cc=new Yn,du=new Qe,Pc=new Hs,ma=class extends Vt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fc,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new oi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,yo),this.boundingBox.expandByPoint(yo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Yn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,yo),this.boundingSphere.expandByPoint(yo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cc.copy(this.boundingSphere),Cc.applyMatrix4(s),e.ray.intersectsSphere(Cc)!==!1&&(du.copy(s).invert(),Pc.copy(e.ray).applyMatrix4(du),!(this.boundingBox!==null&&Pc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Pc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ut,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Fc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ef?this.bindMatrixInverse.copy(this.bindMatrix).invert():We("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;lu.fromBufferAttribute(s.attributes.skinIndex,e),cu.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(na.copy(t),t.set(0,0,0,0)):(na.set(t.x,t.y,t.z,1),t.set(0,0,0)),na.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=cu.getComponent(r);if(a!==0){let o=lu.getComponent(r);hu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(em.copy(na).applyMatrix4(hu),a)}}return t.isVector4&&(t.w=na.w),t.applyMatrix4(this.bindMatrixInverse)}},Lr=class extends an{constructor(){super(),this.isBone=!0,this.type="Bone"}},Hn=class extends Sn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Xt,h=Xt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},uu=new Qe,tm=new Qe,ga=class i{constructor(e=[],t=[]){this.uuid=Oi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){We("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:tm;uu.multiplyMatrices(o,t[r]),uu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Hn(t,e,e,On,bn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(We("Skeleton: No bone found with UUID:",r),a=new Lr),this.bones.push(a),this.boneInverses.push(new Qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Zn=class extends dn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xr=new Qe,fu=new Qe,_o=[],pu=new oi,nm=new Qe,ia=new Vt,sa=new Yn,ba=class extends Vt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,nm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),pu.copy(e.boundingBox).applyMatrix4(xr),this.boundingBox.union(pu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),sa.copy(e.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(sa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ia.geometry=this.geometry,ia.material=this.material,ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sa.copy(this.boundingSphere),sa.applyMatrix4(n),e.ray.intersectsSphere(sa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xr),fu.multiplyMatrices(n,xr),ia.matrixWorld=fu,ia.raycast(e,_o);for(let a=0,o=_o.length;a<o;a++){let l=_o[a];l.instanceId=r,l.object=this,t.push(l)}_o.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Zn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hn(new Float32Array(s*this.count),s,this.count,Ni,bn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ks=new Yn,im=new He(.5,.5),Mo=new K,Ms=class{constructor(e=new Mi,t=new Mi,n=new Mi,s=new Mi,r=new Mi,a=new Mi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],v=r[9],f=r[10],m=r[11],y=r[12],_=r[13],x=r[14],M=r[15];if(s[0].setComponents(c-a,p-h,m-g,M-y).normalize(),s[1].setComponents(c+a,p+h,m+g,M+y).normalize(),s[2].setComponents(c+o,p+u,m+v,M+_).normalize(),s[3].setComponents(c-o,p-u,m-v,M-_).normalize(),n)s[4].setComponents(l,d,f,x).normalize(),s[5].setComponents(c-l,p-d,m-f,M-x).normalize();else if(s[4].setComponents(c-l,p-d,m-f,M-x).normalize(),t===hi)s[5].setComponents(c+l,p+d,m+f,M+x).normalize();else if(t===Tr)s[5].setComponents(l,d,f,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);let t=im.distanceTo(e.center);return ks.radius=.7071067811865476+t,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Mo.x=s.normal.x>0?e.max.x:e.min.x,Mo.y=s.normal.y>0?e.max.y:e.min.y,Mo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Mo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mu=new Qe,Go=class i{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];mu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ms),n[s].setFromProjectionMatrix(mu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ms),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Dr=class extends Jn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Vo=new K,Ho=new K,gu=new Qe,ra=new Hs,So=new Yn,Ic=new K,bu=new K,Ws=class extends an{constructor(e=new gn,t=new Dr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Vo.fromBufferAttribute(t,s-1),Ho.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Vo.distanceTo(Ho);e.setAttribute("lineDistance",new rn(n,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(s),So.radius+=r,e.ray.intersectsSphere(So)===!1)return;gu.copy(s).invert(),ra.copy(e.ray).applyMatrix4(gu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=p,f=g-1;v<f;v+=c){let m=h.getX(v),y=h.getX(v+1),_=wo(this,e,ra,l,m,y,v);_&&t.push(_)}if(this.isLineLoop){let v=h.getX(g-1),f=h.getX(p),m=wo(this,e,ra,l,v,f,g-1);m&&t.push(m)}}else{let p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=p,f=g-1;v<f;v+=c){let m=wo(this,e,ra,l,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=wo(this,e,ra,l,g-1,p,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function wo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Vo.fromBufferAttribute(o,s),Ho.fromBufferAttribute(o,r),t.distanceSqToSegment(Vo,Ho,Ic,bu)>n)return;Ic.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ic);if(!(c<e.near||c>e.far))return{distance:c,point:bu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var xu=new K,vu=new K,xa=class extends Ws{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)xu.fromBufferAttribute(t,s),vu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+xu.distanceTo(vu);e.setAttribute("lineDistance",new rn(n,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},va=class extends Ws{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Fr=class extends Jn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yu=new Qe,Bc=new Hs,To=new Yn,Ao=new K,ya=class extends an{constructor(e=new gn,t=new Fr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(s),To.radius+=r,e.ray.intersectsSphere(To)===!1)return;yu.copy(s).invert(),Bc.copy(e.ray).applyMatrix4(yu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,v=p;g<v;g++){let f=c.getX(g);Ao.fromBufferAttribute(u,f),_u(Ao,f,l,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,v=p;g<v;g++)Ao.fromBufferAttribute(u,g),_u(Ao,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _u(i,e,t,n,s,r,a){let o=Bc.distanceSqToPoint(i);if(o<t){let l=new K;Bc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var _a=class extends Sn{constructor(e=[],t=Zs,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var di=class extends Sn{constructor(e,t,n=ei,s,r,a,o=Xt,l=Xt,c,h=$i,u=1){if(h!==$i&&h!==as)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ma=class extends di{constructor(e,t=ei,n=Zs,s,r,a=Xt,o=Xt,l,c=$i){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Sa=class extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ss=class i extends gn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new rn(c,3)),this.setAttribute("normal",new rn(h,3)),this.setAttribute("uv",new rn(u,2));function g(v,f,m,y,_,x,M,w,b,S,F){let I=x/b,T=M/S,L=x/2,k=M/2,P=w/2,N=b+1,W=S+1,H=0,se=0,Z=new K;for(let re=0;re<W;re++){let oe=re*T-k;for(let ve=0;ve<N;ve++){let ue=ve*I-L;Z[v]=ue*y,Z[f]=oe*_,Z[m]=P,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[f]=0,Z[m]=w>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(ve/b),u.push(1-re/S),H+=1}}for(let re=0;re<S;re++)for(let oe=0;oe<b;oe++){let ve=d+oe+N*re,ue=d+oe+N*(re+1),ae=d+(oe+1)+N*(re+1),be=d+(oe+1)+N*re;l.push(ve,ue,be),l.push(ue,ae,be),se+=6}o.addGroup(p,se,F),p+=se,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var wa=class i extends gn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,v=[],f=n/2,m=0;y(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new rn(u,3)),this.setAttribute("normal",new rn(d,3)),this.setAttribute("uv",new rn(p,2));function y(){let x=new K,M=new K,w=0,b=(t-e)/n;for(let S=0;S<=r;S++){let F=[],I=S/r,T=I*(t-e)+e;for(let L=0;L<=s;L++){let k=L/s,P=k*l+o,N=Math.sin(P),W=Math.cos(P);M.x=T*N,M.y=-I*n+f,M.z=T*W,u.push(M.x,M.y,M.z),x.set(N,b,W).normalize(),d.push(x.x,x.y,x.z),p.push(k,1-I),F.push(g++)}v.push(F)}for(let S=0;S<s;S++)for(let F=0;F<r;F++){let I=v[F][S],T=v[F+1][S],L=v[F+1][S+1],k=v[F][S+1];(e>0||F!==0)&&(h.push(I,T,k),w+=3),(t>0||F!==r-1)&&(h.push(T,L,k),w+=3)}c.addGroup(m,w,0),m+=w}function _(x){let M=g,w=new He,b=new K,S=0,F=x===!0?e:t,I=x===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,f*I,0),d.push(0,I,0),p.push(.5,.5),g++;let T=g;for(let L=0;L<=s;L++){let P=L/s*l+o,N=Math.cos(P),W=Math.sin(P);b.x=F*W,b.y=f*I,b.z=F*N,u.push(b.x,b.y,b.z),d.push(0,I,0),w.x=N*.5+.5,w.y=W*.5*I+.5,p.push(w.x,w.y),g++}for(let L=0;L<s;L++){let k=M+L,P=T+L;x===!0?h.push(P,P+1,k):h.push(P+1,P,k),S+=3}c.addGroup(m,S,x===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ui=class i extends gn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],g=[],v=[],f=[];for(let m=0;m<h;m++){let y=m*d-a;for(let _=0;_<c;_++){let x=_*u-r;g.push(x,-y,0),v.push(0,0,1),f.push(_/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let _=y+c*m,x=y+c*(m+1),M=y+1+c*(m+1),w=y+1+c*m;p.push(_,x,w),p.push(x,M,w)}this.setIndex(p),this.setAttribute("position",new rn(g,3)),this.setAttribute("normal",new rn(v,3)),this.setAttribute("uv",new rn(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var qs=class i extends gn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new K,d=new K,p=[],g=[],v=[],f=[];for(let m=0;m<=n;m++){let y=[],_=m/n,x=a+_*o,M=e*Math.cos(x),w=Math.sqrt(e*e-M*M),b=0;m===0&&a===0?b=.5/t:m===n&&l===Math.PI&&(b=-.5/t);for(let S=0;S<=t;S++){let F=S/t,I=s+F*r;u.x=-w*Math.cos(I),u.y=M,u.z=w*Math.sin(I),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),f.push(F+b,1-_),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let _=h[m][y+1],x=h[m][y],M=h[m+1][y],w=h[m+1][y+1];(m!==0||a>0)&&p.push(_,x,w),(m!==n-1||l<Math.PI)&&p.push(x,M,w)}this.setIndex(p),this.setAttribute("position",new rn(g,3)),this.setAttribute("normal",new rn(v,3)),this.setAttribute("uv",new rn(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function er(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Mu(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Mu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function kn(i){let e={};for(let t=0;t<i.length;t++){let n=er(i[t]);for(let s in n)e[s]=n[s]}return e}function Mu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function sm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function _h(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tt.workingColorSpace}var gf={clone:er,merge:kn},rm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qt=class extends Jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rm,this.fragmentShader=am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=er(e.uniforms),this.uniformsGroups=sm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ke().setHex(s.value);break;case"v2":this.uniforms[n].value=new He().fromArray(s.value);break;case"v3":this.uniforms[n].value=new K().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Wo=class extends Qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xs=class extends Jn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gl,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wn=class extends Xs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new He(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Bs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Bs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var qo=class extends Jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xo=class extends Jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function aa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function om(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Su(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function lm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Ii=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jo=class extends Ii{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uc,endingEnd:Uc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Oc:r=e,o=2*t-n;break;case kc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Oc:a=e,l=2*n-t;break;case kc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),v=g*g,f=v*g,m=-d*f+2*d*v-d*g,y=(1+d)*f+(-1.5-2*d)*v+(-.5+d)*g+1,_=(-1-p)*f+(1.5+p)*v+.5*g,x=p*f-p*v;for(let M=0;M!==o;++M)r[M]=m*a[h+M]+y*a[c+M]+_*a[l+M]+x*a[u+M];return r}},Ko=class extends Ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Yo=class extends Ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Jo=class extends Ii{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),v=1-g;for(let f=0;f!==o;++f)r[f]=a[c+f]*v+a[l+f]*g;return r}let d=o*2,p=e-1;for(let g=0;g!==o;++g){let v=a[c+g],f=a[l+g],m=p*d+g*2,y=u[m],_=u[m+1],x=e*d+g*2,M=h[x],w=h[x+1],b=hm(n,t,y,M,s);r[g]=bf(b,v,_,w,f)}return r}};function bf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function cm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function hm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=bf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=cm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var $n=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vs(t,this.TimeBufferType),this.values=vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vs(e.times,Array),values:vs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),aa(e.settings)&&(n.settings={inTangents:vs(e.settings.inTangents,Array),outTangents:vs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Jo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case zs:t=this.InterpolantFactoryMethodDiscrete;break;case Gs:t=this.InterpolantFactoryMethodLinear;break;case Co:t=this.InterpolantFactoryMethodSmooth;break;case Nc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zs;case this.InterpolantFactoryMethodLinear:return Gs;case this.InterpolantFactoryMethodSmooth:return Co;case this.InterpolantFactoryMethodBezier:return Nc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;aa(this.settings)&&(wu(this.settings.inTangents,e),wu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;aa(this.settings)&&(Tu(this.settings.inTangents,e),Tu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ht("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ht("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ht("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ht("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&_0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ht("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Co,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,aa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Tu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=Gs;var es=class extends $n{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=zs;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}};Ta.prototype.ValueTypeName="color";var ts=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}};ts.prototype.ValueTypeName="number";var Zo=class extends Ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)ai.slerpFlat(r,0,a,c-o,a,c,l);return r}},ns=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Zo(this.times,this.values,this.getValueSize(),e)}};ns.prototype.ValueTypeName="quaternion";ns.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends $n{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=zs;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}};ws.prototype.ValueTypeName="vector";var Aa=class{constructor(e="",t=-1,n=[],s=tf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Oi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(um(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push($n.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=om(l);l=Su(l,1,h),c=Su(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new ts(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function dm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ts;case"vector":case"vector2":case"vector3":case"vector4":return ws;case"color":return Ta;case"quaternion":return ns;case"bool":case"boolean":return es;case"string":return is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function um(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=dm(i.type);if(i.times===void 0){let n=[],s=[];lm(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),aa(i.settings)&&(t.settings={inTangents:vs(i.settings.inTangents,Float32Array),outTangents:vs(i.settings.outTangents,Float32Array)}),t}var Ci={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Au(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Au(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Au(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var $o=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xf=new $o,Li=class{constructor(e){this.manager=e!==void 0?e:xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Li.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ji={},zc=class extends Error{constructor(e,t){super(e),this.response=t}},Nr=class extends Li{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ci.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ji[e]!==void 0){Ji[e].push({onLoad:t,onProgress:n,onError:s});return}Ji[e]=[],Ji[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&We("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ji[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,v=0,f=new ReadableStream({start(m){y();function y(){u.read().then(({done:_,value:x})=>{if(_)m.close();else{v+=x.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:p});for(let w=0,b=h.length;w<b;w++){let S=h[w];S.onProgress&&S.onProgress(M)}m.enqueue(x),y()}},_=>{m.error(_)})}}});return new Response(f)}else throw new zc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{Ci.add(`file:${e}`,c);let h=Ji[e];delete Ji[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=Ji[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ji[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var vr=new WeakMap,Qo=class extends Li{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ci.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=vr.get(a);u===void 0&&(u=[],vr.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=Ar("img");function l(){h(),t&&t(this);let u=vr.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}vr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Ci.remove(`image:${e}`);let d=vr.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(u)}vr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ci.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var js=class extends Li{constructor(e){super(e)}load(e,t,n,s){let r=new Sn,a=new Qo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ur=class extends an{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Lc=new Qe,Eu=new K,Ru=new K,Or=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ms,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Eu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Eu),Ru.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ru),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Lc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Lc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Tr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Lc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Eo=new K,Ro=new ai,Ri=new K,ss=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Eo,Ro,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,Ro,Ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Eo,Ro,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,Ro,Ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},xs=new K,Cu=new He,Pu=new He,pn=class extends ss{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xs.x,xs.y).multiplyScalar(-e/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xs.x,xs.y).multiplyScalar(-e/xs.z)}getViewSize(e,t){return this.getViewBounds(e,Cu,Pu),t.subVectors(Pu,Cu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gc=class extends Or{constructor(){super(new pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Vs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ea=class extends Ur{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Gc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Vc=class extends Or{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0}},Ra=class extends Ur{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Vc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ks=class extends ss{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hc=class extends Or{constructor(){super(new Ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ca=class extends Ur{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Hc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var rs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Pa=class extends gn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Dc=new WeakMap,Ia=class extends Li{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&We("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&We("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ci.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Dc.has(a)===!0?(s&&s(Dc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ci.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Dc.set(l,c),Ci.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ci.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var yr=-90,_r=1,kr=class extends an{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(yr,_r,e,t);s.layers=this.layers,this.add(s);let r=new pn(yr,_r,e,t);r.layers=this.layers,this.add(r);let a=new pn(yr,_r,e,t);a.layers=this.layers,this.add(a);let o=new pn(yr,_r,e,t);o.layers=this.layers,this.add(o);let l=new pn(yr,_r,e,t);l.layers=this.layers,this.add(l);let c=new pn(yr,_r,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},el=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Mh="\\[\\]\\.:\\/",fm=new RegExp("["+Mh+"]","g"),Sh="[^"+Mh+"]",pm="[^"+Mh.replace("\\.","")+"]",mm=/((?:WC+[\/:])*)/.source.replace("WC",Sh),gm=/(WCOD+)?/.source.replace("WCOD",pm),bm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sh),xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sh),vm=new RegExp("^"+mm+gm+bm+xm+"$"),ym=["material","materials","bones","map"],Wc=class{constructor(e,t,n){let s=n||qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},qt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fm,"")}static parseTrackName(e){let t=vm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ym.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ht("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=Wc;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bx=new Float32Array(1);var Ch=class Ch{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Ch.prototype.isMatrix2=!0;var qc=Ch;function wh(i,e,t,n){let s=_m(n);switch(t){case ch:return i*e;case Ni:return i*e/s.components*s.byteLength;case ll:return i*e/s.components*s.byteLength;case Ui:return i*e*2/s.components*s.byteLength;case cl:return i*e*2/s.components*s.byteLength;case hh:return i*e*3/s.components*s.byteLength;case On:return i*e*4/s.components*s.byteLength;case hl:return i*e*4/s.components*s.byteLength;case Na:case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Oa:case ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ul:case pl:return Math.max(i,16)*Math.max(e,8)/4;case dl:case fl:return Math.max(i,8)*Math.max(e,8)/2;case ml:case gl:case xl:case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bl:case Ba:case yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Nl:case Ul:case Ol:return Math.ceil(i/4)*Math.ceil(e/4)*16;case kl:case Bl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case za:case zl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _m(i){switch(i){case Qn:case rh:return{byteLength:1,components:1};case Hr:case ah:case Rn:return{byteLength:2,components:1};case al:case ol:return{byteLength:2,components:4};case ei:case rl:case bn:return{byteLength:4,components:1};case oh:case lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function zf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Sm(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let v=u[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tm=`#ifdef USE_ALPHAHASH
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
#endif`,Am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Em=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pm=`#ifdef USE_AOMAP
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
#endif`,Im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lm=`#ifdef USE_BATCHING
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
#endif`,Dm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Um=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Om=`#ifdef USE_IRIDESCENCE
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
#endif`,km=`#ifdef USE_BUMPMAP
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jm=`#define PI 3.141592653589793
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
} // validated`,Km=`vec3 transformedNormal = objectNormal;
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
#endif`,Ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",e1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,t1=`#ifdef USE_ENVMAP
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
#endif`,n1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,i1=`#ifdef USE_ENVMAP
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
#endif`,s1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r1=`#ifdef USE_ENVMAP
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
#endif`,a1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h1=`#ifdef USE_GRADIENTMAP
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
}`,d1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,p1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,m1=`#ifdef USE_ENVMAP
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
#endif`,g1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y1=`PhysicalMaterial material;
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
#endif`,_1=`uniform sampler2D dfgLUT;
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
}`,M1=`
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
#endif`,S1=`#if defined( RE_IndirectDiffuse )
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
#endif`,w1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,T1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,A1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D1=`#if defined( USE_POINTS_UV )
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
#endif`,F1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,N1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,O1=`#if defined( USE_MORPHCOLORS )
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
#endif`,k1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B1=`#ifdef USE_MORPHTARGETS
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
#endif`,z1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,X1=`#ifdef USE_NORMALMAP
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
#endif`,j1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Q1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ig=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lg=`float getShadowMask() {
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
}`,cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,dg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ug=`#ifdef USE_SKINNING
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
#endif`,fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bg=`#ifdef USE_TRANSMISSION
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
#endif`,xg=`#ifdef USE_TRANSMISSION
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wg=`uniform sampler2D t2D;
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform float backgroundBlurriness;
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`#include <common>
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
}`,Pg=`#if DEPTH_PACKING == 3200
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
}`,Ig=`#define DISTANCE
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
}`,Lg=`#define DISTANCE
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`uniform float scale;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Og=`#include <common>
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
}`,kg=`uniform vec3 diffuse;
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
}`,Bg=`#define LAMBERT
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
}`,zg=`#define LAMBERT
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
}`,Gg=`#define MATCAP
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
}`,Vg=`#define MATCAP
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
}`,Hg=`#define NORMAL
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
}`,Wg=`#define NORMAL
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
}`,qg=`#define PHONG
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
}`,Xg=`#define PHONG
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
}`,jg=`#define STANDARD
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
}`,Kg=`#define STANDARD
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
}`,Yg=`#define TOON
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
}`,Jg=`#define TOON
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
}`,Zg=`uniform float size;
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
}`,$g=`uniform vec3 diffuse;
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
}`,Qg=`#include <common>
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
}`,e3=`uniform vec3 color;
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
}`,t3=`uniform float rotation;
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
}`,n3=`uniform vec3 diffuse;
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
}`,wt={alphahash_fragment:wm,alphahash_pars_fragment:Tm,alphamap_fragment:Am,alphamap_pars_fragment:Em,alphatest_fragment:Rm,alphatest_pars_fragment:Cm,aomap_fragment:Pm,aomap_pars_fragment:Im,batching_pars_vertex:Lm,batching_vertex:Dm,begin_vertex:Fm,beginnormal_vertex:Nm,bsdfs:Um,iridescence_fragment:Om,bumpmap_pars_fragment:km,clipping_planes_fragment:Bm,clipping_planes_pars_fragment:zm,clipping_planes_pars_vertex:Gm,clipping_planes_vertex:Vm,color_fragment:Hm,color_pars_fragment:Wm,color_pars_vertex:qm,color_vertex:Xm,common:jm,defaultnormal_vertex:Km,displacementmap_pars_vertex:Ym,displacementmap_vertex:Jm,emissivemap_fragment:Zm,emissivemap_pars_fragment:$m,colorspace_fragment:Qm,colorspace_pars_fragment:e1,envmap_fragment:t1,envmap_common_pars_fragment:n1,envmap_pars_fragment:i1,envmap_pars_vertex:s1,envmap_physical_pars_fragment:m1,envmap_vertex:r1,fog_vertex:a1,fog_pars_vertex:o1,fog_fragment:l1,fog_pars_fragment:c1,gradientmap_pars_fragment:h1,lightmap_pars_fragment:d1,lights_lambert_fragment:u1,lights_lambert_pars_fragment:f1,lights_pars_begin:p1,lights_toon_fragment:g1,lights_toon_pars_fragment:b1,lights_phong_fragment:x1,lights_phong_pars_fragment:v1,lights_physical_fragment:y1,lights_physical_pars_fragment:_1,lights_fragment_begin:M1,lights_fragment_maps:S1,lights_fragment_end:w1,lightprobes_pars_fragment:T1,logdepthbuf_fragment:A1,logdepthbuf_pars_fragment:E1,logdepthbuf_pars_vertex:R1,logdepthbuf_vertex:C1,map_fragment:P1,map_pars_fragment:I1,map_particle_fragment:L1,map_particle_pars_fragment:D1,metalnessmap_fragment:F1,metalnessmap_pars_fragment:N1,morphinstance_vertex:U1,morphcolor_vertex:O1,morphnormal_vertex:k1,morphtarget_pars_vertex:B1,morphtarget_vertex:z1,normal_fragment_begin:G1,normal_fragment_maps:V1,normal_pars_fragment:H1,normal_pars_vertex:W1,normal_vertex:q1,normalmap_pars_fragment:X1,clearcoat_normal_fragment_begin:j1,clearcoat_normal_fragment_maps:K1,clearcoat_pars_fragment:Y1,iridescence_pars_fragment:J1,opaque_fragment:Z1,packing:$1,premultiplied_alpha_fragment:Q1,project_vertex:eg,dithering_fragment:tg,dithering_pars_fragment:ng,roughnessmap_fragment:ig,roughnessmap_pars_fragment:sg,shadowmap_pars_fragment:rg,shadowmap_pars_vertex:ag,shadowmap_vertex:og,shadowmask_pars_fragment:lg,skinbase_vertex:cg,skinning_pars_vertex:hg,skinning_vertex:dg,skinnormal_vertex:ug,specularmap_fragment:fg,specularmap_pars_fragment:pg,tonemapping_fragment:mg,tonemapping_pars_fragment:gg,transmission_fragment:bg,transmission_pars_fragment:xg,uv_pars_fragment:vg,uv_pars_vertex:yg,uv_vertex:_g,worldpos_vertex:Mg,background_vert:Sg,background_frag:wg,backgroundCube_vert:Tg,backgroundCube_frag:Ag,cube_vert:Eg,cube_frag:Rg,depth_vert:Cg,depth_frag:Pg,distance_vert:Ig,distance_frag:Lg,equirect_vert:Dg,equirect_frag:Fg,linedashed_vert:Ng,linedashed_frag:Ug,meshbasic_vert:Og,meshbasic_frag:kg,meshlambert_vert:Bg,meshlambert_frag:zg,meshmatcap_vert:Gg,meshmatcap_frag:Vg,meshnormal_vert:Hg,meshnormal_frag:Wg,meshphong_vert:qg,meshphong_frag:Xg,meshphysical_vert:jg,meshphysical_frag:Kg,meshtoon_vert:Yg,meshtoon_frag:Jg,points_vert:Zg,points_frag:$g,shadow_vert:Qg,shadow_frag:e3,sprite_vert:t3,sprite_frag:n3},Le={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Bi={basic:{uniforms:kn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:kn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:kn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:kn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:kn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ke(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:kn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:kn([Le.points,Le.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:kn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:kn([Le.common,Le.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:kn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:kn([Le.sprite,Le.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distance:{uniforms:kn([Le.common,Le.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distance_vert,fragmentShader:wt.distance_frag},shadow:{uniforms:kn([Le.lights,Le.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};Bi.physical={uniforms:kn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};var Hl={r:0,b:0,g:0},i3=new Qe,Gf=new ut;Gf.set(-1,0,0,0,1,0,0,0,1);function s3(i,e,t,n,s,r){let a=new Ke(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function p(y){let _=y.isScene===!0?y.background:null;if(_&&_.isTexture){let x=y.backgroundBlurriness>0;_=e.get(_,x)}return _}function g(y){let _=!1,x=p(y);x===null?f(a,o):x&&x.isColor&&(f(x,1),_=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,_){let x=p(_);x&&x.isCubeTexture?(c===void 0&&(c=new Vt(new Ss(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:er(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(i3.makeRotationFromEuler(_.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gf),c.material.toneMapped=Tt.getTransfer(x.colorSpace)!==Gt,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Vt(new ui(2,2),new Qt({name:"BackgroundMaterial",uniforms:er(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Tt.getTransfer(x.colorSpace)!==Gt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,_){y.getRGB(Hl,_h(i)),t.buffers.color.setClear(Hl.r,Hl.g,Hl.b,_,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),o=_,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,f(a,o)},render:g,addToRenderList:v,dispose:m}}function r3(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(T,L,k,P,N){let W=!1,H=u(T,P,k,L);r!==H&&(r=H,c(r.object)),W=p(T,P,k,N),W&&g(T,P,k,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,x(T,L,k,P),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function u(T,L,k,P){let N=P.wireframe===!0,W=n[L.id];W===void 0&&(W={},n[L.id]=W);let H=T.isInstancedMesh===!0?T.id:0,se=W[H];se===void 0&&(se={},W[H]=se);let Z=se[k.id];Z===void 0&&(Z={},se[k.id]=Z);let re=Z[N];return re===void 0&&(re=d(l()),Z[N]=re),re}function d(T){let L=[],k=[],P=[];for(let N=0;N<t;N++)L[N]=0,k[N]=0,P[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:P,object:T,attributes:{},index:null}}function p(T,L,k,P){let N=r.attributes,W=L.attributes,H=0,se=k.getAttributes();for(let Z in se)if(se[Z].location>=0){let oe=N[Z],ve=W[Z];if(ve===void 0&&(Z==="instanceMatrix"&&T.instanceMatrix&&(ve=T.instanceMatrix),Z==="instanceColor"&&T.instanceColor&&(ve=T.instanceColor)),oe===void 0||oe.attribute!==ve||ve&&oe.data!==ve.data)return!0;H++}return r.attributesNum!==H||r.index!==P}function g(T,L,k,P){let N={},W=L.attributes,H=0,se=k.getAttributes();for(let Z in se)if(se[Z].location>=0){let oe=W[Z];oe===void 0&&(Z==="instanceMatrix"&&T.instanceMatrix&&(oe=T.instanceMatrix),Z==="instanceColor"&&T.instanceColor&&(oe=T.instanceColor));let ve={};ve.attribute=oe,oe&&oe.data&&(ve.data=oe.data),N[Z]=ve,H++}r.attributes=N,r.attributesNum=H,r.index=P}function v(){let T=r.newAttributes;for(let L=0,k=T.length;L<k;L++)T[L]=0}function f(T){m(T,0)}function m(T,L){let k=r.newAttributes,P=r.enabledAttributes,N=r.attributeDivisors;k[T]=1,P[T]===0&&(i.enableVertexAttribArray(T),P[T]=1),N[T]!==L&&(i.vertexAttribDivisor(T,L),N[T]=L)}function y(){let T=r.newAttributes,L=r.enabledAttributes;for(let k=0,P=L.length;k<P;k++)L[k]!==T[k]&&(i.disableVertexAttribArray(k),L[k]=0)}function _(T,L,k,P,N,W,H){H===!0?i.vertexAttribIPointer(T,L,k,N,W):i.vertexAttribPointer(T,L,k,P,N,W)}function x(T,L,k,P){v();let N=P.attributes,W=k.getAttributes(),H=L.defaultAttributeValues;for(let se in W){let Z=W[se];if(Z.location>=0){let re=N[se];if(re===void 0&&(se==="instanceMatrix"&&T.instanceMatrix&&(re=T.instanceMatrix),se==="instanceColor"&&T.instanceColor&&(re=T.instanceColor)),re!==void 0){let oe=re.normalized,ve=re.itemSize,ue=e.get(re);if(ue===void 0)continue;let ae=ue.buffer,be=ue.type,Ae=ue.bytesPerElement,Ie=be===i.INT||be===i.UNSIGNED_INT||re.gpuType===rl;if(re.isInterleavedBufferAttribute){let Te=re.data,Ge=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,De=re.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let Fe=0;Fe<Z.locationSize;Fe++)m(Z.location+Fe,Te.meshPerAttribute);T.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let Fe=0;Fe<Z.locationSize;Fe++)f(Z.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let Fe=0;Fe<Z.locationSize;Fe++)_(Z.location+Fe,ve/Z.locationSize,be,oe,Ge*Ae,(De+ve/Z.locationSize*Fe)*Ae,Ie)}else{if(re.isInstancedBufferAttribute){for(let Te=0;Te<Z.locationSize;Te++)m(Z.location+Te,re.meshPerAttribute);T.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Te=0;Te<Z.locationSize;Te++)f(Z.location+Te);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let Te=0;Te<Z.locationSize;Te++)_(Z.location+Te,ve/Z.locationSize,be,oe,ve*Ae,ve/Z.locationSize*Te*Ae,Ie)}}else if(H!==void 0){let oe=H[se];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(Z.location,oe);break;case 3:i.vertexAttrib3fv(Z.location,oe);break;case 4:i.vertexAttrib4fv(Z.location,oe);break;default:i.vertexAttrib1fv(Z.location,oe)}}}}y()}function M(){F();for(let T in n){let L=n[T];for(let k in L){let P=L[k];for(let N in P){let W=P[N];for(let H in W)h(W[H].object),delete W[H];delete P[N]}}delete n[T]}}function w(T){if(n[T.id]===void 0)return;let L=n[T.id];for(let k in L){let P=L[k];for(let N in P){let W=P[N];for(let H in W)h(W[H].object),delete W[H];delete P[N]}}delete n[T.id]}function b(T){for(let L in n){let k=n[L];for(let P in k){let N=k[P];if(N[T.id]===void 0)continue;let W=N[T.id];for(let H in W)h(W[H].object),delete W[H];delete N[T.id]}}}function S(T){for(let L in n){let k=n[L],P=T.isInstancedMesh===!0?T.id:0,N=k[P];if(N!==void 0){for(let W in N){let H=N[W];for(let se in H)h(H[se].object),delete H[se];delete N[W]}delete k[P],Object.keys(k).length===0&&delete n[L]}}}function F(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:I,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:f,disableUnusedAttributes:y}}function a3(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function o3(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==On&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let S=b===Rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Qn&&b!==bn&&!S&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(We("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,maxSamples:M,samples:w}}function l3(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Mi,o=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,v=u.clipIntersection,f=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!f)r?h(null):c();else{let y=r?0:n,_=y*4,x=m.clippingState||null;l.value=x,x=h(g,d,_,p);for(let M=0;M!==_;++M)x[M]=t[M];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let v=u!==null?u.length:0,f=null;if(v!==0){if(f=l.value,g!==!0||f===null){let m=p+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(f===null||f.length<m)&&(f=new Float32Array(m));for(let _=0,x=p;_!==v;++_,x+=4)a.copy(u[_]).applyMatrix4(y,o),a.normal.toArray(f,x),f[x+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,f}}var qa=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new _a(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ss(5,5,5),r=new Qt({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qn,blending:Ys});r.uniforms.tEquirect.value=t;let a=new Vt(s,r),o=t.minFilter;return t.minFilter===wn&&(t.minFilter=jt),new kr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},vf=256,c3=3,h3=20,Vf=256,Hf=16,d3=3,u3=new K,f3=new Ke,ql=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new kr(1,10,null),this._boxMesh=new Vt(new Ss(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=u3}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(f3));let f=new kr(n,s,h);return f.position.copy(o),f.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_f(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(vf,xh(e))}_fromTexture(e,t){e.mapping===Zs||e.mapping===Gr?this._setSize(e.image.length===0?vf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=yf(e,!1,!1),n=Math.log2(e)-c3;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Zs||e.mapping===Gr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_f()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=p3(),this._integrationMaterial=m3());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Hf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-d3)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Vf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=g3());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function yf(i,e,t){return new qa(i,{minFilter:wn,generateMipmaps:e,type:Rn,colorSpace:Gn,depthBuffer:t})}function Xa(i,e,t){return new Qt({name:i,uniforms:e,vertexShader:wt.cube_vert,fragmentShader:t,side:qn,blending:Ys,depthTest:!1,depthWrite:!1})}function p3(){return Xa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vf}u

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
	`)}function m3(){return Xa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hf}},`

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
	`)}function g3(){return Xa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${h3}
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
	`)}function _f(){return Xa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Mf(){return Xa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function b3(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===nl||p===il)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let v=new qa(g.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,g=p===nl||p===il,v=p===Zs||p===Gr;if(g||v){let f=t.get(d),m=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new ql(i)),f=g?n.fromEquirectangular(d,f):n.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),f.texture;if(f!==void 0)return f.texture;{let y=d.image;return g&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new ql(i)),f=g?n.fromEquirectangular(d):n.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),d.addEventListener("dispose",h),f.texture):null}}}return d}function o(d,p){return p===nl?d.mapping=Zs:p===il&&(d.mapping=Gr),d}function l(d){let p=0,g=6;for(let v=0;v<g;v++)d[v]!==void 0&&p++;return p===g}function c(d){let p=d.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function x3(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Bs("WebGLRenderer: "+n+" extension not supported."),s}}}function v3(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let f in g.attributes)e.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(g){let v=g.attributes;for(let f in v)e.update(v[f],i.ARRAY_BUFFER)}function u(g){let v=g.index,f=g.attributes.position,m=0;if(f===void 0)return;let y=v!==null?v.array.length:f.array.length/3-1,_=f.count>=65535?pa:fa,x=new _(Math.ceil(y/3)*6,1),M=x.array;if(v!==null){let b=v.array;m=v.version;for(let S=0,F=0;S<y;S+=3){let I=b[S+0],T=b[S+1],L=b[S+2];M[F++]=I,M[F++]=T,M[F++]=T,M[F++]=L,M[F++]=L,M[F++]=I}}else{m=f.version;for(let b=0,S=0;b<y;b+=3){let F=b+0,I=b+1,T=b+2;M[S++]=F,M[S++]=I,M[S++]=I,M[S++]=T,M[S++]=T,M[S++]=F}}x.version=m;let w=r.get(g);w&&e.remove(w),r.set(g,x)}function d(g){let v=r.get(g);if(v){let f=g.index;f!==null&&v.version<f.version&&u(g)}else u(g);return r.get(g)}function p(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function y3(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*a,p),t.update(d,n,p))}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let v=0;for(let f=0;f<p;f++)v+=d[f];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function _3(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ht("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function M3(i,e,t){let n=new WeakMap,s=new Ut;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let F=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",F)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let x=o.attributes.position.count*_,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*M*4*u),b=new da(w,x,M,u);b.type=bn,b.needsUpdate=!0;let S=_*4;for(let I=0;I<u;I++){let T=f[I],L=m[I],k=y[I],P=x*M*4*I;for(let N=0;N<T.count;N++){let W=N*S;p===!0&&(s.fromBufferAttribute(T,N),w[P+W+0]=s.x,w[P+W+1]=s.y,w[P+W+2]=s.z,w[P+W+3]=0),g===!0&&(s.fromBufferAttribute(L,N),w[P+W+4]=s.x,w[P+W+5]=s.y,w[P+W+6]=s.z,w[P+W+7]=0),v===!0&&(s.fromBufferAttribute(k,N),w[P+W+8]=s.x,w[P+W+9]=s.y,w[P+W+10]=s.z,w[P+W+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:b,size:new He(x,M)},n.set(o,d),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function S3(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var w3={[$c]:"LINEAR_TONE_MAPPING",[Qc]:"REINHARD_TONE_MAPPING",[eh]:"CINEON_TONE_MAPPING",[th]:"ACES_FILMIC_TONE_MAPPING",[Fa]:"AGX_TONE_MAPPING",[ih]:"NEUTRAL_TONE_MAPPING",[nh]:"CUSTOM_TONE_MAPPING"};function T3(i,e,t,n,s,r){let a=new mn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new gn;h.setAttribute("position",new rn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new rn([0,2,0,0,2,0],2));let u=new Wo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Vt(h,u),p=new Ks(-1,1,1,-1,0,1),g=null,v=null,f=!1,m,y=null,_=[],x=!1;this.setSize=function(M,w){a.setSize(M,w),o!==null&&o.setSize(M,w),l!==null&&l.setSize(M,w);for(let b=0;b<_.length;b++){let S=_[b];S.setSize&&S.setSize(M,w)}},this.setEffects=function(M){_=M,x=_.length>0&&_[0].isRenderPass===!0;let w=a.width,b=a.height;_.length>0&&o===null&&(o=new mn(w,b,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),l=new mn(w,b,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&_.some(F=>F.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new di(w,b),r===!0&&(c.format=as,c.type=Qs)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let F=0;F<_.length;F++){let I=_[F];I.setSize&&I.setSize(w,b),S&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(M,w){if(f||M.toneMapping===Fi&&_.length===0)return!1;if(y=w,w!==null){let b=w.width,S=w.height;(a.width!==b||a.height!==S)&&this.setSize(b,S)}return x===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=Fi,!0},this.hasRenderPass=function(){return x},this.end=function(M,w){M.toneMapping=m,f=!0;let b=a,S=o;for(let F=0;F<_.length;F++){let I=_[F];I.enabled!==!1&&(I.render(M,S,b,w),I.needsSwap!==!1&&(b=S,S=S===o?l:o))}if(g!==M.outputColorSpace||v!==M.toneMapping){g=M.outputColorSpace,v=M.toneMapping,u.defines={},Tt.getTransfer(g)===Gt&&(u.defines.SRGB_TRANSFER="");let F=w3[v];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(y),M.render(d,p),y=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Wf=new Sn,qf=new di(1,1),Xf=new Ma(1),jf=new da,Kf=new zo,Yf=new _a,Sf=[],wf=[],Tf=new Float32Array(16),Af=new Float32Array(9),Ef=new Float32Array(4);function Xr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Sf[s];if(r===void 0&&(r=new Float32Array(s),Sf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function xn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function vn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function jl(i,e){let t=wf[e];t===void 0&&(t=new Int32Array(e),wf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function A3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function E3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2fv(this.addr,e),vn(t,e)}}function R3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;i.uniform3fv(this.addr,e),vn(t,e)}}function C3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4fv(this.addr,e),vn(t,e)}}function P3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(xn(t,n))return;Ef.set(n),i.uniformMatrix2fv(this.addr,!1,Ef),vn(t,n)}}function I3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(xn(t,n))return;Af.set(n),i.uniformMatrix3fv(this.addr,!1,Af),vn(t,n)}}function L3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(xn(t,n))return;Tf.set(n),i.uniformMatrix4fv(this.addr,!1,Tf),vn(t,n)}}function D3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function F3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2iv(this.addr,e),vn(t,e)}}function N3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3iv(this.addr,e),vn(t,e)}}function U3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4iv(this.addr,e),vn(t,e)}}function O3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function k3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2uiv(this.addr,e),vn(t,e)}}function B3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3uiv(this.addr,e),vn(t,e)}}function z3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4uiv(this.addr,e),vn(t,e)}}function Kl(i){return i.version===0&&(i.compareFunction=ph,i.needsUpdate=!0),i}function G3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Kl(qf):r=Wf,t.setTexture2D(e||r,s)}function V3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Kf,s)}function H3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Kl(Xf):r=Yf,t.setTextureCube(e||r,s)}function W3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||jf,s)}function q3(i){switch(i){case 5126:return A3;case 35664:return E3;case 35665:return R3;case 35666:return C3;case 35674:return P3;case 35675:return I3;case 35676:return L3;case 5124:case 35670:return D3;case 35667:case 35671:return F3;case 35668:case 35672:return N3;case 35669:case 35673:return U3;case 5125:return O3;case 36294:return k3;case 36295:return B3;case 36296:return z3;case 35678:case 36198:case 36298:case 36306:case 35682:return G3;case 35679:case 36299:case 36307:return V3;case 35680:case 36300:case 36308:case 36293:return H3;case 36289:case 36303:case 36311:case 36292:return W3}}function X3(i,e){i.uniform1fv(this.addr,e)}function j3(i,e){let t=Xr(e,this.size,2);i.uniform2fv(this.addr,t)}function K3(i,e){let t=Xr(e,this.size,3);i.uniform3fv(this.addr,t)}function Y3(i,e){let t=Xr(e,this.size,4);i.uniform4fv(this.addr,t)}function J3(i,e){let t=Xr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Z3(i,e){let t=Xr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $3(i,e){let t=Xr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Q3(i,e){i.uniform1iv(this.addr,e)}function e2(i,e){i.uniform2iv(this.addr,e)}function t2(i,e){i.uniform3iv(this.addr,e)}function n2(i,e){i.uniform4iv(this.addr,e)}function i2(i,e){i.uniform1uiv(this.addr,e)}function s2(i,e){i.uniform2uiv(this.addr,e)}function r2(i,e){i.uniform3uiv(this.addr,e)}function a2(i,e){i.uniform4uiv(this.addr,e)}function o2(i,e,t){let n=this.cache,s=e.length,r=jl(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Kl(qf):a=Wf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function l2(i,e,t){let n=this.cache,s=e.length,r=jl(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Kf,r[a])}function c2(i,e,t){let n=this.cache,s=e.length,r=jl(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Kl(Xf):a=Yf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function h2(i,e,t){let n=this.cache,s=e.length,r=jl(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||jf,r[a])}function d2(i){switch(i){case 5126:return X3;case 35664:return j3;case 35665:return K3;case 35666:return Y3;case 35674:return J3;case 35675:return Z3;case 35676:return $3;case 5124:case 35670:return Q3;case 35667:case 35671:return e2;case 35668:case 35672:return t2;case 35669:case 35673:return n2;case 5125:return i2;case 36294:return s2;case 36295:return r2;case 36296:return a2;case 35678:case 36198:case 36298:case 36306:case 35682:return o2;case 35679:case 36299:case 36307:return l2;case 35680:case 36300:case 36308:case 36293:return c2;case 36289:case 36303:case 36311:case 36292:return h2}}var Lh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=q3(t.type)}},Dh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=d2(t.type)}},Fh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Ph=/(\w+)(\])?(\[|\.)?/g;function Rf(i,e){i.seq.push(e),i.map[e.id]=e}function u2(i,e,t){let n=i.name,s=n.length;for(Ph.lastIndex=0;;){let r=Ph.exec(n),a=Ph.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Rf(t,c===void 0?new Lh(o,i,e):new Dh(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Fh(o),Rf(t,u)),t=u}}}var qr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);u2(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Cf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var f2=37297,p2=0;function m2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Pf=new ut;function g2(i){Tt._getMatrix(Pf,Tt.workingColorSpace,i);let e=`mat3( ${Pf.elements.map(t=>t.toFixed(4))} )`;switch(Tt.getTransfer(i)){case ca:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function If(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+m2(i.getShaderSource(e),o)}else return r}function b2(i,e){let t=g2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var x2={[$c]:"Linear",[Qc]:"Reinhard",[eh]:"Cineon",[th]:"ACESFilmic",[Fa]:"AgX",[ih]:"Neutral",[nh]:"Custom"};function v2(i,e){let t=x2[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Wl=new K;function y2(){Tt.getLuminanceCoefficients(Wl);let i=Wl.x.toFixed(4),e=Wl.y.toFixed(4),t=Wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function M2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function S2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Wa(i){return i!==""}function Lf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Df(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var w2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nh(i){return i.replace(w2,T2)}function T2(i,e){let t=wt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Nh(t)}var A2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ff(i){return i.replace(A2,E2)}function E2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var R2={[La]:"SHADOWMAP_TYPE_PCF",[Br]:"SHADOWMAP_TYPE_VSM"};function C2(i){return R2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var P2={[Gr]:"ENVMAP_MODE_REFRACTION"};function I2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":P2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var L2={[Zc]:"ENVMAP_BLENDING_MULTIPLY",[$u]:"ENVMAP_BLENDING_MIX",[Qu]:"ENVMAP_BLENDING_ADD"};function D2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":L2[i.combine]||"ENVMAP_BLENDING_NONE"}function F2(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=C2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=I2(t),u=D2(t),d=_2(t),p=M2(r),g=s.createProgram(),v,f,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Wa).join(`
`),v.length>0&&(v+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Wa).join(`
`),f.length>0&&(f+=`
`)):(v=[Nf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),f=[Nf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?wt.tonemapping_pars_fragment:"",t.toneMapping!==Fi?v2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,b2("linearToOutputTexel",t.outputColorSpace),y2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wa).join(`
`)),a=Nh(a),a=Lf(a,t),a=Df(a,t),o=Nh(o),o=Lf(o,t),o=Df(o,t),a=Ff(a),o=Ff(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,f=["#define varying in",t.glslVersion===Va?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Va?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=m+v+a,_=m+f+o,x=Cf(s,s.VERTEX_SHADER,y),M=Cf(s,s.FRAGMENT_SHADER,_);s.attachShader(g,x),s.attachShader(g,M),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(I){if(i.debug.checkShaderErrors){let T=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(x)||"",k=s.getShaderInfoLog(M)||"",P=T.trim(),N=L.trim(),W=k.trim(),H=!0,se=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,x,M);else{let Z=If(s,x,"vertex"),re=If(s,M,"fragment");ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+P+`
`+Z+`
`+re)}else P!==""?We("WebGLProgram: Program Info Log:",P):(N===""||W==="")&&(se=!1);se&&(I.diagnostics={runnable:H,programLog:P,vertexShader:{log:N,prefix:v},fragmentShader:{log:W,prefix:f}})}s.deleteShader(x),s.deleteShader(M),b=new qr(s,g),S=S2(s,g)}let b;this.getUniforms=function(){return b===void 0&&w(this),b};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(g,f2)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=p2++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=M,this}var N2=0,Uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Oh(e),t.set(e,n)),n}},Oh=class{constructor(e){this.id=N2++,this.code=e,this.usedTimes=0}};function U2(i){return i===Ui||i===Ba||i===za}function O2(i,e,t,n,s,r){let a=new ua,o=new Uh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,S,F,I,T,L){let k=I.fog,P=T.geometry,N=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?I.environment:null,W=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,H=e.get(b.envMap||N,W),se=d[b.type],Z=n.precision;b.precision!==null&&(Z=n.getMaxPrecision(b.precision),Z!==b.precision&&We("WebGLProgram.getParameters:",b.precision,"not supported, using",Z,"instead."));let re=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,oe=re!==void 0?re.length:0,ve=0;P.morphAttributes.position!==void 0&&(ve=1),P.morphAttributes.normal!==void 0&&(ve=2),P.morphAttributes.color!==void 0&&(ve=3);let ue,ae,be,Ae;if(se){let J=Bi[se];ue=J.vertexShader,ae=J.fragmentShader}else{ue=b.vertexShader,ae=b.fragmentShader;let J=o.getVertexShaderStage(b),ge=o.getFragmentShaderStage(b);o.update(b,J,ge),be=J.id,Ae=ge.id}let Ie=i.getRenderTarget(),Te=i.state.buffers.depth.getReversed(),Ge=T.isInstancedMesh===!0,De=T.isBatchedMesh===!0,Fe=!!b.map,tt=!!b.matcap,ft=!!H,Ue=ft&&H.isPMREMTexture===!0,Et=!!b.aoMap,st=!!b.lightMap,rt=!!b.bumpMap&&b.wireframe===!1,bt=!!b.normalMap,en=!!b.displacementMap,Yt=!!b.emissiveMap,Wt=!!b.metalnessMap,zt=!!b.roughnessMap,$t=b.anisotropy>0,X=b.clearcoat>0,fn=b.diffuseRoughness>0,Ft=b.dispersion>0,It=b.retroreflectivity>0,Me=b.iridescence>0,Dt=b.sheen>0,qe=b.transmission>0,Ve=$t&&!!b.anisotropyMap,D=X&&!!b.clearcoatMap,R=X&&!!b.clearcoatNormalMap,ne=X&&!!b.clearcoatRoughnessMap,me=fn&&!!b.diffuseRoughnessMap,de=Me&&!!b.iridescenceMap,B=Me&&!!b.iridescenceThicknessMap,j=Dt&&!!b.sheenColorMap,G=Dt&&!!b.sheenRoughnessMap,C=!!b.specularMap,z=!!b.specularColorMap,E=!!b.specularIntensityMap,U=qe&&!!b.transmissionMap,O=qe&&!!b.thicknessMap,q=!!b.gradientMap,Q=!!b.alphaMap,ee=b.alphaTest>0,he=!!b.alphaHash,pe=!!b.extensions,ie=Fi;b.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(ie=i.toneMapping);let ce=Ue?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,le={shaderID:se,shaderType:b.type,shaderName:b.name,vertexShader:ue,fragmentShader:ae,defines:b.defines,customVertexShaderID:be,customFragmentShaderID:Ae,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:Z,batching:De,batchingColor:De&&T._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&T.instanceColor!==null,instancingMorph:Ge&&T.morphTexture!==null,outputColorSpace:Ie===null?i.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:Tt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Fe,matcap:tt,envMap:ft,envMapMode:ft&&H.mapping,envMapPMREM:Ue,envMapMaxLod:Ue?ce.length-1:null,envMapSize:Ue?ce[0].width:null,aoMap:Et,lightMap:st,bumpMap:rt,normalMap:bt,displacementMap:en,emissiveMap:Yt,normalMapObjectSpace:bt&&b.normalMapType===sf,normalMapTangentSpace:bt&&b.normalMapType===Gl,packedNormalMap:bt&&b.normalMapType===Gl&&U2(b.normalMap.format),metalnessMap:Wt,roughnessMap:zt,anisotropy:$t,anisotropyMap:Ve,clearcoat:X,clearcoatMap:D,clearcoatNormalMap:R,clearcoatRoughnessMap:ne,diffuseRoughness:fn,diffuseRoughnessMap:me,dispersion:Ft,retroreflection:It,iridescence:Me,iridescenceMap:de,iridescenceThicknessMap:B,sheen:Dt,sheenColorMap:j,sheenRoughnessMap:G,specularMap:C,specularColorMap:z,specularIntensityMap:E,transmission:qe,transmissionMap:U,thicknessMap:O,gradientMap:q,opaque:b.transparent===!1&&b.blending===zr&&b.alphaToCoverage===!1,alphaMap:Q,alphaTest:ee,alphaHash:he,combine:b.combine,mapUv:Fe&&p(b.map.channel),aoMapUv:Et&&p(b.aoMap.channel),lightMapUv:st&&p(b.lightMap.channel),bumpMapUv:rt&&p(b.bumpMap.channel),normalMapUv:bt&&p(b.normalMap.channel),displacementMapUv:en&&p(b.displacementMap.channel),emissiveMapUv:Yt&&p(b.emissiveMap.channel),metalnessMapUv:Wt&&p(b.metalnessMap.channel),roughnessMapUv:zt&&p(b.roughnessMap.channel),anisotropyMapUv:Ve&&p(b.anisotropyMap.channel),clearcoatMapUv:D&&p(b.clearcoatMap.channel),clearcoatNormalMapUv:R&&p(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&p(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&p(b.diffuseRoughnessMap.channel),iridescenceMapUv:de&&p(b.iridescenceMap.channel),iridescenceThicknessMapUv:B&&p(b.iridescenceThicknessMap.channel),sheenColorMapUv:j&&p(b.sheenColorMap.channel),sheenRoughnessMapUv:G&&p(b.sheenRoughnessMap.channel),specularMapUv:C&&p(b.specularMap.channel),specularColorMapUv:z&&p(b.specularColorMap.channel),specularIntensityMapUv:E&&p(b.specularIntensityMap.channel),transmissionMapUv:U&&p(b.transmissionMap.channel),thicknessMapUv:O&&p(b.thicknessMap.channel),alphaMapUv:Q&&p(b.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(bt||$t),vertexNormals:!!P.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!P.attributes.uv&&(Fe||Q),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||P.attributes.normal===void 0&&bt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Te,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:ve,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:L.filter(J=>J.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Fe&&b.map.isVideoTexture===!0&&Tt.getTransfer(b.map.colorSpace)===Gt,decodeVideoTextureEmissive:Yt&&b.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(b.emissiveMap.colorSpace)===Gt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Un,flipSided:b.side===qn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:pe&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&b.extensions.multiDraw===!0||De)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return le.vertexUv1s=l.has(1),le.vertexUv2s=l.has(2),le.vertexUv3s=l.has(3),l.clear(),le}function v(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let F in b.defines)S.push(F),S.push(b.defines[F]);return b.isRawShaderMaterial===!1&&(f(S,b),m(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function f(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapPMREM),b.push(S.envMapMaxLod),b.push(S.envMapSize),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.diffuseRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.numSunLights),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numSunLightShadows),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.numLightProbeGrids),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function m(b,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function y(b){let S=d[b.type],F;if(S){let I=Bi[S];F=gf.clone(I.uniforms)}else F=b.uniforms;return F}function _(b,S){let F=h.get(S);return F!==void 0?++F.usedTimes:(F=new F2(i,S,b,s),c.push(F),h.set(S,F)),F}function x(b){if(--b.usedTimes===0){let S=c.indexOf(b);c[S]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function M(b){o.remove(b)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:y,acquireProgram:_,releaseProgram:x,releaseShaderCache:M,programs:c,dispose:w}}function k2(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function B2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Uf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Of(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,g,v,f,m){let y=i[e];return y===void 0?(y={id:d.id,object:d,geometry:p,material:g,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:f,group:m},i[e]=y):(y.id=d.id,y.object=d,y.geometry=p,y.material=g,y.materialVariant=a(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=f,y.group=m),e++,y}function l(d,p,g,v,f,m,y){y.reversedDepth===!0&&(f=-f);let _=o(d,p,g,v,f,m);g.transmission>0?n.push(_):g.transparent===!0?s.push(_):t.push(_)}function c(d,p,g,v,f,m){let y=o(d,p,g,v,f,m);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function h(d,p){t.length>1&&t.sort(d||B2),n.length>1&&n.sort(p||Uf),s.length>1&&s.sort(p||Uf)}function u(){for(let d=e,p=i.length;d<p;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function z2(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Of,i.set(n,[a])):s>=r.length?(a=new Of,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function G2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new K,color:new Ke};break;case"SpotLight":t={position:new K,direction:new K,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new K,halfWidth:new K,halfHeight:new K};break}return i[e.id]=t,t}}}function V2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var H2=0;function W2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function q2(i){let e=new G2,t=V2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new K);let s=new K,r=new Qe,a=new Qe;function o(c){let h=0,u=0,d=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let p=0,g=0,v=0,f=0,m=0,y=0,_=0,x=0,M=0,w=0,b=0,S=0,F=0,I=0;c.sort(W2);for(let L=0,k=c.length;L<k;L++){let P=c[L],N=P.color,W=P.intensity,H=P.distance,se=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ui?se=P.shadow.map.texture:se=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=N.r*W,u+=N.g*W,d+=N.b*W;else if(P.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(P.sh.coefficients[Z],W);I++}else if(P.isSunLight){let Z=e.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let re=P.shadow,oe=t.get(P);oe.shadowIntensity=re.intensity,oe.shadowBias=re.bias,oe.shadowNormalBias=re.normalBias,oe.shadowRadius=re.radius,oe.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),n.sunShadow[g]=oe,n.sunShadowMap[g]=se;let ve=re.getViewportCount();for(let ue=0;ue<ve;ue++)n.sunShadowMatrix[v+ue]=re.getMatrix(ue),n.sunShadowCascade[v+ue]=re._cascadeData[ue];v+=ve,g++}n.sun[p]=Z,p++}else if(P.isDirectionalLight){let Z=e.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let re=P.shadow,oe=t.get(P);oe.shadowIntensity=re.intensity,oe.shadowBias=re.bias,oe.shadowNormalBias=re.normalBias,oe.shadowRadius=re.radius,oe.shadowMapSize=re.mapSize,n.directionalShadow[f]=oe,n.directionalShadowMap[f]=se,n.directionalShadowMatrix[f]=P.shadow.matrix,M++}n.directional[f]=Z,f++}else if(P.isSpotLight){let Z=e.get(P);Z.position.setFromMatrixPosition(P.matrixWorld),Z.color.copy(N).multiplyScalar(W),Z.distance=H,Z.coneCos=Math.cos(P.angle),Z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Z.decay=P.decay,n.spot[y]=Z;let re=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,re.updateMatrices(P),P.castShadow&&F++),n.spotLightMatrix[y]=re.matrix,P.castShadow){let oe=t.get(P);oe.shadowIntensity=re.intensity,oe.shadowBias=re.bias,oe.shadowNormalBias=re.normalBias,oe.shadowRadius=re.radius,oe.shadowMapSize=re.mapSize,n.spotShadow[y]=oe,n.spotShadowMap[y]=se,b++}y++}else if(P.isRectAreaLight){let Z=e.get(P);Z.color.copy(N).multiplyScalar(W),Z.halfWidth.set(P.width*.5,0,0),Z.halfHeight.set(0,P.height*.5,0),n.rectArea[_]=Z,_++}else if(P.isPointLight){let Z=e.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),Z.distance=P.distance,Z.decay=P.decay,P.castShadow){let re=P.shadow,oe=t.get(P);oe.shadowIntensity=re.intensity,oe.shadowBias=re.bias,oe.shadowNormalBias=re.normalBias,oe.shadowRadius=re.radius,oe.shadowMapSize=re.mapSize,oe.shadowCameraNear=re.camera.near,oe.shadowCameraFar=re.camera.far,n.pointShadow[m]=oe,n.pointShadowMap[m]=se,n.pointShadowMatrix[m]=P.shadow.matrix,w++}n.point[m]=Z,m++}else if(P.isHemisphereLight){let Z=e.get(P);Z.skyColor.copy(P.color).multiplyScalar(W),Z.groundColor.copy(P.groundColor).multiplyScalar(W),n.hemi[x]=Z,x++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let T=n.hash;(T.sunLength!==p||T.directionalLength!==f||T.pointLength!==m||T.spotLength!==y||T.rectAreaLength!==_||T.hemiLength!==x||T.numSunShadows!==g||T.numDirectionalShadows!==M||T.numPointShadows!==w||T.numSpotShadows!==b||T.numSpotMaps!==S||T.numLightProbes!==I)&&(n.sun.length=p,n.directional.length=f,n.spot.length=y,n.rectArea.length=_,n.point.length=m,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+S-F,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=I,T.sunLength=p,T.directionalLength=f,T.pointLength=m,T.spotLength=y,T.rectAreaLength=_,T.hemiLength=x,T.numSunShadows=g,T.numDirectionalShadows=M,T.numPointShadows=w,T.numSpotShadows=b,T.numSpotMaps=S,T.numLightProbes=I,n.version=H2++)}function l(c,h){let u=0,d=0,p=0,g=0,v=0,f=0,m=h.matrixWorldInverse;for(let y=0,_=c.length;y<_;y++){let x=c[y];if(x.isSunLight){let M=n.sun[u];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(m),u++}else if(x.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(x.isSpotLight){let M=n.spot[g];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),g++}else if(x.isRectAreaLight){let M=n.rectArea[v];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),v++}else if(x.isPointLight){let M=n.point[p];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),p++}else if(x.isHemisphereLight){let M=n.hemi[f];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:n}}function kf(i){let e=new q2(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function X2(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new kf(i),e.set(s,[o])):r>=a.length?(o=new kf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var j2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K2=`uniform sampler2D shadow_pass;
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
}`,Y2=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],J2=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Bf=new Qe,Ha=new K,Ih=new K;function Z2(i,e,t){let n=new Ms,s=new He,r=new He,a=new Ut,o=new qo,l=new Xo,c={},h=t.maxTextureSize,u={[Di]:qn,[qn]:Di,[Un]:Un},d=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:j2,fragmentShader:K2}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new gn;g.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Vt(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=La;let m=this.type;this.render=function(w,b,S){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;this.type===Du&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=La);let F=i.getRenderTarget(),I=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ys),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let k=m!==this.type;k&&b.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(N=>N.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,N=w.length;P<N;P++){let W=w[P],H=W.shadow;if(H===void 0){We("WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let se=H.getFrameExtents();s.multiply(se),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,H.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Z,H.map===null||k===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Br){if(W.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new mn(s.x,s.y,{format:Ui,type:Rn,minFilter:jt,magFilter:jt,generateMipmaps:!1}),H.map.texture.name=W.name+".shadowMap",H.map.depthTexture=new di(s.x,s.y,bn),H.map.depthTexture.name=W.name+".shadowMapDepth",H.map.depthTexture.format=$i,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Xt,H.map.depthTexture.magFilter=Xt}else W.isPointLight?(H.map=new qa(s.x),H.map.depthTexture=new Ma(s.x,ei)):(H.map=new mn(s.x,s.y),H.map.depthTexture=new di(s.x,s.y,ei)),H.map.depthTexture.name=W.name+".shadowMap",H.map.depthTexture.format=$i,this.type===La?(H.map.depthTexture.compareFunction=Z?fh:uh,H.map.depthTexture.minFilter=jt,H.map.depthTexture.magFilter=jt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Xt,H.map.depthTexture.magFilter=Xt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let re=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();W.isPointLight!==!0&&H.updateMatrices(W,S);let oe=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let ve=0;ve<re;ve++){let ue=H.getCamera(ve);if(W.isPointLight){let ae=H.camera,be=H.matrix,Ae=W.distance||ae.far;Ae!==ae.far&&(ae.far=Ae,ae.updateProjectionMatrix()),Ha.setFromMatrixPosition(W.matrixWorld),ae.position.copy(Ha),Ih.copy(ae.position),Ih.add(Y2[ve]),ae.up.copy(J2[ve]),ae.lookAt(Ih),ae.updateMatrixWorld(),be.makeTranslation(-Ha.x,-Ha.y,-Ha.z),Bf.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Bf,ae.coordinateSystem,ae.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,ve),i.clear();else{ve===0&&(i.setRenderTarget(H.map),i.clear());let ae=H.getViewport(ve);a.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),L.viewport(a)}n=H.getFrustum(ve),x(b,S,ue,W,oe,this.type)}H.isPointLightShadow!==!0&&this.type===Br&&y(H,S),H.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(F,I,T)};function y(w,b){let S=e.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new mn(s.x,s.y,{format:Ui,type:Rn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(b,null,S,d,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(b,null,S,p,v,null)}function _(w,b,S,F){let I=null,T=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)I=T;else if(I=S.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let L=I.uuid,k=b.uuid,P=c[L];P===void 0&&(P={},c[L]=P);let N=P[k];N===void 0&&(N=I.clone(),P[k]=N,b.addEventListener("dispose",M)),I=N}if(I.visible=b.visible,I.wireframe=b.wireframe,F===Br?I.side=b.shadowSide!==null?b.shadowSide:b.side:I.side=b.shadowSide!==null?b.shadowSide:u[b.side],I.alphaMap=b.alphaMap,I.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,I.map=b.map,I.clipShadows=b.clipShadows,I.clippingPlanes=b.clippingPlanes,I.clipIntersection=b.clipIntersection,I.displacementMap=b.displacementMap,I.displacementScale=b.displacementScale,I.displacementBias=b.displacementBias,I.wireframeLinewidth=b.wireframeLinewidth,I.linewidth=b.linewidth,S.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let L=i.properties.get(I);L.light=S}return I}function x(w,b,S,F,I,T){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&T===Br)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let P=e.update(w),N=w.material;if(Array.isArray(N)){let W=P.groups;for(let H=0,se=W.length;H<se;H++){let Z=W[H],re=N[Z.materialIndex];if(re&&re.visible){let oe=_(w,re,F,T);w.onBeforeShadow(i,w,b,S,P,oe,Z),i.renderBufferDirect(S,null,P,oe,w,Z),w.onAfterShadow(i,w,b,S,P,oe,Z)}}}else if(N.visible){let W=_(w,N,F,T);w.onBeforeShadow(i,w,b,S,P,W,null),i.renderBufferDirect(S,null,P,W,w,null),w.onAfterShadow(i,w,b,S,P,W,null)}}let k=w.children;for(let P=0,N=k.length;P<N;P++)x(k[P],b,S,F,I,T)}function M(w){w.target.removeEventListener("dispose",M);for(let S in c){let F=c[S],I=w.target.uuid;I in F&&(F[I].dispose(),delete F[I])}}}function $2(i,e){function t(){let E=!1,U=new Ut,O=null,q=new Ut(0,0,0,0);return{setMask:function(Q){O!==Q&&!E&&(i.colorMask(Q,Q,Q,Q),O=Q)},setLocked:function(Q){E=Q},setClear:function(Q,ee,he,pe,ie){ie===!0&&(Q*=pe,ee*=pe,he*=pe),U.set(Q,ee,he,pe),q.equals(U)===!1&&(i.clearColor(Q,ee,he,pe),q.copy(U))},reset:function(){E=!1,O=null,q.set(-1,0,0,0)}}}function n(){let E=!1,U=!1,O=null,q=null,Q=null;return{setReversed:function(ee){if(U!==ee){let he=e.get("EXT_clip_control");ee?he.clipControlEXT(he.LOWER_LEFT_EXT,he.ZERO_TO_ONE_EXT):he.clipControlEXT(he.LOWER_LEFT_EXT,he.NEGATIVE_ONE_TO_ONE_EXT),U=ee;let pe=Q;Q=null,this.setClear(pe)}},getReversed:function(){return U},setTest:function(ee){ee?Te(i.DEPTH_TEST):Ge(i.DEPTH_TEST)},setMask:function(ee){O!==ee&&!E&&(i.depthMask(ee),O=ee)},setFunc:function(ee){if(U&&(ee=pf[ee]),q!==ee){switch(ee){case Io:i.depthFunc(i.NEVER);break;case Lo:i.depthFunc(i.ALWAYS);break;case Do:i.depthFunc(i.LESS);break;case Sr:i.depthFunc(i.LEQUAL);break;case Fo:i.depthFunc(i.EQUAL);break;case No:i.depthFunc(i.GEQUAL);break;case Uo:i.depthFunc(i.GREATER);break;case Oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}q=ee}},setLocked:function(ee){E=ee},setClear:function(ee){Q!==ee&&(Q=ee,U&&(ee=1-ee),i.clearDepth(ee))},reset:function(){E=!1,O=null,q=null,Q=null,U=!1}}}function s(){let E=!1,U=null,O=null,q=null,Q=null,ee=null,he=null,pe=null,ie=null;return{setTest:function(ce){E||(ce?Te(i.STENCIL_TEST):Ge(i.STENCIL_TEST))},setMask:function(ce){U!==ce&&!E&&(i.stencilMask(ce),U=ce)},setFunc:function(ce,le,J){(O!==ce||q!==le||Q!==J)&&(i.stencilFunc(ce,le,J),O=ce,q=le,Q=J)},setOp:function(ce,le,J){(ee!==ce||he!==le||pe!==J)&&(i.stencilOp(ce,le,J),ee=ce,he=le,pe=J)},setLocked:function(ce){E=ce},setClear:function(ce){ie!==ce&&(i.clearStencil(ce),ie=ce)},reset:function(){E=!1,U=null,O=null,q=null,Q=null,ee=null,he=null,pe=null,ie=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,g=[],v=null,f=!1,m=null,y=null,_=null,x=null,M=null,w=null,b=null,S=new Ke(0,0,0),F=0,I=!1,T=null,L=null,k=null,P=null,N=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,se=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(Z)[1]),H=se>=1):Z.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),H=se>=2);let re=null,oe={},ve=i.getParameter(i.SCISSOR_BOX),ue=i.getParameter(i.VIEWPORT),ae=new Ut().fromArray(ve),be=new Ut().fromArray(ue);function Ae(E,U,O,q){let Q=new Uint8Array(4),ee=i.createTexture();i.bindTexture(E,ee),i.texParameteri(E,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(E,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let he=0;he<O;he++)E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY?i.texImage3D(U,0,i.RGBA,1,1,q,0,i.RGBA,i.UNSIGNED_BYTE,Q):i.texImage2D(U+he,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Q);return ee}let Ie={};Ie[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),Ie[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ie[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Te(i.DEPTH_TEST),a.setFunc(Sr),rt(!1),bt(Xc),Te(i.CULL_FACE),Et(Ys);function Te(E){h[E]!==!0&&(i.enable(E),h[E]=!0)}function Ge(E){h[E]!==!1&&(i.disable(E),h[E]=!1)}function De(E,U){return d[E]!==U?(i.bindFramebuffer(E,U),d[E]=U,E===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=U),E===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=U),!0):!1}function Fe(E,U){let O=g,q=!1;if(E){O=p.get(U),O===void 0&&(O=[],p.set(U,O));let Q=E.textures;if(O.length!==Q.length||O[0]!==i.COLOR_ATTACHMENT0){for(let ee=0,he=Q.length;ee<he;ee++)O[ee]=i.COLOR_ATTACHMENT0+ee;O.length=Q.length,q=!0}}else O[0]!==i.BACK&&(O[0]=i.BACK,q=!0);q&&i.drawBuffers(O)}function tt(E){return v!==E?(i.useProgram(E),v=E,!0):!1}let ft={[Js]:i.FUNC_ADD,[Nu]:i.FUNC_SUBTRACT,[Uu]:i.FUNC_REVERSE_SUBTRACT};ft[Ou]=i.MIN,ft[ku]=i.MAX;let Ue={[Bu]:i.ZERO,[zu]:i.ONE,[Gu]:i.SRC_COLOR,[Yc]:i.SRC_ALPHA,[ju]:i.SRC_ALPHA_SATURATE,[qu]:i.DST_COLOR,[Hu]:i.DST_ALPHA,[Vu]:i.ONE_MINUS_SRC_COLOR,[Jc]:i.ONE_MINUS_SRC_ALPHA,[Xu]:i.ONE_MINUS_DST_COLOR,[Wu]:i.ONE_MINUS_DST_ALPHA,[Ku]:i.CONSTANT_COLOR,[Yu]:i.ONE_MINUS_CONSTANT_COLOR,[Ju]:i.CONSTANT_ALPHA,[Zu]:i.ONE_MINUS_CONSTANT_ALPHA};function Et(E,U,O,q,Q,ee,he,pe,ie,ce){if(E===Ys){f===!0&&(Ge(i.BLEND),f=!1);return}if(f===!1&&(Te(i.BLEND),f=!0),E!==Fu){if(E!==m||ce!==I){if((y!==Js||M!==Js)&&(i.blendEquation(i.FUNC_ADD),y=Js,M=Js),ce)switch(E){case zr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Da:i.blendFunc(i.ONE,i.ONE);break;case jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ht("WebGLState: Invalid blending: ",E);break}else switch(E){case zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Da:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case jc:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kc:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",E);break}_=null,x=null,w=null,b=null,S.set(0,0,0),F=0,m=E,I=ce}return}Q=Q||U,ee=ee||O,he=he||q,(U!==y||Q!==M)&&(i.blendEquationSeparate(ft[U],ft[Q]),y=U,M=Q),(O!==_||q!==x||ee!==w||he!==b)&&(i.blendFuncSeparate(Ue[O],Ue[q],Ue[ee],Ue[he]),_=O,x=q,w=ee,b=he),(pe.equals(S)===!1||ie!==F)&&(i.blendColor(pe.r,pe.g,pe.b,ie),S.copy(pe),F=ie),m=E,I=!1}function st(E,U){E.side===Un?Ge(i.CULL_FACE):Te(i.CULL_FACE);let O=E.side===qn;U&&(O=!O),rt(O),E.blending===zr&&E.transparent===!1?Et(Ys):Et(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),a.setFunc(E.depthFunc),a.setTest(E.depthTest),a.setMask(E.depthWrite),r.setMask(E.colorWrite);let q=E.stencilWrite;o.setTest(q),q&&(o.setMask(E.stencilWriteMask),o.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),o.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),Yt(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?Te(i.SAMPLE_ALPHA_TO_COVERAGE):Ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(E){T!==E&&(E?i.frontFace(i.CW):i.frontFace(i.CCW),T=E)}function bt(E){E!==Iu?(Te(i.CULL_FACE),E!==L&&(E===Xc?i.cullFace(i.BACK):E===Lu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ge(i.CULL_FACE),L=E}function en(E){E!==k&&(H&&i.lineWidth(E),k=E)}function Yt(E,U,O){E?(Te(i.POLYGON_OFFSET_FILL),(P!==U||N!==O)&&(P=U,N=O,a.getReversed()&&(U=-U,O=-O),i.polygonOffset(U,O))):Ge(i.POLYGON_OFFSET_FILL)}function Wt(E){E?Te(i.SCISSOR_TEST):Ge(i.SCISSOR_TEST)}function zt(E){E===void 0&&(E=i.TEXTURE0+W-1),re!==E&&(i.activeTexture(E),re=E)}function $t(E,U,O){O===void 0&&(re===null?O=i.TEXTURE0+W-1:O=re);let q=oe[O];q===void 0&&(q={type:void 0,texture:void 0},oe[O]=q),(q.type!==E||q.texture!==U)&&(re!==O&&(i.activeTexture(O),re=O),i.bindTexture(E,U||Ie[E]),q.type=E,q.texture=U)}function X(){let E=oe[re];E!==void 0&&E.type!==void 0&&(i.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function fn(){try{i.compressedTexImage2D(...arguments)}catch(E){ht("WebGLState:",E)}}function Ft(){try{i.compressedTexImage3D(...arguments)}catch(E){ht("WebGLState:",E)}}function It(){try{i.texSubImage2D(...arguments)}catch(E){ht("WebGLState:",E)}}function Me(){try{i.texSubImage3D(...arguments)}catch(E){ht("WebGLState:",E)}}function Dt(){try{i.compressedTexSubImage2D(...arguments)}catch(E){ht("WebGLState:",E)}}function qe(){try{i.compressedTexSubImage3D(...arguments)}catch(E){ht("WebGLState:",E)}}function Ve(){try{i.texStorage2D(...arguments)}catch(E){ht("WebGLState:",E)}}function D(){try{i.texStorage3D(...arguments)}catch(E){ht("WebGLState:",E)}}function R(){try{i.texImage2D(...arguments)}catch(E){ht("WebGLState:",E)}}function ne(){try{i.texImage3D(...arguments)}catch(E){ht("WebGLState:",E)}}function me(E){return u[E]!==void 0?u[E]:i.getParameter(E)}function de(E,U){u[E]!==U&&(i.pixelStorei(E,U),u[E]=U)}function B(E){ae.equals(E)===!1&&(i.scissor(E.x,E.y,E.z,E.w),ae.copy(E))}function j(E){be.equals(E)===!1&&(i.viewport(E.x,E.y,E.z,E.w),be.copy(E))}function G(E,U){let O=c.get(U);O===void 0&&(O=new WeakMap,c.set(U,O));let q=O.get(E);q===void 0&&(q=i.getUniformBlockIndex(U,E.name),i.uniformBlockBinding(U,q,q),O.set(E,q))}function C(E,U,O){let Q=c.get(U).get(E);l[Q]!==O&&(i.bindBufferBase(i.UNIFORM_BUFFER,Q,O),l[Q]=O)}function z(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},re=null,oe={},d={},l={},p=new WeakMap,g=[],v=null,f=!1,m=null,y=null,_=null,x=null,M=null,w=null,b=null,S=new Ke(0,0,0),F=0,I=!1,T=null,L=null,k=null,P=null,N=null,ae.set(0,0,i.canvas.width,i.canvas.height),be.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Te,disable:Ge,bindFramebuffer:De,drawBuffers:Fe,useProgram:tt,setBlending:Et,setMaterial:st,setFlipSided:rt,setCullFace:bt,setLineWidth:en,setPolygonOffset:Yt,setScissorTest:Wt,activeTexture:zt,bindTexture:$t,unbindTexture:X,compressedTexImage2D:fn,compressedTexImage3D:Ft,texImage2D:R,texImage3D:ne,pixelStorei:de,getParameter:me,updateUBOMapping:G,uniformBlockBinding:C,texStorage2D:Ve,texStorage3D:D,texSubImage2D:It,texSubImage3D:Me,compressedTexSubImage2D:Dt,compressedTexSubImage3D:qe,scissor:B,viewport:j,reset:z}}function Q2(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,h=new WeakMap,u=new Set,d,p=new WeakMap,g=new Set,v=new FinalizationRegistry(D=>g.delete(D)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,R){return f?new OffscreenCanvas(D,R):Ar("canvas")}function y(D,R,ne){let me=1,de=Ve(D);if((de.width>ne||de.height>ne)&&(me=ne/Math.max(de.width,de.height)),me<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let B=Math.floor(me*de.width),j=Math.floor(me*de.height);d===void 0&&(d=m(B,j));let G=R?m(B,j):d;return G.width=B,G.height=j,G.getContext("2d").drawImage(D,0,0,B,j),We("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+B+"x"+j+")."),G}else return"data"in D&&We("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),D;return D}function _(D){return D.generateMipmaps}function x(D){i.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(D,R,ne,me,de,B=!1){if(D!==null){if(i[D]!==void 0)return i[D];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let j;me&&(j=e.get("EXT_texture_norm16"),j||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let G=R;if(R===i.RED&&(ne===i.FLOAT&&(G=i.R32F),ne===i.HALF_FLOAT&&(G=i.R16F),ne===i.UNSIGNED_BYTE&&(G=i.R8),ne===i.UNSIGNED_SHORT&&j&&(G=j.R16_EXT),ne===i.SHORT&&j&&(G=j.R16_SNORM_EXT)),R===i.RED_INTEGER&&(ne===i.UNSIGNED_BYTE&&(G=i.R8UI),ne===i.UNSIGNED_SHORT&&(G=i.R16UI),ne===i.UNSIGNED_INT&&(G=i.R32UI),ne===i.BYTE&&(G=i.R8I),ne===i.SHORT&&(G=i.R16I),ne===i.INT&&(G=i.R32I)),R===i.RG&&(ne===i.FLOAT&&(G=i.RG32F),ne===i.HALF_FLOAT&&(G=i.RG16F),ne===i.UNSIGNED_BYTE&&(G=i.RG8),ne===i.UNSIGNED_SHORT&&j&&(G=j.RG16_EXT),ne===i.SHORT&&j&&(G=j.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(ne===i.UNSIGNED_BYTE&&(G=i.RG8UI),ne===i.UNSIGNED_SHORT&&(G=i.RG16UI),ne===i.UNSIGNED_INT&&(G=i.RG32UI),ne===i.BYTE&&(G=i.RG8I),ne===i.SHORT&&(G=i.RG16I),ne===i.INT&&(G=i.RG32I)),R===i.RGB_INTEGER&&(ne===i.UNSIGNED_BYTE&&(G=i.RGB8UI),ne===i.UNSIGNED_SHORT&&(G=i.RGB16UI),ne===i.UNSIGNED_INT&&(G=i.RGB32UI),ne===i.BYTE&&(G=i.RGB8I),ne===i.SHORT&&(G=i.RGB16I),ne===i.INT&&(G=i.RGB32I)),R===i.RGBA_INTEGER&&(ne===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),ne===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),ne===i.UNSIGNED_INT&&(G=i.RGBA32UI),ne===i.BYTE&&(G=i.RGBA8I),ne===i.SHORT&&(G=i.RGBA16I),ne===i.INT&&(G=i.RGBA32I)),R===i.RGB&&(ne===i.UNSIGNED_SHORT&&j&&(G=j.RGB16_EXT),ne===i.SHORT&&j&&(G=j.RGB16_SNORM_EXT),ne===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),ne===i.UNSIGNED_INT_10F_11F_11F_REV&&(G=i.R11F_G11F_B10F)),R===i.RGBA){let C=B?ca:Tt.getTransfer(de);ne===i.FLOAT&&(G=i.RGBA32F),ne===i.HALF_FLOAT&&(G=i.RGBA16F),ne===i.UNSIGNED_BYTE&&(G=C===Gt?i.SRGB8_ALPHA8:i.RGBA8),ne===i.UNSIGNED_SHORT&&j&&(G=j.RGBA16_EXT),ne===i.SHORT&&j&&(G=j.RGBA16_SNORM_EXT),ne===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),ne===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function b(D,R){let ne;return D?R===null||R===ei||R===Qs?ne=i.DEPTH24_STENCIL8:R===bn?ne=i.DEPTH32F_STENCIL8:R===Hr&&(ne=i.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ei||R===Qs?ne=i.DEPTH_COMPONENT24:R===bn?ne=i.DEPTH_COMPONENT32F:R===Hr&&(ne=i.DEPTH_COMPONENT16),ne}function S(D,R){return _(D)===!0||D.isFramebufferTexture&&D.minFilter!==Xt&&D.minFilter!==jt?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function F(D){let R=new WeakRef(D);n.get(D).__ref=R,g.add(R),v.register(D,R,R)}function I(D){let R=n.get(D).__ref;R!==void 0&&(g.delete(R),v.unregister(R))}function T(D){k(D.target)}function L(D){P(D.target)}function k(D){D.removeEventListener("dispose",T),I(D),W(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function P(D){D.removeEventListener("dispose",L),I(D),se(D)}function N(){for(let D of g){let R=D.deref();R!==void 0&&(R.isRenderTarget===!0?P(R):k(R))}g.clear(),u.clear()}function W(D){let R=n.get(D);if(R.__webglInit===void 0)return;let ne=D.source,me=p.get(ne);if(me){let de=me[R.__cacheKey];de.usedTimes--,de.usedTimes===0&&H(D),Object.keys(me).length===0&&p.delete(ne)}n.remove(D)}function H(D){let R=n.get(D);i.deleteTexture(R.__webglTexture);let ne=D.source,me=p.get(ne);delete me[R.__cacheKey],a.memory.textures--}function se(D){let R=n.get(D);R.__depthDisposeCallback&&R.__depthDisposeCallback();let ne=D.depthTexture;if(ne&&ne.renderTarget===D&&k(ne),D.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(R.__webglFramebuffer[de]))for(let B=0;B<R.__webglFramebuffer[de].length;B++)i.deleteFramebuffer(R.__webglFramebuffer[de][B]);else i.deleteFramebuffer(R.__webglFramebuffer[de]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[de])}else{if(Array.isArray(R.__webglFramebuffer))for(let de=0;de<R.__webglFramebuffer.length;de++)i.deleteFramebuffer(R.__webglFramebuffer[de]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let de=0;de<R.__webglColorRenderbuffer.length;de++)R.__webglColorRenderbuffer[de]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[de]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let me=D.textures;for(let de=0,B=me.length;de<B;de++){let j=n.get(me[de]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(me[de])}n.remove(D)}let Z=0;function re(){Z=0}function oe(){return Z}function ve(D){Z=D}function ue(){let D=Z;return D>=s.maxTextures&&We("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,D}function ae(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.mipmapsAutoUpdate),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function be(D,R){let ne=n.get(D);if(D.isVideoTexture&&Dt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&ne.__version!==D.version){let me=D.image;if(me===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{st(ne,D,R);return}}else D.isExternalTexture&&(ne.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture,i.TEXTURE0+R)}function Ae(D,R){let ne=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ne.__version!==D.version){st(ne,D,R);return}else D.isExternalTexture&&(ne.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ne.__webglTexture,i.TEXTURE0+R)}function Ie(D,R){let ne=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ne.__version!==D.version){st(ne,D,R);return}t.bindTexture(i.TEXTURE_3D,ne.__webglTexture,i.TEXTURE0+R)}function Te(D,R){let ne=n.get(D);if(D.version>0&&ne.__version!==D.version){rt(ne,D,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture,i.TEXTURE0+R)}let Ge={[Kn]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[wr]:i.MIRRORED_REPEAT},De={[Xt]:i.NEAREST,[sl]:i.NEAREST_MIPMAP_NEAREST,[$s]:i.NEAREST_MIPMAP_LINEAR,[jt]:i.LINEAR,[Vr]:i.LINEAR_MIPMAP_NEAREST,[wn]:i.LINEAR_MIPMAP_LINEAR},Fe={[af]:i.NEVER,[ph]:i.ALWAYS,[of]:i.LESS,[uh]:i.LEQUAL,[lf]:i.EQUAL,[fh]:i.GEQUAL,[cf]:i.GREATER,[hf]:i.NOTEQUAL};function tt(D,R){if(R.type===bn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===jt||R.magFilter===Vr||R.magFilter===$s||R.magFilter===wn||R.minFilter===jt||R.minFilter===Vr||R.minFilter===$s||R.minFilter===wn)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,Ge[R.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Ge[R.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Ge[R.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,De[R.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,De[R.minFilter]),R.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Fe[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Xt||R.minFilter!==$s&&R.minFilter!==wn||R.type===bn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function ft(D,R){let ne=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",T),F(R));let me=R.source,de=p.get(me);de===void 0&&(de={},p.set(me,de));let B=ae(R);if(B!==D.__cacheKey){de[B]===void 0&&(de[B]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ne=!0),de[B].usedTimes++;let j=de[D.__cacheKey];j!==void 0&&(de[D.__cacheKey].usedTimes--,j.usedTimes===0&&H(R)),D.__cacheKey=B,D.__webglTexture=de[B].texture}return ne}function Ue(D,R,ne){return Math.floor(Math.floor(D/ne)/R)}function Et(D,R,ne,me){let B=D.updateRanges;if(B.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,ne,me,R.data);else{B.sort((E,U)=>E.start-U.start);let j=0;for(let E=1;E<B.length;E++){let U=B[j],O=B[E],q=U.start+U.count,Q=Ue(O.start,R.width,4),ee=Ue(U.start,R.width,4);O.start<=q+1&&Q===ee&&Ue(O.start+O.count-1,R.width,4)===Q?U.count=Math.max(U.count,O.start+O.count-U.start):(++j,B[j]=O)}B.length=j+1;let G=t.getParameter(i.UNPACK_ROW_LENGTH),C=t.getParameter(i.UNPACK_SKIP_PIXELS),z=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let E=0,U=B.length;E<U;E++){let O=B[E],q=Math.floor(O.start/4),Q=Math.ceil(O.count/4),ee=q%R.width,he=Math.floor(q/R.width),pe=Q,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,he),t.texSubImage2D(i.TEXTURE_2D,0,ee,he,pe,ie,ne,me,R.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,G),t.pixelStorei(i.UNPACK_SKIP_PIXELS,C),t.pixelStorei(i.UNPACK_SKIP_ROWS,z)}}function st(D,R,ne){let me=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(me=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(me=i.TEXTURE_3D);let de=ft(D,R),B=R.source;t.bindTexture(me,D.__webglTexture,i.TEXTURE0+ne);let j=n.get(B);if(B.version!==j.__version||de===!0){if(t.activeTexture(i.TEXTURE0+ne),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let ie=Tt.getPrimaries(Tt.workingColorSpace),ce=R.colorSpace===Si?null:Tt.getPrimaries(R.colorSpace),le=R.colorSpace===Si||ie===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le)}t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let C=y(R.image,!1,s.maxTextureSize);C=qe(R,C);let z=r.convert(R.format,R.colorSpace),E=r.convert(R.type),U=w(R.internalFormat,z,E,R.normalized,R.colorSpace,R.isVideoTexture);tt(me,R);let O,q=R.mipmaps,Q=R.isVideoTexture!==!0,ee=j.__version===void 0||de===!0,he=B.dataReady,pe=S(R,C);if(R.isDepthTexture)U=b(R.format===as,R.type),ee&&(Q?t.texStorage2D(i.TEXTURE_2D,1,U,C.width,C.height):t.texImage2D(i.TEXTURE_2D,0,U,C.width,C.height,0,z,E,null));else if(R.isDataTexture)if(q.length>0){Q&&ee&&t.texStorage2D(i.TEXTURE_2D,pe,U,q[0].width,q[0].height);for(let ie=0,ce=q.length;ie<ce;ie++)O=q[ie],Q?he&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,O.width,O.height,z,E,O.data):t.texImage2D(i.TEXTURE_2D,ie,U,O.width,O.height,0,z,E,O.data);R.generateMipmaps=!1}else Q?(ee&&t.texStorage2D(i.TEXTURE_2D,pe,U,C.width,C.height),he&&Et(R,C,z,E)):t.texImage2D(i.TEXTURE_2D,0,U,C.width,C.height,0,z,E,C.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Q&&ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,U,q[0].width,q[0].height,C.depth);for(let ie=0,ce=q.length;ie<ce;ie++)if(O=q[ie],R.format!==On)if(z!==null)if(Q){if(he)if(R.layerUpdates.size>0){let le=wh(O.width,O.height,R.format,R.type);for(let J of R.layerUpdates){let ge=O.data.subarray(J*le/O.data.BYTES_PER_ELEMENT,(J+1)*le/O.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,J,O.width,O.height,1,z,ge)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,O.width,O.height,C.depth,z,O.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,U,O.width,O.height,C.depth,0,O.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?he&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,O.width,O.height,C.depth,z,E,O.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,U,O.width,O.height,C.depth,0,z,E,O.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Q&&ee&&t.texStorage2D(i.TEXTURE_2D,pe,U,q[0].width,q[0].height);for(let ie=0,ce=q.length;ie<ce;ie++)O=q[ie],R.format!==On?z!==null?Q?he&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,O.width,O.height,z,O.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,U,O.width,O.height,0,O.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?he&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,O.width,O.height,z,E,O.data):t.texImage2D(i.TEXTURE_2D,ie,U,O.width,O.height,0,z,E,O.data)}else if(R.isDataArrayTexture)if(Q){if(ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,U,C.width,C.height,C.depth),he)if(R.layerUpdates.size>0){let ie=wh(C.width,C.height,R.format,R.type);for(let ce of R.layerUpdates){let le=C.data.subarray(ce*ie/C.data.BYTES_PER_ELEMENT,(ce+1)*ie/C.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,C.width,C.height,1,z,E,le)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,C.width,C.height,C.depth,z,E,C.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,U,C.width,C.height,C.depth,0,z,E,C.data);else if(R.isData3DTexture)Q?(ee&&t.texStorage3D(i.TEXTURE_3D,pe,U,C.width,C.height,C.depth),he&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,C.width,C.height,C.depth,z,E,C.data)):t.texImage3D(i.TEXTURE_3D,0,U,C.width,C.height,C.depth,0,z,E,C.data);else if(R.isFramebufferTexture){if(ee)if(Q)t.texStorage2D(i.TEXTURE_2D,pe,U,C.width,C.height);else{let ie=C.width,ce=C.height;for(let le=0;le<pe;le++)t.texImage2D(i.TEXTURE_2D,le,U,ie,ce,0,z,E,null),ie>>=1,ce>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in i){let ie=i.canvas;if(ie.hasAttribute("layoutsubtree")||ie.setAttribute("layoutsubtree","true"),C.parentNode!==ie){ie.appendChild(C),u.add(R),ie.onpaint=ce=>{let le=ce.changedElements;for(let J of u)le.includes(J.image)&&(J.needsUpdate=!0)},ie.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,C);else{let le=i.RGBA,J=i.RGBA,ge=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,le,J,ge,C)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(q.length>0){if(Q&&ee){let ie=Ve(q[0]);t.texStorage2D(i.TEXTURE_2D,pe,U,ie.width,ie.height)}for(let ie=0,ce=q.length;ie<ce;ie++)O=q[ie],Q?he&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,z,E,O):t.texImage2D(i.TEXTURE_2D,ie,U,z,E,O);R.generateMipmaps=!1}else if(Q){if(ee){let ie=Ve(C);t.texStorage2D(i.TEXTURE_2D,pe,U,ie.width,ie.height)}he&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,z,E,C)}else t.texImage2D(i.TEXTURE_2D,0,U,z,E,C);_(R)&&R.mipmapsAutoUpdate===!0&&x(me),j.__version=B.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function rt(D,R,ne){if(R.image.length!==6)return;let me=ft(D,R),de=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+ne);let B=n.get(de);if(de.version!==B.__version||me===!0){t.activeTexture(i.TEXTURE0+ne);let j=Tt.getPrimaries(Tt.workingColorSpace),G=R.colorSpace===Si?null:Tt.getPrimaries(R.colorSpace),C=R.colorSpace===Si||j===G?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,C);let z=R.isCompressedTexture||R.image[0].isCompressedTexture,E=R.image[0]&&R.image[0].isDataTexture,U=[];for(let J=0;J<6;J++)!z&&!E?U[J]=y(R.image[J],!0,s.maxCubemapSize):U[J]=E?R.image[J].image:R.image[J],U[J]=qe(R,U[J]);let O=U[0],q=r.convert(R.format,R.colorSpace),Q=r.convert(R.type),ee=w(R.internalFormat,q,Q,R.normalized,R.colorSpace),he=R.isVideoTexture!==!0,pe=B.__version===void 0||me===!0,ie=de.dataReady,ce=S(R,O);tt(i.TEXTURE_CUBE_MAP,R);let le;if(R.isDepthTexture){if(ee=b(R.format===as,R.type),pe)if(he)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ee,O.width,O.height);else for(let J=0;J<6;J++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ee,O.width,O.height,0,q,Q,null)}else if(z){he&&pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ce,ee,O.width,O.height);for(let J=0;J<6;J++){le=U[J].mipmaps;for(let ge=0;ge<le.length;ge++){let Oe=le[ge];R.format!==On?q!==null?he?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,0,0,Oe.width,Oe.height,q,Oe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,ee,Oe.width,Oe.height,0,Oe.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,0,0,Oe.width,Oe.height,q,Q,Oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,ee,Oe.width,Oe.height,0,q,Q,Oe.data)}}}else{if(le=R.mipmaps,he&&pe){le.length>0&&ce++;let J=Ve(U[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ce,ee,J.width,J.height)}for(let J=0;J<6;J++)if(E){he?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,U[J].width,U[J].height,q,Q,U[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ee,U[J].width,U[J].height,0,q,Q,U[J].data);for(let ge=0;ge<le.length;ge++){let xe=le[ge].image[J].image;he?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,0,0,xe.width,xe.height,q,Q,xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,ee,xe.width,xe.height,0,q,Q,xe.data)}}else{he?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,q,Q,U[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ee,q,Q,U[J]);for(let ge=0;ge<le.length;ge++){let Oe=le[ge];he?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,0,0,q,Q,Oe.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,ee,q,Q,Oe.image[J])}}}_(R)&&R.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),B.__version=de.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function bt(D,R,ne,me,de,B){let j=r.convert(ne.format,ne.colorSpace),G=r.convert(ne.type),C=w(ne.internalFormat,j,G,ne.normalized,ne.colorSpace),z=n.get(R),E=n.get(ne);if(E.__renderTarget=R,!z.__hasExternalTextures){let U=Math.max(1,R.width>>B),O=Math.max(1,R.height>>B);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,B,C,U,O,R.depth,0,j,G,null):t.texImage2D(de,B,C,U,O,0,j,G,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),Me(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,de,E.__webglTexture,0,It(R)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,me,de,E.__webglTexture,B),t.bindFramebuffer(i.FRAMEBUFFER,null)}function en(D,R,ne){if(i.bindRenderbuffer(i.RENDERBUFFER,D),R.depthBuffer){let me=R.depthTexture,de=me&&me.isDepthTexture?me.type:null,B=b(R.stencilBuffer,de),j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Me(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It(R),B,R.width,R.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,It(R),B,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,B,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,D)}else{let me=R.textures;for(let de=0;de<me.length;de++){let B=me[de],j=r.convert(B.format,B.colorSpace),G=r.convert(B.type),C=w(B.internalFormat,j,G,B.normalized,B.colorSpace);Me(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It(R),C,R.width,R.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,It(R),C,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,C,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Yt(D,R,ne){let me=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=n.get(R.depthTexture);de.__renderTarget=R;let B=me?R.depthTexture.image[0]:R.depthTexture.image;(!de.__webglTexture||B.width!==R.width||B.height!==R.height)&&(B.width=R.width,B.height=R.height,R.depthTexture.needsUpdate=!0),me?Te(R.depthTexture,0):be(R.depthTexture,0);let j=de.__webglTexture,G=It(R),C=me?i.TEXTURE_CUBE_MAP_POSITIVE_X+ne:i.TEXTURE_2D,z=R.depthTexture.format===as?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===$i)Me(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,C,j,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,z,C,j,0);else if(R.depthTexture.format===as)Me(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,C,j,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,z,C,j,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Wt(D){let R=n.get(D),ne=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){let me=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),me){let de=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,me.removeEventListener("dispose",de)};me.addEventListener("dispose",de),R.__depthDisposeCallback=de}R.__boundDepthTexture=me}if(D.depthTexture&&!R.__autoAllocateDepthBuffer)if(ne)for(let me=0;me<6;me++)Yt(R.__webglFramebuffer[me],D,me);else D.texture.mipmaps.length>0?Yt(R.__webglFramebuffer[0],D,0):Yt(R.__webglFramebuffer,D,0);else if(ne){R.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[me]),R.__webglDepthbuffer[me]===void 0)R.__webglDepthbuffer[me]=i.createRenderbuffer(),en(R.__webglDepthbuffer[me],D,!1);else{let de=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=R.__webglDepthbuffer[me];i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,B)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),en(R.__webglDepthbuffer,D,!1);else{let de=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,B)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(D,R,ne){let me=n.get(D);R!==void 0&&bt(me.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ne!==void 0&&Wt(D)}function $t(D){let R=D.texture,ne=n.get(D),me=n.get(R);D.addEventListener("dispose",L),F(D);let de=D.textures,B=D.isWebGLCubeRenderTarget===!0,j=de.length>1;if(j||(me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture()),me.__version=R.version,a.memory.textures++),B){ne.__webglFramebuffer=[];for(let G=0;G<6;G++)if(R.mipmaps.length>0){ne.__webglFramebuffer[G]=[];for(let C=0;C<R.mipmaps.length;C++)ne.__webglFramebuffer[G][C]=i.createFramebuffer()}else ne.__webglFramebuffer[G]=i.createFramebuffer()}else{if(R.mipmaps.length>0){ne.__webglFramebuffer=[];for(let G=0;G<R.mipmaps.length;G++)ne.__webglFramebuffer[G]=i.createFramebuffer()}else ne.__webglFramebuffer=i.createFramebuffer();if(j)for(let G=0,C=de.length;G<C;G++){let z=n.get(de[G]);z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&Me(D)===!1){ne.__webglMultisampledFramebuffer=i.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let G=0;G<de.length;G++){let C=de[G];ne.__webglColorRenderbuffer[G]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ne.__webglColorRenderbuffer[G]);let z=r.convert(C.format,C.colorSpace),E=r.convert(C.type),U=w(C.internalFormat,z,E,C.normalized,C.colorSpace,D.isXRRenderTarget===!0),O=It(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,O,U,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,ne.__webglColorRenderbuffer[G])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(ne.__webglDepthRenderbuffer=i.createRenderbuffer(),en(ne.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(B){t.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture),tt(i.TEXTURE_CUBE_MAP,R);for(let G=0;G<6;G++)if(R.mipmaps.length>0)for(let C=0;C<R.mipmaps.length;C++)bt(ne.__webglFramebuffer[G][C],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,C);else bt(ne.__webglFramebuffer[G],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);_(R)?x(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(j){for(let G=0,C=de.length;G<C;G++){let z=de[G],E=n.get(z),U=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(U=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,E.__webglTexture),tt(U,z),bt(ne.__webglFramebuffer,D,z,i.COLOR_ATTACHMENT0+G,U,0),_(z)&&x(U)}t.unbindTexture()}else{let G=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(G=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(G,me.__webglTexture),tt(G,R),R.mipmaps.length>0)for(let C=0;C<R.mipmaps.length;C++)bt(ne.__webglFramebuffer[C],D,R,i.COLOR_ATTACHMENT0,G,C);else bt(ne.__webglFramebuffer,D,R,i.COLOR_ATTACHMENT0,G,0);_(R)?x(G):R.mipmaps.length>0&&i.texParameteri(G,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&Wt(D)}function X(D){let R=D.textures;for(let ne=0,me=R.length;ne<me;ne++){let de=R[ne];if(_(de)&&de.mipmapsAutoUpdate===!0){let B=M(D),j=n.get(de).__webglTexture;t.bindTexture(B,j),x(B),t.unbindTexture()}}}let fn=[];function Ft(D){if(D.samples>0){if(Me(D)===!1){let R=D.textures,ne=D.width,me=D.height,de=i.COLOR_BUFFER_BIT,B=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=n.get(D),G=R.length>1;if(G)for(let z=0;z<R.length;z++)t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,j.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglFramebuffer);for(let z=0;z<R.length;z++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),G){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,j.__webglColorRenderbuffer[z]);let E=n.get(R[z]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,E,0)}i.blitFramebuffer(0,0,ne,me,0,0,ne,me,de,i.NEAREST),l===!0&&(fn.length=0,fn.push(i.COLOR_ATTACHMENT0+z),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&fn.push(B),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),G)for(let z=0;z<R.length;z++){t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,j.__webglColorRenderbuffer[z]);let E=n.get(R[z]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.TEXTURE_2D,E,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let R=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function It(D){return Math.min(s.maxSamples,D.samples)}function Me(D){let R=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Dt(D){let R=a.render.frame;h.get(D)!==R&&(h.set(D,R),D.update())}function qe(D,R){let ne=D.colorSpace,me=D.format,de=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ne!==Gn&&ne!==Si&&(Tt.getTransfer(ne)===Gt?(me!==On||de!==Qn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",ne)),R}function Ve(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=ue,this.resetTextureUnits=re,this.getTextureUnits=oe,this.setTextureUnits=ve,this.setTexture2D=be,this.setTexture2DArray=Ae,this.setTexture3D=Ie,this.setTextureCube=Te,this.rebindTextures=zt,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Me,this.dispose=N}function eb(i,e){function t(n,s=Si){let r,a=Tt.getTransfer(s);if(n===Qn)return i.UNSIGNED_BYTE;if(n===al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===oh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rh)return i.BYTE;if(n===ah)return i.SHORT;if(n===Hr)return i.UNSIGNED_SHORT;if(n===rl)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===Rn)return i.HALF_FLOAT;if(n===ch)return i.ALPHA;if(n===hh)return i.RGB;if(n===On)return i.RGBA;if(n===$i)return i.DEPTH_COMPONENT;if(n===as)return i.DEPTH_STENCIL;if(n===Ni)return i.RED;if(n===ll)return i.RED_INTEGER;if(n===Ui)return i.RG;if(n===cl)return i.RG_INTEGER;if(n===hl)return i.RGBA_INTEGER;if(n===Na||n===Ua||n===Oa||n===ka)if(a===Gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dl||n===ul||n===fl||n===pl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ml||n===gl||n===bl||n===xl||n===vl||n===Ba||n===yl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ml||n===gl)return a===Gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bl)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xl)return r.COMPRESSED_R11_EAC;if(n===vl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ba)return r.COMPRESSED_RG11_EAC;if(n===yl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_l||n===Ml||n===Sl||n===wl||n===Tl||n===Al||n===El||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Fl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_l)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ml)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sl)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wl)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tl)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Al)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===El)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rl)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cl)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pl)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Il)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ll)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dl)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fl)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nl||n===Ul||n===Ol)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Nl)return a===Gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kl||n===Bl||n===za||n===zl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===kl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var tb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nb=`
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

}`,kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Sa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qt({vertexShader:tb,fragmentShader:nb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Vt(new ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bh=class extends Pi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,v=typeof XRWebGLBinding<"u",f=new kh,m={},y=t.getContextAttributes(),_=null,x=null,M=[],w=[],b=new He,S=null,F=null,I=new pn;I.viewport=new Ut;let T=new pn;T.viewport=new Ut;let L=[I,T],k=new el,P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let be=M[ae];return be===void 0&&(be=new Cr,M[ae]=be),be.getTargetRaySpace()},this.getControllerGrip=function(ae){let be=M[ae];return be===void 0&&(be=new Cr,M[ae]=be),be.getGripSpace()},this.getHand=function(ae){let be=M[ae];return be===void 0&&(be=new Cr,M[ae]=be),be.getHandSpace()};function W(ae){let be=w.indexOf(ae.inputSource);if(be===-1)return;let Ae=M[be];Ae!==void 0&&(Ae.update(ae.inputSource,ae.frame,c||a),Ae.dispatchEvent({type:ae.type,data:ae.inputSource}))}function H(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",se);for(let ae=0;ae<M.length;ae++){let be=w[ae];be!==null&&(w[ae]=null,M[ae].disconnect(be))}P=null,N=null,f.reset();for(let ae in m)delete m[ae];if(e.setRenderTarget(_),p=null,d=null,u=null,s=null,x=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(b.width,b.height,!1),F!==null){let ae=F.camera;ae.fov=F.fov,ae.zoom=F.zoom,ae.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){r=ae,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){o=ae,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ae){c=ae},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ae){if(s=ae,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",H),s.addEventListener("inputsourceschange",se),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Ie=null,Te=null;y.depth&&(Te=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=y.stencil?as:$i,Ie=y.stencil?Qs:ei);let Ge={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ge),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new mn(d.textureWidth,d.textureHeight,{format:On,type:Qn,depthTexture:new di(d.textureWidth,d.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ae={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new mn(p.framebufferWidth,p.framebufferHeight,{format:On,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ue.setContext(s),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function se(ae){for(let be=0;be<ae.removed.length;be++){let Ae=ae.removed[be],Ie=w.indexOf(Ae);Ie>=0&&(w[Ie]=null,M[Ie].disconnect(Ae))}for(let be=0;be<ae.added.length;be++){let Ae=ae.added[be],Ie=w.indexOf(Ae);if(Ie===-1){for(let Ge=0;Ge<M.length;Ge++)if(Ge>=w.length){w.push(Ae),Ie=Ge;break}else if(w[Ge]===null){w[Ge]=Ae,Ie=Ge;break}if(Ie===-1)break}let Te=M[Ie];Te&&Te.connect(Ae)}}function Z(ae,be){be===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(be.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(s===null)return;let be=ae.near,Ae=ae.far;f.texture!==null&&(f.depthNear>0&&(be=f.depthNear),f.depthFar>0&&(Ae=f.depthFar)),k.near=T.near=I.near=be,k.far=T.far=I.far=Ae,(P!==k.near||N!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),P=k.near,N=k.far),k.layers.mask=ae.layers.mask|6,I.layers.mask=k.layers.mask&-5,T.layers.mask=k.layers.mask&-3;let Ie=ae.parent,Te=k.cameras;Z(k,Ie);for(let Ge=0;Ge<Te.length;Ge++)Z(Te[Ge],Ie);k.projectionMatrix.copy(I.projectionMatrix),k.projectionMatrixInverse.copy(I.projectionMatrixInverse),F===null&&ae.isPerspectiveCamera&&(F={camera:ae,fov:ae.fov,zoom:ae.zoom}),re(ae,k,Ie)};function re(ae,be,Ae){Ae===null?ae.matrix.copy(be.matrixWorld):(ae.matrix.copy(Ae.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(be.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(be.projectionMatrix),ae.projectionMatrixInverse.copy(be.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=Vs*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(ae){l=ae,d!==null&&(d.fixedFoveation=ae),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ae)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(k)},this.getCameraTexture=function(ae){return m[ae]};let oe=null;function ve(ae,be){if(h=be.getViewerPose(c||a),g=be,h!==null){let Ae=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let Ie=!1;Ae.length!==k.cameras.length&&(k.cameras.length=0,Ie=!0);for(let Fe=0;Fe<Ae.length;Fe++){let tt=Ae[Fe],ft=null;if(p!==null)ft=p.getViewport(tt);else{let Et=u.getViewSubImage(d,tt);ft=Et.viewport,Fe===0&&(e.setRenderTargetTextures(x,Et.colorTexture,Et.depthStencilTexture),e.setRenderTarget(x))}let Ue=L[Fe];Ue===void 0&&(Ue=new pn,Ue.layers.enable(Fe),Ue.viewport=new Ut,L[Fe]=Ue),Ue.matrix.fromArray(tt.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(tt.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(ft.x,ft.y,ft.width,ft.height),Fe===0&&(k.matrix.copy(Ue.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ie===!0&&k.cameras.push(Ue)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Fe=u.getDepthInformation(Ae[0]);Fe&&Fe.isValid&&Fe.texture&&f.init(Fe,s.renderState)}if(Te&&Te.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let Fe=0;Fe<Ae.length;Fe++){let tt=Ae[Fe].camera;if(tt){let ft=m[tt];ft||(ft=new Sa,m[tt]=ft);let Ue=u.getCameraImage(tt);ft.sourceTexture=Ue}}}}for(let Ae=0;Ae<M.length;Ae++){let Ie=w[Ae],Te=M[Ae];Ie!==null&&Te!==void 0&&Te.update(Ie,be,c||a)}oe&&oe(ae,be),be.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:be}),g=null}let ue=new zf;ue.setAnimationLoop(ve),this.setAnimationLoop=function(ae){oe=ae},this.dispose=function(){}}},ib=new Qe,Jf=new ut;Jf.set(-1,0,0,0,1,0,0,0,1);function sb(i,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,_h(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,y,_,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),u(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,x)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),v(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,y,_):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===qn&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===qn&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let y=e.get(m),_=y.envMap,x=y.envMapRotation;_&&(f.envMap.value=_,f.envMapRotation.value.setFromMatrix4(ib.makeRotationFromEuler(x)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Jf),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,y,_){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*y,f.scale.value=_*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,y){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qn&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function v(f,m){let y=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function rb(i,e,t,n){let s={},r={};function a(y,_){let x=_.program;n.uniformBlockBinding(y,x,s[y.id])}function o(y,_){let x=s[y.id];x===void 0&&(g(y),x=l(y),s[y.id]=x,y.addEventListener("dispose",f));let M=_.program;n.updateUBOMapping(y,M);let w=e.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let _=i.createBuffer(),x=y.__size,M=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,x,M),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(y){let _=s[y.id],x=y.uniforms,M=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,b=x.length;w<b;w++){let S=x[w];if(Array.isArray(S))for(let F=0,I=S.length;F<I;F++)h(S[F],w,F,M);else h(S,w,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,_,x,M){if(d(y,_,x,M)===!0){let w=y.__offset,b=y.value;if(Array.isArray(b)){let S=0;for(let F=0;F<b.length;F++){let I=b[F],T=v(I,!0);u(I,y.__data,S),S+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else u(b,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function u(y,_,x){typeof y=="number"||typeof y=="boolean"?_[x]=y:y.isMatrix3?(_[x]=y.elements[0],_[x+1]=y.elements[1],_[x+2]=y.elements[2],_[x+3]=0,_[x+4]=y.elements[3],_[x+5]=y.elements[4],_[x+6]=y.elements[5],_[x+7]=0,_[x+8]=y.elements[6],_[x+9]=y.elements[7],_[x+10]=y.elements[8],_[x+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-x),x):y.toArray(_,x)}function d(y,_,x,M){let w=y.value,b=_+"_"+x;if(Array.isArray(w)){M[b]===void 0&&(M[b]=[]);let S=M[b],F=!1;for(let I=0;I<w.length;I++)p(w[I],S,I)===!0&&(F=!0);return F}return p(w,M,b)}function p(y,_,x){if(_[x]===void 0)return typeof y=="number"||typeof y=="boolean"?_[x]=y:ArrayBuffer.isView(y)?_[x]=y.slice():_[x]=y.clone(),!0;{let M=_[x];if(typeof y=="number"||typeof y=="boolean"){if(M!==y)return _[x]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(M.equals(y)===!1)return M.copy(y),!0}}return!1}function g(y){let _=y.uniforms,x=0,M=16;for(let b=0,S=_.length;b<S;b++){let F=Array.isArray(_[b])?_[b]:[_[b]];for(let I=0,T=F.length;I<T;I++){let L=F[I],k=Array.isArray(L.value)?L.value:[L.value],P=Array.isArray(_[b])||Array.isArray(L.value),N=x;for(let H=0,se=k.length;H<se;H++){let Z=k[H],re=v(Z,P),oe=x%M,ve=oe%re.boundary,ue=oe+ve;x+=ve,ue!==0&&M-ue<re.storage&&(x+=M-ue),H===0&&(N=x),x+=re.storage}let W=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new W((x-N)/Float32Array.BYTES_PER_ELEMENT),L.__offset=N}}let w=x%M;return w>0&&(x+=M-w),y.__size=x,y.__cache={},this}function v(y,_){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=16,x.storage=48):y.isMatrix4?(x.boundary=16,x.storage=64):y.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(x.boundary=16,x.storage=y.byteLength):We("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function f(y){let _=y.target;_.removeEventListener("dispose",f),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var ab=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function ob(){return ki===null&&(ki=new Hn(ab,16,16,Ui,Rn),ki.name="DFG_LUT",ki.minFilter=jt,ki.magFilter=jt,ki.wrapS=jn,ki.wrapT=jn,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var Xl=class{constructor(e={}){let{canvas:t=df(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Qn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=p,f=new Set([hl,cl,ll]),m=new Set([Qn,ei,Hr,Qs,al,ol]),y=new Uint32Array(4),_=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},M=null,w=null,b=[],S=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,T=!1,L=null,k=null,P=null,N=null;this._outputColorSpace=ln;let W=0,H=0,se=null,Z=-1,re=null,oe=new Ut,ve=new Ut,ue=null,ae=new Ke(0),be=0,Ae=t.width,Ie=t.height,Te=1,Ge=null,De=null,Fe=new Ut(0,0,Ae,Ie),tt=new Ut(0,0,Ae,Ie),ft=!1,Ue=new Ms,Et=new Go,st=!1,rt=!1,bt=new Qe,en=new K,Yt=new Ut,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function $t(){return se===null?Te:1}let X=n;function fn(A,V){return t.getContext(A,V)}let Ft,It,Me,Dt,qe,Ve,D,R,ne,me,de,B,j,G,C,z,E,U,O,q,Q,ee,he;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",le,!1),t.addEventListener("webglcontextcreationerror",J,!1),X===null){let V="webgl2";if(X=fn(V,A),X===null)throw fn(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pe()}catch(A){throw t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",le,!1),t.removeEventListener("webglcontextcreationerror",J,!1),ht("WebGLRenderer: "+A.message),A}function pe(){Ft=new x3(X),Ft.init(),Q=new eb(X,Ft),It=new o3(X,Ft,e,Q),Me=new $2(X,Ft),It.reversedDepthBuffer&&d&&Me.buffers.depth.setReversed(!0),k=X.createFramebuffer(),P=X.createFramebuffer(),N=X.createFramebuffer(),Dt=new _3(X),qe=new k2,Ve=new Q2(X,Ft,Me,qe,It,Q,Dt),D=new b3(I),R=new Sm(X),ee=new r3(X,R),ne=new v3(X,R,Dt,ee),me=new S3(X,ne,R,ee,Dt),U=new M3(X,It,Ve),C=new l3(qe),de=new O2(I,D,Ft,It,ee,C),B=new sb(I,qe),j=new z2,G=new X2(Ft),E=new s3(I,D,Me,me,g,l),z=new Z2(I,me,It),he=new rb(X,Dt,It,Me),O=new a3(X,Ft,Dt),q=new y3(X,Ft,Dt),Dt.programs=de.programs,I.capabilities=It,I.extensions=Ft,I.properties=qe,I.renderLists=j,I.shadowMap=z,I.state=Me,I.info=Dt}v!==Qn&&(F=new T3(v,t.width,t.height,o,s,r));let ie=new Bh(I,X);this.xr=ie,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let A=Ft.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ft.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(A){A!==void 0&&(Te=A,this.setSize(Ae,Ie,!1))},this.getSize=function(A){return A.set(Ae,Ie)},this.setSize=function(A,V,te=!0){if(ie.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=A,Ie=V,t.width=Math.floor(A*Te),t.height=Math.floor(V*Te),te===!0&&(t.style.width=A+"px",t.style.height=V+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(Ae*Te,Ie*Te).floor()},this.setDrawingBufferSize=function(A,V,te){Ae=A,Ie=V,Te=te,t.width=Math.floor(A*te),t.height=Math.floor(V*te),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(v===Qn){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(oe)},this.getViewport=function(A){return A.copy(Fe)},this.setViewport=function(A,V,te,Y){A.isVector4?Fe.set(A.x,A.y,A.z,A.w):Fe.set(A,V,te,Y),Me.viewport(oe.copy(Fe).multiplyScalar($t()).round())},this.getScissor=function(A){return A.copy(tt)},this.setScissor=function(A,V,te,Y){A.isVector4?tt.set(A.x,A.y,A.z,A.w):tt.set(A,V,te,Y),Me.scissor(ve.copy(tt).multiplyScalar($t()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(A){Me.setScissorTest(ft=A)},this.setOpaqueSort=function(A){Ge=A},this.setTransparentSort=function(A){De=A},this.getClearColor=function(A){return A.copy(E.getClearColor())},this.setClearColor=function(){E.setClearColor(...arguments)},this.getClearAlpha=function(){return E.getClearAlpha()},this.setClearAlpha=function(){E.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,te=!0){let Y=0;if(A){let $=!1;if(se!==null){let we=se.texture.format;$=f.has(we)}if($){let we=se.texture.type,Be=m.has(we),ye=E.getClearColor(),_e=E.getClearAlpha(),Ne=ye.r,$e=ye.g,ot=ye.b;Be?(y[0]=Ne,y[1]=$e,y[2]=ot,y[3]=_e,X.clearBufferuiv(X.COLOR,0,y)):(_[0]=Ne,_[1]=$e,_[2]=ot,_[3]=_e,X.clearBufferiv(X.COLOR,0,_))}else Y|=X.COLOR_BUFFER_BIT}V&&(Y|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(Y|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&X.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",le,!1),t.removeEventListener("webglcontextcreationerror",J,!1),E.dispose(),j.dispose(),G.dispose(),Ve.dispose(),qe.dispose(),D.dispose(),me.dispose(),ne.dispose(),ee.dispose(),he.dispose(),de.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",nt),ie.removeEventListener("sessionend",Re),Mt.stop()};function ce(A){A.preventDefault(),ha("WebGLRenderer: Context Lost."),T=!0}function le(){ha("WebGLRenderer: Context Restored."),T=!1;let A=Dt.autoReset,V=z.enabled,te=z.autoUpdate,Y=z.needsUpdate,$=z.type;pe(),Dt.autoReset=A,z.enabled=V,z.autoUpdate=te,z.needsUpdate=Y,z.type=$}function J(A){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ge(A){let V=A.target;V.removeEventListener("dispose",ge),Oe(V)}function Oe(A){xe(A),qe.remove(A)}function xe(A){let V=qe.get(A).programs;V!==void 0&&(V.forEach(function(te){de.releaseProgram(te)}),A.isShaderMaterial&&de.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,te,Y,$,we){V===null&&(V=Wt);let Be=$.isMesh&&$.matrixWorld.determinantAffine()<0,ye=xt(A,V,te,Y,$);Me.setMaterial(Y,Be);let _e=te.index,Ne=1;if(Y.wireframe===!0){if(_e=ne.getWireframeAttribute(te),_e===void 0)return;Ne=2}let $e=te.drawRange,ot=te.attributes.position,ke=$e.start*Ne,vt=($e.start+$e.count)*Ne;we!==null&&(ke=Math.max(ke,we.start*Ne),vt=Math.min(vt,(we.start+we.count)*Ne)),_e!==null?(ke=Math.max(ke,0),vt=Math.min(vt,_e.count)):ot!=null&&(ke=Math.max(ke,0),vt=Math.min(vt,ot.count));let Kt=vt-ke;if(Kt<0||Kt===1/0)return;ee.setup($,Y,ye,te,_e);let yt,Bt=O;if(_e!==null&&(yt=R.get(_e),Bt=q,Bt.setIndex(yt)),$.isMesh)Y.wireframe===!0?(Me.setLineWidth(Y.wireframeLinewidth*$t()),Bt.setMode(X.LINES)):Bt.setMode(X.TRIANGLES);else if($.isLine){let lt=Y.linewidth;lt===void 0&&(lt=1),Me.setLineWidth(lt*$t()),$.isLineSegments?Bt.setMode(X.LINES):$.isLineLoop?Bt.setMode(X.LINE_LOOP):Bt.setMode(X.LINE_STRIP)}else $.isPoints?Bt.setMode(X.POINTS):$.isSprite&&Bt.setMode(X.TRIANGLES);if($.isBatchedMesh)if(Ft.get("WEBGL_multi_draw"))Bt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let lt=$._multiDrawStarts,Pe=$._multiDrawCounts,nn=$._multiDrawCount,ct=_e?R.get(_e).bytesPerElement:1,Ot=qe.get(Y).currentProgram.getUniforms();for(let Jt=0;Jt<nn;Jt++)Ot.setValue(X,"_gl_DrawID",Jt),Bt.render(lt[Jt]/ct,Pe[Jt])}else if($.isInstancedMesh)Bt.renderInstances(ke,Kt,$.count);else if(te.isInstancedBufferGeometry){let lt=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Pe=Math.min(te.instanceCount,lt);Bt.renderInstances(ke,Kt,Pe)}else Bt.render(ke,Kt)};function Ce(A,V,te,Y){L!==null&&A.isNodeMaterial&&L.setObject(Y,A),st===!0&&C.setState(A,te,!1),A.transparent===!0&&A.side===Un&&A.forceSinglePass===!1?(A.side=qn,A.needsUpdate=!0,St(A,V,Y),A.side=Di,A.needsUpdate=!0,St(A,V,Y),A.side=Un):St(A,V,Y)}this.compile=function(A,V,te=null){te===null&&(te=A),L!==null&&L.renderStart(A,V,te),w=G.get(te),w.init(V),S.push(w),te.traverseVisible(function($){$.isLight&&$.layers.test(V.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),A!==te&&A.traverseVisible(function($){$.isLight&&$.layers.test(V.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),rt=this.localClippingEnabled,st=C.init(this.clippingPlanes,rt),st===!0&&C.setGlobalState(this.clippingPlanes,V),L!==null&&z.render(w.state.shadowsArray,te,V);let Y=new Set;return A.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let we=$.material;if(we)if(Array.isArray(we))for(let Be=0;Be<we.length;Be++){let ye=we[Be];Ce(ye,te,V,$),Y.add(ye)}else Ce(we,te,V,$),Y.add(we)}),w=S.pop(),L!==null&&L.renderEnd(),Y},this.compileAsync=function(A,V,te=null){let Y=this.compile(A,V,te);return new Promise($=>{function we(){if(Y.forEach(function(Be){let _e=qe.get(Be).currentProgram;(_e===void 0||_e.isReady())&&Y.delete(Be)}),Y.size===0){$(A);return}setTimeout(we,10)}Ft.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Se=null;function Ze(A){Se&&Se(A)}function nt(){Mt.stop()}function Re(){Mt.start()}let Mt=new zf;Mt.setAnimationLoop(Ze),typeof self<"u"&&Mt.setContext(self),this.setAnimationLoop=function(A){Se=A,ie.setAnimationLoop(A),A===null?Mt.stop():Mt.start()},ie.addEventListener("sessionstart",nt),ie.addEventListener("sessionend",Re),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;L!==null&&L.renderStart(A,V);let te=ie.enabled===!0&&ie.isPresenting===!0,Y=F!==null&&(se===null||te)&&F.begin(I,se);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(V),V=ie.getCamera()),A.isScene===!0&&A.onBeforeRender(I,A,V,se),w=G.get(A,S.length),w.init(V),w.state.textureUnits=Ve.getTextureUnits(),S.push(w),bt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Et.setFromArrayCamera(V):Ue.setFromProjectionMatrix(bt,hi,V.reversedDepth),rt=this.localClippingEnabled,st=C.init(this.clippingPlanes,rt),M=j.get(A,b.length),M.init(),b.push(M),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Be=I.xr.getDepthSensingMesh();Be!==null&&Ct(Be,V,-1/0,I.sortObjects)}Ct(A,V,0,I.sortObjects),M.finish(),L!==null&&L.updateLights(w.state.lightsArray),I.sortObjects===!0&&M.sort(Ge,De),zt=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,zt&&E.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),st===!0&&C.beginShadows();let $=w.state.shadowsArray;if(z.render($,A,V),st===!0&&C.endShadows(),(Y&&F.hasRenderPass())===!1){let Be=M.opaque,ye=M.transmissive;if(w.setupLights(),V.isArrayCamera){let _e=V.cameras;if(ye.length>0)for(let Ne=0,$e=_e.length;Ne<$e;Ne++){let ot=_e[Ne];fe(Be,ye,A,ot)}zt&&E.render(A);for(let Ne=0,$e=_e.length;Ne<$e;Ne++){let ot=_e[Ne];it(M,A,ot,ot.viewport)}}else ye.length>0&&fe(Be,ye,A,V),zt&&E.render(A),it(M,A,V)}se!==null&&H===0&&(Ve.updateMultisampleRenderTarget(se),Ve.updateRenderTargetMipmap(se)),Y&&F.end(I),A.isScene===!0&&A.onAfterRender(I,A,V),ee.resetDefaultState(),Z=-1,re=null,S.pop(),S.length>0?(w=S[S.length-1],Ve.setTextureUnits(w.state.textureUnits),st===!0&&C.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,b.pop(),b.length>0?M=b[b.length-1]:M=null,L!==null&&L.renderEnd()};function Ct(A,V,te,Y){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)te=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){let Be=V.isArrayCamera?Et:Ue;if(!A.frustumCulled||A.intersectsFrustum(Be)){Y&&Yt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(bt);let ye=me.update(A),_e=A.material;_e.visible&&M.push(A,ye,_e,te,Yt.z,null,V)}}else if(A.isMesh||A.isLine||A.isPoints){let Be=V.isArrayCamera?Et:Ue;if(!A.frustumCulled||A.intersectsFrustum(Be)){let ye=me.update(A),_e=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Yt.copy(A.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Yt.copy(ye.boundingSphere.center)),Yt.applyMatrix4(A.matrixWorld).applyMatrix4(bt)),Array.isArray(_e)){let Ne=ye.groups;for(let $e=0,ot=Ne.length;$e<ot;$e++){let ke=Ne[$e],vt=_e[ke.materialIndex];vt&&vt.visible&&M.push(A,ye,vt,te,Yt.z,ke,V)}}else _e.visible&&M.push(A,ye,_e,te,Yt.z,null,V)}}}let we=A.children;for(let Be=0,ye=we.length;Be<ye;Be++)Ct(we[Be],V,te,Y)}function it(A,V,te,Y){let{opaque:$,transmissive:we,transparent:Be}=A;w.setupLightsView(te),st===!0&&C.setGlobalState(I.clippingPlanes,te),Y&&Me.viewport(oe.copy(Y)),$.length>0&&Ye($,V,te),we.length>0&&Ye(we,V,te),Be.length>0&&Ye(Be,V,te),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function fe(A,V,te,Y){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Y.id]===void 0){let ke=Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Y.id]=new mn(1,1,{generateMipmaps:!0,type:ke?Rn:Qn,minFilter:wn,samples:Math.max(4,It.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tt.workingColorSpace})}let we=w.state.transmissionRenderTarget[Y.id],Be=Y.viewport||oe;we.setSize(Be.z*I.transmissionResolutionScale,Be.w*I.transmissionResolutionScale);let ye=I.getRenderTarget(),_e=I.getActiveCubeFace(),Ne=I.getActiveMipmapLevel();I.setRenderTarget(we),I.getClearColor(ae),be=I.getClearAlpha(),be<1&&I.setClearColor(16777215,.5),I.clear(),zt&&E.render(te);let $e=I.toneMapping;I.toneMapping=Fi;let ot=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),w.setupLightsView(Y),st===!0&&C.setGlobalState(I.clippingPlanes,Y),Ye(A,te,Y),Ve.updateMultisampleRenderTarget(we),Ve.updateRenderTargetMipmap(we),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let vt=0,Kt=V.length;vt<Kt;vt++){let yt=V[vt],{object:Bt,geometry:lt,material:Pe,group:nn}=yt;if(Pe.side===Un&&Bt.layers.test(Y.layers)){let ct=Pe.side;Pe.side=qn,Pe.needsUpdate=!0,ze(Bt,te,Y,lt,Pe,nn),Pe.side=ct,Pe.needsUpdate=!0,ke=!0}}ke===!0&&(Ve.updateMultisampleRenderTarget(we),Ve.updateRenderTargetMipmap(we))}I.setRenderTarget(ye,_e,Ne),I.setClearColor(ae,be),ot!==void 0&&(Y.viewport=ot),I.toneMapping=$e}function Ye(A,V,te){let Y=V.isScene===!0?V.overrideMaterial:null;for(let $=0,we=A.length;$<we;$++){let Be=A[$],{object:ye,geometry:_e,group:Ne}=Be,$e=Be.material;$e.allowOverride===!0&&Y!==null&&($e=Y),ye.layers.test(te.layers)&&ze(ye,V,te,_e,$e,Ne)}}function ze(A,V,te,Y,$,we){L!==null&&$.isNodeMaterial&&L.setObject(A,$),A.onBeforeRender(I,V,te,Y,$,we),A.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),$.onBeforeRender(I,V,te,Y,A,we),$.transparent===!0&&$.side===Un&&$.forceSinglePass===!1?($.side=qn,$.needsUpdate=!0,I.renderBufferDirect(te,V,Y,$,A,we),$.side=Di,$.needsUpdate=!0,I.renderBufferDirect(te,V,Y,$,A,we),$.side=Un):I.renderBufferDirect(te,V,Y,$,A,we),A.onAfterRender(I,V,te,Y,$,we)}function kt(A){let V=0;for(let te of A)te.texture!==null&&V++;return V}function St(A,V,te){V.isScene!==!0&&(V=Wt);let Y=qe.get(A),$=w.state.lights,we=w.state.shadowsArray,Be=$.state.version,ye=de.getParameters(A,$.state,we,V,te,w.state.lightProbeGridArray),_e=de.getProgramCacheKey(ye),Ne=Y.programs;Y.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,Y.fog=V.fog;let $e=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Y.envMap=D.get(A.envMap||Y.environment,$e),Y.envMapRotation=Y.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,Ne===void 0&&(A.addEventListener("dispose",ge),Ne=new Map,Y.programs=Ne,Y.programVariants=new Map);let ot=Ne.get(_e);if(ot!==void 0){if(Y.currentProgram===ot&&Y.lightsStateVersion===Be)return dt(A,ye),ot}else ye.uniforms=de.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,te,ye),A.onBeforeCompile(ye,I),ot=de.acquireProgram(ye,_e),Ne.set(_e,ot),Y.uniforms=ye.uniforms;let ke=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ke.clippingPlanes=C.uniform),dt(A,ye),Y.needsLights=at(A),Y.lightsStateVersion=Be,Y.needsLights&&(ke.ambientLightColor.value=$.state.ambient,ke.lightProbe.value=$.state.probe,ke.sunLights.value=$.state.sun,ke.sunLightShadows.value=$.state.sunShadow,ke.directionalLights.value=$.state.directional,ke.directionalLightShadows.value=$.state.directionalShadow,ke.spotLights.value=$.state.spot,ke.spotLightShadows.value=$.state.spotShadow,ke.rectAreaLights.value=$.state.rectArea,ke.ltc_1.value=$.state.rectAreaLTC1,ke.ltc_2.value=$.state.rectAreaLTC2,ke.pointLights.value=$.state.point,ke.pointLightShadows.value=$.state.pointShadow,ke.hemisphereLights.value=$.state.hemi,ke.sunShadowMatrix.value=$.state.sunShadowMatrix,ke.sunShadowCascade.value=$.state.sunShadowCascade,ke.directionalShadowMatrix.value=$.state.directionalShadowMatrix,ke.spotLightMatrix.value=$.state.spotLightMatrix,ke.spotLightMap.value=$.state.spotLightMap,ke.pointShadowMatrix.value=$.state.pointShadowMatrix),Y.numLightProbeGrids=kt(w.state.lightProbeGridArray),Y.currentProgram=ot,Y.uniformsList=null,ot}function tn(A,V,te,Y,$){let we=qe.get(A),Be=we.currentProgram.id+","+Y+","+$,ye=we.programVariants.get(Be);return ye===void 0?(ye=St(A,V,te),we.programVariants.set(Be,ye)):(we.currentProgram=ye,we.uniformsList=null,we.outputColorSpace=Y,we.toneMapping=$),ye}function Lt(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=qr.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function dt(A,V){let te=qe.get(A);te.outputColorSpace=V.outputColorSpace,te.batching=V.batching,te.batchingColor=V.batchingColor,te.instancing=V.instancing,te.instancingColor=V.instancingColor,te.instancingMorph=V.instancingMorph,te.skinning=V.skinning,te.morphTargets=V.morphTargets,te.morphNormals=V.morphNormals,te.morphColors=V.morphColors,te.morphTargetsCount=V.morphTargetsCount,te.numClippingPlanes=V.numClippingPlanes,te.numIntersection=V.numClipIntersection,te.vertexAlphas=V.vertexAlphas,te.vertexTangents=V.vertexTangents,te.toneMapping=V.toneMapping}function xt(A,V,te,Y,$){V.isScene!==!0&&(V=Wt),Ve.resetTextureUnits();let we=V.fog,Be=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?V.environment:null,ye=se===null?I.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Tt.workingColorSpace,_e=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ne=D.get(Y.envMap||Be,_e),$e=Y.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,ot=!!te.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),ke=!!te.morphAttributes.position,vt=!!te.morphAttributes.normal,Kt=!!te.morphAttributes.color,yt=Fi;Y.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(yt=I.toneMapping);let Bt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,lt=Bt!==void 0?Bt.length:0,Pe=qe.get(Y),nn=w.state.lights;if(st===!0&&(rt===!0||A!==re)){let sn=A===re&&Y.id===Z;C.setState(Y,A,sn)}let ct=!1,Ot=!1;Y.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==nn.state.version||$.isBatchedMesh&&Pe.batching===!1||!$.isBatchedMesh&&Pe.batching===!0||$.isBatchedMesh&&Pe.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Pe.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Pe.instancing===!1||!$.isInstancedMesh&&Pe.instancing===!0||$.isSkinnedMesh&&Pe.skinning===!1||!$.isSkinnedMesh&&Pe.skinning===!0||$.isInstancedMesh&&Pe.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Pe.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Pe.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Pe.instancingMorph===!1&&$.morphTexture!==null||Pe.envMap!==Ne||Y.fog===!0&&Pe.fog!==we||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==C.numPlanes||Pe.numIntersection!==C.numIntersection)||Pe.vertexAlphas!==$e||Pe.vertexTangents!==ot||Pe.morphTargets!==ke||Pe.morphNormals!==vt||Pe.morphColors!==Kt||Pe.morphTargetsCount!==lt||Pe.numLightProbeGrids!==kt(w.state.lightProbeGridArray)?ct=!0:(Pe.outputColorSpace!==ye||Pe.toneMapping!==yt)&&(Ot=!0):(ct=!0,Pe.__version=Y.version);let Jt=Pe.currentProgram;(ct===!0||Ot===!0)&&(Jt=Ot===!0?tn(Y,V,$,ye,yt):St(Y,V,$),L&&Y.isNodeMaterial&&L.onUpdateProgram(Y,Jt,Pe));let no=!1,fs=!1,Fs=!1,Nt=Jt.getUniforms(),En=Pe.uniforms;if(Me.useProgram(Jt.program)&&(no=!0,fs=!0,Fs=!0),Y.id!==Z&&(Z=Y.id,fs=!0),no||re!==A){Me.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Nt.setValue(X,"projectionMatrix",A.projectionMatrix),Nt.setValue(X,"viewMatrix",A.matrixWorldInverse);let _n=Nt.map.cameraPosition;_n!==void 0&&_n.setValue(X,en.setFromMatrixPosition(A.matrixWorld)),It.logarithmicDepthBuffer&&Nt.setValue(X,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Nt.setValue(X,"isOrthographic",A.isOrthographicCamera===!0),re!==A&&(re=A,fs=!0,Fs=!0)}if(Pe.needsLights&&(nn.state.sunShadowMap.length>0&&Nt.setValue(X,"sunShadowMap",nn.state.sunShadowMap,Ve),nn.state.directionalShadowMap.length>0&&Nt.setValue(X,"directionalShadowMap",nn.state.directionalShadowMap,Ve),nn.state.spotShadowMap.length>0&&Nt.setValue(X,"spotShadowMap",nn.state.spotShadowMap,Ve),nn.state.pointShadowMap.length>0&&Nt.setValue(X,"pointShadowMap",nn.state.pointShadowMap,Ve)),$.isSkinnedMesh){Nt.setOptional(X,$,"bindMatrix"),Nt.setOptional(X,$,"bindMatrixInverse");let sn=$.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Nt.setValue(X,"boneTexture",sn.boneTexture,Ve))}$.isBatchedMesh&&(Nt.setOptional(X,$,"batchingTexture"),Nt.setValue(X,"batchingTexture",$._matricesTexture,Ve),Nt.setOptional(X,$,"batchingIdTexture"),Nt.setValue(X,"batchingIdTexture",$._indirectTexture,Ve),Nt.setOptional(X,$,"batchingColorTexture"),$._colorsTexture!==null&&Nt.setValue(X,"batchingColorTexture",$._colorsTexture,Ve));let xi=te.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&U.update($,te,Jt),(fs||Pe.receiveShadow!==$.receiveShadow)&&(Pe.receiveShadow=$.receiveShadow,Nt.setValue(X,"receiveShadow",$.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&V.environment!==null&&(En.envMapIntensity.value=V.environmentIntensity),En.dfgLUT!==void 0&&(En.dfgLUT.value=ob()),fs){if(Nt.setValue(X,"toneMappingExposure",I.toneMappingExposure),Pe.needsLights&&Je(En,Fs),we&&Y.fog===!0&&B.refreshFogUniforms(En,we),B.refreshMaterialUniforms(En,Y,Te,Ie,w.state.transmissionRenderTarget[A.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let sn=x,_n=0;for(let Wi of w.state.lightProbeGridArray)Wi.texture!==null&&(sn.textures[_n]=Wi.texture,sn.min[_n]=Wi.boundingBox.min,sn.max[_n]=Wi.boundingBox.max,sn.resolution[_n]=Wi.resolution,_n++);for(let Wi in sn)sn[Wi].length=_n;En.probesSH.value=sn.textures,En.probesMin.value=sn.min,En.probesMax.value=sn.max,En.probesResolution.value=sn.resolution}qr.upload(X,Lt(Pe),En,Ve)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(qr.upload(X,Lt(Pe),En,Ve),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Nt.setValue(X,"center",$.center),Nt.setValue(X,"modelViewMatrix",$.modelViewMatrix),Nt.setValue(X,"normalMatrix",$.normalMatrix),Nt.setValue(X,"modelMatrix",$.matrixWorld),Y.uniformsGroups!==void 0){let sn=Y.uniformsGroups;for(let _n=0,Wi=sn.length;_n<Wi;_n++){let Wd=sn[_n];he.update(Wd,Jt),he.bind(Wd,Jt)}}return Jt}function Je(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.sunLights.needsUpdate=V,A.sunLightShadows.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function at(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(A,V,te){let Y=qe.get(A);Y.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),qe.get(A.texture).__webglTexture=V,qe.get(A.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:te,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){let te=qe.get(A);te.__webglFramebuffer=V,te.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,te=0){se=A,W=V,H=te;let Y=null,$=!1,we=!1;if(A){let ye=qe.get(A);if(ye.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(X.FRAMEBUFFER,ye.__webglFramebuffer),oe.copy(A.viewport),ve.copy(A.scissor),ue=A.scissorTest,Me.viewport(oe),Me.scissor(ve),Me.setScissorTest(ue),Z=-1;return}else if(ye.__webglFramebuffer===void 0)Ve.setupRenderTarget(A);else if(ye.__hasExternalTextures)Ve.rebindTextures(A,qe.get(A.texture).__webglTexture,qe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let $e=A.depthTexture;if(ye.__boundDepthTexture!==$e){if($e!==null&&qe.has($e)&&(A.width!==$e.image.width||A.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(A)}}let _e=A.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(we=!0);let Ne=qe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ne[V])?Y=Ne[V][te]:Y=Ne[V],$=!0):A.samples>0&&Ve.useMultisampledRTT(A)===!1?Y=qe.get(A).__webglMultisampledFramebuffer:Array.isArray(Ne)?Y=Ne[te]:Y=Ne,oe.copy(A.viewport),ve.copy(A.scissor),ue=A.scissorTest}else oe.copy(Fe).multiplyScalar(Te).floor(),ve.copy(tt).multiplyScalar(Te).floor(),ue=ft;if(te!==0&&(Y=k),Me.bindFramebuffer(X.FRAMEBUFFER,Y)&&Me.drawBuffers(A,Y),Me.viewport(oe),Me.scissor(ve),Me.setScissorTest(ue),$){let ye=qe.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+V,ye.__webglTexture,te)}else if(we){let ye=V;for(let _e=0;_e<A.textures.length;_e++){let Ne=qe.get(A.textures[_e]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+_e,Ne.__webglTexture,te,ye)}}else if(A!==null&&te!==0){let ye=qe.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,ye.__webglTexture,te)}Z=-1};function pt(A){let V=qe.get(A);return(V.__readFormat!==A.format||V.__readType!==A.type)&&(V.__readFormat=A.format,V.__readType=A.type,V.__formatReadable=It.textureFormatReadable(A.format),V.__typeReadable=It.textureTypeReadable(A.type)),V}this.readRenderTargetPixels=function(A,V,te,Y,$,we,Be,ye=0){if(!(A&&A.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Be!==void 0&&(_e=_e[Be],Array.isArray(_e)&&(_e=_e[0])),_e){Me.bindFramebuffer(X.FRAMEBUFFER,_e);try{let Ne=A.textures[ye],$e=Ne.format,ot=Ne.type;A.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+ye);let ke=pt(Ne);if(ke.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-Y&&te>=0&&te<=A.height-$&&X.readPixels(V,te,Y,$,Q.convert($e),Q.convert(ot),we)}finally{let Ne=se!==null?qe.get(se).__webglFramebuffer:null;Me.bindFramebuffer(X.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(A,V,te,Y,$,we,Be,ye=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Be!==void 0&&(_e=_e[Be],Array.isArray(_e)&&(_e=_e[0])),_e)if(V>=0&&V<=A.width-Y&&te>=0&&te<=A.height-$){Me.bindFramebuffer(X.FRAMEBUFFER,_e);let Ne=A.textures[ye],$e=Ne.format,ot=Ne.type;A.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+ye);let ke=pt(Ne);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,vt),X.bufferData(X.PIXEL_PACK_BUFFER,we.byteLength,X.STREAM_READ),X.readPixels(V,te,Y,$,Q.convert($e),Q.convert(ot),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let Kt=se!==null?qe.get(se).__webglFramebuffer:null;Me.bindFramebuffer(X.FRAMEBUFFER,Kt);let yt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await ff(X,yt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,vt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,we),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(vt),X.deleteSync(yt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,te=0){let Y=Math.pow(2,-te),$=Math.floor(A.image.width*Y),we=Math.floor(A.image.height*Y),Be=V!==null?V.x:0,ye=V!==null?V.y:0;Ve.setTexture2D(A,0),X.copyTexSubImage2D(X.TEXTURE_2D,te,0,0,Be,ye,$,we),Me.unbindTexture()},this.copyTextureToTexture=function(A,V,te=null,Y=null,$=0,we=0){let Be,ye,_e,Ne,$e,ot,ke,vt,Kt,yt=A.isCompressedTexture?A.mipmaps[we]:A.image;if(te!==null)Be=te.max.x-te.min.x,ye=te.max.y-te.min.y,_e=te.isBox3?te.max.z-te.min.z:1,Ne=te.min.x,$e=te.min.y,ot=te.isBox3?te.min.z:0;else{let Nt=Math.pow(2,-$);Be=Math.floor(yt.width*Nt),ye=Math.floor(yt.height*Nt),A.isDataArrayTexture?_e=yt.depth:A.isData3DTexture?_e=Math.floor(yt.depth*Nt):_e=1,Ne=0,$e=0,ot=0}Y!==null?(ke=Y.x,vt=Y.y,Kt=Y.z):(ke=0,vt=0,Kt=0);let Bt=Q.convert(V.format),lt=Q.convert(V.type),Pe;V.isData3DTexture?(Ve.setTexture3D(V,0),Pe=X.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ve.setTexture2DArray(V,0),Pe=X.TEXTURE_2D_ARRAY):(Ve.setTexture2D(V,0),Pe=X.TEXTURE_2D),Me.activeTexture(X.TEXTURE0),Me.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,V.flipY),Me.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Me.pixelStorei(X.UNPACK_ALIGNMENT,V.unpackAlignment);let nn=Me.getParameter(X.UNPACK_ROW_LENGTH),ct=Me.getParameter(X.UNPACK_IMAGE_HEIGHT),Ot=Me.getParameter(X.UNPACK_SKIP_PIXELS),Jt=Me.getParameter(X.UNPACK_SKIP_ROWS),no=Me.getParameter(X.UNPACK_SKIP_IMAGES);Me.pixelStorei(X.UNPACK_ROW_LENGTH,yt.width),Me.pixelStorei(X.UNPACK_IMAGE_HEIGHT,yt.height),Me.pixelStorei(X.UNPACK_SKIP_PIXELS,Ne),Me.pixelStorei(X.UNPACK_SKIP_ROWS,$e),Me.pixelStorei(X.UNPACK_SKIP_IMAGES,ot);let fs=A.isDataArrayTexture||A.isData3DTexture,Fs=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){let Nt=qe.get(A),En=qe.get(V),xi=qe.get(Nt.__renderTarget),sn=qe.get(En.__renderTarget);Me.bindFramebuffer(X.READ_FRAMEBUFFER,xi.__webglFramebuffer),Me.bindFramebuffer(X.DRAW_FRAMEBUFFER,sn.__webglFramebuffer);for(let _n=0;_n<_e;_n++)fs&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,qe.get(A).__webglTexture,$,ot+_n),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,qe.get(V).__webglTexture,we,Kt+_n)),X.blitFramebuffer(Ne,$e,Ne+Be,$e+ye,ke,vt,ke+Be,vt+ye,X.DEPTH_BUFFER_BIT,X.NEAREST);Me.bindFramebuffer(X.READ_FRAMEBUFFER,null),Me.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if($!==0||A.isRenderTargetTexture||qe.has(A)){let Nt=qe.get(A),En=qe.get(V);Me.bindFramebuffer(X.READ_FRAMEBUFFER,P),Me.bindFramebuffer(X.DRAW_FRAMEBUFFER,N);for(let xi=0;xi<_e;xi++)fs?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Nt.__webglTexture,$,ot+xi):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Nt.__webglTexture,$),Fs?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,En.__webglTexture,we,Kt+xi):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,En.__webglTexture,we),$!==0?X.blitFramebuffer(Ne,$e,Ne+Be,$e+ye,ke,vt,ke+Be,vt+ye,X.COLOR_BUFFER_BIT,X.NEAREST):Fs?X.copyTexSubImage3D(Pe,we,ke,vt,Kt+xi,Ne,$e,Be,ye):X.copyTexSubImage2D(Pe,we,ke,vt,Ne,$e,Be,ye);Me.bindFramebuffer(X.READ_FRAMEBUFFER,null),Me.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Fs?A.isDataTexture||A.isData3DTexture?X.texSubImage3D(Pe,we,ke,vt,Kt,Be,ye,_e,Bt,lt,yt.data):V.isCompressedArrayTexture?X.compressedTexSubImage3D(Pe,we,ke,vt,Kt,Be,ye,_e,Bt,yt.data):X.texSubImage3D(Pe,we,ke,vt,Kt,Be,ye,_e,Bt,lt,yt):A.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,we,ke,vt,Be,ye,Bt,lt,yt.data):A.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,we,ke,vt,yt.width,yt.height,Bt,yt.data):X.texSubImage2D(X.TEXTURE_2D,we,ke,vt,Be,ye,Bt,lt,yt);Me.pixelStorei(X.UNPACK_ROW_LENGTH,nn),Me.pixelStorei(X.UNPACK_IMAGE_HEIGHT,ct),Me.pixelStorei(X.UNPACK_SKIP_PIXELS,Ot),Me.pixelStorei(X.UNPACK_SKIP_ROWS,Jt),Me.pixelStorei(X.UNPACK_SKIP_IMAGES,no),we===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&X.generateMipmap(Pe),Me.unbindTexture()},this.initRenderTarget=function(A){qe.get(A).__webglFramebuffer===void 0&&Ve.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ve.setTextureCube(A,0):A.isData3DTexture?Ve.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ve.setTexture2DArray(A,0):Ve.setTexture2D(A,0),Me.unbindTexture()},this.resetState=function(){W=0,H=0,se=null,Me.reset(),ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}};function zh(i,e){if(e===dh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Wr||e===Ga){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Wr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Zf(i){let e=new Map,t=new Map,n=i.clone();return $f(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function $f(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)$f(i.children[n],e.children[n],t)}var Yl=class extends Li{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new jh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Jl(t,At.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Jl(t,At.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new od(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=rs.extractUrlBase(e);a=rs.resolveURL(c,this.path)}else a=rs.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Nr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===ip){try{a[At.KHR_BINARY_GLTF]=new ld(e)}catch(u){s&&s(u);return}r=JSON.parse(a[At.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new md(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case At.KHR_MATERIALS_UNLIT:a[u]=new qh;break;case At.KHR_DRACO_MESH_COMPRESSION:a[u]=new cd(r,this.dracoLoader);break;case At.KHR_TEXTURE_TRANSFORM:a[u]=new hd;break;case At.KHR_MESH_QUANTIZATION:a[u]=new dd;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function lb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function on(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var At={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Wh=class{constructor(e){this.parser=e,this.name=At.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ke(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Gn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ca(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ra(h),c.distance=u;break;case"spot":c=new Ea(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),zi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},qh=class{constructor(){this.name=At.KHR_MATERIALS_UNLIT}getMaterialType(){return Vn}extendParams(e,t,n){let s=[];e.color=new Ke(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Gn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,ln))}return Promise.all(s)}},Xh=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},jh=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return on(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new He(r,r)}return Promise.all(s)}},Kh=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return on(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Yh=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_DISPERSION}getMaterialType(e){return on(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Jh=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return on(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Zh=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_SHEEN}getMaterialType(e){return on(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ke(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Gn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,ln)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},$h=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return on(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Qh=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_VOLUME}getMaterialType(e){return on(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ke().setRGB(r[0],r[1],r[2],Gn),Promise.all(s)}},ed=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_IOR}getMaterialType(e){return on(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},td=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_SPECULAR}getMaterialType(e){return on(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ke().setRGB(r[0],r[1],r[2],Gn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,ln)),Promise.all(s)}},nd=class{constructor(e){this.parser=e,this.name=At.EXT_MATERIALS_BUMP}getMaterialType(e){return on(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},id=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return on(this.parser,e,this.name)!==null?Wn:null}extendMaterialParams(e,t){let n=on(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},sd=class{constructor(e){this.parser=e,this.name=At.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},rd=class{constructor(e){this.parser=e,this.name=At.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},ad=class{constructor(e){this.parser=e,this.name=At.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Jl=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(p),h,u,d,s.mode,s.filter),p})})}else return null}},od=class{constructor(e){this.name=At.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==fi.TRIANGLES&&c.mode!==fi.TRIANGLE_STRIP&&c.mode!==fi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,p=[];for(let g of u){let v=new Qe,f=new K,m=new ai,y=new K(1,1,1),_=new ba(g.geometry,g.material,d);for(let M=0;M<d;M++)l.TRANSLATION&&f.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,M),l.SCALE&&y.fromBufferAttribute(l.SCALE,M),_.setMatrixAt(M,v.compose(f,m,y));let x=null;for(let M in l)if(M==="_COLOR_0"){let w=l[M];_.instanceColor=new Zn(w.array,w.itemSize,w.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(x===null){let b=_.geometry;x=new gn,x.name=b.name;for(let S in b.attributes)x.setAttribute(S,b.attributes[S]);for(let S in b.morphAttributes)x.morphAttributes[S]=b.morphAttributes[S];b.index!==null&&x.setIndex(b.index),x.morphTargetsRelative=b.morphTargetsRelative;for(let S of b.groups)x.addGroup(S.start,S.count,S.materialIndex);b.boundingBox!==null&&(x.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(x.boundingSphere=b.boundingSphere.clone()),x.drawRange.start=b.drawRange.start,x.drawRange.count=b.drawRange.count,x.userData=Object.assign({},b.userData),_.geometry=x}let w=l[M];x.setAttribute(M,new Zn(w.array,w.itemSize,w.normalized))}an.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),p.push(_)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},ip="glTF",ja=12,Qf={JSON:1313821514,BIN:5130562},ld=class{constructor(e){this.name=At.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ja),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ip)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ja,r=new DataView(e,ja),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Qf.JSON){let c=new Uint8Array(e,ja+a,o);this.content=n.decode(c)}else if(l===Qf.BIN){let c=ja+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},cd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=At.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=fd[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=fd[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],p=jr[d.componentType];c[u]=p.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(p){for(let g in p.attributes){let v=p.attributes[g],f=l[g];f!==void 0&&(v.normalized=f)}u(p)},o,c,Gn,d)})})}},hd=class{constructor(){this.name=At.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},dd=class{constructor(){this.name=At.KHR_MESH_QUANTIZATION}},Zl=class extends Ii{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,d=u*u,p=d*u,g=e*c,v=g-c,f=-2*p+3*d,m=p-d,y=1-f,_=m-d+u;for(let x=0;x!==o;x++){let M=a[v+x+o],w=a[v+x+l]*h,b=a[g+x+o],S=a[g+x]*h;r[x]=y*M+_*w+f*b+m*S}return r}},cb=new ai,ud=class extends Zl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return cb.fromArray(r).normalize().toArray(r),r}},fi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},jr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ep={9728:Xt,9729:jt,9984:sl,9985:Vr,9986:$s,9987:wn},tp={33071:jn,33648:wr,10497:Kn},Gh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},fd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ts={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},hb={CUBICSPLINE:void 0,LINEAR:Gs,STEP:zs},Vh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function db(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Xs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Di})),i.DefaultMaterial}function tr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function zi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ub(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function fb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function pb(i){let e,t=i.extensions&&i.extensions[At.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Hh(t.attributes):e=i.indices+":"+Hh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Hh(i.targets[n]);return e}function Hh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function pd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function mb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var gb=new Qe,md=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new lb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new js(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ia(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Nr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return tr(r,o,s),zi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[At.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(rs.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Gh[s.type],o=jr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new dn(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Gh[s.type],c=jr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,v,f;if(p&&p!==u){let m=Math.floor(d/p),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,_=t.cache.get(y);_||(v=new c(o,m*p,s.count*p/h),_=new Pr(v,p/h),t.cache.add(y,_)),f=new Ir(_,l,d%p/h,g)}else o===null?v=new c(s.count*l):v=new c(o,d,s.count*l),f=new dn(v,l,g);if(s.sparse!==void 0){let m=Gh.SCALAR,y=jr[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,M=new y(a[1],_,s.sparse.count*m),w=new c(a[2],x,s.sparse.count*l);o!==null&&(f=new dn(f.array.slice(),f.itemSize,f.normalized)),f.normalized=!1;for(let b=0,S=M.length;b<S;b++){let F=M[b];if(f.setX(F,w[b*l]),l>=2&&f.setY(F,w[b*l+1]),l>=3&&f.setZ(F,w[b*l+2]),l>=4&&f.setW(F,w[b*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}f.normalized=g}return f})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=ep[d.magFilter]||jt,h.minFilter=ep[d.minFilter]||wn,h.wrapS=tp[d.wrapS]||Kn,h.wrapT=tp[d.wrapT]||Kn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Xt&&h.minFilter!==jt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(p,g){t.parse(d,p,g)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let p=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(p),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(p,g){let v=p;t.isImageBitmapLoader===!0&&(v=function(f){let m=new Sn(f);m.needsUpdate=!0,p(m)}),t.load(rs.resolveURL(d,r.path),v,void 0,g)})})}let u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),zi(d,a),d.userData.mimeType=a.mimeType||mb(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[At.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[At.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[At.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Fr,Jn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Dr,Jn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Xs}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[At.KHR_MATERIALS_UNLIT]){let u=s[At.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ke(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Gn),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,ln)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Un);let h=r.alphaMode||Vh.OPAQUE;if(h===Vh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Vh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Vn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new He(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Vn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Vn){let u=r.emissiveFactor;o.emissive=new Ke().setRGB(u[0],u[1],u[2],Gn)}return r.emissiveTexture!==void 0&&a!==Vn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,ln)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),zi(u,r),t.associations.set(u,{materials:e}),r.extensions&&tr(s,u,r),u})}createUniqueName(e){let t=qt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[At.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return np(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=pb(c),u=s[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[At.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=np(new gn,c,t),c.mode===fi.TRIANGLE_STRIP?d=d.then(p=>zh(p,Ga)):c.mode===fi.TRIANGLE_FAN&&(d=d.then(p=>zh(p,Wr))),s[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?db(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,g=h.length;p<g;p++){let v=h[p],f=a[p],m,y=c[p];if(f.mode===fi.TRIANGLES||f.mode===fi.TRIANGLE_STRIP||f.mode===fi.TRIANGLE_FAN||f.mode===void 0){let _=r.isSkinnedMesh===!0,x=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");_&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=_&&x?new ma(v,y):new Vt(v,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(f.mode===fi.LINES)m=new xa(v,y);else if(f.mode===fi.LINE_STRIP)m=new Ws(v,y);else if(f.mode===fi.LINE_LOOP)m=new va(v,y);else if(f.mode===fi.POINTS)m=new ya(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(m.geometry.morphAttributes).length>0&&fb(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),zi(m,r),f.extensions&&tr(s,m,f),t.assignFinalMaterial(m),u.push(m)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&tr(s,u[0],r),u[0];let d=new Nn;r.extensions&&tr(s,d,r),t.associations.set(d,{meshes:e});for(let p=0,g=u.length;p<g;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new pn(os.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ks(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),zi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Qe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ga(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let p=s.channels[u],g=s.samplers[p.sampler],v=p.target,f=v.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(a.push(this.getDependency("node",f)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],g=u[2],v=u[3],f=u[4],m=[];for(let _=0,x=d.length;_<x;_++){let M=d[_],w=p[_],b=g[_],S=v[_],F=f[_];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let I=n._createAnimationTracks(M,w,b,S,F);if(I)for(let T=0;T<I.length;T++)m.push(I[T])}let y=new Aa(r,void 0,m);return zi(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,gb)});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);if(h.userData.pivot!==void 0&&u.length>0){let p=h.userData.pivot,g=u[0];h.pivot=new K().fromArray(p),h.position.x-=p[0],h.position.y-=p[1],h.position.z-=p[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Lr:c.length>1?h=new Nn:c.length===1?h=c[0]:h=new an,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),zi(h,r),r.extensions&&tr(n,h,r),r.matrix!==void 0){let u=new Qe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Nn;n.name&&(r.name=s.createUniqueName(n.name)),zi(r,n),n.extensions&&tr(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(Zf(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,p]of s.associations)(d instanceof Jn||d instanceof Sn)&&u.set(d,p);return h.traverse(d=>{let p=s.associations.get(d);p!=null&&u.set(d,p)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}Ts[r.path]===Ts.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Ts[r.path]){case Ts.weights:h=ts;break;case Ts.rotation:h=ns;break;case Ts.translation:case Ts.scale:h=ws;break;default:n.itemSize===1?h=ts:h=ws;break}let u=s.interpolation!==void 0?hb[s.interpolation]:Gs,d=this._getArrayFromAccessor(n);for(let p=0,g=l.length;p<g;p++){let v=new h(l[p]+"."+Ts[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=pd(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ns?ud:Zl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function bb(i,e,t){let n=e.attributes,s=new oi;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new K(l[0],l[1],l[2]),new K(c[0],c[1],c[2])),o.normalized){let h=pd(jr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new K,l=new K;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){let v=pd(jr[d.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Yn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function np(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=fd[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Tt.workingColorSpace!==Gn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Tt.workingColorSpace}" not supported.`),zi(i,e),bb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?ub(i,e.targets,t):i})}var sp=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var y=new Uint8Array(m.length),_=0;_<m.length;++_){var x=m.charCodeAt(_);y[_]=x>96?x-97:x>64?x-39:x+4}for(var M=0,_=0;_<m.length;++_)y[M++]=y[_]<60?n[y[_]]:(y[_]-60)*64+y[++_];return y.buffer.slice(0,M)}function l(m,y,_,x,M,w,b){var S=m.exports.sbrk,F=x+3&-4,I=S(F*M),T=S(w.length),L=new Uint8Array(m.exports.memory.buffer);L.set(w,T);var k=y(I,x,M,T,w.length);if(k==0&&b&&b(I,F,M),_.set(L.subarray(I,I+x*M)),S(I-S(0)),k!=0)throw new Error("Malformed buffer data: "+k)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function p(m){var y={object:new Worker(m),pending:0,requests:{}};return y.object.onmessage=function(_){var x=_.data;y.pending-=x.count,y.requests[x.id][x.action](x.value),delete y.requests[x.id]},y}function g(m){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+f.name+";"+l.toString()+f.toString(),_=new Blob([y],{type:"text/javascript"}),x=URL.createObjectURL(_),M=u.length;M<m;++M)u[M]=p(x);for(var M=m;M<u.length;++M)u[M].object.postMessage({});u.length=m,URL.revokeObjectURL(x)}function v(m,y,_,x,M){for(var w=u[0],b=1;b<u.length;++b)u[b].pending<w.pending&&(w=u[b]);return new Promise(function(S,F){var I=new Uint8Array(_),T=++d;w.pending+=m,w.requests[T]={resolve:S,reject:F},w.object.postMessage({id:T,count:m,size:y,source:I,mode:x,filter:M},[I.buffer])})}function f(m){var y=m.data;self.ready.then(function(_){if(!y.id)return self.close();try{var x=new Uint8Array(y.count*y.size);l(_,_.exports[y.mode],x,y.count,y.size,y.source,_.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:x},[x.buffer])}catch(M){self.postMessage({id:y.id,count:y.count,action:"reject",value:M})}})}return{ready:a,supported:!0,useWorkers:function(m){g(m)},decodeVertexBuffer:function(m,y,_,x,M){l(r,r.exports.meshopt_decodeVertexBuffer,m,y,_,x,r.exports[c[M]])},decodeIndexBuffer:function(m,y,_,x){l(r,r.exports.meshopt_decodeIndexBuffer,m,y,_,x)},decodeIndexSequence:function(m,y,_,x){l(r,r.exports.meshopt_decodeIndexSequence,m,y,_,x)},decodeGltfBuffer:function(m,y,_,x,M,w){l(r,r.exports[h[M]],m,y,_,x,r.exports[c[w]])},decodeGltfBufferAsync:function(m,y,_,x,M){return u.length>0?v(m,y,_,h[x],c[M]):a.then(function(){var w=new Uint8Array(m*y);return l(r,r.exports[h[x]],w,m,y,_,r.exports[c[M]]),w})}}})();var Ee={launchGate:{anchorIds:["threshold-1","threshold-5"],starts:.001,openBy:.013,yaw:0,halfExtents:[.36,1.25],passage:[.017,.0235]},openingCameras:{desktop:{position:[0,1.6,1],target:[-15,-1,-245],fov:46},phone:{position:[0,1.6,1],target:[-59,-22,-245],fov:64}},wordAnchors:[{id:"threshold-4",beat:"threshold",slot:3,position:[9,2.4,-18],pier:209},{id:"threshold-6",beat:"threshold",slot:5,position:[-16.2,2.4,-30],pier:239},{id:"hall-705",beat:"flood",slot:6,position:[-9,2.4,-126],pier:704},{id:"hall-706",beat:"flood",slot:2,position:[-16.2,2.4,-126],pier:705},{id:"hall-707",beat:"flood",slot:5,position:[-23.4,2.4,-126],pier:706},{id:"hall-708",beat:"flood",slot:1,position:[-30.6,2.4,-126],pier:707},{id:"hall-709",beat:"flood",slot:4,position:[-37.8,2.4,-126],pier:708},{id:"hall-710",beat:"flood",slot:0,position:[-45,2.4,-126],pier:709},{id:"hall-711",beat:"flood",slot:3,position:[-52.2,2.4,-126],pier:710},{id:"hall-712",beat:"flood",slot:6,position:[-59.4,2.4,-126],pier:711},{id:"hall-713",beat:"flood",slot:2,position:[-66.6,2.4,-126],pier:712},{id:"hall-714",beat:"flood",slot:5,position:[-73.8,2.4,-126],pier:713},{id:"hall-715",beat:"flood",slot:1,position:[-81,2.4,-126],pier:714},{id:"hall-716",beat:"flood",slot:5,position:[-88.2,2.4,-126],pier:715},{id:"hall-717",beat:"flood",slot:1,position:[-95.4,2.4,-126],pier:716},{id:"hall-718",beat:"flood",slot:4,position:[-102.6,2.4,-126],pier:717},{id:"hall-719",beat:"flood",slot:0,position:[-109.8,2.4,-126],pier:718},{id:"hall-720",beat:"flood",slot:3,position:[-117,2.4,-126],pier:719},{id:"hall-721",beat:"flood",slot:6,position:[-124.2,2.4,-126],pier:720},{id:"hall-722",beat:"flood",slot:2,position:[-131.4,2.4,-126],pier:721},{id:"hall-723",beat:"flood",slot:5,position:[-138.6,2.4,-126],pier:722},{id:"hall-724",beat:"flood",slot:1,position:[-145.8,2.4,-126],pier:723},{id:"hall-725",beat:"flood",slot:4,position:[-153,2.4,-126],pier:724},{id:"hall-726",beat:"flood",slot:0,position:[-160.2,2.4,-126],pier:725},{id:"hall-727",beat:"flood",slot:4,position:[-167.4,2.4,-126],pier:726},{id:"hall-728",beat:"flood",slot:0,position:[-174.6,2.4,-126],pier:727},{id:"hall-729",beat:"flood",slot:3,position:[-181.8,2.4,-126],pier:728},{id:"hall-730",beat:"flood",slot:6,position:[-189,2.4,-126],pier:729},{id:"hall-731",beat:"flood",slot:2,position:[-196.2,2.4,-126],pier:730},{id:"hall-732",beat:"flood",slot:5,position:[-203.4,2.4,-126],pier:731},{id:"hall-733",beat:"flood",slot:1,position:[-210.6,2.4,-126],pier:732},{id:"hall-734",beat:"flood",slot:4,position:[-217.8,2.4,-126],pier:733},{id:"hall-735",beat:"flood",slot:0,position:[9,2.4,-126],pier:734},{id:"hall-736",beat:"flood",slot:3,position:[16.2,2.4,-126],pier:735},{id:"hall-737",beat:"flood",slot:6,position:[23.4,2.4,-126],pier:736},{id:"hall-738",beat:"flood",slot:3,position:[30.6,2.4,-126],pier:737},{id:"hall-739",beat:"flood",slot:6,position:[37.8,2.4,-126],pier:738},{id:"hall-740",beat:"flood",slot:2,position:[45,2.4,-126],pier:739},{id:"hall-741",beat:"flood",slot:5,position:[52.2,2.4,-126],pier:740},{id:"hall-742",beat:"flood",slot:1,position:[59.4,2.4,-126],pier:741},{id:"hall-743",beat:"flood",slot:4,position:[66.6,2.4,-126],pier:742},{id:"hall-744",beat:"flood",slot:0,position:[73.8,2.4,-126],pier:743},{id:"hall-745",beat:"flood",slot:3,position:[81,2.4,-126],pier:744},{id:"hall-746",beat:"flood",slot:6,position:[88.2,2.4,-126],pier:745},{id:"hall-747",beat:"flood",slot:2,position:[95.4,2.4,-126],pier:746},{id:"hall-748",beat:"flood",slot:5,position:[102.6,2.4,-126],pier:747},{id:"hall-749",beat:"flood",slot:2,position:[109.8,2.4,-126],pier:748},{id:"hall-750",beat:"flood",slot:5,position:[117,2.4,-126],pier:749},{id:"hall-751",beat:"flood",slot:1,position:[124.2,2.4,-126],pier:750},{id:"hall-752",beat:"flood",slot:4,position:[131.4,2.4,-126],pier:751},{id:"hall-753",beat:"flood",slot:0,position:[138.6,2.4,-126],pier:752},{id:"hall-754",beat:"flood",slot:3,position:[145.8,2.4,-126],pier:753},{id:"hall-755",beat:"flood",slot:6,position:[153,2.4,-126],pier:754},{id:"hall-756",beat:"flood",slot:2,position:[160.2,2.4,-126],pier:755},{id:"hall-757",beat:"flood",slot:5,position:[167.4,2.4,-126],pier:756},{id:"hall-758",beat:"flood",slot:1,position:[174.6,2.4,-126],pier:757},{id:"hall-759",beat:"flood",slot:4,position:[181.8,2.4,-126],pier:758},{id:"hall-760",beat:"flood",slot:1,position:[189,2.4,-126],pier:759},{id:"hall-761",beat:"flood",slot:4,position:[196.2,2.4,-126],pier:760},{id:"hall-762",beat:"flood",slot:0,position:[203.4,2.4,-126],pier:761},{id:"hall-763",beat:"flood",slot:3,position:[210.6,2.4,-126],pier:762},{id:"hall-764",beat:"flood",slot:6,position:[217.8,2.4,-126],pier:763},{id:"hall-765",beat:"flood",slot:2,position:[-9,2.4,-138],pier:764},{id:"hall-766",beat:"flood",slot:5,position:[-16.2,2.4,-138],pier:765},{id:"hall-767",beat:"flood",slot:1,position:[-23.4,2.4,-138],pier:766},{id:"hall-768",beat:"flood",slot:4,position:[-30.6,2.4,-138],pier:767},{id:"hall-769",beat:"flood",slot:0,position:[-37.8,2.4,-138],pier:768},{id:"hall-770",beat:"flood",slot:3,position:[-45,2.4,-138],pier:769},{id:"hall-771",beat:"flood",slot:0,position:[-52.2,2.4,-138],pier:770},{id:"hall-772",beat:"flood",slot:3,position:[-59.4,2.4,-138],pier:771},{id:"hall-773",beat:"flood",slot:6,position:[-66.6,2.4,-138],pier:772},{id:"hall-774",beat:"flood",slot:2,position:[-73.8,2.4,-138],pier:773},{id:"hall-775",beat:"flood",slot:5,position:[-81,2.4,-138],pier:774},{id:"hall-776",beat:"flood",slot:1,position:[-88.2,2.4,-138],pier:775},{id:"hall-777",beat:"flood",slot:4,position:[-95.4,2.4,-138],pier:776},{id:"hall-778",beat:"flood",slot:0,position:[-102.6,2.4,-138],pier:777},{id:"hall-779",beat:"flood",slot:3,position:[-109.8,2.4,-138],pier:778},{id:"hall-780",beat:"flood",slot:6,position:[-117,2.4,-138],pier:779},{id:"hall-781",beat:"flood",slot:2,position:[-124.2,2.4,-138],pier:780},{id:"hall-782",beat:"flood",slot:6,position:[-131.4,2.4,-138],pier:781},{id:"hall-783",beat:"flood",slot:2,position:[-138.6,2.4,-138],pier:782},{id:"hall-784",beat:"flood",slot:5,position:[-145.8,2.4,-138],pier:783},{id:"hall-785",beat:"flood",slot:1,position:[-153,2.4,-138],pier:784},{id:"hall-786",beat:"flood",slot:4,position:[-160.2,2.4,-138],pier:785},{id:"hall-787",beat:"flood",slot:0,position:[-167.4,2.4,-138],pier:786},{id:"hall-788",beat:"flood",slot:3,position:[-174.6,2.4,-138],pier:787},{id:"hall-789",beat:"flood",slot:6,position:[-181.8,2.4,-138],pier:788},{id:"hall-790",beat:"flood",slot:2,position:[-189,2.4,-138],pier:789},{id:"hall-791",beat:"flood",slot:5,position:[-196.2,2.4,-138],pier:790},{id:"hall-792",beat:"flood",slot:1,position:[-203.4,2.4,-138],pier:791},{id:"hall-793",beat:"flood",slot:5,position:[-210.6,2.4,-138],pier:792},{id:"hall-794",beat:"flood",slot:1,position:[-217.8,2.4,-138],pier:793},{id:"hall-795",beat:"flood",slot:4,position:[9,2.4,-138],pier:794},{id:"hall-796",beat:"flood",slot:0,position:[16.2,2.4,-138],pier:795},{id:"hall-797",beat:"flood",slot:3,position:[23.4,2.4,-138],pier:796},{id:"hall-798",beat:"flood",slot:6,position:[30.6,2.4,-138],pier:797},{id:"hall-799",beat:"flood",slot:2,position:[37.8,2.4,-138],pier:798},{id:"hall-800",beat:"flood",slot:5,position:[45,2.4,-138],pier:799},{id:"hall-801",beat:"flood",slot:1,position:[52.2,2.4,-138],pier:800},{id:"hall-802",beat:"flood",slot:4,position:[59.4,2.4,-138],pier:801},{id:"hall-803",beat:"flood",slot:0,position:[66.6,2.4,-138],pier:802},{id:"hall-804",beat:"flood",slot:4,position:[73.8,2.4,-138],pier:803},{id:"hall-805",beat:"flood",slot:0,position:[81,2.4,-138],pier:804},{id:"hall-806",beat:"flood",slot:3,position:[88.2,2.4,-138],pier:805},{id:"hall-807",beat:"flood",slot:6,position:[95.4,2.4,-138],pier:806},{id:"hall-808",beat:"flood",slot:2,position:[102.6,2.4,-138],pier:807},{id:"hall-809",beat:"flood",slot:5,position:[109.8,2.4,-138],pier:808},{id:"hall-810",beat:"flood",slot:1,position:[117,2.4,-138],pier:809},{id:"hall-811",beat:"flood",slot:4,position:[124.2,2.4,-138],pier:810},{id:"hall-812",beat:"flood",slot:0,position:[131.4,2.4,-138],pier:811},{id:"hall-813",beat:"flood",slot:3,position:[138.6,2.4,-138],pier:812},{id:"hall-814",beat:"flood",slot:6,position:[145.8,2.4,-138],pier:813},{id:"hall-815",beat:"flood",slot:3,position:[153,2.4,-138],pier:814},{id:"hall-816",beat:"flood",slot:6,position:[160.2,2.4,-138],pier:815},{id:"hall-817",beat:"flood",slot:2,position:[167.4,2.4,-138],pier:816},{id:"hall-818",beat:"flood",slot:5,position:[174.6,2.4,-138],pier:817},{id:"hall-819",beat:"flood",slot:1,position:[181.8,2.4,-138],pier:818},{id:"hall-820",beat:"flood",slot:4,position:[189,2.4,-138],pier:819},{id:"hall-821",beat:"flood",slot:0,position:[196.2,2.4,-138],pier:820},{id:"hall-822",beat:"flood",slot:3,position:[203.4,2.4,-138],pier:821},{id:"hall-823",beat:"flood",slot:6,position:[210.6,2.4,-138],pier:822},{id:"hall-824",beat:"flood",slot:2,position:[217.8,2.4,-138],pier:823},{id:"hall-825",beat:"flood",slot:5,position:[-9,2.4,-150],pier:824},{id:"hall-826",beat:"flood",slot:2,position:[-16.2,2.4,-150],pier:825},{id:"hall-827",beat:"flood",slot:5,position:[-23.4,2.4,-150],pier:826},{id:"hall-828",beat:"flood",slot:1,position:[-30.6,2.4,-150],pier:827},{id:"hall-829",beat:"flood",slot:4,position:[-37.8,2.4,-150],pier:828},{id:"hall-830",beat:"flood",slot:0,position:[-45,2.4,-150],pier:829},{id:"hall-831",beat:"flood",slot:3,position:[-52.2,2.4,-150],pier:830},{id:"hall-832",beat:"flood",slot:6,position:[-59.4,2.4,-150],pier:831},{id:"hall-833",beat:"flood",slot:2,position:[-66.6,2.4,-150],pier:832},{id:"hall-834",beat:"flood",slot:5,position:[-73.8,2.4,-150],pier:833},{id:"hall-835",beat:"flood",slot:1,position:[-81,2.4,-150],pier:834},{id:"hall-836",beat:"flood",slot:4,position:[-88.2,2.4,-150],pier:835},{id:"hall-837",beat:"flood",slot:1,position:[-95.4,2.4,-150],pier:836},{id:"hall-838",beat:"flood",slot:4,position:[-102.6,2.4,-150],pier:837},{id:"hall-839",beat:"flood",slot:0,position:[-109.8,2.4,-150],pier:838},{id:"hall-840",beat:"flood",slot:3,position:[-117,2.4,-150],pier:839},{id:"hall-841",beat:"flood",slot:6,position:[-124.2,2.4,-150],pier:840},{id:"hall-842",beat:"flood",slot:2,position:[-131.4,2.4,-150],pier:841},{id:"hall-843",beat:"flood",slot:5,position:[-138.6,2.4,-150],pier:842},{id:"hall-844",beat:"flood",slot:1,position:[-145.8,2.4,-150],pier:843},{id:"hall-845",beat:"flood",slot:4,position:[-153,2.4,-150],pier:844},{id:"hall-846",beat:"flood",slot:0,position:[-160.2,2.4,-150],pier:845},{id:"hall-847",beat:"flood",slot:3,position:[-167.4,2.4,-150],pier:846},{id:"hall-848",beat:"flood",slot:0,position:[-174.6,2.4,-150],pier:847},{id:"hall-849",beat:"flood",slot:3,position:[-181.8,2.4,-150],pier:848},{id:"hall-850",beat:"flood",slot:6,position:[-189,2.4,-150],pier:849},{id:"hall-851",beat:"flood",slot:2,position:[-196.2,2.4,-150],pier:850},{id:"hall-852",beat:"flood",slot:5,position:[-203.4,2.4,-150],pier:851},{id:"hall-853",beat:"flood",slot:1,position:[-210.6,2.4,-150],pier:852},{id:"hall-854",beat:"flood",slot:4,position:[-217.8,2.4,-150],pier:853},{id:"hall-855",beat:"flood",slot:0,position:[9,2.4,-150],pier:854},{id:"hall-856",beat:"flood",slot:3,position:[16.2,2.4,-150],pier:855},{id:"hall-857",beat:"flood",slot:6,position:[23.4,2.4,-150],pier:856},{id:"hall-858",beat:"flood",slot:2,position:[30.6,2.4,-150],pier:857},{id:"hall-859",beat:"flood",slot:6,position:[37.8,2.4,-150],pier:858},{id:"hall-860",beat:"flood",slot:2,position:[45,2.4,-150],pier:859},{id:"hall-861",beat:"flood",slot:5,position:[52.2,2.4,-150],pier:860},{id:"hall-862",beat:"flood",slot:1,position:[59.4,2.4,-150],pier:861},{id:"hall-863",beat:"flood",slot:4,position:[66.6,2.4,-150],pier:862},{id:"hall-864",beat:"flood",slot:0,position:[73.8,2.4,-150],pier:863},{id:"hall-865",beat:"flood",slot:3,position:[81,2.4,-150],pier:864},{id:"hall-866",beat:"flood",slot:6,position:[88.2,2.4,-150],pier:865},{id:"hall-867",beat:"flood",slot:2,position:[95.4,2.4,-150],pier:866},{id:"hall-868",beat:"flood",slot:5,position:[102.6,2.4,-150],pier:867},{id:"hall-869",beat:"flood",slot:1,position:[109.8,2.4,-150],pier:868},{id:"hall-870",beat:"flood",slot:5,position:[117,2.4,-150],pier:869},{id:"hall-871",beat:"flood",slot:1,position:[124.2,2.4,-150],pier:870},{id:"hall-872",beat:"flood",slot:4,position:[131.4,2.4,-150],pier:871},{id:"hall-873",beat:"flood",slot:0,position:[138.6,2.4,-150],pier:872},{id:"hall-874",beat:"flood",slot:3,position:[145.8,2.4,-150],pier:873},{id:"hall-875",beat:"flood",slot:6,position:[153,2.4,-150],pier:874},{id:"hall-876",beat:"flood",slot:2,position:[160.2,2.4,-150],pier:875},{id:"hall-877",beat:"flood",slot:5,position:[167.4,2.4,-150],pier:876},{id:"hall-878",beat:"flood",slot:1,position:[174.6,2.4,-150],pier:877},{id:"hall-879",beat:"flood",slot:4,position:[181.8,2.4,-150],pier:878},{id:"hall-880",beat:"flood",slot:0,position:[189,2.4,-150],pier:879},{id:"hall-881",beat:"flood",slot:4,position:[196.2,2.4,-150],pier:880},{id:"hall-882",beat:"flood",slot:0,position:[203.4,2.4,-150],pier:881},{id:"hall-883",beat:"flood",slot:3,position:[210.6,2.4,-150],pier:882},{id:"hall-884",beat:"flood",slot:6,position:[217.8,2.4,-150],pier:883},{id:"hall-888",beat:"flood",slot:4,position:[-37.8,2.4,-162],pier:887},{id:"hall-889",beat:"flood",slot:0,position:[-45,2.4,-162],pier:888},{id:"hall-890",beat:"flood",slot:3,position:[-52.2,2.4,-162],pier:889},{id:"hall-891",beat:"flood",slot:6,position:[-59.4,2.4,-162],pier:890},{id:"hall-892",beat:"flood",slot:3,position:[-66.6,2.4,-162],pier:891},{id:"hall-893",beat:"flood",slot:6,position:[-73.8,2.4,-162],pier:892},{id:"hall-894",beat:"flood",slot:2,position:[-81,2.4,-162],pier:893},{id:"hall-895",beat:"flood",slot:5,position:[-88.2,2.4,-162],pier:894},{id:"hall-896",beat:"flood",slot:1,position:[-95.4,2.4,-162],pier:895},{id:"hall-897",beat:"flood",slot:4,position:[-102.6,2.4,-162],pier:896},{id:"hall-898",beat:"flood",slot:0,position:[-109.8,2.4,-162],pier:897},{id:"hall-899",beat:"flood",slot:3,position:[-117,2.4,-162],pier:898},{id:"hall-900",beat:"flood",slot:6,position:[-124.2,2.4,-162],pier:899},{id:"hall-901",beat:"flood",slot:2,position:[-131.4,2.4,-162],pier:900},{id:"hall-902",beat:"flood",slot:5,position:[-138.6,2.4,-162],pier:901},{id:"hall-903",beat:"flood",slot:2,position:[-145.8,2.4,-162],pier:902},{id:"hall-904",beat:"flood",slot:5,position:[-153,2.4,-162],pier:903},{id:"hall-905",beat:"flood",slot:1,position:[-160.2,2.4,-162],pier:904},{id:"hall-906",beat:"flood",slot:4,position:[-167.4,2.4,-162],pier:905},{id:"hall-907",beat:"flood",slot:0,position:[-174.6,2.4,-162],pier:906},{id:"hall-908",beat:"flood",slot:3,position:[-181.8,2.4,-162],pier:907},{id:"hall-909",beat:"flood",slot:6,position:[-189,2.4,-162],pier:908},{id:"hall-910",beat:"flood",slot:2,position:[-196.2,2.4,-162],pier:909},{id:"hall-911",beat:"flood",slot:5,position:[-203.4,2.4,-162],pier:910},{id:"hall-912",beat:"flood",slot:1,position:[-210.6,2.4,-162],pier:911},{id:"hall-913",beat:"flood",slot:4,position:[-217.8,2.4,-162],pier:912},{id:"hall-918",beat:"flood",slot:6,position:[37.8,2.4,-162],pier:917},{id:"hall-919",beat:"flood",slot:2,position:[45,2.4,-162],pier:918},{id:"hall-920",beat:"flood",slot:5,position:[52.2,2.4,-162],pier:919},{id:"hall-921",beat:"flood",slot:1,position:[59.4,2.4,-162],pier:920},{id:"hall-922",beat:"flood",slot:4,position:[66.6,2.4,-162],pier:921},{id:"hall-923",beat:"flood",slot:0,position:[73.8,2.4,-162],pier:922},{id:"hall-924",beat:"flood",slot:3,position:[81,2.4,-162],pier:923},{id:"hall-925",beat:"flood",slot:0,position:[88.2,2.4,-162],pier:924},{id:"hall-926",beat:"flood",slot:3,position:[95.4,2.4,-162],pier:925},{id:"hall-927",beat:"flood",slot:6,position:[102.6,2.4,-162],pier:926},{id:"hall-928",beat:"flood",slot:2,position:[109.8,2.4,-162],pier:927},{id:"hall-929",beat:"flood",slot:5,position:[117,2.4,-162],pier:928},{id:"hall-930",beat:"flood",slot:1,position:[124.2,2.4,-162],pier:929},{id:"hall-931",beat:"flood",slot:4,position:[131.4,2.4,-162],pier:930},{id:"hall-932",beat:"flood",slot:0,position:[138.6,2.4,-162],pier:931},{id:"hall-933",beat:"flood",slot:3,position:[145.8,2.4,-162],pier:932},{id:"hall-934",beat:"flood",slot:6,position:[153,2.4,-162],pier:933},{id:"hall-935",beat:"flood",slot:2,position:[160.2,2.4,-162],pier:934},{id:"hall-936",beat:"flood",slot:6,position:[167.4,2.4,-162],pier:935},{id:"hall-937",beat:"flood",slot:2,position:[174.6,2.4,-162],pier:936},{id:"hall-938",beat:"flood",slot:5,position:[181.8,2.4,-162],pier:937},{id:"hall-939",beat:"flood",slot:1,position:[189,2.4,-162],pier:938},{id:"hall-940",beat:"flood",slot:4,position:[196.2,2.4,-162],pier:939},{id:"hall-941",beat:"flood",slot:0,position:[203.4,2.4,-162],pier:940},{id:"hall-942",beat:"flood",slot:3,position:[210.6,2.4,-162],pier:941},{id:"hall-943",beat:"flood",slot:6,position:[217.8,2.4,-162],pier:942},{id:"direction-944",beat:"threshold",slot:0,position:[-9,2.4,-174],pier:943},{id:"hall-945",beat:"flood",slot:5,position:[-37.8,2.4,-174],pier:944},{id:"hall-946",beat:"flood",slot:1,position:[-45,2.4,-174],pier:945},{id:"hall-947",beat:"flood",slot:5,position:[-52.2,2.4,-174],pier:946},{id:"hall-948",beat:"flood",slot:1,position:[-59.4,2.4,-174],pier:947},{id:"hall-949",beat:"flood",slot:4,position:[-66.6,2.4,-174],pier:948},{id:"hall-950",beat:"flood",slot:0,position:[-73.8,2.4,-174],pier:949},{id:"hall-951",beat:"flood",slot:3,position:[-81,2.4,-174],pier:950},{id:"hall-952",beat:"flood",slot:6,position:[-88.2,2.4,-174],pier:951},{id:"hall-953",beat:"flood",slot:2,position:[-95.4,2.4,-174],pier:952},{id:"hall-954",beat:"flood",slot:5,position:[-102.6,2.4,-174],pier:953},{id:"hall-955",beat:"flood",slot:1,position:[-109.8,2.4,-174],pier:954},{id:"hall-956",beat:"flood",slot:4,position:[-117,2.4,-174],pier:955},{id:"hall-957",beat:"flood",slot:0,position:[-124.2,2.4,-174],pier:956},{id:"hall-958",beat:"flood",slot:4,position:[-131.4,2.4,-174],pier:957},{id:"hall-959",beat:"flood",slot:0,position:[-138.6,2.4,-174],pier:958},{id:"hall-960",beat:"flood",slot:3,position:[-145.8,2.4,-174],pier:959},{id:"hall-961",beat:"flood",slot:6,position:[-153,2.4,-174],pier:960},{id:"hall-962",beat:"flood",slot:2,position:[-160.2,2.4,-174],pier:961},{id:"hall-963",beat:"flood",slot:5,position:[-167.4,2.4,-174],pier:962},{id:"hall-964",beat:"flood",slot:1,position:[-174.6,2.4,-174],pier:963},{id:"hall-965",beat:"flood",slot:4,position:[-181.8,2.4,-174],pier:964},{id:"hall-966",beat:"flood",slot:0,position:[-189,2.4,-174],pier:965},{id:"hall-967",beat:"flood",slot:3,position:[-196.2,2.4,-174],pier:966},{id:"hall-968",beat:"flood",slot:6,position:[-203.4,2.4,-174],pier:967},{id:"hall-969",beat:"flood",slot:3,position:[-210.6,2.4,-174],pier:968},{id:"hall-970",beat:"flood",slot:6,position:[-217.8,2.4,-174],pier:969},{id:"direction-971",beat:"threshold",slot:3,position:[9,2.4,-174],pier:970},{id:"hall-975",beat:"flood",slot:0,position:[37.8,2.4,-174],pier:974},{id:"hall-976",beat:"flood",slot:3,position:[45,2.4,-174],pier:975},{id:"hall-977",beat:"flood",slot:6,position:[52.2,2.4,-174],pier:976},{id:"hall-978",beat:"flood",slot:2,position:[59.4,2.4,-174],pier:977},{id:"hall-979",beat:"flood",slot:5,position:[66.6,2.4,-174],pier:978},{id:"hall-980",beat:"flood",slot:2,position:[73.8,2.4,-174],pier:979},{id:"hall-981",beat:"flood",slot:5,position:[81,2.4,-174],pier:980},{id:"hall-982",beat:"flood",slot:1,position:[88.2,2.4,-174],pier:981},{id:"hall-983",beat:"flood",slot:4,position:[95.4,2.4,-174],pier:982},{id:"hall-984",beat:"flood",slot:0,position:[102.6,2.4,-174],pier:983},{id:"hall-985",beat:"flood",slot:3,position:[109.8,2.4,-174],pier:984},{id:"hall-986",beat:"flood",slot:6,position:[117,2.4,-174],pier:985},{id:"hall-987",beat:"flood",slot:2,position:[124.2,2.4,-174],pier:986},{id:"hall-988",beat:"flood",slot:5,position:[131.4,2.4,-174],pier:987},{id:"hall-989",beat:"flood",slot:1,position:[138.6,2.4,-174],pier:988},{id:"hall-990",beat:"flood",slot:4,position:[145.8,2.4,-174],pier:989},{id:"hall-991",beat:"flood",slot:1,position:[153,2.4,-174],pier:990},{id:"hall-992",beat:"flood",slot:4,position:[160.2,2.4,-174],pier:991},{id:"hall-993",beat:"flood",slot:0,position:[167.4,2.4,-174],pier:992},{id:"hall-994",beat:"flood",slot:3,position:[174.6,2.4,-174],pier:993},{id:"hall-995",beat:"flood",slot:6,position:[181.8,2.4,-174],pier:994},{id:"hall-996",beat:"flood",slot:2,position:[189,2.4,-174],pier:995},{id:"hall-997",beat:"flood",slot:5,position:[196.2,2.4,-174],pier:996},{id:"hall-998",beat:"flood",slot:1,position:[203.4,2.4,-174],pier:997},{id:"hall-999",beat:"flood",slot:4,position:[210.6,2.4,-174],pier:998},{id:"hall-1000",beat:"flood",slot:0,position:[217.8,2.4,-174],pier:999},{id:"hall-1001",beat:"flood",slot:3,position:[-45,2.4,-186],pier:1e3},{id:"hall-1002",beat:"flood",slot:0,position:[-52.2,2.4,-186],pier:1001},{id:"hall-1003",beat:"flood",slot:3,position:[-59.4,2.4,-186],pier:1002},{id:"hall-1004",beat:"flood",slot:6,position:[-66.6,2.4,-186],pier:1003},{id:"hall-1005",beat:"flood",slot:2,position:[-73.8,2.4,-186],pier:1004},{id:"hall-1006",beat:"flood",slot:5,position:[-81,2.4,-186],pier:1005},{id:"hall-1007",beat:"flood",slot:1,position:[-88.2,2.4,-186],pier:1006},{id:"hall-1008",beat:"flood",slot:4,position:[-95.4,2.4,-186],pier:1007},{id:"hall-1009",beat:"flood",slot:0,position:[-102.6,2.4,-186],pier:1008},{id:"hall-1010",beat:"flood",slot:3,position:[-109.8,2.4,-186],pier:1009},{id:"hall-1011",beat:"flood",slot:6,position:[-117,2.4,-186],pier:1010},{id:"hall-1012",beat:"flood",slot:2,position:[-124.2,2.4,-186],pier:1011},{id:"hall-1013",beat:"flood",slot:6,position:[-131.4,2.4,-186],pier:1012},{id:"hall-1014",beat:"flood",slot:2,position:[-138.6,2.4,-186],pier:1013},{id:"hall-1015",beat:"flood",slot:5,position:[-145.8,2.4,-186],pier:1014},{id:"hall-1016",beat:"flood",slot:1,position:[-153,2.4,-186],pier:1015},{id:"hall-1017",beat:"flood",slot:4,position:[-160.2,2.4,-186],pier:1016},{id:"hall-1018",beat:"flood",slot:0,position:[-167.4,2.4,-186],pier:1017},{id:"hall-1019",beat:"flood",slot:3,position:[-174.6,2.4,-186],pier:1018},{id:"hall-1020",beat:"flood",slot:6,position:[-181.8,2.4,-186],pier:1019},{id:"hall-1021",beat:"flood",slot:2,position:[-189,2.4,-186],pier:1020},{id:"hall-1022",beat:"flood",slot:5,position:[-196.2,2.4,-186],pier:1021},{id:"hall-1023",beat:"flood",slot:1,position:[-203.4,2.4,-186],pier:1022},{id:"hall-1024",beat:"flood",slot:5,position:[-210.6,2.4,-186],pier:1023},{id:"hall-1025",beat:"flood",slot:1,position:[-217.8,2.4,-186],pier:1024},{id:"hall-1030",beat:"flood",slot:2,position:[37.8,2.4,-186],pier:1029},{id:"hall-1031",beat:"flood",slot:5,position:[45,2.4,-186],pier:1030},{id:"hall-1032",beat:"flood",slot:1,position:[52.2,2.4,-186],pier:1031},{id:"hall-1033",beat:"flood",slot:4,position:[59.4,2.4,-186],pier:1032},{id:"hall-1034",beat:"flood",slot:0,position:[66.6,2.4,-186],pier:1033},{id:"hall-1035",beat:"flood",slot:4,position:[73.8,2.4,-186],pier:1034},{id:"hall-1036",beat:"flood",slot:0,position:[81,2.4,-186],pier:1035},{id:"hall-1037",beat:"flood",slot:3,position:[88.2,2.4,-186],pier:1036},{id:"hall-1038",beat:"flood",slot:6,position:[95.4,2.4,-186],pier:1037},{id:"hall-1039",beat:"flood",slot:2,position:[102.6,2.4,-186],pier:1038},{id:"hall-1040",beat:"flood",slot:5,position:[109.8,2.4,-186],pier:1039},{id:"hall-1041",beat:"flood",slot:1,position:[117,2.4,-186],pier:1040},{id:"hall-1042",beat:"flood",slot:4,position:[124.2,2.4,-186],pier:1041},{id:"hall-1043",beat:"flood",slot:0,position:[131.4,2.4,-186],pier:1042},{id:"hall-1044",beat:"flood",slot:3,position:[138.6,2.4,-186],pier:1043},{id:"hall-1045",beat:"flood",slot:6,position:[145.8,2.4,-186],pier:1044},{id:"hall-1046",beat:"flood",slot:3,position:[153,2.4,-186],pier:1045},{id:"hall-1047",beat:"flood",slot:6,position:[160.2,2.4,-186],pier:1046},{id:"hall-1048",beat:"flood",slot:2,position:[167.4,2.4,-186],pier:1047},{id:"hall-1049",beat:"flood",slot:5,position:[174.6,2.4,-186],pier:1048},{id:"hall-1050",beat:"flood",slot:1,position:[181.8,2.4,-186],pier:1049},{id:"hall-1051",beat:"flood",slot:4,position:[189,2.4,-186],pier:1050},{id:"hall-1052",beat:"flood",slot:0,position:[196.2,2.4,-186],pier:1051},{id:"hall-1053",beat:"flood",slot:3,position:[203.4,2.4,-186],pier:1052},{id:"hall-1054",beat:"flood",slot:6,position:[210.6,2.4,-186],pier:1053},{id:"hall-1055",beat:"flood",slot:2,position:[217.8,2.4,-186],pier:1054},{id:"hall-1056",beat:"flood",slot:5,position:[-45,2.4,-198],pier:1055},{id:"hall-1057",beat:"flood",slot:2,position:[-52.2,2.4,-198],pier:1056},{id:"hall-1058",beat:"flood",slot:5,position:[-59.4,2.4,-198],pier:1057},{id:"hall-1059",beat:"flood",slot:1,position:[-66.6,2.4,-198],pier:1058},{id:"hall-1060",beat:"flood",slot:4,position:[-73.8,2.4,-198],pier:1059},{id:"hall-1061",beat:"flood",slot:0,position:[-81,2.4,-198],pier:1060},{id:"hall-1062",beat:"flood",slot:3,position:[-88.2,2.4,-198],pier:1061},{id:"hall-1063",beat:"flood",slot:6,position:[-95.4,2.4,-198],pier:1062},{id:"hall-1064",beat:"flood",slot:2,position:[-102.6,2.4,-198],pier:1063},{id:"hall-1065",beat:"flood",slot:5,position:[-109.8,2.4,-198],pier:1064},{id:"hall-1066",beat:"flood",slot:1,position:[-117,2.4,-198],pier:1065},{id:"hall-1067",beat:"flood",slot:4,position:[-124.2,2.4,-198],pier:1066},{id:"hall-1068",beat:"flood",slot:1,position:[-131.4,2.4,-198],pier:1067},{id:"hall-1069",beat:"flood",slot:4,position:[-138.6,2.4,-198],pier:1068},{id:"hall-1070",beat:"flood",slot:0,position:[-145.8,2.4,-198],pier:1069},{id:"hall-1071",beat:"flood",slot:3,position:[-153,2.4,-198],pier:1070},{id:"hall-1072",beat:"flood",slot:6,position:[-160.2,2.4,-198],pier:1071},{id:"hall-1073",beat:"flood",slot:2,position:[-167.4,2.4,-198],pier:1072},{id:"hall-1074",beat:"flood",slot:5,position:[-174.6,2.4,-198],pier:1073},{id:"hall-1075",beat:"flood",slot:1,position:[-181.8,2.4,-198],pier:1074},{id:"hall-1076",beat:"flood",slot:4,position:[-189,2.4,-198],pier:1075},{id:"hall-1077",beat:"flood",slot:0,position:[-196.2,2.4,-198],pier:1076},{id:"hall-1078",beat:"flood",slot:3,position:[-203.4,2.4,-198],pier:1077},{id:"hall-1079",beat:"flood",slot:0,position:[-210.6,2.4,-198],pier:1078},{id:"hall-1080",beat:"flood",slot:3,position:[-217.8,2.4,-198],pier:1079},{id:"direction-1083",beat:"threshold",slot:3,position:[23.4,2.4,-198],pier:1082},{id:"hall-1085",beat:"flood",slot:4,position:[37.8,2.4,-198],pier:1084},{id:"hall-1086",beat:"flood",slot:0,position:[45,2.4,-198],pier:1085},{id:"hall-1087",beat:"flood",slot:3,position:[52.2,2.4,-198],pier:1086},{id:"hall-1088",beat:"flood",slot:6,position:[59.4,2.4,-198],pier:1087},{id:"hall-1089",beat:"flood",slot:2,position:[66.6,2.4,-198],pier:1088},{id:"hall-1090",beat:"flood",slot:6,position:[73.8,2.4,-198],pier:1089},{id:"hall-1091",beat:"flood",slot:2,position:[81,2.4,-198],pier:1090},{id:"hall-1092",beat:"flood",slot:5,position:[88.2,2.4,-198],pier:1091},{id:"hall-1093",beat:"flood",slot:1,position:[95.4,2.4,-198],pier:1092},{id:"hall-1094",beat:"flood",slot:4,position:[102.6,2.4,-198],pier:1093},{id:"hall-1095",beat:"flood",slot:0,position:[109.8,2.4,-198],pier:1094},{id:"hall-1096",beat:"flood",slot:3,position:[117,2.4,-198],pier:1095},{id:"hall-1097",beat:"flood",slot:6,position:[124.2,2.4,-198],pier:1096},{id:"hall-1098",beat:"flood",slot:2,position:[131.4,2.4,-198],pier:1097},{id:"hall-1099",beat:"flood",slot:5,position:[138.6,2.4,-198],pier:1098},{id:"hall-1100",beat:"flood",slot:1,position:[145.8,2.4,-198],pier:1099},{id:"hall-1101",beat:"flood",slot:5,position:[153,2.4,-198],pier:1100},{id:"hall-1102",beat:"flood",slot:1,position:[160.2,2.4,-198],pier:1101},{id:"hall-1103",beat:"flood",slot:4,position:[167.4,2.4,-198],pier:1102},{id:"hall-1104",beat:"flood",slot:0,position:[174.6,2.4,-198],pier:1103},{id:"hall-1105",beat:"flood",slot:3,position:[181.8,2.4,-198],pier:1104},{id:"hall-1106",beat:"flood",slot:6,position:[189,2.4,-198],pier:1105},{id:"hall-1107",beat:"flood",slot:2,position:[196.2,2.4,-198],pier:1106},{id:"hall-1108",beat:"flood",slot:5,position:[203.4,2.4,-198],pier:1107},{id:"hall-1109",beat:"flood",slot:1,position:[210.6,2.4,-198],pier:1108},{id:"hall-1110",beat:"flood",slot:4,position:[217.8,2.4,-198],pier:1109},{id:"hall-1111",beat:"flood",slot:0,position:[-52.2,2.4,-210],pier:1110},{id:"hall-1112",beat:"flood",slot:4,position:[-59.4,2.4,-210],pier:1111},{id:"hall-1113",beat:"flood",slot:0,position:[-66.6,2.4,-210],pier:1112},{id:"hall-1114",beat:"flood",slot:3,position:[-73.8,2.4,-210],pier:1113},{id:"hall-1115",beat:"flood",slot:6,position:[-81,2.4,-210],pier:1114},{id:"hall-1116",beat:"flood",slot:2,position:[-88.2,2.4,-210],pier:1115},{id:"hall-1117",beat:"flood",slot:5,position:[-95.4,2.4,-210],pier:1116},{id:"hall-1118",beat:"flood",slot:1,position:[-102.6,2.4,-210],pier:1117},{id:"hall-1119",beat:"flood",slot:4,position:[-109.8,2.4,-210],pier:1118},{id:"hall-1120",beat:"flood",slot:0,position:[-117,2.4,-210],pier:1119},{id:"hall-1121",beat:"flood",slot:3,position:[-124.2,2.4,-210],pier:1120},{id:"hall-1122",beat:"flood",slot:6,position:[-131.4,2.4,-210],pier:1121},{id:"hall-1123",beat:"flood",slot:3,position:[-138.6,2.4,-210],pier:1122},{id:"hall-1124",beat:"flood",slot:6,position:[-145.8,2.4,-210],pier:1123},{id:"hall-1125",beat:"flood",slot:2,position:[-153,2.4,-210],pier:1124},{id:"hall-1126",beat:"flood",slot:5,position:[-160.2,2.4,-210],pier:1125},{id:"hall-1127",beat:"flood",slot:1,position:[-167.4,2.4,-210],pier:1126},{id:"hall-1128",beat:"flood",slot:4,position:[-174.6,2.4,-210],pier:1127},{id:"hall-1129",beat:"flood",slot:0,position:[-181.8,2.4,-210],pier:1128},{id:"hall-1130",beat:"flood",slot:3,position:[-189,2.4,-210],pier:1129},{id:"hall-1131",beat:"flood",slot:6,position:[-196.2,2.4,-210],pier:1130},{id:"hall-1132",beat:"flood",slot:2,position:[-203.4,2.4,-210],pier:1131},{id:"hall-1133",beat:"flood",slot:5,position:[-210.6,2.4,-210],pier:1132},{id:"hall-1134",beat:"flood",slot:2,position:[-217.8,2.4,-210],pier:1133},{id:"direction-1135",beat:"threshold",slot:0,position:[16.2,2.4,-210],pier:1134},{id:"hall-1138",beat:"flood",slot:0,position:[37.8,2.4,-210],pier:1137},{id:"hall-1139",beat:"flood",slot:3,position:[45,2.4,-210],pier:1138},{id:"hall-1140",beat:"flood",slot:6,position:[52.2,2.4,-210],pier:1139},{id:"hall-1141",beat:"flood",slot:2,position:[59.4,2.4,-210],pier:1140},{id:"hall-1142",beat:"flood",slot:5,position:[66.6,2.4,-210],pier:1141},{id:"hall-1143",beat:"flood",slot:1,position:[73.8,2.4,-210],pier:1142},{id:"hall-1144",beat:"flood",slot:4,position:[81,2.4,-210],pier:1143},{id:"hall-1145",beat:"flood",slot:1,position:[88.2,2.4,-210],pier:1144},{id:"hall-1146",beat:"flood",slot:4,position:[95.4,2.4,-210],pier:1145},{id:"hall-1147",beat:"flood",slot:0,position:[102.6,2.4,-210],pier:1146},{id:"hall-1148",beat:"flood",slot:3,position:[109.8,2.4,-210],pier:1147},{id:"hall-1149",beat:"flood",slot:6,position:[117,2.4,-210],pier:1148},{id:"hall-1150",beat:"flood",slot:2,position:[124.2,2.4,-210],pier:1149},{id:"hall-1151",beat:"flood",slot:5,position:[131.4,2.4,-210],pier:1150},{id:"hall-1152",beat:"flood",slot:1,position:[138.6,2.4,-210],pier:1151},{id:"hall-1153",beat:"flood",slot:4,position:[145.8,2.4,-210],pier:1152},{id:"hall-1154",beat:"flood",slot:0,position:[153,2.4,-210],pier:1153},{id:"hall-1155",beat:"flood",slot:3,position:[160.2,2.4,-210],pier:1154},{id:"hall-1156",beat:"flood",slot:0,position:[167.4,2.4,-210],pier:1155},{id:"hall-1157",beat:"flood",slot:3,position:[174.6,2.4,-210],pier:1156},{id:"hall-1158",beat:"flood",slot:6,position:[181.8,2.4,-210],pier:1157},{id:"hall-1159",beat:"flood",slot:2,position:[189,2.4,-210],pier:1158},{id:"hall-1160",beat:"flood",slot:5,position:[196.2,2.4,-210],pier:1159},{id:"hall-1161",beat:"flood",slot:1,position:[203.4,2.4,-210],pier:1160},{id:"hall-1162",beat:"flood",slot:4,position:[210.6,2.4,-210],pier:1161},{id:"hall-1163",beat:"flood",slot:0,position:[217.8,2.4,-210],pier:1162},{id:"threshold-2",beat:"threshold",slot:0,position:[-2.45,2.4,-8.2],pier:2969},{id:"threshold-3",beat:"threshold",slot:4,position:[2.45,2.4,-8.2],pier:2970},{id:"threshold-1",beat:"threshold",slot:1,position:[-1.75,2.4,-38],pier:2973},{id:"threshold-5",beat:"threshold",slot:2,position:[1.75,2.4,-38],pier:2977},{id:"threshold-7",beat:"threshold",slot:6,position:[-2.28,2.4,-13.6],pier:2979},{id:"threshold-8",beat:"threshold",slot:7,position:[2.28,2.4,-13.6],pier:2980},{id:"arrival-1",beat:"arrival",slot:0,position:[-32,2.4,-104],pier:2981},{id:"arrival-2",beat:"arrival",slot:1,position:[-27.4,2.4,-94],pier:2982},{id:"arrival-3",beat:"arrival",slot:2,position:[-22.8,2.4,-84],pier:2983},{id:"arrival-4",beat:"arrival",slot:3,position:[-18.2,2.4,-74],pier:2984},{id:"arrival-5",beat:"arrival",slot:4,position:[-13.6,2.4,-64],pier:2985},{id:"direction-return-1",beat:"threshold",slot:0,position:[-3.8,2.4,-196],pier:2986},{id:"direction-return-2",beat:"threshold",slot:3,position:[4.8,2.4,-210],pier:2987},{id:"quiet-1",beat:"quiet",slot:0,position:[-7.1,2.4,-248.006],pier:2988},{id:"quiet-2",beat:"quiet",slot:1,position:[6.973,2.4,-217.992],pier:2989},{id:"quiet-3",beat:"quiet",slot:2,position:[17.902,2.4,-237.981],pier:2990},{id:"sentence-1",beat:"sentence",slot:0,position:[-1.277,15.9,-717.324],pier:2991},{id:"sentence-2",beat:"sentence",slot:1,position:[-7.813,15.9,-716.794],pier:2992},{id:"sentence-3",beat:"sentence",slot:2,position:[-.55,15.9,-708.353],pier:2993},{id:"sentence-4",beat:"sentence",slot:3,position:[-7.086,15.9,-707.823],pier:2994},{id:"artemis-agent-1",beat:"artemis",slot:1,position:[-13.327,2.4,-251.929],pier:2998},{id:"artemis-agent-3",beat:"artemis",slot:1,position:[-29.462,2.4,-304.677],pier:3011},{id:"artemis-agent-4",beat:"artemis",slot:1,position:[-43.837,2.4,-306.952],pier:3014},{id:"artemis-agent-5",beat:"artemis",slot:1,position:[-57.895,2.4,-303.183],pier:3017},{id:"artemis-agent-6",beat:"artemis",slot:1,position:[-65.874,2.4,-297.594],pier:3019},{id:"artemis-agent-7",beat:"artemis",slot:1,position:[-69.204,2.4,-294.022],pier:3020},{id:"artemis-agent-2",beat:"artemis",slot:1,position:[-56.787,2.4,-240.277],pier:3033},{id:"artemis-lead",beat:"artemis",slot:0,position:[-42.346,2.4,-252.003],pier:3034},{id:"artemis-judge",beat:"artemis",slot:2,position:[-22.342,2.4,-285.769],pier:3035},{id:"latebris-3",beat:"latebris",slot:0,position:[36.784,2.4,-368.966],pier:3038},{id:"latebris-11",beat:"latebris",slot:1,position:[24.234,2.4,-369.304],pier:3046},{id:"latebris-32",beat:"latebris",slot:2,position:[25.559,2.4,-379.364],pier:3067},{id:"zoomcheck-31",beat:"zoomcheck",slot:1,position:[-38.5,2.4,-488.6],pier:3109},{id:"zoomcheck-47",beat:"zoomcheck",slot:0,position:[-36.327,2.4,-481.525],pier:3125},{id:"zoomcheck-53",beat:"zoomcheck",slot:1,position:[-27.7,2.4,-477],pier:3131},{id:"zoomcheck-95",beat:"zoomcheck",slot:0,position:[-25.021,2.4,-450.377],pier:3173},{id:"zoomcheck-103",beat:"zoomcheck",slot:1,position:[-16.9,2.4,-448],pier:3181},{id:"zoomcheck-131",beat:"zoomcheck",slot:0,position:[-14.578,2.4,-428.391],pier:3209},{id:"investmcp-17",beat:"investmcp",slot:0,position:[27.984,2.4,-537.417],pier:3245},{id:"investmcp-18",beat:"investmcp",slot:0,position:[27.578,2.4,-535.183],pier:3246},{id:"investmcp-19",beat:"investmcp",slot:0,position:[27.171,2.4,-532.95],pier:3247},{id:"investmcp-20",beat:"investmcp",slot:0,position:[26.765,2.4,-530.717],pier:3248},{id:"investmcp-21",beat:"investmcp",slot:0,position:[26.358,2.4,-528.483],pier:3249},{id:"investmcp-22",beat:"investmcp",slot:0,position:[25.952,2.4,-526.25],pier:3250},{id:"investmcp-23",beat:"investmcp",slot:0,position:[25.546,2.4,-524.017],pier:3251},{id:"investmcp-24",beat:"investmcp",slot:0,position:[25.139,2.4,-521.783],pier:3252},{id:"investmcp-25",beat:"investmcp",slot:0,position:[24.733,2.4,-519.55],pier:3253},{id:"investmcp-26",beat:"investmcp",slot:0,position:[24.326,2.4,-517.317],pier:3254},{id:"investmcp-27",beat:"investmcp",slot:0,position:[23.92,2.4,-515.083],pier:3255},{id:"investmcp-28",beat:"investmcp",slot:0,position:[23.514,2.4,-512.85],pier:3256}],wordEvents:[{id:"pass-1",anchorIds:["arrival-1"],clock:"arrival",at:1.95},{id:"pass-2",anchorIds:["arrival-2"],clock:"arrival",at:2.6},{id:"pass-3",anchorIds:["arrival-3"],clock:"arrival",at:3.25},{id:"pass-4",anchorIds:["arrival-4"],clock:"arrival",at:3.9},{id:"pass-5",anchorIds:["arrival-5"],clock:"arrival",at:4.55},{id:"threshold-open",anchorIds:["threshold-4","threshold-6","threshold-2","threshold-3","threshold-1","threshold-5","threshold-7","threshold-8"],clock:"arrival",at:5.75},{id:"yes",anchorIds:["threshold-8"],clock:"launch",at:0},{id:"direction",anchorIds:["threshold-4","direction-944","direction-971","direction-1083","direction-1135","threshold-2","direction-return-1","direction-return-2"],clock:"launch",at:.46},{id:"flood",anchorIds:["hall-705","hall-880","hall-1071"],clock:"progress",at:.145},{id:"quiet",anchorIds:["quiet-1","quiet-2","quiet-3"],clock:"progress",at:.211},{id:"consider",anchorIds:["artemis-lead"],clock:"progress",at:.268},{id:"near-left",anchorIds:["artemis-agent-1"],clock:"progress",at:.327},{id:"near-right",anchorIds:["artemis-agent-2"],clock:"progress",at:.354},{id:"artemis-lead-lit",anchorIds:["artemis-lead"],clock:"progress",at:.268},{id:"artemis-agent-3-lit",anchorIds:["artemis-agent-3"],clock:"progress",at:.28},{id:"artemis-agent-4-lit",anchorIds:["artemis-agent-4"],clock:"progress",at:.292},{id:"artemis-agent-5-lit",anchorIds:["artemis-agent-5"],clock:"progress",at:.304},{id:"artemis-agent-6-lit",anchorIds:["artemis-agent-6"],clock:"progress",at:.3155},{id:"artemis-agent-1-lit",anchorIds:["artemis-agent-1"],clock:"progress",at:.327},{id:"artemis-agent-7-lit",anchorIds:["artemis-agent-7"],clock:"progress",at:.339},{id:"artemis-agent-2-lit",anchorIds:["artemis-agent-2"],clock:"progress",at:.354},{id:"artemis-judge-lit",anchorIds:["artemis-judge"],clock:"progress",at:.35935},{id:"latebris-lit",anchorIds:["latebris-3","latebris-11","latebris-32"],clock:"progress",at:.447},{id:"zoomcheck-lit",anchorIds:["zoomcheck-31","zoomcheck-47","zoomcheck-53","zoomcheck-95","zoomcheck-103","zoomcheck-131"],clock:"progress",at:.548},{id:"investmcp-lit",anchorIds:["investmcp-17","investmcp-18","investmcp-19","investmcp-20","investmcp-21","investmcp-22","investmcp-23","investmcp-24"],clock:"progress",at:.648},{id:"sentence-lit",anchorIds:["sentence-1","sentence-2","sentence-3","sentence-4"],clock:"progress",at:.782}],stops:[{id:"threshold",p:0,exposureEV:-1.35},{id:"direction",p:.08,exposureEV:-1.2},{id:"quiet",p:.23,exposureEV:0},{id:"artemis",p:.36,exposureEV:-1.65},{id:"latebris",p:.47,exposureEV:-2.6},{id:"zoomcheck",p:.57,exposureEV:-2.8},{id:"investmcp",p:.67,exposureEV:-1.65},{id:"sofar",p:.8,exposureEV:-1},{id:"sentence",p:1,exposureEV:0}],events:[{p:0,id:"threshold"},{p:.08,id:"direction"},{p:.12,id:"flood-start"},{p:.17,id:"flood-peak"},{p:.2,id:"release"},{p:.23,id:"quiet"},{p:.36,id:"artemis"},{p:.47,id:"latebris"},{p:.57,id:"zoomcheck"},{p:.67,id:"investmcp"},{p:.8,id:"sofar"},{p:.82,id:"drain"},{p:.94,id:"stillness"},{p:1,id:"sentence"}],rails:{desktop:[{p:0,position:[0,1.6,0],target:[0,1.6,-14],fov:46,shift:.1},{p:.017,position:[0,3.6,-31],target:[3.489949670250097,-.3999999999999999,-130.93908270190957],fov:44,shift:0},{p:.0235,position:[0,4.5,-44.5],target:[10.452846326765346,.5,-143.95218953682735],fov:44,shift:0},{p:.031,position:[-1.7,5,-50.8],target:[20.7951054343865,1,-148.23700647852354],fov:44,shift:0},{p:.04,position:[-6.5,5.5,-57],target:[30.241965469843414,-7.072813812931175,-149.15178959867356],fov:47,shift:0},{p:.08,position:[-2.5,3,-157],target:[-8.0694,3,-256.8448],fov:53,shift:.08},{p:.17,position:[0,3,-163],target:[2.8745,10.8459,-262.6503],fov:62,shift:0},{p:.23,position:[-1,2.2,-178],target:[-.8996,2.2,-277.9999],fov:38,shift:.12},{p:.36,position:[-33,2,-239.2],target:[-38,2,-272],fov:38,shift:.14},{p:.437,position:[43.118,2.4,-322.117],target:[4.4699,2.4,-414.3467],fov:46,shift:0},{p:.47,position:[44.8,1.8,-327.159],target:[6.1519,1.8,-419.3887],fov:46,shift:.13},{p:.536,position:[2,2.2,-386],target:[-44.9472,2.2,-474.2948],fov:27,shift:0},{p:.553,position:[1.5,1.8,-398],target:[-52.9639,1.8,-481.8671],fov:27,shift:0},{p:.57,position:[1,1.6,-410],target:[-56.3576,1.6,-491.9152],fov:27,shift:.12},{p:.67,position:[20,1.8,-510],target:[34,1.8,-554],fov:53,shift:.14},{p:.6908,position:[4.811,1.867,-541.183],target:[1.3211,1.867,-441.2439],fov:18,shift:0},{p:.7129,position:[-12.034,2.722,-589.273],target:[-10.2888,2.722,-489.2882],fov:20,shift:0},{p:.735,position:[-20.597,5.35,-650.696],target:[-13.6214,5.35,-550.9396],fov:18,shift:0},{p:.7571,position:[-15.427,9.685,-701.986],target:[-1.5097,9.685,-602.9592],fov:18,shift:0},{p:.7792,position:[-7.803,14.118,-728.098],target:[9.5618,14.118,-629.6172],fov:20,shift:0},{p:.8,position:[-6,16,-735],target:[2.0816,16,-635.3271],fov:16,shift:-.2},{p:.9,position:[-4.545,6,-717.059],target:[8.4053,6,-617.9011],fov:22,shift:0},{p:1,position:[0,1.6,-704],target:[12.9503,1.6,-604.8421],fov:27,shift:.08}],phone:[{p:0,position:[0,1.5,0],target:[0,1.5,-14],fov:62,shift:-.03},{p:.017,position:[0,3.6,-31],target:[1.7452406437283512,-.3999999999999999,-130.98476951563913],fov:58,shift:0},{p:.0235,position:[0,4.5,-44.5],target:[8.715574274765817,.5,-144.11946980917457],fov:58,shift:0},{p:.031,position:[-1.7,5,-50.8],target:[17.380899537654482,1,-148.96271834476642],fov:58,shift:0},{p:.04,position:[-6.5,5.5,-57],target:[19.358181264727303,-8.3212009266275,-152.60506715978133],fov:56,shift:0},{p:.08,position:[-1.2,2.4,-160],target:[.5014,2.4,-259.9855],fov:64,shift:.07},{p:.17,position:[0,3,-163],target:[2.8817,6.4899,-262.8975],fov:76,shift:0},{p:.23,position:[-2,1.8,-181],target:[8.3117,1.8,-280.4669],fov:56,shift:.07},{p:.312,position:[-14.8,8,-167.2],target:[-39,6,-268],fov:78,shift:0},{p:.327,position:[-18.3,8.6,-181.7],target:[-32.874282132632466,9.12310608133453,-280.630868086488],fov:77,shift:0},{p:.341,position:[-21.8,9.2,-195.4],target:[-64.22489890861002,6.1875300057144,-285.9044362289924],fov:75,shift:0},{p:.36,position:[-35,1.8,-244.9],target:[-42,1.8,-272],fov:58,shift:.08},{p:.437,position:[42.971,2.2,-320.457],target:[34.2565,2.2,-420.0766],fov:58,shift:0},{p:.47,position:[45.317,1.6,-325.227],target:[19.4361,1.6,-421.8199],fov:58,shift:.07},{p:.536,position:[2,2.2,-386],target:[-43.399,2.2,-475.1007],fov:44,shift:0},{p:.553,position:[1.5,1.8,-398],target:[-51.4919,1.8,-482.8048],fov:44,shift:0},{p:.57,position:[1,1.6,-410],target:[-54.9193,1.6,-492.9038],fov:44,shift:.07},{p:.67,position:[12,1.6,-504],target:[52.6737,1.6,-595.3545],fov:70,shift:.08},{p:.6908,position:[11.863,1.705,-538.014],target:[8.3731,1.705,-438.0749],fov:32,shift:0},{p:.7129,position:[-10.388,3.055,-586.271],target:[-8.6428,3.055,-486.2862],fov:32,shift:0},{p:.735,position:[-25.364,7.2,-649.992],target:[-18.3884,7.2,-550.2356],fov:21,shift:0},{p:.7571,position:[-20.856,14.038,-706.301],target:[-6.9387,14.038,-607.2742],fov:21,shift:0},{p:.7792,position:[-10.479,21.032,-736.805],target:[6.8858,21.032,-638.3242],fov:25,shift:0},{p:.8,position:[-6.8,24,-745],target:[1.2688,24,-645.3261],fov:34,shift:-.3},{p:.9,position:[-4.545,6,-717.059],target:[-1.1832,6,-617.1155],fov:36,shift:0},{p:1,position:[0,1.5,-704],target:[3.3618,1.5,-604.0565],fov:40,shift:.06}]},comets:[[0,2,-14],[0,4,-202],[3.4,3.2,-214],[2,5,-280],[-1,4,-375.32],[-5.02,2.2,-427.759],[18,2.8,-542],[-4.99,14.103,-722.541],[0,2,-684]],arrival:[-36.57,5.5,-119],anchors:{artemis:{position:[-42,2.2,-272],size:[36,25]},latebris:{position:[36,2.2,-360],size:[33,34]},zoomcheck:{position:[-11.67,2,-426.66],size:[31,26]},investmcp:{position:[32,2.7,-516],size:[34,32]},rulemolt:{position:[-16,4,-575],size:[5,8]},unprimed:{position:[20,5,-579],size:[5,8]},clickseal:{position:[-20,5,-594],size:[5,8]},"llm-eval-pipeline":{position:[24,5,-608],size:[5,8]},github:{position:[-1.5,1,-684],size:[5,8]},linkedin:{position:[1.5,1,-684],size:[5,8]}},grid:{rows:68,columns:30,pitch:7.2,spacing:12,width:3,height:120,thickness:.72}};var nr=i=>Math.max(0,Math.min(1,i));function Xe(i,e,t){let n=nr((t-i)/(e-i));return n*n*(3-2*n)}var Zt=(i,e,t)=>i+(e-i)*t,$l=(i,e,t)=>i.map((n,s)=>Zt(n,e[s],t));function rp(i){let e=Ee.stops.findIndex(s=>s.p>i),t=e<0?Ee.stops.length-1:Math.max(0,e-1),n=Math.min(t+1,Ee.stops.length-1);return{i:t,j:n,k:n===t?0:nr((i-Ee.stops[t].p)/(Ee.stops[n].p-Ee.stops[t].p))}}function ap(i,e){let t=Ee.rails[e],n=t.findIndex(l=>l.p>i),s=n<0?t.length-1:Math.max(0,n-1),r=t[s],a=t[Math.min(s+1,t.length-1)],o=nr((i-r.p)/(a.p-r.p||1));return{position:$l(r.position,a.position,o),target:$l(r.target,a.target,o),fov:Zt(r.fov,a.fov,o)}}var op=Object.keys(Ee.anchors),wi=Ee.comets;function vb(i,e){if(i===0||i===wi.length-1){let s=i===0?1:i-1;return(wi[s][e]-wi[i][e])/(Ee.stops[s].p-Ee.stops[i].p)}let t=(wi[i][e]-wi[i-1][e])/(Ee.stops[i].p-Ee.stops[i-1].p),n=(wi[i+1][e]-wi[i][e])/(Ee.stops[i+1].p-Ee.stops[i].p);return t*n<=0?0:2*t*n/(t+n)}var gd=wi.map((i,e)=>i.map((t,n)=>vb(e,n)));function Ka(i){let{i:e,j:t,k:n}=rp(nr(i)),s=Ee.stops[t].p-Ee.stops[e].p;if(!s)return{pos:[...wi[e]],vel:[...gd[e]]};let r=[],a=[];for(let o=0;o<3;o++){let l=wi[e][o],c=wi[t][o],h=gd[e][o]*s,u=gd[t][o]*s,d=3*(c-l)-2*h-u,p=2*(l-c)+h+u;r.push(((p*n+d)*n+h)*n+l),a.push(((3*p*n+2*d)*n+h)/s)}return{pos:r,vel:a}}function pi(i){let{i:e,j:t,k:n}=rp(nr(i)),s=Xe(.82,.94,i),r={};for(let[a,o]of op.entries()){if(o==="github"||o==="linkedin"){r[o]={grow:Xe(.996,1,i),bloom:Xe(.996,1,i),tip:Ee.anchors[o].position};continue}let c=Ee.stops.find(u=>u.id===o)?.p??.769+a*.003,h=o==="artemis"?[.245,.268,.256,.28]:[c-.044,c-.009,c-.03,c];r[o]={grow:Xe(h[0],h[1],i),bloom:Xe(h[2],h[3],i)*(1-s),tip:Ee.anchors[o].position}}return{beat:Ee.stops[n>.5?t:e].id,comet:Ka(i),flood:Xe(.12,.17,i)*(1-Xe(.17,.22,i)),converge:s,branches:r}}function As(i,e){if(i.opening.phase==="arrival"){let t=Xe(0,1,i.opening.k),n=$l(Ee.arrival,Ee.comets[0],t);return n[0]-=17*Math.sin(Math.PI*t)**2,n[1]+=3.4*Math.sin(Math.PI*t),n}if(i.opening.phase==="hold"||i.opening.phase==="gather")return[...Ee.comets[0]];if(i.opening.phase==="launch"){let t=Xe(0,1,i.opening.k),n=$l(Ee.comets[0],Ee.comets[1],t*(.596+.404*t));return n[1]+=.6*Math.sin(t*Math.PI),n}return[...e.comet.pos]}function Kr(i){let e=new pn(45,1,.08,2e3),t=new K;function n(){return[i.clientWidth,i.clientHeight]}function s(o,l,c){let[h,u]=n();if(e.aspect=h/u,e.fov=o.fov,e.position.fromArray(o.position),e.up.set(0,1,0),e.lookAt(...o.target),e.rotateZ(o.roll||0),e.clearViewOffset(),o.shift!==void 0)e.setViewOffset(h,u,0,-u*o.shift,h,u);else if(l!==void 0){let d=Ee.rails[c],p=d.findIndex(m=>m.p>l),g=d[p<0?d.length-1:Math.max(0,p-1)],v=d[p<0?d.length-1:p],f=Zt(g.shift||0,v.shift||0,Xe(g.p,v.p+1e-5,l));e.setViewOffset(h,u,0,-u*f,h,u)}e.updateProjectionMatrix(),e.updateMatrixWorld()}function r(o){let[l,c]=n();return t.fromArray(o).project(e),{x:(1+t.x)*l/2,y:(1-t.y)*c/2,visible:Math.abs(t.x)<1.15&&Math.abs(t.y)<1.15&&Math.abs(t.z)<1}}function a(o){let l=Ee.anchors[o];if(!l)return{x:0,y:0,w:0,h:0,visible:!1};let c=r(l.position),[h,u]=n(),d=-t.fromArray(l.position).applyMatrix4(e.matrixWorldInverse).z,p=u/(2*Math.max(.1,d)*Math.tan(e.fov*Math.PI/360)),g=Math.min(.55*h,l.size[0]*p),v=Math.min(.53*u,l.size[1]*p);return{x:c.x-g/2,y:c.y-v*.86,w:g,h:v,visible:c.visible}}return{camera:e,update:s,project:a,screen:r,size:n}}function Ql(i,e){return{project(t){let n=i.project(t);return n.visible=n.visible&&(e.current?.branches[t]?.bloom||0)>.1,n},pick(t,n){return op.find(s=>{let r=this.project(s);return r.visible&&t>=r.x&&t<=r.x+r.w&&n>=r.y&&n<=r.y+r.h})??null},cometScreen(){return{...i.screen(e.head),r:3}}}}var Es=i=>new URL((/\/ko\/?(?:index\.html)?$/.test(location.pathname)?"../":"./")+"assets/"+i,document.baseURI).href;var Ti=1024,yb=[1.152,.973,.819],_b=.3247*.92;function Mb(i,e){let t=i.length,n=i.map(x=>[x.x,x.z]),s=i.map(x=>Math.hypot(x.hx,x.hz)),r=1/0,a=-1/0,o=1/0,l=-1/0;n.forEach((x,M)=>{r=Math.min(r,x[0]-s[M]),a=Math.max(a,x[0]+s[M]),o=Math.min(o,x[1]-s[M]),l=Math.max(l,x[1]+s[M])}),r-=e,o-=e;let c=Math.ceil((a+e-r)/e),h=Math.ceil((l+e-o)/e),u=Array.from({length:c*h},()=>[]);n.forEach((x,M)=>{let w=Math.floor((x[0]-s[M]-r)/e),b=Math.floor((x[0]+s[M]-r)/e),S=Math.floor((x[1]-s[M]-o)/e),F=Math.floor((x[1]+s[M]-o)/e);for(let I=S;I<=F;I++)for(let T=w;T<=b;T++){let L=Math.max(r+T*e,Math.min(x[0],r+(T+1)*e)),k=Math.max(o+I*e,Math.min(x[1],o+(I+1)*e));Math.hypot(L-x[0],k-x[1])<=s[M]&&u[I*c+T].push(M)}});let d=u.reduce((x,M)=>x+M.length,0),p=new Float32Array(c*h*2),g=new Float32Array(Ti*Math.max(1,Math.ceil(d/Ti))),v=0,f=0;u.forEach((x,M)=>{p[2*M]=v,p[2*M+1]=x.length,g.set(x,v),v+=x.length,f=Math.max(f,x.length)});let m=Math.ceil(t/Ti),y=new Float32Array(Ti*m*4);i.forEach((x,M)=>y.set([x.hx,x.hz,x.h,x.only?1:0],4*M));let _=(x,M,w,b)=>{let S=new Hn(x,M,w,b,bn);return S.minFilter=S.magFilter=Xt,S.needsUpdate=!0,S};return{origin:new He(r,o),size:new He(c,h),refs:d,most:f,cells:_(p,c,h,Ui),list:_(g,Ti,g.length/Ti,Ni),extents:_(y,Ti,m,On),poses:_(new Float32Array(Ti*m*4),Ti,m,On)}}var Sb="void main(){gl_Position=vec4(position.xy,0.,1.);}",wb=`
precision highp float;precision highp int;precision highp sampler2D;
layout(location=0) out vec4 history;   // bounce, visibility
layout(location=1) out vec4 bookkeeping; // samples, view distance
layout(location=2) out vec4 result;
uniform sampler2D depth,poses,extents,cells,list,pastHistory,pastBooks;
uniform vec2 gridOrigin;uniform ivec2 gridSize;uniform float cellSize,tallest;
uniform mat4 invVP,pastVP;uniform vec3 eye,pastEye;
uniform vec3 lamps[3];uniform float powers[3],radii[3];
uniform float frame,fresh,cap,longest,mirrorGain,bounceGain,reach;
float struck; // extents.w of the last box hit: 1 for a blocker this pass does not light

uint hash(uint x){x^=x>>16;x*=0x7feb352du;x^=x>>15;x*=0x846ca68bu;x^=x>>16;return x;}
// Per pixel a random rotation of a Kronecker sequence over frames: stratified in time, decorrelated in space.
float dim(int k){
  uint pixel=uint(gl_FragCoord.x)+uint(gl_FragCoord.y)*7919u;
  float offset=float(hash(pixel*13u+uint(k)))*2.3283064e-10;
  return fract(offset+frame*fract(float(k+1)*.7548776662+.5698402910*float(k*k)));
}
vec2 disc(vec2 u){
  u=2.*u-1.;if(u==vec2(0.))return vec2(0.);
  float r,a;if(abs(u.x)>abs(u.y)){r=u.x;a=.785398163*u.y/u.x;}else{r=u.y;a=1.570796327-.785398163*u.x/u.y;}
  return r*vec2(cos(a),sin(a));
}
void basis(vec3 n,out vec3 t,out vec3 b){
  float s=n.z>=0.?1.:-1.,a=-1./(s+n.z),c=n.x*n.y*a;
  t=vec3(1.+s*n.x*n.x*a,s*c,-s*n.x);b=vec3(c,s+n.y*n.y*a,-n.y);
}
ivec2 at(int i){return ivec2(i&${Ti-1},i>>${Math.log2(Ti)});}

// Ray against blade i in its own frame; the box is mirrored below the water (y in [-h,h]) so folded rays see the
// reflected hall. A box the origin starts inside is ignored: it is the surface the ray leaves.
bool blade(int i,vec3 o,vec3 d,float tmin,inout float tmax,out vec3 normal){
  vec4 pose=texelFetch(poses,at(i),0),size=texelFetch(extents,at(i),0);
  vec2 rel=o.xz-pose.xy;float c=pose.z,s=pose.w;
  vec3 O=vec3(c*rel.x-s*rel.y,o.y,s*rel.x+c*rel.y),D=vec3(c*d.x-s*d.z,d.y,s*d.x+c*d.z);
  D=mix(D,vec3(1e-9),lessThan(abs(D),vec3(1e-9)));
  vec3 lo=vec3(-size.x,-size.z,-size.y),hi=vec3(size.x,size.z,size.y);
  vec3 a=(lo-O)/D,b=(hi-O)/D,near=min(a,b),far=max(a,b);
  float enter=max(max(near.x,near.y),near.z),leave=min(min(far.x,far.y),far.z);
  if(enter>leave||enter<tmin||enter>=tmax)return false;
  tmax=enter;
  vec3 local=enter==near.x?vec3(-sign(D.x),0.,0.):enter==near.z?vec3(0.,0.,-sign(D.z)):vec3(0.,-sign(D.y),0.);
  normal=vec3(c*local.x+s*local.z,local.y,-s*local.x+c*local.z);struck=size.w;
  return true;
}
// Walk the grid. shadow: return at the first blade. Otherwise the nearest hit before tmax.
bool trace(vec3 o,vec3 d,float tmax,bool shadow,out float hit,out vec3 normal){
  if(d.y>0.)tmax=min(tmax,(tallest-o.y)/d.y);
  if(d.y<0.)tmax=min(tmax,(-tallest-o.y)/d.y);
  vec2 lo=gridOrigin,hi=gridOrigin+vec2(gridSize)*cellSize,dir=mix(d.xz,vec2(1e-9),lessThan(abs(d.xz),vec2(1e-9)));
  vec2 a=(lo-o.xz)/dir,b=(hi-o.xz)/dir;
  float t0=max(0.,max(min(a.x,b.x),min(a.y,b.y))),t1=min(tmax,min(max(a.x,b.x),max(a.y,b.y)));
  hit=tmax;bool found=false;float kind=0.;
  if(t0>=t1)return false;
  vec2 g=(o.xz+d.xz*t0-gridOrigin)/cellSize;
  ivec2 cell=clamp(ivec2(floor(g)),ivec2(0),gridSize-1);
  vec2 sgn=vec2(dir.x>0.?1.:-1.,dir.y>0.?1.:-1.),delta=cellSize/abs(dir);
  vec2 f=g-vec2(cell),next=t0+vec2(sgn.x>0.?1.-f.x:f.x,sgn.y>0.?1.-f.y:f.y)*delta;
  ivec2 step=ivec2(sgn);
  for(int k=0;k<320;k++){
    vec2 span=texelFetch(cells,cell,0).xy;
    int first=int(span.x),count=int(span.y);
    for(int m=0;m<count;m++){
      vec3 n;
      if(blade(int(texelFetch(list,at(first+m),0).r),o,d,1e-4,hit,n)){found=true;normal=n;kind=struck;if(shadow)return true;}
    }
    float leave=min(next.x,next.y);
    if(hit<=leave||leave>=t1)break;
    if(next.x<next.y){next.x+=delta.x;cell.x+=step.x;}else{next.y+=delta.y;cell.y+=step.y;}
    if(any(lessThan(cell,ivec2(0)))||any(greaterThanEqual(cell,gridSize)))break;
  }
  struck=kind;
  return found;
}
// Unshadowed light at p from each lamp (0-2) and its image in the water (3-5): P/d\xB2 times the cosine, as the
// stone and water materials draw it.
void irradiance(vec3 p,vec3 n,out float w[6],out vec3 source[6]){
  for(int i=0;i<3;i++){
    vec3 v=lamps[i]-p;float d2=max(dot(v,v),1e-4);
    w[i]=powers[i]/d2*max(dot(n,v)*inversesqrt(d2),0.);source[i]=lamps[i];
    vec3 image=vec3(lamps[i].x,-lamps[i].y,lamps[i].z);v=image-p;d2=max(dot(v,v),1e-4);
    float cosine=(lamps[i].y+p.y)*inversesqrt(d2),fresnel=.02+.98*pow(1.-clamp(cosine,0.,1.),5.);
    w[i+3]=p.y>.05?mirrorGain*fresnel*powers[i]/d2*max(dot(n,v)*inversesqrt(d2),0.):0.;source[i+3]=image;
  }
}
// One shadow ray to a point on the sphere of a lamp, or of its image, picked in proportion to its light.
float visible(vec3 p,vec3 n,float w[6],vec3 source[6],float total,float pick,vec2 u,float eps){
  if(total<=0.)return 1.;
  int j=0;float run=w[0];pick*=total;
  for(int i=1;i<6;i++)if(pick>run){j=i;run+=w[i];}
  vec3 o=p+n*eps,v=source[j]-o;float len=length(v);v/=len;
  vec3 t,b;basis(v,t,b);vec2 q=disc(u)*radii[j%3];
  vec3 target=source[j]+t*q.x+b*q.y;v=target-o;len=length(v);
  float hit;vec3 hn;
  return trace(o,v/len,len,true,hit,hn)?0.:1.;
}
void main(){
  // The surface is found by tracing the pixel centre's ray, not by rebuilding it from depth: a multisampled depth
  // resolve keeps one sub-sample, which on grazing water 90 m out sits a metre along the ray from the centre's hit.
  // Depth only bounds the walk and admits the water and the low paving, which the blade grid does not hold.
  ivec2 full=textureSize(depth,0),px=min(ivec2(gl_FragCoord.xy)*2,full-1);
  float z=texelFetch(depth,px,0).r;
  vec4 raw=invVP*vec4((vec2(px)+.5)/vec2(full)*2.-1.,z*2.-1.,1.);
  vec3 seen=raw.xyz/raw.w,ray=normalize(seen-eye),p,n;
  float far=length(seen-eye),water=ray.y<0.?-eye.y/ray.y:1e9,distance;
  bool onBlade=z<1.&&trace(eye,ray,min(water,far*1.1+2.),false,distance,n);
  if(onBlade&&struck>.5){history=vec4(0.,1.,0.,0.);bookkeeping=vec4(0.,distance,0.,0.);result=vec4(0.);return;}
  if(onBlade)p=eye+ray*distance;
  else if(z<1.&&water<far*1.1+2.&&water>far*.9-2.){distance=water;p=eye+ray*water;n=vec3(0.,1.,0.);}
  else if(z<1.&&seen.y<.6&&seen.y>-.05){distance=far;p=seen;n=vec3(0.,1.,0.);}
  else{history=vec4(0.,1.,0.,0.);bookkeeping=vec4(0.,far,0.,0.);result=vec4(0.);return;}
  float eps=.015+3e-4*distance;
  float w[6];vec3 source[6];irradiance(p,n,w,source);
  float direct=w[0]+w[1]+w[2],total=direct+w[3]+w[4]+w[5];
  float open=visible(p,n,w,source,total,dim(0),vec2(dim(1),dim(2)),eps);
  // One diffuse bounce off a blade, the hall seen in the water included.
  float bounce=0.;
  vec3 t,b;basis(n,t,b);vec2 q=disc(vec2(dim(3),dim(4)));
  vec3 d=normalize(t*q.x+b*q.y+n*sqrt(max(0.,1.-dot(q,q)))),o=p+n*eps,hn;float hit;
  if(trace(o,d,reach,false,hit,hn)&&struck<.5){
    vec3 h=o+d*hit;float gain=1.;
    if(h.y<0.){gain=.02+.98*pow(1.-abs(d.y),5.);h.y=-h.y;hn.y=-hn.y;}
    float wq[6];vec3 sq[6];irradiance(h,hn,wq,sq);
    float lit=wq[0]+wq[1]+wq[2]+wq[3]+wq[4]+wq[5];
    if(lit>0.){
      float albedo=${_b}*mix(1.,.55,1.-smoothstep(1.44,1.94,h.y)); // wet stone below the tide line
      bounce=min(cap,gain*albedo*lit*visible(h,hn,wq,sq,lit,dim(5),vec2(dim(6),dim(7)),.02+3e-4*hit));
    }
  }
  // Depth-validated reprojection: bilinear over the past texels whose stored distance matches this point.
  vec4 past=pastVP*vec4(p,1.);vec2 uv=past.xy/past.w*.5+.5;
  // Texel k traced full-res pixel 2k, so a still camera must land exactly on k: map through full-res pixel space.
  vec2 size=vec2(textureSize(pastHistory,0)),texel=(uv*vec2(full)-.5)*.5,f=fract(texel);ivec2 base=ivec2(floor(texel));
  vec4 kept=vec4(0.);float samples=0.,weights=0.,expected=length(p-pastEye);
  if(fresh<.5&&past.w>0.)for(int k=0;k<4;k++){
    ivec2 c=base+ivec2(k&1,k>>1);
    if(any(lessThan(c,ivec2(0)))||any(greaterThanEqual(c,ivec2(size))))continue;
    vec4 books=texelFetch(pastBooks,c,0);
    if(books.x<1.||abs(books.y-expected)>.04+.012*expected)continue;
    float wk=((k&1)==1?f.x:1.-f.x)*((k>>1)==1?f.y:1.-f.y);
    kept+=wk*texelFetch(pastHistory,c,0);samples+=wk*books.x;weights+=wk;
  }
  if(weights>.05){kept/=weights;samples=min(samples/weights,longest);}else samples=0.;
  float k=1./(samples+1.);
  vec2 now=mix(kept.xy,vec2(bounce,open),samples>0.?k:1.);
  history=vec4(now,0.,0.);bookkeeping=vec4(samples+1.,distance,0.,0.);
  result=vec4(direct>0.?min(4.,total*now.y/direct):0.,bounceGain*now.x,n.y>.5?4.:atan(n.z,n.x),distance);
}`,bd=`
uniform sampler2D restLight;uniform mat4 restVP,restInvVP;uniform vec3 restEye;uniform vec2 restFull;
const vec3 restHue=vec3(${yb.join(",")});
vec3 restAt(vec3 p,vec3 ng){
  vec4 c=restVP*vec4(p,1.);
  if(c.w<=0.)return vec3(0.);
  // texel k traced the centre of full-res pixel 2k
  vec2 cell=((c.xy/c.w*.5+.5)*restFull-.5)*.5,base=floor(cell);
  ivec2 size=textureSize(restLight,0);vec3 sum=vec3(0.);
  // the far point is linear in the texel in homogeneous space: one matrix product, then steps
  vec4 far0=restInvVP*vec4((base*2.+.5)/restFull*2.-1.,1.,1.),fx=restInvVP[0]*(4./restFull.x),fy=restInvVP[1]*(4./restFull.y);
  for(int j=-1;j<=2;j++)for(int i=-1;i<=2;i++){
    ivec2 t=ivec2(base)+ivec2(i,j);
    if(any(lessThan(t,ivec2(0)))||any(greaterThanEqual(t,size)))continue;
    vec4 r=texelFetch(restLight,t,0);
    if(r.a<=0.)continue;
    vec4 far=far0+float(i)*fx+float(j)*fy;
    vec3 q=restEye+normalize(far.xyz/far.w-restEye)*r.a;
    vec3 nt=r.b>3.5?vec3(0.,1.,0.):vec3(cos(r.b),0.,sin(r.b));
    float off=abs(dot(p-q,nt))/(.03+.004*r.a);
    vec2 dp=vec2(t)-cell;
    float w=exp(-off*off-.9*dot(dp,dp))*smoothstep(.5,.9,dot(nt,ng));
    sum+=vec3(w*r.rg,w);
  }
  return sum.z<1e-4?vec3(0.):vec3(sum.xy/sum.z,smoothstep(.02,.25,sum.z));
}`;function lp(i,e,{cell:t=3,scale:n=.5,reach:s=70,mirror:r=1,bounce:a=1,longest:o=64,blockers:l=[]}={}){let c=e.length,h=Mb([...e.map(N=>({x:N[0],z:N[1],hx:.36,hz:N[5]/2,h:N[4]})),...l.map(N=>({...N,only:!0}))],t),u=()=>new mn(1,1,{count:3,type:Rn,format:On,minFilter:Xt,magFilter:Xt,depthBuffer:!1}),d=u(),p=u(),g=Math.max(...e.map(N=>N[4]),...l.map(N=>N.h)),v={depth:{value:null},poses:{value:h.poses},extents:{value:h.extents},cells:{value:h.cells},list:{value:h.list},pastHistory:{value:d.textures[0]},pastBooks:{value:d.textures[1]},gridOrigin:{value:h.origin},gridSize:{value:[h.size.x,h.size.y]},cellSize:{value:t},tallest:{value:g},invVP:{value:new Qe},pastVP:{value:new Qe},eye:{value:new K},pastEye:{value:new K},lamps:{value:[0,1,2].map(()=>new K)},powers:{value:new Float32Array(3)},radii:{value:new Float32Array(3)},frame:{value:0},fresh:{value:1},cap:{value:1},longest:{value:96},mirrorGain:{value:r},bounceGain:{value:a},reach:{value:s}},f=new Qt({glslVersion:Va,uniforms:v,vertexShader:Sb,fragmentShader:wb,depthTest:!1,depthWrite:!1}),m=new Vt(new ui(2,2),f),y=new _s,_=new ss;m.frustumCulled=!1,y.add(m);let x=h.poses.image.data,M=new Float32Array(c).fill(NaN),w=l.map(()=>NaN),b=[0,1,2].map(()=>new K(NaN)),S=new Float32Array(3),F=new Qe,I=new K,T={frame:0,fresh:!0,w:0,h:0,full:new He(1,1),p:NaN,t:NaN,samplesCap:0,moved:0};e.forEach((N,W)=>x.set([N[0],N[1],1,0],4*W));let L=N=>[Math.max(1,Math.ceil(N.width*n)),Math.max(1,Math.ceil(N.height*n))];function k({camera:N,surface:W,p:H,t:se}){let[Z,re]=L(W);return!T.fresh&&Z===T.w&&re===T.h&&Math.abs(H-T.p)<.01&&se>=T.t&&N.position.distanceTo(I)<=4}function P(N){let{camera:W,surface:H,yaw:se,lamps:Z,powers:re,radii:oe,blockers:ve=[],p:ue,t:ae}=N;k(N)||(T.fresh=!0);let[be,Ae]=L(H);(be!==T.w||Ae!==T.h)&&(d.setSize(be,Ae),p.setSize(be,Ae),T.w=be,T.h=Ae),T.full.set(H.width,H.height);let Ie=0;for(let De=0;De<c;De++){let Fe=se[De],tt=(Fe-M[De])/Math.PI,ft=Math.abs(tt-Math.round(tt))*Math.PI;ft<1e-6||(Ie=Math.max(Ie,(ft||1)*e[De][5]*.5),M[De]=Fe,x[4*De+2]=Math.cos(Fe),x[4*De+3]=Math.sin(Fe),h.poses.needsUpdate=!0)}l.forEach((De,Fe)=>{let tt=!!ve[Fe];tt!==w[Fe]&&(x.set(tt?[De.x,De.z,Math.cos(De.yaw),Math.sin(De.yaw)]:[1e7,1e7,1,0],4*(c+Fe)),h.poses.needsUpdate=!0,w[Fe]=tt,Ie=1e3)});let Te=0;for(let De=0;De<3;De++){let Fe=Z[De]instanceof K?Z[De]:v.lamps.value[De].fromArray(Z[De]),tt=Fe.distanceTo(b[De]);(re[De]>0||S[De]>0)&&(Ie=Math.max(Ie,Number.isNaN(tt)?1e3:tt,2*Math.abs(re[De]-S[De])/(re[De]+S[De]))),v.lamps.value[De].copy(Fe),b[De].copy(Fe),S[De]=re[De],v.powers.value[De]=re[De],v.radii.value[De]=oe[De],Te+=re[De]}T.samplesCap=Math.max(3,o/(1+Ie/.002)),T.moved=Ie,v.longest.value=T.samplesCap,v.cap.value=.35*Te/16,v.depth.value=H.depthTexture,v.fresh.value=T.fresh?1:0,v.frame.value=T.frame++%65536,v.invVP.value.multiplyMatrices(W.matrixWorld,W.projectionMatrixInverse),v.eye.value.copy(W.position),v.pastVP.value.copy(F),v.pastEye.value.copy(I),v.pastHistory.value=d.textures[0],v.pastBooks.value=d.textures[1];let Ge=i.getRenderTarget();return i.setRenderTarget(p),i.render(y,_),i.setRenderTarget(Ge),F.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),I.copy(W.position),T.p=ue,T.t=ae,T.fresh=!1,[d,p]=[p,d],d.textures[2]}return{render:P,continues:k,view:()=>({vp:F,invVP:v.invVP.value,eye:I,full:T.full}),reset(){T.fresh=!0},calm:()=>T.samplesCap>=o/3,targets:()=>d,stats:()=>({size:[T.w,T.h],cells:[h.size.x,h.size.y],refs:h.refs,most:h.most,samplesCap:T.samplesCap,moved:T.moved}),dispose(){d.dispose(),p.dispose(),f.dispose(),m.geometry.dispose();for(let N of[h.cells,h.list,h.extents,h.poses])N.dispose()}}}var cn={cutDepth:.06,flute:{chord:.6,sagitta:.04,harmonics:8},joint:{pitch:3.6,halfWidth:.006,depth:.006},albedo:{honed:[.331,.326,.319],polished:[.1,.099,.097],floor:[.052,.051,.05]},roughness:{honed:.55,polished:.15,wet:.12,wall:.45},f0:.04};function Tb({chord:i,sagitta:e,harmonics:t}=cn.flute){let n=(i*i/4+e*e)/(2*e),s=i/2,r=2*Math.PI/i,a=2e4,o=new Array(t).fill(0),l=0;for(let h=0;h<a;h++){let u=-s+(h+.5)*i/a,d=u/Math.sqrt(n*n-u*u);l+=d*d/a;for(let p=1;p<=t;p++)o[p-1]+=2/a*d*Math.sin(p*r*u)}let c=o.reduce((h,u)=>h+u*u/2,0);return{coefficients:o,omega:r,residual:Math.max(0,l-c),meanSquare:l}}var xd=Tb(),un=i=>{let e=Number(i).toPrecision(8);return e.includes(".")||e.includes("e")?e:e+"."},cp=`
uniform sampler2D inscription;
uniform vec4 inscriptionField;   // x: distance range (\xB1 m), y: texels per metre, zw: tile size (m)
uniform vec2 inscriptionTiles;   // atlas columns, rows
uniform float inscriptionGutter; // m of exterior field below each word's tile origin (0 for layouts without one)
#define CUT_DEPTH ${un(cn.cutDepth)}
#define STONE_MARCH 12
#define STONE_F0 ${un(cn.f0)}
#ifndef STONE_VARIANCE
#define STONE_VARIANCE 2.
#endif
#ifndef STONE_WINDOW_CAP
#define STONE_WINDOW_CAP 1.
#endif
#ifndef STONE_FILTER
#define STONE_FILTER 1.
#endif
const float FLUTE_OMEGA=${un(xd.omega)};
const float FLUTE_CENTRE=${un(cn.flute.chord/2)};
const float FLUTE_RESIDUAL=${un(xd.residual)};
const float FLUTE_C[${cn.flute.harmonics}]=float[](${xd.coefficients.map(un).join(",")});

struct Stone {
  // A pixel holds up to three facets, lit separately because one widened lobe fits a mixture of them badly: the open
  // face, the square shoulder the eye sees across the opening, the polished cut floor.
  vec3 normal;      // area-mean shading normal, for indirect light
  vec3 face;        // normal of the open face and of the floor (flutes and joints)
  vec3 wall;        // normal of the shoulder the eye's ray meets
  vec3 weights;     // pixel shares of face, wall, floor
  vec2 alpha2;      // GGX alpha squared of the face along (tangentX, up), with the slope variance filtered away
  vec2 wallAlpha2;
  vec2 floorAlpha2;
  float depth;      // mean depth below the face over the pixel (m), 0 on the face
  float floorMask;  // weights.z
  float shoulderMask; // weights.y
  float cover;      // fraction of the pixel inside the cut
  float cavity;     // share of the sky the cut leaves to indirect light
  float footprint;  // Gaussian deviation of the pixel on the face (m)
  float polish;
  vec4 grad;        // d(local)/dx, d(local)/dy for the atlas taps
  vec3 tangent;     // tangentX, for the anisotropic lobes
  vec3 base;        // geometric normal
  vec2 tile,local;  // atlas tile and position on it
  vec2 floorOffset; // from the pixel centre to the floor point the eye sees (m, on the tile)
};

float stonePhi(float x){return 1./(1.+exp(-1.702*x));}   // standard normal CDF
// Fraction of a Gaussian footprint (centre x, deviation s) inside [a,b].
float stoneWindow(float x,float s,float a,float b){
  return s<1e-6?step(a,x)*step(x,b):stonePhi((b-x)/s)-stonePhi((a-x)/s);
}
// Taps use gradients taken once in uniform control flow (stoneSurface), so mip selection stays defined inside the
// branches and loops that call them.
vec4 inscriptionTap(vec2 tile,vec2 local,vec4 grad){
  // local is atlas space (gutter added once in stoneSurface); outside the tile's field, zero encodes the saturated
  // exterior distance in both the MSDF and exact channel.
  if(any(lessThan(local,vec2(0.)))||any(greaterThanEqual(local,inscriptionField.zw)))return vec4(0.);
  vec2 halfTexel=.5/(inscriptionField.y*inscriptionField.zw);
  vec2 uv=clamp(local/inscriptionField.zw,halfTexel,1.-halfTexel),scale=1./(inscriptionField.zw*inscriptionTiles);
  return textureGrad(inscription,(tile+uv)/inscriptionTiles,grad.xy*scale,grad.zw*scale);
}
float inscriptionMedian(vec3 v){return max(min(v.r,v.g),min(max(v.r,v.g),v.b));}
// Signed distance into the cut (m): the median keeps the silhouette's corners, the exact channel takes over a
// texel inside, where the median is unreliable near a stroke's medial axis.
float inscriptionDistance(vec4 t){
  float range=2.*inscriptionField.x,texel=1./inscriptionField.y;
  float m=(inscriptionMedian(t.rgb)-.5)*range,a=(t.a-.5)*range;
  return mix(m,a,smoothstep(.5*texel,1.5*texel,abs(a)));
}
float inscriptionExact(vec2 tile,vec2 local,vec4 grad){return (inscriptionTap(tile,local,grad).a-.5)*2.*inscriptionField.x;}

// Pixel footprint (Gaussian deviation, metres) of a surface coordinate.
float stoneFootprint(float coordinate){
  return STONE_FILTER*.5*length(vec2(dFdx(coordinate),dFdy(coordinate)));
}

// Flute slope across the face, its pixel average and the variance the average removes.
vec2 fluteSlope(float x,float sigma){
  float u=x-FLUTE_CENTRE,mean=0.,lost=FLUTE_RESIDUAL;
  for(int k=0;k<${cn.flute.harmonics};k++){
    float kw=float(k+1)*FLUTE_OMEGA,g=exp(-.5*kw*kw*sigma*sigma);
    mean+=FLUTE_C[k]*g*sin(kw*u);
    lost+=.5*FLUTE_C[k]*FLUTE_C[k]*(1.-g*g);
  }
  return vec2(mean,lost);
}
// V joint of the courses: slope \xB1depth/halfWidth inside the groove, averaged over a Gaussian footprint.
vec2 jointSlope(float y,float sigma){
  float pitch=${un(cn.joint.pitch)},hw=${un(cn.joint.halfWidth)},s=${un(cn.joint.depth/cn.joint.halfWidth)};
  float d=(fract(y/pitch+.5)-.5)*pitch;
  float rising=stoneWindow(d,sigma,0.,hw),falling=stoneWindow(d,sigma,-hw,0.);
  float mean=s*(rising-falling),square=s*s*(rising+falling);
  return vec2(mean,max(0.,square-mean*mean));
}

// Unit vector of t across n; where t runs along n (a pier's end faces) any axis across n serves, the lobe being
// isotropic there.
vec3 stoneAcross(vec3 n,vec3 t){
  vec3 a=t-n*dot(t,n);
  if(dot(a,a)<1e-6)a=cross(vec3(0.,1.,0.),n);
  if(dot(a,a)<1e-6)a=vec3(1.,0.,0.)-n*n.x;
  return normalize(a);
}

// The stone surface at a fragment of a broad face.
//   n: geometric normal facing the viewer; view: unit direction to the eye; tangentX: world direction of increasing face.x; face: (across, up) m;
//   flutes: weight of the fluted field (0 on the word field and the chamfers);
//   tile: atlas tile (column, row from the bottom) or negative for none; local: m from the word's origin on the face
//   (the tile's lower left is inscriptionGutter below it);
//   carve: 0..1 presence of the cut; polish: 0 honed .. 1 polished (chamfers, ends); wet: 0..1 wet band.
Stone stoneSurface(vec3 n,vec3 view,vec3 tangentX,vec2 face,float flutes,vec2 tile,vec2 local,float carve,float polish,float wet){
  Stone s;
  // The cut stays inside the word's own field (from its origin up); its taps read on into the gutter's exterior.
  bool field=local.y>=0.;
  local.y+=inscriptionGutter; // atlas space from here on: every tap and s.local
  // Slopes tilt n within the face's own frame, which stays across n on every face of the blade (its ends and top too).
  vec3 across=stoneAcross(n,tangentX),bitangent=vec3(0.,1.,0.)-n*n.y-across*across.y;
  bitangent=dot(bitangent,bitangent)>1e-6?normalize(bitangent):vec3(0.);
  // Geometric specular anti-aliasing: curvature under the pixel widens the lobe (Tokuyoshi & Kaplanyan 2019).
  vec3 dndx=dFdx(n),dndy=dFdy(n);
  float geometric=min(.18,STONE_FILTER*.5*(dot(dndx,dndx)+dot(dndy,dndy)));
  s.tangent=tangentX;
  float sx=stoneFootprint(face.x),sy=stoneFootprint(face.y);
  s.grad=vec4(dFdx(local),dFdy(local));s.footprint=max(sx,sy);
  vec2 flute=fluteSlope(face.x,sx)*vec2(flutes,flutes);
  vec2 joint=jointSlope(face.y,sy);
  vec2 slope=vec2(flute.x,joint.x);
  vec2 variance=vec2(flute.y,joint.y);
  s.depth=0.;s.cover=0.;s.cavity=1.;s.polish=polish;s.base=n;s.tile=tile;s.local=local;s.floorOffset=vec2(0.);
  vec3 wallNormal=n;
  float open=0.,wall=0.,bed=0.;
  if(tile.x>=0.&&carve>0.&&field){
    float d=inscriptionDistance(inscriptionTap(tile,local,s.grad));
    // The window over distance is the pixel's footprint projected on the distance gradient: at grazing view the
    // footprint is long across the face and short up it, so a stroke's edge blurs by how far its normal runs along
    // that ellipse. Beyond a texel the trilinear, anisotropic mip has already averaged the field, and a window wider
    // than that would count the outside of thin strokes as cut.
    float texel=1./inscriptionField.y,reach=min(max(sx,sy),STONE_WINDOW_CAP*texel);
    if(d>-3.*reach-texel){
      // The eye's ray enters the opening here and reaches the floor's depth this far along the face. With square
      // shoulders it sees the floor if the whole segment stays inside the letter, else the shoulder where it first
      // leaves: its end alone would see through a counter or a stroke's turn to the letter beyond.
      vec2 vt=vec2(dot(view,across),dot(view,bitangent));
      vec2 run=-vt/max(dot(view,n),.05)*CUT_DEPTH;
      run*=min(1.,.9*inscriptionField.x/max(length(run),1e-6));
      vec2 there=local+run;
      // March the segment on the exact distance (1-Lipschitz, metres): each step is the clearance to the nearest
      // shoulder, so none is stepped over. A ray that starts just outside the edge and runs inward is entering the
      // opening, not meeting a shoulder; only leaving the letter is.
      float len=max(length(run),1e-6),t=0.,tLast=0.,last=inscriptionExact(tile,local,s.grad),least=1e3;
      vec2 at=there,nearest=there;bool met=false;
      for(int k=0;k<STONE_MARCH;k++){
        tLast=t;t=min(1.,t+max(last,.25*texel)/len);
        vec2 q=local+run*t;float dq=inscriptionExact(tile,q,s.grad);
        if(last<=0.&&dq>last){last=dq;if(t>=1.)break;continue;}
        if(dq<least){least=dq;nearest=q;}
        if(dq<=0.){met=true;at=local+run*mix(tLast,t,clamp(last/max(last-dq,1e-6),0.,1.));break;}
        last=dq;
        if(t>=1.)break;
      }
      if(!met){at=nearest;if(t<1.)least=min(least,inscriptionExact(tile,there,s.grad));}
      // Gradient of the exact distance where the ray meets the shoulder (or passes closest to one), by central
      // differences across the footprint: the shoulder faces back up that gradient, into the letter.
      float e=max(texel,reach);
      vec2 grad=vec2(inscriptionExact(tile,at+vec2(e,0.),s.grad)-inscriptionExact(tile,at-vec2(e,0.),s.grad),
                     inscriptionExact(tile,at+vec2(0.,e),s.grad)-inscriptionExact(tile,at-vec2(0.,e),s.grad))/(2.*e);
      float g=length(grad);
      vec2 inward=g>1e-3?grad/g:-run/max(length(run),1e-6);
      float projected=STONE_FILTER*.2887*length(vec2(dot(inward,s.grad.xy),dot(inward,s.grad.zw)));
      float sd=clamp(projected,.15*texel,STONE_WINDOW_CAP*texel);
      // How far the floor is inside the letter: the segment's least clearance, or, once it has met a shoulder, how far
      // its end lies behind that shoulder's plane (exact for a straight shoulder, 0 as the meeting reaches the end).
      float floorDistance=met?min(0.,dot(there-at,inward)):least;
      open=stoneWindow(d,sd,0.,1e3)*carve;
      bed=open*stoneWindow(floorDistance,sd,0.,1e3);
      // A 6 mm dressed arris catches the light at the lip of the 60 mm
      // cut. Integrate its coverage before mixing the wall and floor facets.
      float arris=min(bed,carve*stoneWindow(d,sd,0.,.006));
      bed-=arris;
      wall=open-bed;
      float edgeTilt=arris/max(wall,1e-5);
      wallNormal=normalize(inward.x*across+inward.y*bitangent+(.001+edgeTilt)*n);
      if(dot(wallNormal,view)<0.)wallNormal=reflect(wallNormal,n);
      s.cover=open;s.floorOffset=run;
      s.depth=carve*CUT_DEPTH*(bed+.5*wall);
      s.cavity=1.-.4*s.depth/CUT_DEPTH;
    }
  }
  s.weights=vec3(1.-open,wall,bed);s.shoulderMask=wall;s.floorMask=bed;
  s.face=normalize(n-slope.x*across-slope.y*bitangent);
  s.wall=wallNormal;
  s.normal=normalize(s.face*(1.-wall)+wallNormal*wall);
  // Roughness of each facet; Beckmann/GGX alpha\xB2 = 2 \xD7 slope variance on each axis.
  float wetRough=${un(cn.roughness.wet)};
  float r=mix(mix(${un(cn.roughness.honed)},${un(cn.roughness.polished)},polish),wetRough,wet);
  float rw=mix(${un(cn.roughness.wall)},wetRough,wet),rf=mix(${un(cn.roughness.polished)},wetRough,wet);
  s.alpha2=clamp(vec2(r*r*r*r+geometric)+STONE_VARIANCE*variance,2e-4,1.);
  s.wallAlpha2=vec2(clamp(rw*rw*rw*rw+geometric,2e-4,1.));
  s.floorAlpha2=clamp(vec2(rf*rf*rf*rf+geometric)+STONE_VARIANCE*variance,2e-4,1.);
  return s;
}

// Neutral albedo of the stone at a fragment, area-weighted over its facets (indirect light); the caller multiplies
// its cloud, bedding and tooling factors.
vec3 stoneAlbedo(Stone s){
  vec3 face=mix(vec3(${cn.albedo.honed.map(un)}),vec3(${cn.albedo.polished.map(un)}),s.polish);
  return mix(face,vec3(${cn.albedo.floor.map(un)}),s.floorMask);
}

// Visibility of a light from the floor point the eye sees. A ray from the floor clears the square shoulders iff it is
// still inside the letter where it reaches the face, so one tap where the ray toward the light climbs out decides;
// the shoulders themselves are lit by their own normals.
float stoneFloorVisibility(Stone s,vec3 l,float sourceRadius,float lightDistance){
  float ln=dot(l,s.base);
  if(ln<=0.)return 0.;
  vec2 lt=vec2(dot(l,s.tangent),l.y);
  vec2 run=lt/max(ln,.05)*CUT_DEPTH;
  float reach=length(run),limit=.9*inscriptionField.x;
  run*=min(1.,limit/max(reach,1e-6));
  float exitDistance=inscriptionExact(s.tile,s.local+s.floorOffset+run,s.grad);
  float penumbra=max(2.*s.footprint,.002+min(reach,limit)*sourceRadius/max(lightDistance,.1));
  return smoothstep(-penumbra,penumbra,exitDistance);
}

// Anisotropic GGX lobe, height-correlated Smith visibility, Schlick Fresnel; returns \u03C0\xB7D\xB7V\xB7F\xB7(n\xB7l), on the same scale
// as a Lambert term albedo\xB7(n\xB7l). The lobe's axes are the face's across and up directions projected onto n. A light
// of radius sourceRadius widens the lobe (Karis 2013), renormalised so the widening spreads the highlight without
// adding energy, so a polished floor or a chamfer does not alias a lamp into sparks.
float stoneLobe(vec3 n,vec3 tangent,vec2 alpha2,vec3 l,vec3 v,float sourceRadius,float lightDistance){
  float nl=max(dot(n,l),0.),nv=max(dot(n,v),1e-4);
  if(nl<=0.)return 0.;
  vec3 t=stoneAcross(n,tangent),b=cross(n,t);
  vec3 h=normalize(l+v);
  vec2 a=sqrt(alpha2),w=clamp(a+.5*sourceRadius/max(lightDistance,.1),1e-3,1.);
  vec3 hh=vec3(dot(h,t)/w.x,dot(h,b)/w.y,dot(h,n));
  float q=dot(hh,hh);
  float D=1./(3.14159265*w.x*w.y*q*q)*(a.x*a.y)/(w.x*w.y);
  float lv=length(vec3(w.x*dot(t,v),w.y*dot(b,v),nv)),ll=length(vec3(w.x*dot(t,l),w.y*dot(b,l),nl));
  float V=.5/(nl*lv+nv*ll);
  float F=STONE_F0+(1.-STONE_F0)*pow(1.-clamp(dot(v,h),0.,1.),5.);
  return 3.14159265*D*V*F*nl;
}
// Light from one source at a fragment: rgb = albedo\xB7(n\xB7l) and a = \u03C0\xB7D\xB7V\xB7F\xB7(n\xB7l), each summed over the facets, the
// floor's share shadowed by the walls. Multiply both by the source's irradiance (and rgb by any albedo tint).
vec4 stoneLight(Stone s,vec3 l,vec3 v,float sourceRadius,float lightDistance){
  vec3 face=mix(vec3(${cn.albedo.honed.map(un)}),vec3(${cn.albedo.polished.map(un)}),s.polish);
  float lf=max(dot(s.face,l),0.);
  vec4 r=vec4(face*s.weights.x*lf,s.weights.x*stoneLobe(s.face,s.tangent,s.alpha2,l,v,sourceRadius,lightDistance));
  if(s.weights.y>1e-3)
    r+=s.weights.y*vec4(face*max(dot(s.wall,l),0.),stoneLobe(s.wall,s.tangent,s.wallAlpha2,l,v,sourceRadius,lightDistance));
  if(s.weights.z>1e-3)
    r+=s.weights.z*stoneFloorVisibility(s,l,sourceRadius,lightDistance)*
      vec4(vec3(${cn.albedo.floor.map(un)})*lf,stoneLobe(s.face,s.tangent,s.floorAlpha2,l,v,sourceRadius,lightDistance));
  return r;
}
`;function hp(i,e){let{distance:t}=e;return{inscription:{value:i},inscriptionField:{value:new Ut(t.range,t.pixelsPerMetre,e.width*e.metresPerPixel,e.height*e.metresPerPixel)},inscriptionTiles:{value:new He(e.columns,e.rows)},inscriptionGutter:{value:t.gutter||0}}}function dp(i,e){return i.colorSpace=Si,i.premultiplyAlpha=!1,i.generateMipmaps=!0,i.minFilter=wn,i.magFilter=jt,i.wrapS=i.wrapT=jn,i.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),i.needsUpdate=!0,i}var yd=`
uniform vec3 lamps[5];
uniform float powers[5], direction, survey, flood, time, dissolve,traced;
uniform sampler2D shadowAtlas;
uniform float emitterRadius;
float occlusion(vec3 p,int i){
  vec2 v=p.xz-lamps[i].xz;float d=length(v);
  float u=atan(v.y,v.x)*.159154943+.5,row=(float(i)+.5)/5.;
  float blocker=texture2D(shadowAtlas,vec2(u,row)).r;
  float radius=i==0?emitterRadius:emitterRadius*.23;
  float width=radius*.159154943/max(1.,min(blocker,d));
  float lit=0.;
  for(int j=-2;j<=2;j++){
    float near=texture2D(shadowAtlas,vec2(u+float(j)*width*.5,row)).r;
    float penumbra=.035+radius*max(0.,d-near)/max(.2,near);
    lit+=1.-smoothstep(near+.055,near+.10+penumbra,d);
  }
  return .2*lit;
}
`;function _d(i,e){let t=new Float32Array(65536);for(let s=0;s<t.length;s++){let r=Math.fround(Math.fround(Math.sin(i(s-32768)))*Math.fround(e));t[s]=r-Math.floor(r)}let n=new Hn(t,256,256,Ni,bn);return n.needsUpdate=!0,n}var Md=i=>`uniform highp sampler2D ${i};
float ${i}At(float n){int i=(int(n)+32768)&65535;return texelFetch(${i},ivec2(i&255,i>>8),0).r;}`;function up(){return _d(i=>i,43758.5453)}var Ab=`
${Md("latticeHash")}
float noise2(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  float a=dot(i,vec2(1,37));
  vec4 z=vec4(latticeHashAt(a),latticeHashAt(a+1.),latticeHashAt(a+37.),latticeHashAt(a+38.));
  return mix(mix(z.x,z.y,f.x),mix(z.z,z.w,f.x),f.y);
}`;function fp(i,e){return new Qt({uniforms:{...i,prototypeTransform:{value:e}},side:Un,vertexShader:`
    attribute vec4 placement,inscription;attribute float angle,wordHeight;uniform mat4 prototypeTransform;
    varying vec3 wp,wn,axial;flat varying vec4 lettering;flat varying float cutBase;
    varying vec2 face;varying float sideSign,edge;
    void main(){
      float c=cos(angle),s=sin(angle);
      vec3 local=(prototypeTransform*vec4(position,1.)).xyz;
      vec3 surfaceNormal=normalize(mat3(prototypeTransform)*normal);
      vec3 pos=local*vec3(.72,placement.w,placement.z);
      wp=vec3(c*pos.x+s*pos.z+placement.x,pos.y,-s*pos.x+c*pos.z+placement.y);
      wn=normalize(vec3(c*surfaceNormal.x+s*surfaceNormal.z,surfaceNormal.y,-s*surfaceNormal.x+c*surfaceNormal.z));
      axial=vec3(s,0.,c);sideSign=sign(surfaceNormal.x);edge=1.-smoothstep(.84,.98,abs(surfaceNormal.x));
      face=vec2(-sideSign*pos.z,pos.y);lettering=inscription;cutBase=wordHeight;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(wp,1.);
    }`,fragmentShader:yd+Ab+cp+bd+`
    uniform sampler2D tooling;uniform vec4 vplSites[12];uniform vec2 vplNormals[12];uniform int vplCount;
    uniform float progress,projectHold,roleFlux[10];
    varying vec3 wp,wn,axial;flat varying vec4 lettering;flat varying float cutBase;varying vec2 face;varying float sideSign,edge;
    void main(){
      float cloud=noise2(wp.xz*.24+vec2(wp.y*.18,wp.y*.07));
      float wet=1.-smoothstep(1.44,1.94,wp.y+(cloud-.5)*1.25);
      vec3 n=normalize(wn)*(gl_FrontFacing?1.:-1.),eye=normalize(cameraPosition-wp);
      // Traced light (rest-light), weighted in by traced where the last frame's trace covers this point.
      vec3 rest=traced>0.?restAt(wp,n):vec3(0.);float k=traced*rest.z;
      float courseY=face.y-cutBase;
      float flatField=(1.-smoothstep(.85,.95,abs(face.x)))*smoothstep(-.25,-.15,courseY)*(1.-smoothstep(12.20,12.35,courseY));
      // A pier without a word (lettering.x < 0) never reads the atlas, so no tile can show through as a real word.
      bool carved=lettering.x>=0.;
      vec2 tile=carved?vec2(mod(lettering.x,inscriptionTiles.x),inscriptionTiles.y-1.-floor(lettering.x/inscriptionTiles.x)):vec2(-1.);
      float carve=carved?flatField*(1.-edge):0.;
      // face.x runs along -sideSign*axial; flutes and joints are band-limited normals, the cut is lit per facet.
      vec3 across=-sideSign*axial;
      Stone stone=stoneSurface(n,eye,across,face,(1.-flatField)*(1.-edge),tile,vec2(face.x+1.25,courseY),carve,edge,wet);
      // The read wall and the bottoms of its cuts are dressed with the same
      // abrasive. Its unresolved slope variance survives even where the face is damp.
      if(lettering.y==-9.){
        const float dressing=.075;
        stone.alpha2+=dressing;
        stone.wallAlpha2+=dressing;
        stone.floorAlpha2+=dressing;
      }
      float ridges=texture2D(tooling,vec2(face.x*.36+.5,wp.y/18.)).r;
      // Sedimentary bedding and small shell pores share the face coordinates.
      vec2 bed=vec2(face.x*.74,wp.y*2.7+.40*cloud);
      float sediment=noise2(bed);
      vec2 pores=vec2(face.x,wp.y)*28.;
      float pore=smoothstep(.74,.94,noise2(pores))*(1.-smoothstep(.22,.85,length(fwidth(pores))));
      // The stone's neutral albedo (stone.mjs) varies by cloud, bedding, pores and tooling, and darkens when wet.
      float tint=mix(.84,1.16,cloud)*mix(.88,1.12,sediment)*(1.-.22*pore)*mix(.93,1.07,ridges)*mix(1.,.55,wet);
      vec3 direct=vec3(0.),light=vec3(0.);
      float gloss=0.;
      for(int i=0;i<5;i++){
        if(powers[i]<=0.)continue;
        vec3 v=lamps[i]-wp;float d2=dot(v,v),d=sqrt(d2);vec3 l=v/max(d,.0001);
        float open=powers[i]/max(.0001,d2),e=open*occlusion(wp,i);
        vec4 lit=stoneLight(stone,l,eye,i==0?emitterRadius:emitterRadius*.23,d);
        direct+=mix(e,open*rest.x,i<3?k:0.)*lit.rgb;gloss+=e*lit.a;
      }
      n=stone.normal;
      float shimmer=sin(wp.x*.9+time*.69)*sin(wp.z*.37-time*.48+wp.y*.63);
      direct*=1.+.075*shimmer*(1.-smoothstep(1.,4.,wp.y));
      for(int j=0;j<12;j++){
        if(j>=vplCount)break;
        vec3 delta=vplSites[j].xyz-wp;float d2=dot(delta,delta);
        vec3 l=delta*inversesqrt(max(d2,.001));
        light+=(1.-k)*vplSites[j].w*max(0.,dot(n,l))*max(0.,dot(vplNormals[j],-l.xz))/(.8+d2);
      }
      light+=k*rest.y*restHue; // the traced bounce takes over from the VPLs
      if(lettering.y>0.){
        int role=int(lettering.y);vec3 lamp=vec3(lettering.z,role==9?1.4:2.,lettering.w)-wp;
        float d=length(lamp);vec4 lit=stoneLight(stone,lamp/d,eye,.1,d);
        float e=roleFlux[role]*(role==9?420.:role==1?28.:9.)/(d*d);
        direct+=e*lit.rgb;gloss+=e*lit.a;
      }
      // Bounce light reaches the cut's floor through the opening the walls leave.
      vec3 rgb=(tint*(direct+stoneAlbedo(stone)*light*stone.cavity)+gloss)*(1.-dissolve)*exp(-.0033*length(wp-cameraPosition));
      gl_FragColor=vec4(rgb,1.);
    }`})}function Sd(i,e=!1,t=!1){return new Qt({defines:t?{READ_SLITS:1}:{},uniforms:{...i,apron:{value:e?1:0}},vertexShader:`
    varying vec3 surfacePoint,surfaceNormal;flat varying vec4 lens;
    void main(){
      lens=vec4(projectionMatrix[0][0],projectionMatrix[1][1],projectionMatrix[2][0],projectionMatrix[2][1]);
      surfacePoint=(modelMatrix*vec4(position,1.)).xyz;
      surfaceNormal=normalize(mat3(modelMatrix)*normal);
      gl_Position=projectionMatrix*viewMatrix*vec4(surfacePoint,1.);
    }
    `,fragmentShader:yd+bd+`
    varying vec3 surfacePoint,surfaceNormal;flat varying vec4 lens;uniform sampler2D reflected,inkReflection,mirrorDepth;uniform vec2 pixels,mirrorPixel;
    // The water is a 2600 m plane, and a rasterizer may interpolate its world position across that triangle with
    // centimetres of error (SwiftShader: 1-10 cm on every visible row), enough to move the narrow lamp lobe by pixels.
    // Each fragment instead takes the exact point where its eye ray meets the plane.
    vec3 floorPoint(){
      // The narrow vertical risers of the terraces share this material.
      if(abs(surfaceNormal.y)<.5)return surfacePoint;
      vec2 ndc=gl_FragCoord.xy/pixels*2.-1.;
      vec3 ray=transpose(mat3(viewMatrix))*vec3((ndc.x+lens.z)/lens.x,(ndc.y+lens.w)/lens.y,-1.);
      return cameraPosition+ray*((surfacePoint.y-cameraPosition.y)/ray.y);
    }
#ifdef READ_SLITS
    // Average angular visibility after the depth comparison. At grazing incidence
    // a single floor pixel can straddle several shadow-map rays through a slit.
    uniform vec2 readPlane;
    uniform int readLight;
    float slitVisibility(vec2 v,vec2 dx,vec2 dy,int i){
      float d=max(.001,length(v)),bins=float(textureSize(shadowAtlas,0).x);
      float angle=(atan(v.y,v.x)*.159154943+.5)*bins;
      vec2 tangent=vec2(-v.y,v.x)/(d*d);
      float pixel=(abs(dot(tangent,dx))+abs(dot(tangent,dy)))*(.159154943*bins);
      float radial=(abs(dot(v,dx))+abs(dot(v,dy)))/d;
      float radius=.23*emitterRadius;
      float source=2.*radius*max(0.,dot(readPlane,v)-1.)/d*(.159154943*bins);
      float span=clamp(pixel+source,1.,.5*bins),start=angle-span,end=angle+span;
      // Integrate the pixel's tent filter across every angular cell it covers.
      // Its primitive on [-1,1] is x*(1-|x|/2). Adjacent cells share the boundary.
      float sum=0.,previous=-.5;
      for(float cell=floor(start);cell<end;cell+=1.){
        int column=int(cell)&(textureSize(shadowAtlas,0).x-1);
        float blocker=texelFetch(shadowAtlas,ivec2(column,i),0).r;
        float penumbra=.035+radius*max(0.,d-blocker)/max(.2,blocker);
        float covered=smoothstep(blocker+.055-.5*radial,blocker+.10+penumbra+.5*radial,d);
        float edge=min(1.,(cell+1.-angle)/span);
        float integral=edge*(1.-.5*abs(edge));
        sum+=(integral-previous)*(1.-covered);
        previous=integral;
      }
      return sum;
    }
#endif
    uniform sampler2D capillaryA,capillaryB,strokeField;uniform float settleRing,progress,inkTipZ;uniform float mirror,apron,roleFlux[10];uniform vec3 roleSites[9];
    void main(){
      vec3 wp=floorPoint();
#ifdef READ_SLITS
      vec2 dx=dFdx(wp.xz),dy=dFdy(wp.xz);
#endif
      vec2 uv=gl_FragCoord.xy/pixels;float d=distance(wp,cameraPosition);
      vec2 uvA=wp.xz+vec2(.021,-.014)*time,uvB=wp.xz*.91+vec2(-.012,.024)*time;
      vec2 slopes=texture2D(capillaryA,uvA).rg+texture2D(capillaryB,uvB).rg-1.;
      float r=length(wp.xz-lamps[0].xz);
      float ringPhase=r*36.-4.5*settleRing;
      float ra=cos(ringPhase)*exp(-7.*abs(r-settleRing*.65))*(1.-smoothstep(.7,3.14,fwidth(ringPhase)))*exp(-.6*settleRing);
      vec2 slope=(slopes*.055*(1.-smoothstep(8.,20.,d))+.014*ra*(wp.xz-lamps[0].xz)/max(.02,r))*(1.-dissolve);
      vec3 n=normalize(surfaceNormal+vec3(slope.x,0.,slope.y)*mix(1.,.68,apron)),eye=normalize(cameraPosition-wp);
      // A reflected point at the waterline has no lever arm. Unresolved
      // capillaries broaden its footprint as the reflected path gets longer.
      float depth=texture2D(mirrorDepth,uv).r;
      float reflectedZ=.08/(1.-depth*(1.-.08/2000.));
      float gap=max(0.,reflectedZ-1./gl_FragCoord.w);
      float footprint=gap/(gap+18.);
      vec2 blur=mirrorPixel*vec2(.22,1.5+12.*footprint)*(1.-dissolve);
      float lod=1.8*footprint*(1.-dissolve);
      vec3 reflectance=.38*textureLod(reflected,uv,lod).rgb;
      reflectance+=.24*(textureLod(reflected,uv+blur,lod).rgb+textureLod(reflected,uv-blur,lod).rgb);
      reflectance+=.07*(textureLod(reflected,uv+2.*blur,lod).rgb+textureLod(reflected,uv-2.*blur,lod).rgb);
      // Capillaries modulate the reflected filament's energy within the pixel footprint.
      // Keep its centre on the geometrical reflection while filtering along the water.
      vec2 spread=mirrorPixel*vec2(.28,1.42);
      vec3 written=.34*texture2D(inkReflection,uv).rgb;
      written+=.24*(texture2D(inkReflection,uv-spread).rgb+texture2D(inkReflection,uv+spread).rgb);
      written+=.09*(texture2D(inkReflection,uv-2.*spread).rgb+texture2D(inkReflection,uv+2.*spread).rgb);
      reflectance+=written*(.75+.15*ra+.1*slopes.x);
      float fresnel=.02+.98*pow(1.-clamp(dot(n,eye),0.,1.),5.);
      vec2 slabs=wp.xz/vec2(2.4,1.2);slabs.x+=mod(floor(slabs.y),2.)*.5;
      vec2 seams=abs(fract(slabs+.5)-.5);
      vec2 jointCoverage=(1.-smoothstep(vec2(0.),vec2(.016)+fwidth(slabs)*.5,seams)) / (1.+24.*fwidth(slabs));
      float joint=1.-.52*max(jointCoverage.x,jointCoverage.y);
      vec3 basalt=vec3(.010,.011,.012);
      vec3 rgb=reflectance*fresnel*mirror*mix(1.,.85,apron)*smoothstep(.25,.85,n.y);
      // Integrate the shallow vapour layer along the last part of the eye ray.
      // Its optical path grows towards grazing, as does the forward phase.
      float transmission=exp(-.047/max(.045,eye.y));
      rgb*=transmission;
      // Traced light on the basalt's diffuse term only: its specular and the vapour keep the polar visibility.
      vec3 rest=traced>0.?restAt(wp,normalize(surfaceNormal)):vec3(0.);float k=traced*rest.z;
      vec3 diffuse=basalt*.68*(1.-fresnel)*transmission*mix(1.,.34,dissolve);
      rgb+=diffuse*k*rest.y*restHue;
      for(int i=0;i<5;i++){
        if(powers[i]<=0.)continue;
        vec3 l=lamps[i]-wp;float d2=dot(l,l);l=normalize(l);
        float open=powers[i]/max(.0001,d2);
#ifdef READ_SLITS
        float lit=open*(i==readLight?slitVisibility(wp.xz-lamps[i].xz,dx,dy,i):occlusion(wp,i));
#else
        float lit=open*occlusion(wp,i);
#endif
        vec3 h=normalize(l+eye);
        float nh=max(dot(n,h),0.),nl=max(dot(n,l),0.),nv=max(dot(n,eye),.001);
        float alpha=mix(.092,.038,joint),a2=alpha*alpha;
        float den=nh*nh*(a2-1.)+1.;
        float distribution=a2/(3.14159*den*den);
        float visibility=.5/max(.001,nl*sqrt(a2+(1.-a2)*nv*nv)+nv*sqrt(a2+(1.-a2)*nl*nl));
        float interfaceF=.02+.98*pow(1.-max(dot(eye,h),0.),5.);
        float spec=distribution*visibility*interfaceF*nl;
        float mu=dot(-l,eye);
        float phase=.079577*.5775/pow(1.4225-1.3*mu,1.5);
        rgb+=mix(lit,open*rest.x,i<3?k:0.)*nl*diffuse+lit*(transmission*spec+(1.-transmission)*phase)*mix(1.,.34,dissolve);
      }
      vec2 ink=texture2D(strokeField,(wp.xz+vec2(64.,736.))/vec2(128.,768.)).rg;
      float writtenAt=ink.g>.001?smoothstep(ink.g-.009,ink.g+.009,progress):smoothstep(-1.,1.+5.*survey,wp.z-inkTipZ);
      float age=exp(-.0703*abs(wp.z-lamps[0].z));
      rgb+=ink.r*writtenAt*mix(.014+.18*age,.095,survey)*(1.-dissolve)*smoothstep(.002,.018,progress);
      if(roleFlux[1]>.001&&distance(wp.xz,roleSites[1].xz)<85.){
        for(int i=1;i<9;i++){
          vec3 toLamp=roleSites[i]-wp;float d2=dot(toLamp,toLamp);vec3 l=normalize(toLamp);
          float glint=pow(max(0.,dot(reflect(-l,n),eye)),185.);
          rgb+=roleFlux[i]*(i==1?18.:8.)/(1.+d2)*(basalt*.18*max(0.,l.y)+.75*glint);
        }
      }
      gl_FragColor=vec4(rgb,1.);
    }`})}var vd="varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}";function wd(i,e){return e===0?new Qt({uniforms:i,depthTest:!1,depthWrite:!1,vertexShader:vd,fragmentShader:`
    varying vec2 st;uniform sampler2D image,surfaceDepth;
    uniform vec2 headUV,pixels;uniform float dissolve,energy;
    void main(){
      vec2 direction=headUV-st;
      float radius=length(direction*vec2(pixels.x/pixels.y,1.));
      float illumination=0.;
      for(int i=0;i<12;i++){
        float t=(float(i)+.5)/12.;vec2 uv=clamp(st+direction*t*.96,0.,1.);
        float value=dot(texture2D(image,uv).rgb,vec3(.2126,.7152,.0722));
        illumination+=min(value,1.5)*(.4+.6*t);
      }
      float depth=texture2D(surfaceDepth,st).r;
      float distance=.08*2000./(2000.-depth*1999.92);
      float scattered=illumination*.027*exp(-radius*3.)*smoothstep(6.,48.,distance);
      gl_FragColor=vec4(vec3(.76,.86,1.)*scattered*energy*(1.-dissolve),log2(1.+min(distance,650.)));
    }`}):new Qt({uniforms:i,depthTest:!1,depthWrite:!1,vertexShader:vd,fragmentShader:yd+`
    varying vec2 st;uniform sampler2D surfaceDepth,mirrorDepth;uniform mat4 invVP;
    uniform vec3 eye,wakeAxis;uniform float wakeLength,historyWeight,samplePhase;uniform mat4 previousVP;uniform sampler2D history;uniform vec2 headUV;uniform float low,progress;
    uniform int airLamp;
    float scattering(vec3 origin,vec3 ray,float minD,float maxD){
      if(maxD<=minD)return 0.;
      float sum=0.;
      for(int j=0;j<5;j++){
        if((airLamp>=0&&j!=airLamp)||powers[j]<.001)continue;
        vec3 delta=lamps[j]-origin;float along=dot(delta,ray);
        float perp=max(emitterRadius,length(delta-ray*along));
        // Equiangular distance sampling concentrates steps where inverse-square radiance changes fastest.
        float a=atan((minD-along)/perp),b=atan((maxD-along)/perp);
        float accum=0.;
        for(int i=0;i<${e};i++){
          // Phase the quadrature across adjacent rays; the reconstruction below
          // integrates the spatial samples at equal depth. No history to reproject.
          float offset=fract(dot(floor(gl_FragCoord.xy),vec2(.754877666,.569840296))+samplePhase);
          float f=(float(i)+.07+.86*offset)/float(${e});
          float t=along+perp*tan(mix(a,b,f));vec3 p=origin+ray*t;
          vec3 lv=p-lamps[j];
          // The cold boundary layer above flooded basalt is the receiver
          // for the long shadow sheets. Its light still uses polar visibility.
          float altitude=max(0.,p.y);
          float groundDensity=mix(12.,38.,smoothstep(-110.,-24.,p.z));
          float layer=.10+1.7*exp(-altitude/3.)+groundDensity*exp(-abs(altitude-.42)/.65);
          if(j==0){
            float alongWake=clamp(dot(lv,wakeAxis),0.,wakeLength);
            vec3 rad=lv-alongWake*wakeAxis;
            layer+=3.*exp(-dot(rad,rad)/.065-alongWake*.12)*smoothstep(0.,.6,wakeLength);
          }
          float drift=.82+.18*sin(p.x*.046+p.z*.036-time*.06)*sin(p.y*.23+p.z*.015);
          float shadow=occlusion(p,j);
          // Forward scattering in the ground mist follows the actual light,
          // with the polar visibility field carving shafts through its density.
          float mu=dot(normalize(lv),-ray);
          float phase=.7*.4375/pow(1.5625-1.5*mu,1.5)+.3*.96/pow(1.04+.4*mu,1.5);
          float scatteringPower=.12*phase;
          accum+=layer*drift*shadow*scatteringPower*exp(-.0026*t);
        }
        sum+=powers[j]*.00058*(b-a)/perp*accum/float(${e});
      }
      return sum;
    }
    void main(){
      float z=texture2D(surfaceDepth,st).r;
      vec4 raw=invVP*vec4(st*2.-1.,z*2.-1.,1.);
      vec3 point=raw.xyz/raw.w,delta=point-eye,ray=normalize(delta);
      float hit=min(length(delta),650.);
      float sum=scattering(eye,ray,0.,hit);
      bool water=abs(point.y)<.12 && ray.y<-.001;
      if(water){
        float rz=texture2D(mirrorDepth,st).r;
        vec4 reflected=invVP*vec4(st*2.-1.,rz*2.-1.,1.);
        float end=min(length(reflected.xyz/reflected.w-eye),650.);
        vec3 mirroredEye=vec3(eye.x,-eye.y,eye.z),mirroredRay=vec3(ray.x,-ray.y,ray.z);
        sum+=scattering(mirroredEye,mirroredRay,hit,end)*(.026+.55*pow(1.-abs(ray.y),4.));
      }

      vec3 mist=sum*vec3(.94,.97,1.)*(1.-dissolve*.90);
      float logHit=log2(1.+hit);
      vec4 prev=previousVP*vec4(point,1.);
      vec2 prevUV=prev.xy/prev.w*.5+.5;
      if(historyWeight>0.&&prev.w>0.&&all(greaterThan(prevUV,vec2(0.)))&&all(lessThan(prevUV,vec2(1.)))){
        vec4 past=texture2D(history,prevUV);
        float valid=1.-smoothstep(.015,.12,abs(past.a-logHit));
        mist=mix(mist,past.rgb,valid*historyWeight);
      }
      gl_FragColor=vec4(mist,logHit);
    }`})}function pp(i){return new Qt({uniforms:i,depthTest:!1,depthWrite:!1,vertexShader:vd,fragmentShader:`
    varying vec2 st;uniform sampler2D image,air,bloom,opening,surfaceDepth;uniform mat4 invVP,previousVP;uniform vec3 eye;uniform vec2 pixels,airPixel;uniform float shutter,defocus,openingMix,openingRatio;
    void main(){
      float z=texture2D(surfaceDepth,st).r;
      vec4 raw=invVP*vec4(st*2.-1.,z*2.-1.,1.);
      vec3 hit=raw.xyz/raw.w-eye;
      float jitter=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      vec3 radiance=texture2D(image,st).rgb;
      if(shutter>.001){
        vec4 prev=previousVP*vec4(hit+eye,1.);
        vec2 motion=clamp(prev.xy/max(.001,prev.w)*.5+.5-st,-.025,.025)*shutter;
        vec3 samples=vec3(0.);
        for(int i=0;i<12;i++)samples+=texture2D(image,st+motion*((float(i)+jitter)/12.)).rgb;
        radiance=samples/12.;
      }else if(defocus>.0&&length(hit)<8.){
        vec2 radius=defocus*(1.-smoothstep(2.,8.,length(hit)))/pixels;
        vec3 blur=vec3(0.);
        for(int i=0;i<6;i++){
          float a=float(i)*1.04719755;
          blur+=texture2D(image,st+radius*vec2(cos(a),sin(a))).rgb;
        }
        radiance=mix(radiance,blur/6.,.65);
      }
      radiance=mix(radiance,texture2D(bloom,st).rgb,.05);
      float logHit=log2(1.+min(length(hit),650.));
      vec3 airSum=vec3(0.);float weights=0.;
      for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
        vec2 offset=vec2(i,j);
        vec4 tap=texture2D(air,st+offset*airPixel*1.35);
        float weight=(i==0?2.:1.)*(j==0?2.:1.)/(1.+16.*abs(logHit-tap.a));
        airSum+=weight*tap.rgb;weights+=weight;
      }
      radiance+=airSum/weights;
      vec3 rgb=radiance;
      gl_FragColor=vec4(rgb,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      float decorrelated=fract(52.9829189*fract(dot(gl_FragCoord.yx+19.37,vec2(.06711056,.00583715))));
      float grain=(jitter+decorrelated-1.)/255.;
      gl_FragColor.rgb+=grain*smoothstep(0.,.012,gl_FragColor.r);
      if(openingMix>0.){
        float crop=(pixels.x/pixels.y)/openingRatio;
        vec2 uv=(st-.5)*vec2(min(1.,crop),min(1.,1./crop))+.5;
        gl_FragColor.rgb=mix(gl_FragColor.rgb,texture2D(opening,uv).rgb,openingMix);
      }
    }`})}var ir=Ee.anchors.artemis.position,Ya={x:ir[0],z:ir[2],yaw:Math.atan2(.259,.966)+.13,hx:1.5,hz:.15,h:24.48},mp=Ee.wordAnchors.filter(i=>/^artemis-(lead|agent-[1-7]|judge)$/.test(i.id)),gp=Object.fromEntries(Ee.wordEvents.filter(i=>i.id.startsWith("artemis-")&&i.id.endsWith("-lit")).map(i=>[i.anchorIds[0],i.at]));function Ja(i){return i==="artemis-lead"?1:i==="artemis-judge"?9:i.startsWith("artemis-agent-")?1+Number(i.slice(14)):0}function Td(i){let[e,,t]=i.position;if(i.id==="artemis-judge")return[ir[0]+1.95,1.4,ir[2]+.65];let n=i.id==="artemis-lead"?Ee.rails.desktop.find(o=>o.p===.36).position:ir,s=n[0]-e,r=n[2]-t,a=Math.hypot(s,r);return[e+(3*s+.96*r)/a,i.id==="artemis-lead"?1.9:2,t+(3*r-.96*s)/a]}function Eb(i,e){let t=i==="artemis-judge"?65e-5:i==="artemis-agent-2"?.008:.012;return Xe(gp[i]-t,gp[i],e)}function bp(){return _d(i=>Math.fround(i*Math.fround(78.233)+Math.fround(1.4)),43758.545)}function xp(i,e,t){let n=new Nn;i.add(n);let s=new Vn({color:new Ke(.022,.02,.018)}),r=new Vt(new Ss(3,24,.3),s);r.rotation.y=Ya.yaw,r.position.set(ir[0],12.48,ir[2]),n.add(r);let a={clock:{value:0},grow:{value:0},rowHash:{value:t}},o=new Vt(new ui(2.6,18),new Qt({uniforms:a,transparent:!0,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;uniform float clock,grow;
    ${Md("rowHash")}
    float hash(float r){return rowHashAt(r);}
    void main(){
      float y=st.y*60.-mod(clock/3.,1.),r=floor(y),width=fwidth(y);
      float ridge=1.-smoothstep(.045,.045+width,abs(fract(y)-.5));
      float seed=hash(r-floor(clock/3.));float first=.035+.085*hash(r+9.);
      float span=.25+.65*seed;float x=st.x-first;
      float newest=1.-smoothstep(.0,.025,st.y);
      float reached=span*mix(1.,smoothstep(0.,.45,fract(clock/3.)),newest);
      float written=smoothstep(0.,fwidth(x),x)*(1.-smoothstep(reached-fwidth(x),reached,x));
      if(mod(r,3.)!=1.)written*=smoothstep(.020,.025,abs(x-span*(.4+.15*hash(r+3.))));
      // MSAA can shade a covered edge sample from a centre just past the last row.
      float life=pow(max(0.,1.-st.y),.8)*step(st.y,grow)*written*ridge;
      gl_FragColor=vec4(vec3(4.3,4.15,3.85),life);
    }`}));o.position.set(0,-2.51,.153),r.add(o);let l=new Map(mp.filter(u=>!u.id.endsWith("judge")).map(u=>{let d=new Vt(new qs(u.id.endsWith("lead")?.055:.035,10,8),new Vn({color:new Ke(9,8.8,8.45)}));return d.position.fromArray(Td(u)),n.add(d),[u.id,d]})),c=null,h=new Float32Array(10);return(u,d)=>{let p=Math.abs(u.p-.36)<1e-5&&Math.abs(u.v)<5e-4;(u.p<.31||c!==null&&u.t<c)&&(c=null),p&&c===null&&(c=u.t);let g=c===null?0:Math.max(0,u.t-c),v=Xe(.246,.263,u.p)*(1-d.converge);n.visible=v>.001,a.clock.value=u.t,a.grow.value=v*Xe(.257,.354,u.p);for(let f of mp){let m=Eb(f.id,u.p)*v,y=Ja(f.id),_=g,x=Math.sin(Math.PI*(_%3)/3)**4,M=y===9?1+.35*x:Math.floor(_/3)%7===y-2?1-.52*x:1;h[y]=m,e[y]=m*M;let w=l.get(f.id);w&&(w.visible=m>.001,w.visible&&w.scale.setScalar(m*Math.sqrt(M)))}return h}}var Ad=Math.PI*2,Rs=2048,vp=["artemis","latebris","zoomcheck","investmcp"],ec=vp.map(i=>Ee.stops.find(e=>e.id===i).p);function Ed(i){return Math.max(...ec.map(e=>Xe(e-.04,e-.008,i)*(1-Xe(e+.012,e+.045,i))))}function yp(i){let e=new Float32Array(5*Rs),t=new Float32Array(i.length),n=new Hn(e,Rs,5,Ni,bn);n.minFilter=n.magFilter=Xt,n.wrapS=Kn;let s=i.map(d=>vp.indexOf(d[3])),r=i.map(d=>Ja(d[3])),a=new Set(Ee.wordAnchors.filter(d=>Ee.launchGate.anchorIds.includes(d.id)).map(d=>d.pier)),o=Ee.rails.desktop.find(d=>d.p===.04).position,l=Ee.rails.desktop.find(d=>d.p===.8).position,c=i.map((d,p)=>Math.sin(p*91.31)*103.17%1),h=Array.from({length:Rs},(d,p)=>{let g=((p+.5)/Rs-.5)*Ad;return[Math.cos(g),Math.sin(g)]});function u(d,p,g,v,f,m,y,_=.72){let x=p-y[0],M=g-y[2],w=x*x+M*M;if(w>310*310||w<.05)return;let b=Math.sqrt(w),S=.5*m,F=.5*_,I=Math.asin(Math.min(1,Math.hypot(F,S)/b))*Rs/Ad,T=(Math.atan2(M,x)/Ad+.5)*Rs-.5,L=Math.ceil(T-I),k=Math.floor(T+I),P=d*Rs,N=x*v-M*f,W=x*f+M*v;for(let H=L;H<=k;H++){let se=H&Rs-1,[Z,re]=h[se],oe=1/(Z*v-re*f||1e-9),ve=1/(Z*f+re*v||1e-9),ue=N*oe,ae=W*ve,be=F*Math.abs(oe),Ae=S*Math.abs(ve),Ie=Math.max(ue-be,ae-Ae,0);Math.min(ue+be,ae+Ae)>Ie&&(e[P+se]=Math.min(e[P+se],Ie))}}return{shadow:n,yaw:t,update(d,p,g,v){e.fill(1500);let f=Ed(d.p),m=g[0],y=ec.reduce((_,x)=>Math.max(_,Xe(x-.08,x-.053,d.p)*(1-Xe(x-.053,x-.027,d.p))),0);for(let _=0;_<i.length;_++){let[x,M,w,b,,S]=i[_],F=s[_],I=m[0]-x,T=m[2]-M,L=w;if(b==="hall"){let N=Math.sqrt(I*I+T*T),W=-Math.atan2(T,I);L=.5*Math.atan2(Math.sin(2*W),Math.cos(2*W))*.68*Math.max(0,1-N/155);let se=Math.max(f,Xe(.65,1,d.opening.k)*(d.opening.phase==="arrival"?1:0),["hold","gather"].includes(d.opening.phase)?1:0,Xe(.2,.225,d.p)*(1-Xe(.245,.3,d.p)));if(se>0){let re=Math.atan2(x-d.camera.position[0],M-d.camera.position[2]);L+=se*.5*Math.atan2(Math.sin(2*(re-L)),Math.cos(2*(re-L)))}if(d.opening.phase==="launch"){let re=35+.18*Math.abs(x),oe=Math.max(0,1-Math.hypot(T/re,I/78)),ve=Math.atan2(x-o[0],M-o[2]),ue=.5*Math.atan2(Math.sin(2*(W-ve)),Math.cos(2*(W-ve)));L=ve+Math.sign(ue)*Math.PI*.5*oe**.6}c[_]>.7&&(L+=y*.4);let Z=-Math.atan2(d.camera.position[2]-M,d.camera.position[0]-x);L=Zt(L,.5*Math.atan2(Math.sin(2*Z),Math.cos(2*Z)),p.flood)}else if(b==="direction-return"){let N=Math.atan2(x-d.camera.position[0],M-d.camera.position[2]),W=Xe(.048,.076,d.p)*(1-Xe(.09,.155,d.p));L=N+.5*Math.atan2(Math.sin(2*(w-N)),Math.cos(2*(w-N)))*W}else if(b==="quiet"){let N=Math.atan2(x-d.camera.position[0],M-d.camera.position[2]);L=N+.5*Math.atan2(Math.sin(2*(w-N)),Math.cos(2*(w-N)))*Xe(.185,.224,d.p)}else if(b.startsWith("artemis-")){let N=Xe(.24,.3,d.p),W=Math.atan2(x-Zt(d.camera.position[0],-26.46,N),M-Zt(d.camera.position[2],-214.04,N)),H=.5*Math.atan2(Math.sin(2*(w-W)),Math.cos(2*(w-W)));L=W+H*(r[_]?v[r[_]]:Xe(.315,.351,d.p))}else if(F>=0){let N=Ee.anchors[b].position,W=Math.hypot(N[0]-x,N[2]-M),H=Xe(ec[F]-.042+W*29e-5,ec[F]-.008+W*29e-5,d.p);L=Zt(0,b==="artemis"?-w:w,H),d.hover===b&&(L+=.105*H)}if(a.has(_)&&(L=Zt(w,Ee.launchGate.yaw,Xe(Ee.launchGate.starts,Ee.launchGate.openBy,d.p))),b.startsWith("artemis-")||b==="investmcp"||b==="zoomcheck"){let N=Math.atan2(x-l[0],M-l[2]),W=.5*Math.atan2(Math.sin(2*(N-L)),Math.cos(2*(N-L)));L+=W*Xe(.685,.765,d.p)*(1-Xe(.81,.87,d.p))}t[_]=L;let k=Math.cos(L),P=Math.sin(L);for(let N=0;N<g.length;N++)u(N,x,M,k,P,S,g[N])}if(d.p>.245){let{x:_,z:x,yaw:M,hx:w,hz:b}=Ya;for(let S=0;S<g.length;S++)u(S,_,x,Math.cos(M),Math.sin(M),2*b,g[S],2*w)}n.needsUpdate=!0}}}var li={stem:[[0,.03,-14],[0,.03,-15],[0,.03,-16],[0,.03,-17],[0,.03,-18],[0,.03,-19],[0,.03,-20],[0,.03,-21],[0,.03,-22],[0,.03,-23],[0,.03,-24],[0,.03,-25],[0,.03,-26],[0,.03,-27],[0,.03,-28],[0,.03,-29],[0,.03,-30],[0,.03,-31],[0,.03,-32],[0,.03,-33],[0,.03,-34],[0,.03,-35],[0,.03,-36],[0,.03,-37],[0,.03,-38],[0,.03,-39],[0,.03,-40],[0,.03,-41],[0,.03,-42],[0,.03,-43],[0,.03,-44],[0,.03,-45],[0,.03,-46],[0,.03,-47],[0,.03,-48],[0,.03,-49],[0,.03,-50],[0,.03,-51],[0,.03,-52],[0,.03,-53],[0,.03,-54],[0,.03,-55],[0,.03,-56],[0,.03,-57],[0,.03,-58],[0,.03,-59],[0,.03,-60],[0,.03,-61],[0,.03,-62],[0,.03,-63],[0,.03,-64],[0,.03,-65],[0,.03,-66],[0,.03,-67],[0,.03,-68],[0,.03,-69],[0,.03,-70],[0,.03,-71],[0,.03,-72],[0,.03,-73],[0,.03,-74],[0,.03,-75],[0,.03,-76],[0,.03,-77],[0,.03,-78],[0,.03,-79],[0,.03,-80],[0,.03,-81],[0,.03,-82],[0,.03,-83],[0,.03,-84],[0,.03,-85],[0,.03,-86],[0,.03,-87],[0,.03,-88],[0,.03,-89],[0,.03,-90],[0,.03,-91],[0,.03,-92],[0,.03,-93],[0,.03,-94],[0,.03,-95],[0,.03,-96],[0,.03,-97],[0,.03,-98],[0,.03,-99],[0,.03,-100],[0,.03,-101],[0,.03,-102],[0,.03,-103],[0,.03,-104],[0,.03,-105],[0,.03,-106],[0,.03,-107],[0,.03,-108],[0,.03,-109],[0,.03,-110],[0,.03,-111],[0,.03,-112],[0,.03,-113],[0,.03,-114],[0,.03,-115],[0,.03,-116],[0,.03,-117],[0,.03,-118],[0,.03,-119],[0,.03,-120],[0,.03,-121],[0,.03,-122],[0,.03,-123],[0,.03,-124],[0,.03,-125],[0,.03,-126],[0,.03,-127],[0,.03,-128],[0,.03,-129],[0,.03,-130],[0,.03,-131],[0,.03,-132],[0,.03,-133],[0,.03,-134],[0,.03,-135],[0,.03,-136],[0,.03,-137],[0,.03,-138],[0,.03,-139],[0,.03,-140],[0,.03,-141],[0,.03,-142],[0,.03,-143],[0,.03,-144],[0,.03,-145],[0,.03,-146],[0,.03,-147],[0,.03,-148],[0,.03,-149],[0,.03,-150],[0,.03,-151],[0,.03,-152],[0,.03,-153],[0,.03,-154],[0,.03,-155],[0,.03,-156],[0,.03,-157],[0,.03,-158],[0,.03,-159],[0,.03,-160],[0,.03,-161],[0,.03,-162],[0,.03,-163],[0,.03,-164],[0,.03,-165],[0,.03,-166],[0,.03,-167],[0,.03,-168],[0,.03,-169],[0,.03,-170],[0,.03,-171],[0,.03,-172],[0,.03,-173],[0,.03,-174],[0,.03,-175],[0,.03,-176],[0,.03,-177],[0,.03,-178],[0,.03,-179],[0,.03,-180],[0,.03,-181],[0,.03,-182],[0,.03,-183],[0,.03,-184],[0,.03,-185],[-.00128,.03,-186],[-.01428,.03,-187],[-.03834,.03,-188],[-.06927,.03,-189],[-.10289,.03,-190],[-.13504,.03,-191],[-.16157,.03,-192],[-.17829,.03,-193],[-.18095,.03,-194],[-.16518,.03,-195],[-.12663,.03,-196],[-.06081,.03,-197],[.03753,.03,-198],[.17689,.03,-199],[.35362,.03,-200],[.56056,.03,-201],[.79034,.03,-202],[1.03536,.03,-203],[1.28772,.03,-204],[1.53963,.03,-205],[1.78332,.03,-206],[2.01112,.03,-207],[2.21523,.03,-208],[2.38843,.03,-209],[2.52856,.03,-210],[2.65177,.03,-211],[2.76131,.03,-212],[2.85819,.03,-213],[2.94342,.03,-214],[3.01794,.03,-215],[3.08271,.03,-216],[3.13862,.03,-217],[3.18663,.03,-218],[3.22764,.03,-219],[3.26255,.03,-220],[3.29224,.03,-221],[3.31561,.03,-222],[3.32617,.03,-223],[3.32479,.03,-224],[3.31333,.03,-225],[3.2936,.03,-226],[3.26743,.03,-227],[3.23664,.03,-228],[3.20301,.03,-229],[3.16836,.03,-230],[3.13448,.03,-231],[3.10319,.03,-232],[3.07628,.03,-233],[3.05465,.03,-234],[3.0337,.03,-235],[3.01254,.03,-236],[2.99117,.03,-237],[2.96961,.03,-238],[2.9479,.03,-239],[2.92605,.03,-240],[2.90408,.03,-241],[2.88202,.03,-242],[2.85988,.03,-243],[2.83769,.03,-244],[2.81547,.03,-245],[2.79323,.03,-246],[2.77091,.03,-247],[2.74848,.03,-248],[2.72595,.03,-249],[2.70334,.03,-250],[2.68065,.03,-251],[2.65789,.03,-252],[2.63506,.03,-253],[2.61217,.03,-254],[2.58922,.03,-255],[2.56623,.03,-256],[2.5432,.03,-257],[2.52013,.03,-258],[2.49701,.03,-259],[2.47383,.03,-260],[2.45058,.03,-261],[2.42728,.03,-262],[2.40392,.03,-263],[2.38051,.03,-264],[2.35705,.03,-265],[2.33354,.03,-266],[2.30999,.03,-267],[2.2864,.03,-268],[2.26277,.03,-269],[2.2391,.03,-270],[2.21541,.03,-271],[2.1917,.03,-272],[2.16796,.03,-273],[2.14418,.03,-274],[2.12036,.03,-275],[2.09648,.03,-276],[2.07253,.03,-277],[2.04851,.03,-278],[2.02441,.03,-279],[2.00022,.03,-280],[1.97593,.03,-281],[1.95153,.03,-282],[1.92706,.03,-283],[1.90252,.03,-284],[1.87792,.03,-285],[1.85323,.03,-286],[1.82847,.03,-287],[1.80362,.03,-288],[1.77868,.03,-289],[1.75365,.03,-290],[1.72851,.03,-291],[1.70326,.03,-292],[1.6779,.03,-293],[1.65242,.03,-294],[1.62684,.03,-295],[1.60116,.03,-296],[1.57539,.03,-297],[1.54952,.03,-298],[1.52354,.03,-299],[1.49746,.03,-300],[1.47127,.03,-301],[1.44498,.03,-302],[1.41857,.03,-303],[1.39204,.03,-304],[1.3654,.03,-305],[1.33863,.03,-306],[1.31176,.03,-307],[1.2848,.03,-308],[1.25773,.03,-309],[1.23056,.03,-310],[1.20327,.03,-311],[1.17587,.03,-312],[1.14834,.03,-313],[1.12068,.03,-314],[1.09288,.03,-315],[1.06495,.03,-316],[1.03687,.03,-317],[1.00864,.03,-318],[.98028,.03,-319],[.95181,.03,-320],[.92323,.03,-321],[.89453,.03,-322],[.86569,.03,-323],[.83671,.03,-324],[.80759,.03,-325],[.7783,.03,-326],[.74884,.03,-327],[.71921,.03,-328],[.68939,.03,-329],[.65937,.03,-330],[.62918,.03,-331],[.59887,.03,-332],[.56842,.03,-333],[.53781,.03,-334],[.50705,.03,-335],[.47609,.03,-336],[.44494,.03,-337],[.41357,.03,-338],[.38197,.03,-339],[.35013,.03,-340],[.31802,.03,-341],[.28564,.03,-342],[.25301,.03,-343],[.22025,.03,-344],[.18732,.03,-345],[.1542,.03,-346],[.12085,.03,-347],[.08724,.03,-348],[.05334,.03,-349],[.01912,.03,-350],[-.01545,.03,-351],[-.05041,.03,-352],[-.08578,.03,-353],[-.1216,.03,-354],[-.15777,.03,-355],[-.19399,.03,-356],[-.23034,.03,-357],[-.26692,.03,-358],[-.30383,.03,-359],[-.34118,.03,-360],[-.37906,.03,-361],[-.41759,.03,-362],[-.45686,.03,-363],[-.49698,.03,-364],[-.53805,.03,-365],[-.58017,.03,-366],[-.62279,.03,-367],[-.66437,.03,-368],[-.70538,.03,-369],[-.74639,.03,-370],[-.78801,.03,-371],[-.8308,.03,-372],[-.87535,.03,-373],[-.92225,.03,-374],[-.97209,.03,-375],[-1.02545,.03,-376],[-1.08293,.03,-377],[-1.14511,.03,-378],[-1.21212,.03,-379],[-1.28276,.03,-380],[-1.35683,.03,-381],[-1.4342,.03,-382],[-1.51477,.03,-383],[-1.59841,.03,-384],[-1.68501,.03,-385],[-1.77445,.03,-386],[-1.8666,.03,-387],[-1.96136,.03,-388],[-2.05861,.03,-389],[-2.15822,.03,-390],[-2.2614,.03,-391],[-2.37122,.03,-392],[-2.48669,.03,-393],[-2.60653,.03,-394],[-2.72944,.03,-395],[-2.85413,.03,-396],[-2.97931,.03,-397],[-3.1037,.03,-398],[-3.22601,.03,-399],[-3.34495,.03,-400],[-3.45924,.03,-401],[-3.5676,.03,-402],[-3.67076,.03,-403],[-3.77317,.03,-404],[-3.87453,.03,-405],[-3.97421,.03688,-406],[-4.07161,.05,-407],[-4.1661,.05,-408],[-4.25708,.05,-409],[-4.34393,.05,-410],[-4.42605,.05,-411],[-4.50283,.05,-412],[-4.57369,.05,-413],[-4.63801,.05,-414],[-4.69722,.05,-415],[-4.7552,.05,-416],[-4.811,.05,-417],[-4.86347,.05,-418],[-4.91146,.05,-419],[-4.95382,.05,-420],[-4.9894,.05,-421],[-5.01705,.05,-422],[-5.03561,.05,-423],[-5.0439,.05,-424],[-5.04074,.05,-425],[-5.02494,.05,-426],[-4.9964,.05,-427],[-4.95811,.05,-428],[-4.91034,.05,-429],[-4.85306,.05,-430],[-4.78626,.05,-431],[-4.7099,.05,-432],[-4.62392,.05,-433],[-4.52828,.05,-434],[-4.42295,.05,-435],[-4.30787,.05,-436],[-4.18299,.05,-437],[-4.04825,.05,-438],[-3.90248,.05,-439],[-3.74221,.05,-440],[-3.56839,.05,-441],[-3.38254,.05,-442],[-3.18609,.05,-443],[-2.9806,.05,-444],[-2.76761,.05,-445],[-2.54862,.05,-446],[-2.32515,.03,-447],[-2.09873,.03,-448],[-1.87091,.03,-449],[-1.64324,.03,-450],[-1.41567,.03,-451],[-1.18291,.03,-452],[-.94479,.03,-453],[-.70191,.03,-454],[-.45485,.03,-455],[-.20421,.03,-456],[.04939,.03,-457],[.30531,.03,-458],[.56295,.03,-459],[.82168,.03,-460],[1.08087,.03,-461],[1.3399,.03,-462],[1.59945,.03,-463],[1.86155,.03,-464],[2.12593,.03,-465],[2.39226,.03,-466],[2.6602,.03,-467],[2.92938,.03,-468],[3.19945,.03,-469],[3.47005,.03,-470],[3.74082,.03,-471],[4.01142,.03,-472],[4.28148,.03,-473],[4.55071,.03,-474],[4.82022,.03,-475],[5.09067,.03,-476],[5.36179,.03,-477],[5.6333,.03,-478],[5.90495,.03,-479],[6.17645,.03,-480],[6.44756,.03,-481],[6.718,.03,-482],[6.98751,.03,-483],[7.25581,.03,-484],[7.52263,.03,-485],[7.78785,.03,-486],[8.05271,.03,-487],[8.31741,.03,-488],[8.58166,.03,-489],[8.84519,.03,-490],[9.1077,.03,-491],[9.36892,.03,-492],[9.62857,.03,-493],[9.88635,.03,-494],[10.14201,.03,-495],[10.39529,.03,-496],[10.64592,.03,-497],[10.89426,.03,-498],[11.14167,.03,-499],[11.38791,.03,-500],[11.63265,.03,-501],[11.87558,.05,-502],[12.11636,.05,-503],[12.35465,.05,-504],[12.59014,.05,-505],[12.82247,.05,-506],[13.05131,.05,-507],[13.27632,.05,-508],[13.49718,.05,-509],[13.71481,.05,-510],[13.93078,.05,-511],[14.14461,.05,-512],[14.35576,.05,-513],[14.56372,.05,-514],[14.76797,.05,-515],[14.96801,.05,-516],[15.16332,.05,-517],[15.35341,.05,-518],[15.53778,.05,-519],[15.7159,.05,-520],[15.88739,.05,-521],[16.05477,.05,-522],[16.21966,.05,-523],[16.38114,.05,-524],[16.53835,.05,-525],[16.6904,.05,-526],[16.83642,.05,-527],[16.97554,.05,-528],[17.10685,.05,-529],[17.22953,.05,-530],[17.34273,.05,-531],[17.44561,.05,-532],[17.53734,.05,-533],[17.61853,.05,-534],[17.69027,.05,-535],[17.75298,.05,-536],[17.80705,.03,-537],[17.85287,.03,-538],[17.8908,.03,-539],[17.9212,.03,-540],[17.94442,.03,-541],[17.9608,.03,-542],[17.97065,.03,-543],[17.97431,.03,-544],[17.97209,.03,-545],[17.96247,.03,-546],[17.94361,.03,-547],[17.91622,.03,-548],[17.88104,.03,-549],[17.83884,.03,-550],[17.79038,.03,-551],[17.7364,.03,-552],[17.67768,.03,-553],[17.615,.03,-554],[17.54913,.03,-555],[17.48082,.03,-556],[17.41086,.03,-557],[17.33852,.03,-558],[17.26159,.03,-559],[17.18023,.03,-560],[17.09471,.03,-561],[17.00528,.03,-562],[16.9122,.03,-563],[16.81573,.03,-564],[16.71612,.03,-565],[16.61363,.03,-566],[16.50851,.03,-567],[16.40103,.03,-568],[16.29143,.03,-569],[16.17954,.03,-570],[16.06435,.03,-571],[15.94594,.03,-572],[15.82449,.03,-573],[15.70014,.03,-574],[15.57307,.03,-575],[15.44345,.03,-576],[15.31144,.03,-577],[15.17721,.03,-578],[15.04092,.03,-579],[14.90274,.03,-580],[14.76284,.03,-581],[14.62117,.03,-582],[14.477,.03,-583],[14.33038,.03,-584],[14.18142,.03,-585],[14.03024,.03,-586],[13.87697,.03,-587],[13.72172,.03,-588],[13.56463,.03,-589],[13.4058,.03,-590],[13.24537,.03,-591],[13.08343,.03,-592],[12.92013,.03,-593],[12.75545,.03,-594],[12.58886,.03,-595],[12.42031,.03,-596],[12.2499,.03,-597],[12.07771,.03,-598],[11.90386,.03,-599],[11.72842,.03,-600],[11.55151,.03,-601],[11.37322,.03,-602],[11.19365,.03,-603],[11.0129,.03,-604],[10.83107,.03,-605],[10.64815,.03,-606],[10.46367,.03,-607],[10.27765,.03,-608],[10.09018,.03,-609],[9.90136,.03,-610],[9.71126,.03,-611],[9.51997,.03,-612],[9.32759,.03,-613],[9.1342,.03,-614],[8.93988,.03,-615],[8.74474,.03,-616],[8.54884,.03,-617],[8.35211,.03,-618],[8.15408,.03,-619],[7.9548,.03,-620],[7.75439,.03,-621],[7.55295,.03,-622],[7.3506,.03,-623],[7.14746,.03,-624],[6.94363,.03,-625],[6.73922,.03,-626],[6.53436,.03,-627],[6.32914,.03,-628],[6.12369,.03,-629],[5.91765,.03,-630],[5.71033,.03,-631],[5.50196,.03,-632],[5.29276,.03,-633],[5.08298,.03,-634],[4.87287,.03,-635],[4.66268,.03,-636],[4.45264,.03,-637],[4.24302,.03,-638],[4.03403,.03,-639],[3.82594,.03,-640],[3.61893,.03,-641],[3.40853,.03,-642],[3.19232,.03,-643],[2.97244,.03,-644],[2.75103,.03,-645],[2.53022,.03,-646],[2.31215,.03,-647],[2.09895,.03,-648],[1.89275,.03,-649],[1.69563,.03,-650],[1.50966,.03,-651],[1.33691,.03,-652],[1.17926,.03,-653],[1.03323,.03,-654],[.89596,.03,-655],[.76736,.03,-656],[.64739,.03,-657],[.53601,.03,-658],[.43312,.03,-659],[.33869,.03,-660],[.25265,.03,-661],[.17497,.03,-662],[.10562,.03,-663],[.04457,.03,-664],[-.00801,.03,-665],[-.04706,.03,-666],[-.07189,.03,-667],[-.08506,.03,-668],[-.08874,.03,-669],[-.08487,.03,-670],[-.07521,.03,-671],[-.06149,.03,-672],[-.04545,.03,-673],[-.02895,.03,-674],[-.0141,.03,-675],[-.00342,.03,-676],[0,.03,-677],[0,.03,-678],[0,.03,-679],[0,.03,-680],[0,.03,-681],[0,.03,-682],[0,.03,-683],[0,.03,-684]],writtenAt:[0,4233e-7,8427e-7,.0012584,.0016701,.0020784,.0024834,.0028849,.0032835,.0036789,.0040715,.0044613,.0048484,.005233,.005615,.0059948,.006372,.0067473,.0071201,.0074912,.00786,.0082271,.0085921,.0089555,.0093171,.009677,.0100353,.010392,.0107473,.011101,.0114534,.0118044,.0121541,.0125025,.0128497,.0131957,.0135405,.0138843,.014227,.0145686,.0149093,.0152491,.0155878,.0159258,.0162629,.0165991,.0169346,.0172693,.0176033,.0179366,.0182692,.0186012,.0189326,.0192635,.0195937,.0199235,.0202527,.0205815,.0209098,.0212378,.0215653,.0218924,.0222192,.0225457,.0228719,.0231979,.0235235,.023849,.0241743,.0244993,.0248243,.0251491,.0254738,.0257984,.0261229,.0264474,.0267719,.0270964,.0274209,.0277455,.0280702,.0283949,.0287198,.0290448,.02937,.0296954,.030021,.0303469,.030673,.0309993,.0313261,.0316531,.0319805,.0323083,.0326364,.0329651,.0332941,.0336237,.0339538,.0342844,.0346156,.0349474,.0352798,.0356129,.0359466,.0362811,.0366163,.0369523,.037289,.0376267,.0379651,.0383046,.0386449,.0389862,.0393285,.0396719,.0400163,.040362,.0407087,.0410567,.041406,.0417564,.0421084,.0424616,.0428163,.0431725,.0435302,.0438896,.0442505,.0446134,.0449778,.0453442,.0457124,.0460826,.0464548,.0468293,.0472058,.0475847,.0479658,.0483496,.0487357,.0491246,.0495161,.0499107,.0503081,.0507085,.0511123,.0515193,.05193,.0523442,.0527621,.0531842,.0536104,.0540409,.054476,.054916,.0553609,.0558111,.0562668,.0567285,.0571964,.057671,.0581524,.0586412,.059138,.0596431,.0601571,.0606808,.0612148,.0617599,.0623175,.0628881,.0634727,.0640735,.0646916,.0653291,.0659879,.0666718,.0673834,.0681272,.0689088,.0697353,.0706179,.0715697,.0726133,.0737844,.0751545,.0768952,.08,.0868732,.0947497,.1040228,.1153421,.1297721,.1484646,.1696205,.1879171,.2020084,.2131042,.2222282,.23,.2360299,.2407178,.2447178,.248281,.2515358,.2545583,.2573979,.260089,.2626566,.2651194,.2674922,.2697864,.2720116,.2741755,.2762847,.2783446,.28036,.282335,.2842731,.2861773,.2880506,.2898952,.2917136,.2935075,.2952788,.2970292,.2987601,.3004729,.3021689,.3038491,.3055148,.3071669,.3088063,.310434,.3120507,.3136572,.3152544,.3168428,.3184231,.3199961,.3215622,.3231221,.3246764,.3262255,.3277701,.3293106,.3308476,.3323815,.3339128,.335442,.3369696,.338496,.3400216,.341547,.3430726,.3445988,.3461261,.347655,.3491859,.3507193,.3522557,.3537956,.3553395,.3568878,.3584411,.36,.3615396,.363038,.3644994,.3659271,.3673244,.3686939,.3700379,.3713584,.3726573,.3739362,.3751965,.3764396,.3776666,.3788786,.3800767,.3812618,.3824345,.3835958,.3847463,.3858867,.3870177,.3881398,.3892536,.3903594,.391458,.3925497,.3936348,.394714,.3957875,.3968557,.397919,.3989777,.4000321,.4010825,.4021294,.4031729,.4042134,.405251,.4062862,.4073192,.4083502,.4093794,.4104072,.4114338,.4124595,.4134844,.4145088,.4155329,.4165571,.4175815,.4186064,.419632,.4206586,.4216863,.4227156,.4237465,.4247794,.4258145,.4268521,.4278925,.4289359,.4299827,.431033,.4320874,.4331459,.434209,.4352771,.4363504,.4374294,.4385144,.4396059,.4407043,.44181,.4429235,.4440453,.445176,.4463162,.4474664,.4486274,.4497998,.4509844,.4521822,.4533938,.4546204,.4558631,.4571229,.4584012,.4596995,.4610194,.4623628,.4637314,.465128,.4665548,.4680151,.4695124,.4710484,.4726179,.4742214,.4758601,.4775347,.479246,.480995,.4827822,.4846081,.4864729,.4883769,.4903199,.4923015,.4943208,.4963768,.4984677,.5005916,.5027459,.5049277,.5071334,.5093591,.5116006,.5138531,.5161118,.5183716,.5206276,.5228747,.5251082,.5273236,.5295167,.531684,.5338221,.5359284,.5380006,.5400367,.5420357,.5439964,.5459182,.5478009,.5496445,.5514493,.5532157,.5549441,.5566354,.5582904,.5599098,.5614948,.5630462,.564565,.5660522,.5675089,.5689359,.5703336,.5716881,.572998,.574268,.5755027,.5767053,.577879,.5790265,.5801496,.5812508,.5823313,.583393,.5844372,.585465,.5864776,.5874759,.5884608,.5894331,.5903937,.5913432,.5922823,.5932114,.5941312,.5950422,.5959449,.5968396,.5977268,.5986069,.5994803,.6003472,.601208,.602063,.6029125,.6037569,.6045961,.6054308,.6062609,.6070867,.6079085,.6087265,.6095408,.6103517,.6111593,.6119639,.6127655,.6135644,.6143606,.6151545,.6159461,.6167355,.617523,.6183086,.6190925,.6198748,.6206557,.6214353,.6222137,.6229911,.6237675,.6245431,.625318,.6260923,.6268662,.6276398,.6284132,.6291864,.6299597,.6307331,.6315068,.6322809,.6330555,.6338307,.6346066,.6353834,.6361612,.63694,.6377202,.6385016,.6392846,.6400693,.6408556,.6416439,.6424343,.6432268,.6440216,.644819,.645619,.6464219,.6472277,.6480366,.648849,.6496648,.6504844,.6513079,.6521355,.6529675,.653804,.6546455,.6554919,.6563438,.6572012,.6580645,.6589341,.6598103,.6606934,.6615837,.6624817,.6633879,.6643025,.6652262,.6661595,.6671029,.668057,.6690224,.67,.6709802,.6719533,.6729197,.6738796,.6748334,.6757814,.6767238,.6776609,.678593,.6795203,.680443,.6813614,.6822757,.683186,.6840925,.6849956,.6858953,.6867918,.6876853,.6885759,.6894639,.6903494,.6912325,.6921133,.6929922,.693869,.6947441,.6956175,.6964894,.69736,.6982292,.6990974,.6999645,.7008308,.7016963,.7025612,.7034256,.7042896,.7051534,.706017,.7068806,.7077442,.7086082,.7094724,.7103371,.7112024,.7120684,.7129353,.7138031,.714672,.7155421,.7164135,.7172864,.7181609,.7190372,.7199153,.7207955,.7216779,.7225625,.7234496,.7243394,.7252319,.7261274,.727026,.7279279,.7288333,.7297424,.7306553,.7315723,.7324935,.7334193,.7343498,.7352852,.7362258,.737172,.7381238,.7390817,.7400459,.7410167,.7419945,.7429797,.7439726,.7449736,.7459831,.7470016,.7480297,.7490677,.7501163,.751176,.7522475,.7533316,.7544288,.7555401,.7566665,.7578088,.7589681,.7601458,.7613429,.7625612,.7638021,.7650676,.7663598,.7676811,.7690342,.7704225,.7718496,.7733199,.7748388,.7764127,.7780494,.7797591,.7815548,.7834532,.7854778,.7876628,.7900594,.7927552,.7959218,.8,.8050021,.8102343,.8157201,.821486,.8275627,.8339846,.8407908,.848025,.8557346,.8639694,.872777,.882196,.8922435,.9028983,.9140804,.9256392,.9373594,.9489943,.9603141,.9711459,.9813885,.9910042,1],paths:{artemis:[[3.2674,.03,-227],[3.258,.03,-227.3634],[3.2473,.03,-227.7263],[3.2355,.03,-228.0888],[3.223,.03,-228.4513],[3.2099,.03,-228.8138],[3.1966,.03,-229.1765],[3.1832,.03,-229.5397],[3.1701,.03,-229.9034],[3.1574,.03,-230.2679],[3.1454,.03,-230.6334],[3.1345,.03,-231],[3.133,.03,-231.374],[3.1462,.03,-231.7475],[3.1686,.03,-232.121],[3.1949,.03,-232.4948],[3.2198,.03,-232.8694],[3.2378,.03,-233.2453],[3.2436,.03,-233.6229],[3.2319,.03,-234.0028],[3.1972,.03,-234.3853],[3.1342,.03,-234.7709],[3.0375,.03,-235.16],[2.9387,.03,-235.4813],[2.8304,.03,-235.8058],[2.7118,.03,-236.133],[2.5822,.03,-236.4628],[2.4409,.03,-236.7946],[2.2871,.03,-237.1282],[2.1202,.03,-237.4633],[1.9393,.03,-237.7995],[1.7439,.03,-238.1365],[1.533,.03,-238.4739],[1.3061,.03,-238.8115],[1.0623,.03,-239.1488],[.801,.03,-239.4855],[.5214,.03,-239.8214],[.2227,.03,-240.156],[-.0956,.03,-240.4891],[-.4344,.03,-240.8203],[-.6441,.03,-241.0114],[-.8716,.03,-241.2055],[-1.116,.03,-241.4023],[-1.3767,.03,-241.6018],[-1.653,.03,-241.8037],[-1.944,.03,-242.0079],[-2.2491,.03,-242.2141],[-2.5675,.03,-242.4221],[-2.8984,.03,-242.6318],[-3.2412,.03,-242.843],[-3.595,.03,-243.0554],[-3.9591,.03,-243.2689],[-4.3328,.03,-243.4834],[-4.7154,.03,-243.6985],[-5.1061,.03,-243.9142],[-5.5041,.03,-244.1302],[-5.9088,.03,-244.3463],[-6.3193,.03,-244.5624],[-6.735,.03,-244.7783],[-7.155,.0645,-244.9937],[-7.5787,.19,-245.2085],[-8.0053,.3491,-245.4225],[-8.4341,.35,-245.6356],[-8.8643,.51,-245.8474],[-9.2951,.51,-246.0578],[-9.7259,.51,-246.2667],[-10.1559,.51,-246.4739],[-10.5844,.51,-246.679],[-11.0105,.51,-246.8821],[-11.4336,.51,-247.0828],[-11.8529,.51,-247.2811],[-12.2677,.51,-247.4766],[-12.6773,.51,-247.6692],[-13.0808,.51,-247.8587],[-13.4776,.51,-248.045],[-13.8669,.51,-248.2278],[-14.248,.51,-248.407],[-14.6201,.51,-248.5823],[-14.9824,.51,-248.7535],[-15.3344,.51,-248.9206],[-15.6751,.51,-249.0832],[-16.0038,.51,-249.2413],[-16.3199,.51,-249.3946],[-16.6226,.51,-249.5428],[-16.911,.51,-249.6859],[-17.1846,.51,-249.8237],[-17.4425,.51,-249.9559],[-17.684,.51,-250.0823],[-17.9083,.51,-250.2029],[-18.1148,.51,-250.3173],[-18.3026,.51,-250.4254],[-18.4711,.51,-250.527],[-18.8891,.51,-250.7866],[-19.1745,.51,-250.97],[-19.4125,.51,-251.1382],[-19.6885,.51,-251.352],[-20.0878,.51,-251.6722],[-20.2197,.51,-251.7792],[-20.3605,.51,-251.895],[-20.5098,.51,-252.0193],[-20.6677,.51,-252.152],[-20.8338,.51,-252.293],[-21.008,.51,-252.442],[-21.1902,.51,-252.5988],[-21.38,.51,-252.7633],[-21.5774,.51,-252.9353],[-21.7822,.51,-253.1146],[-21.9941,.51,-253.301],[-22.2131,.51,-253.4944],[-22.4389,.51,-253.6945],[-22.6713,.51,-253.9013],[-22.9101,.51,-254.1144],[-23.1552,.51,-254.3337],[-23.4064,.51,-254.5591],[-23.6635,.51,-254.7904],[-23.9264,.51,-255.0273],[-24.1947,.51,-255.2697],[-24.4685,.51,-255.5175],[-24.7474,.51,-255.7703],[-25.0313,.51,-256.0281],[-25.32,.51,-256.2907],[-25.6133,.51,-256.5579],[-25.9111,.51,-256.8295],[-26.2131,.51,-257.1054],[-26.5192,.51,-257.3852],[-26.8292,.51,-257.669],[-27.1429,.51,-257.9564],[-27.4601,.51,-258.2473],[-27.7807,.51,-258.5416],[-28.1045,.51,-258.839],[-28.4312,.51,-259.1393],[-28.7607,.51,-259.4424],[-29.0929,.51,-259.7482],[-29.4275,.51,-260.0563],[-29.7643,.51,-260.3667],[-30.1032,.51,-260.6791],[-30.444,.51,-260.9934],[-30.7865,.51,-261.3094],[-31.1306,.51,-261.6269],[-31.4759,.51,-261.9457],[-31.8224,.51,-262.2657],[-32.1699,.51,-262.5867],[-32.5182,.51,-262.9084],[-32.8671,.51,-263.2307],[-33.2164,.51,-263.5535],[-33.566,.51,-263.8765],[-33.9156,.51,-264.1996],[-34.2651,.51,-264.5225],[-34.6143,.51,-264.8451],[-34.963,.51,-265.1673],[-35.311,.51,-265.4888],[-35.6582,.51,-265.8094],[-36.0044,.51,-266.129],[-36.3493,.51,-266.4475],[-36.6928,.51,-266.7645],[-37.0348,.51,-267.0799],[-37.375,.51,-267.3936],[-37.7132,.51,-267.7054],[-38.0493,.51,-268.015],[-38.3831,.51,-268.3224],[-38.7144,.51,-268.6273],[-39.043,.51,-268.9295],[-39.3688,.51,-269.2289],[-39.6915,.51,-269.5252],[-40.011,.51,-269.8184],[-40.3271,.51,-270.1082],[-40.6396,.51,-270.3944],[-40.9483,.51,-270.6769],[-41.2531,.51,-270.9554],[-41.5537,.51,-271.2299],[-41.85,.51,-271.5]],latebris:[[.7488,.03,-327],[.7381,.03,-327.3633],[.7273,.03,-327.7262],[.7166,.03,-328.0888],[.7058,.03,-328.4513],[.695,.03,-328.8138],[.6842,.03,-329.1765],[.6733,.03,-329.5397],[.6623,.03,-329.9034],[.6514,.03,-330.268],[.6403,.03,-330.6334],[.6292,.03,-331],[.6089,.03,-331.3737],[.5744,.03,-331.7462],[.5309,.03,-332.1183],[.4839,.03,-332.4905],[.4386,.03,-332.8637],[.4003,.03,-333.2385],[.3744,.03,-333.6155],[.3661,.03,-333.9955],[.3809,.03,-334.3791],[.4239,.03,-334.7671],[.5006,.03,-335.16],[.5809,.03,-335.4826],[.6673,.03,-335.8054],[.7613,.03,-336.1287],[.8643,.03,-336.453],[.9778,.03,-336.7787],[1.1032,.03,-337.1062],[1.2421,.03,-337.436],[1.3959,.03,-337.7685],[1.566,.03,-338.104],[1.754,.03,-338.4431],[1.9612,.03,-338.7862],[2.1892,.03,-339.1336],[2.4394,.03,-339.4858],[2.7132,.03,-339.8433],[3.0122,.03,-340.2064],[3.3378,.03,-340.5756],[3.6914,.03,-340.9512],[3.8539,.03,-341.1153],[4.0242,.03,-341.2811],[4.202,.03,-341.4484],[4.3874,.03,-341.6174],[4.5802,.03,-341.7879],[4.7802,.03,-341.96],[4.9873,.03,-342.1336],[5.2014,.03,-342.3087],[5.4224,.03,-342.4852],[5.6501,.03,-342.6632],[5.8845,.03,-342.8426],[6.1253,.03,-343.0234],[6.3726,.03,-343.2055],[6.626,.03,-343.3889],[6.8856,.03,-343.5737],[7.1512,.03,-343.7597],[7.4227,.03,-343.947],[7.6998,.03,-344.1355],[7.9826,.03,-344.3252],[8.2709,.03,-344.516],[8.5646,.03,-344.708],[8.8635,.03,-344.9012],[9.1675,.03,-345.0954],[9.4765,.03,-345.2906],[9.7903,.03,-345.4869],[10.1089,.03,-345.6842],[10.4321,.03,-345.8825],[10.7598,.03,-346.0817],[11.0918,.03,-346.2819],[11.4281,.03,-346.483],[11.7685,.03,-346.6849],[12.1128,.03,-346.8877],[12.461,.03,-347.0913],[12.813,.03,-347.2957],[13.1685,.0381,-347.5009],[13.5276,.05,-347.7068],[13.8899,.05,-347.9134],[14.2555,.05,-348.1207],[14.6242,.05,-348.3286],[14.9959,.05,-348.5372],[15.3704,.05,-348.7464],[15.7477,.05,-348.9562],[16.1275,.05,-349.1666],[16.5099,.05,-349.3774],[16.8945,.05,-349.5888],[17.2814,.05,-349.8006],[17.6704,.05,-350.0129],[18.0614,.05,-350.2256],[18.4542,.05,-350.4387],[18.8487,.05,-350.6521],[19.2448,.05,-350.8659],[19.6424,.05,-351.08],[20.0413,.05,-351.2944],[20.4414,.05,-351.5091],[20.8426,.05,-351.7239],[21.2448,.05,-351.939],[21.6478,.05,-352.1543],[22.0516,.05,-352.3697],[22.4559,.05,-352.5853],[22.8607,.05,-352.8009],[23.2658,.05,-353.0166],[23.6711,.05,-353.2324],[24.0765,.05,-353.4481],[24.4819,.05,-353.6639],[24.8871,.05,-353.8796],[25.292,.05,-354.0953],[25.6965,.05,-354.3109],[26.1005,.05,-354.5263],[26.5037,.05,-354.7416],[26.9062,.05,-354.9568],[27.3078,.05,-355.1717],[27.7083,.05,-355.3865],[28.1076,.05,-355.6009],[28.5057,.05,-355.8151],[28.9023,.05,-356.029],[29.2973,.05,-356.2426],[29.6907,.05,-356.4558],[30.0823,.05,-356.6687],[30.472,.05,-356.8811],[30.8596,.05,-357.0931],[31.245,.05,-357.3046],[31.6281,.05,-357.5156],[32.0088,.05,-357.7261],[32.3869,.05,-357.9361],[32.7624,.05,-358.1455],[33.135,.05,-358.3543],[33.5047,.05,-358.5625],[33.8714,.05,-358.77],[34.2348,.05,-358.9769],[34.595,.05,-359.183],[34.9517,.05,-359.3884],[35.3049,.05,-359.5931],[35.6543,.05,-359.7969],[36,.05,-360]],zoomcheck:[[-2.2614,.03,-391],[-2.3013,.03,-391.3652],[-2.3423,.03,-391.7327],[-2.3843,.03,-392.1016],[-2.427,.03,-392.471],[-2.4702,.03,-392.8401],[-2.5138,.03,-393.208],[-2.5575,.03,-393.5739],[-2.6011,.03,-393.9369],[-2.6444,.03,-394.2961],[-2.6873,.03,-394.6508],[-2.7294,.03,-395],[-2.7754,.03,-395.389],[-2.8207,.03,-395.7833],[-2.8655,.03,-396.1784],[-2.9101,.03,-396.5696],[-2.9548,.03,-396.9522],[-2.9999,.03,-397.3216],[-3.0455,.03,-397.6731],[-3.092,.03,-398.0021],[-3.1396,.03,-398.3038],[-3.1978,.03,-398.6488],[-3.2489,.03,-398.9198],[-3.3181,.03,-399.2246],[-3.4308,.03,-399.6709],[-3.4693,.03,-399.8176],[-3.5121,.03,-399.9776],[-3.5593,.03,-400.1504],[-3.6106,.03,-400.336],[-3.6661,.03,-400.5339],[-3.7256,.03,-400.744],[-3.789,.03,-400.9659],[-3.8563,.03,-401.1992],[-3.9273,.03,-401.4439],[-4.0019,.03,-401.6995],[-4.0801,.03,-401.9657],[-4.1618,.03,-402.2424],[-4.2468,.03,-402.5291],[-4.335,.03,-402.8257],[-4.4264,.03,-403.1318],[-4.521,.03,-403.4471],[-4.6184,.03,-403.7714],[-4.7188,.03,-404.1044],[-4.8219,.03,-404.4457],[-4.9278,.03,-404.7952],[-5.0362,.03,-405.1524],[-5.1472,.0316,-405.5172],[-5.2605,.05,-405.8893],[-5.3762,.05,-406.2682],[-5.4941,.05,-406.6539],[-5.6141,.05,-407.0459],[-5.7361,.05,-407.4441],[-5.8601,.05,-407.848],[-5.9859,.05,-408.2575],[-6.1134,.05,-408.6722],[-6.2426,.05,-409.0919],[-6.3734,.05,-409.5162],[-6.5056,.05,-409.9449],[-6.6391,.05,-410.3778],[-6.7739,.05,-410.8144],[-6.9099,.05,-411.2545],[-7.047,.05,-411.6979],[-7.1851,.05,-412.1443],[-7.324,.05,-412.5933],[-7.4638,.05,-413.0447],[-7.6042,.05,-413.4982],[-7.7452,.05,-413.9535],[-7.8868,.05,-414.4103],[-8.0288,.05,-414.8684],[-8.171,.05,-415.3274],[-8.3135,.05,-415.7871],[-8.4561,.05,-416.2472],[-8.5988,.05,-416.7074],[-8.7414,.05,-417.1673],[-8.8838,.05,-417.6268],[-9.026,.05,-418.0856],[-9.1678,.05,-418.5432],[-9.3092,.05,-418.9996],[-9.4501,.05,-419.4543],[-9.5903,.05,-419.9072],[-9.7298,.05,-420.3578],[-9.8684,.05,-420.806],[-10.0062,.05,-421.2514],[-10.1429,.05,-421.6937],[-10.2785,.05,-422.1327],[-10.4129,.05,-422.5681],[-10.5461,.05,-422.9996],[-10.6778,.05,-423.4269],[-10.808,.05,-423.8497],[-10.9367,.05,-424.2678],[-11.0636,.05,-424.6808],[-11.1888,.05,-425.0884],[-11.3122,.05,-425.4905],[-11.4335,.05,-425.8866],[-11.5528,.05,-426.2765],[-11.67,.05,-426.66]],investmcp:[[6.4476,.03,-481],[6.5469,.03,-481.3681],[6.6482,.03,-481.7434],[6.7506,.03,-482.1232],[6.8534,.03,-482.5049],[6.9559,.03,-482.8857],[7.0573,.03,-483.2628],[7.1569,.03,-483.6337],[7.2539,.03,-483.9955],[7.3477,.03,-484.3457],[7.4376,.03,-484.6814],[7.5226,.03,-485],[7.6218,.03,-485.3983],[7.704,.03,-485.765],[7.7811,.03,-486.1135],[7.865,.03,-486.4573],[7.9677,.03,-486.8098],[8.101,.03,-487.1845],[8.2155,.03,-487.4758],[8.3292,.03,-487.7578],[8.4471,.03,-488.0367],[8.5743,.03,-488.3187],[8.7157,.03,-488.6098],[8.8764,.03,-488.9163],[9.0614,.03,-489.2442],[9.2757,.03,-489.5999],[9.5243,.03,-489.9893],[9.8122,.03,-490.4187],[9.9264,.03,-490.5836],[10.0475,.03,-490.7548],[10.1755,.03,-490.9324],[10.3101,.03,-491.1162],[10.4514,.03,-491.3062],[10.5991,.03,-491.502],[10.7531,.03,-491.7038],[10.9133,.03,-491.9113],[11.0796,.03,-492.1244],[11.2519,.03,-492.3431],[11.43,.03,-492.5672],[11.6137,.03,-492.7965],[11.8031,.03,-493.031],[11.9979,.03,-493.2706],[12.198,.03,-493.5151],[12.4034,.03,-493.7644],[12.6138,.03,-494.0185],[12.8292,.03,-494.2771],[13.0494,.03,-494.5402],[13.2743,.03,-494.8077],[13.5038,.03,-495.0794],[13.7377,.03,-495.3552],[13.976,.03,-495.6351],[14.2184,.03,-495.9188],[14.465,.03,-496.2063],[14.7155,.03,-496.4975],[14.9698,.03,-496.7923],[15.2279,.03,-497.0905],[15.4895,.0482,-497.3919],[15.7545,.05,-497.6966],[16.0229,.05,-498.0044],[16.2945,.05,-498.3152],[16.5692,.05,-498.6288],[16.8469,.05,-498.9452],[17.1273,.05,-499.2641],[17.4105,.05,-499.5856],[17.6963,.05,-499.9095],[17.9845,.05,-500.2356],[18.275,.05,-500.5639],[18.5678,.05,-500.8943],[18.8626,.05,-501.2266],[19.1594,.05,-501.5607],[19.458,.05,-501.8965],[19.7583,.05,-502.2339],[20.0602,.05,-502.5727],[20.3636,.05,-502.9129],[20.6683,.05,-503.2543],[20.9742,.05,-503.5969],[21.2812,.05,-503.9404],[21.5891,.05,-504.2849],[21.8979,.05,-504.6301],[22.2074,.05,-504.976],[22.5175,.05,-505.3224],[22.828,.05,-505.6692],[23.1388,.05,-506.0164],[23.4499,.05,-506.3637],[23.761,.05,-506.7111],[24.0722,.05,-507.0585],[24.3831,.05,-507.4057],[24.6937,.05,-507.7526],[25.004,.05,-508.0992],[25.3137,.05,-508.4453],[25.6227,.05,-508.7907],[25.9309,.05,-509.1354],[26.2382,.05,-509.4793],[26.5445,.05,-509.8222],[26.8496,.05,-510.164],[27.1535,.05,-510.5046],[27.4559,.05,-510.8439],[27.7567,.05,-511.1818],[28.0559,.05,-511.5181],[28.3533,.05,-511.8528],[28.6488,.05,-512.1857],[28.9423,.05,-512.5167],[29.2336,.05,-512.8457],[29.5226,.05,-513.1726],[29.8092,.05,-513.4973],[30.0932,.05,-513.8196],[30.3746,.05,-514.1394],[30.6532,.05,-514.4566],[30.9289,.05,-514.7712],[31.2015,.05,-515.0829],[31.471,.05,-515.3917],[31.7372,.05,-515.6974],[32,.05,-516]],rulemolt:[[17.5491,.03,-555],[17.5254,.03,-555.3604],[17.5022,.03,-555.7155],[17.4791,.03,-556.0672],[17.4558,.03,-556.4176],[17.4321,.03,-556.7687],[17.4075,.03,-557.1224],[17.3819,.03,-557.4807],[17.3547,.03,-557.8457],[17.3259,.03,-558.2192],[17.2949,.03,-558.6033],[17.2616,.03,-559],[17.2384,.03,-559.3536],[17.2266,.03,-559.7194],[17.2231,.03,-560.0959],[17.2253,.03,-560.4813],[17.2301,.03,-560.8743],[17.2347,.03,-561.2731],[17.2363,.03,-561.6763],[17.2319,.03,-562.0822],[17.2188,.03,-562.4893],[17.194,.03,-562.896],[17.1546,.03,-563.3007],[17.0978,.03,-563.7019],[17.0207,.03,-564.098],[16.9205,.03,-564.4875],[16.7942,.03,-564.8686],[16.639,.03,-565.24],[16.4913,.03,-565.5467],[16.333,.03,-565.8551],[16.1641,.03,-566.1645],[15.9843,.03,-566.4744],[15.7936,.03,-566.7842],[15.5918,.03,-567.0933],[15.3788,.03,-567.4013],[15.1544,.03,-567.7076],[14.9184,.03,-568.0116],[14.6707,.03,-568.3127],[14.4112,.03,-568.6105],[14.1397,.03,-568.9043],[13.8561,.03,-569.1936],[13.5602,.03,-569.4778],[13.2518,.03,-569.7564],[12.9309,.03,-570.0288],[12.5973,.03,-570.2946],[12.2508,.03,-570.553],[11.8913,.03,-570.8036],[11.5187,.03,-571.0458],[11.1327,.03,-571.2791],[10.7333,.03,-571.5028],[10.3203,.03,-571.7166],[10.0692,.03,-571.8369],[9.8095,.03,-571.953],[9.5416,.03,-572.0649],[9.2655,.03,-572.1727],[8.9814,.03,-572.2765],[8.6897,.03,-572.3764],[8.3903,.03,-572.4725],[8.0837,.03,-572.5649],[7.7698,.03,-572.6536],[7.449,.03,-572.7389],[7.1214,.03,-572.8208],[6.7873,.03,-572.8993],[6.4468,.03,-572.9747],[6.1001,.03,-573.0469],[5.7474,.03,-573.1162],[5.3889,.03,-573.1825],[5.0248,.03,-573.246],[4.6554,.03,-573.3067],[4.2807,.03,-573.3649],[3.901,.03,-573.4205],[3.5165,.03,-573.4737],[3.1273,.03,-573.5246],[2.7338,.03,-573.5732],[2.336,.03,-573.6197],[1.9342,.03,-573.6642],[1.5285,.03,-573.7068],[1.1192,.03,-573.7475],[.7065,.03,-573.7865],[.2905,.03,-573.8238],[-.1286,.03,-573.8596],[-.5505,.03,-573.894],[-.9751,.03,-573.927],[-1.4022,.03,-573.9588],[-1.8316,.03,-573.9894],[-2.263,.03,-574.019],[-2.6963,.03,-574.0476],[-3.1313,.03,-574.0754],[-3.5678,.03,-574.1024],[-4.0056,.03,-574.1287],[-4.4445,.03,-574.1546],[-4.8844,.03,-574.1799],[-5.3249,.03,-574.2049],[-5.766,.03,-574.2296],[-6.2073,.03,-574.2542],[-6.6489,.03,-574.2787],[-7.0903,.03,-574.3032],[-7.5315,.03,-574.3279],[-7.9722,.03,-574.3528],[-8.4123,.03,-574.378],[-8.8516,.03,-574.4036],[-9.2898,.03,-574.4298],[-9.7267,.03,-574.4566],[-10.1622,.03,-574.4841],[-10.5961,.03,-574.5124],[-11.0282,.03,-574.5417],[-11.4583,.03,-574.5719],[-11.8861,.03,-574.6033],[-12.3116,.03,-574.6359],[-12.7344,.03,-574.6698],[-13.1545,.03,-574.7051],[-13.5715,.03,-574.7419],[-13.9854,.03,-574.7804],[-14.3958,.03,-574.8205],[-14.8027,.03,-574.8624],[-15.2059,.03,-574.9062],[-15.605,.03,-574.9521],[-16,.03,-575]],unprimed:[[17.2616,.03,-559],[17.232,.03,-559.3674],[17.2013,.03,-559.7408],[17.1697,.03,-560.1179],[17.1374,.03,-560.4964],[17.1048,.03,-560.8741],[17.0719,.03,-561.2489],[17.039,.03,-561.6184],[17.0063,.03,-561.9806],[16.9742,.03,-562.333],[16.9427,.03,-562.6736],[16.9122,.03,-563],[16.8718,.03,-563.377],[16.8266,.03,-563.7312],[16.7807,.03,-564.0706],[16.7379,.03,-564.4028],[16.7019,.03,-564.7357],[16.6769,.03,-565.077],[16.6665,.03,-565.4345],[16.6671,.03,-565.7899],[16.6736,.03,-566.1375],[16.6879,.03,-566.4854],[16.7122,.03,-566.8416],[16.7483,.03,-567.2141],[16.7984,.03,-567.6111],[16.8643,.03,-568.0407],[16.9481,.03,-568.5108],[17.0024,.03,-568.7834],[17.0647,.03,-569.0709],[17.1344,.03,-569.3723],[17.2112,.03,-569.6869],[17.2947,.03,-570.0138],[17.3842,.03,-570.3522],[17.4795,.03,-570.7012],[17.58,.03,-571.06],[17.6853,.03,-571.4278],[17.795,.03,-571.8036],[17.9086,.03,-572.1868],[18.0256,.03,-572.5764],[18.1456,.03,-572.9716],[18.2682,.03,-573.3715],[18.3929,.03,-573.7753],[18.5192,.03,-574.1823],[18.6467,.03,-574.5915],[18.775,.03,-575.002],[18.9036,.03,-575.4132],[19.032,.03,-575.824],[19.1598,.03,-576.2337],[19.2866,.03,-576.6415],[19.4119,.03,-577.0465],[19.5352,.03,-577.4478],[19.6561,.03,-577.8447],[19.7742,.03,-578.2362],[19.889,.03,-578.6216],[20,.03,-579]],clickseal:[[15.7001,.03,-574],[15.6549,.03,-574.3604],[15.6103,.03,-574.7155],[15.5658,.03,-575.0673],[15.5212,.03,-575.4177],[15.4761,.03,-575.7688],[15.4302,.03,-576.1225],[15.3832,.03,-576.4808],[15.3347,.03,-576.8457],[15.2844,.03,-577.2192],[15.232,.03,-577.6033],[15.1772,.03,-578],[15.1353,.03,-578.3537],[15.1044,.03,-578.7198],[15.0817,.03,-579.0966],[15.0644,.03,-579.4826],[15.0496,.03,-579.8761],[15.0346,.03,-580.2755],[15.0165,.03,-580.6792],[14.9927,.03,-581.0856],[14.9602,.03,-581.4931],[14.9163,.03,-581.9],[14.8581,.03,-582.3048],[14.783,.03,-582.7058],[14.688,.03,-583.1014],[14.5704,.03,-583.4901],[14.4273,.03,-583.8702],[14.2561,.03,-584.24],[14.101,.03,-584.5348],[13.9367,.03,-584.8307],[13.7628,.03,-585.1272],[13.5793,.03,-585.4239],[13.3859,.03,-585.7204],[13.1825,.03,-586.0161],[12.969,.03,-586.3107],[12.7451,.03,-586.6036],[12.5108,.03,-586.8944],[12.2658,.03,-587.1826],[12.01,.03,-587.4678],[11.7432,.03,-587.7496],[11.4652,.03,-588.0274],[11.176,.03,-588.3008],[10.8752,.03,-588.5693],[10.5628,.03,-588.8326],[10.2386,.03,-589.0901],[9.9024,.03,-589.3413],[9.5541,.03,-589.5859],[9.1935,.03,-589.8233],[8.8204,.03,-590.0531],[8.4347,.03,-590.2748],[8.0362,.03,-590.488],[7.6247,.03,-590.6922],[7.372,.03,-590.8089],[7.1112,.03,-590.9215],[6.8423,.03,-591.0302],[6.5657,.03,-591.1352],[6.2814,.03,-591.2363],[5.9896,.03,-591.3339],[5.6906,.03,-591.4279],[5.3845,.03,-591.5184],[5.0715,.03,-591.6055],[4.7517,.03,-591.6894],[4.4254,.03,-591.77],[4.0927,.03,-591.8475],[3.7538,.03,-591.922],[3.4089,.03,-591.9936],[3.0581,.03,-592.0623],[2.7016,.03,-592.1282],[2.3397,.03,-592.1914],[1.9725,.03,-592.2521],[1.6001,.03,-592.3102],[1.2228,.03,-592.3659],[.8407,.03,-592.4193],[.454,.03,-592.4705],[.0629,.03,-592.5195],[-.3324,.03,-592.5664],[-.7318,.03,-592.6113],[-1.135,.03,-592.6544],[-1.542,.03,-592.6956],[-1.9524,.03,-592.7351],[-2.3663,.03,-592.773],[-2.7832,.03,-592.8093],[-3.2032,.03,-592.8442],[-3.6259,.03,-592.8777],[-4.0513,.03,-592.91],[-4.4791,.03,-592.941],[-4.9092,.03,-592.9709],[-5.3414,.03,-592.9998],[-5.7755,.03,-593.0278],[-6.2113,.03,-593.0549],[-6.6487,.03,-593.0813],[-7.0874,.03,-593.107],[-7.5273,.03,-593.1321],[-7.9683,.03,-593.1567],[-8.4101,.03,-593.181],[-8.8525,.03,-593.2048],[-9.2954,.03,-593.2285],[-9.7386,.03,-593.252],[-10.182,.03,-593.2755],[-10.6252,.03,-593.299],[-11.0683,.03,-593.3226],[-11.5109,.03,-593.3464],[-11.9529,.03,-593.3705],[-12.3941,.03,-593.3949],[-12.8344,.03,-593.4199],[-13.2736,.03,-593.4454],[-13.7114,.03,-593.4715],[-14.1478,.03,-593.4984],[-14.5825,.03,-593.5261],[-15.0153,.03,-593.5547],[-15.4461,.03,-593.5842],[-15.8747,.03,-593.6149],[-16.3009,.03,-593.6467],[-16.7246,.03,-593.6798],[-17.1455,.03,-593.7142],[-17.5635,.03,-593.7501],[-17.9784,.03,-593.7874],[-18.39,.03,-593.8264],[-18.7981,.03,-593.867],[-19.2026,.03,-593.9095],[-19.6033,.03,-593.9538],[-20,.03,-594]],"llm-eval-pipeline":[[14.6212,.03,-582],[14.5681,.03,-582.3686],[14.5136,.03,-582.745],[14.4581,.03,-583.1262],[14.4019,.03,-583.5093],[14.3457,.03,-583.8915],[14.2897,.03,-584.2697],[14.2345,.03,-584.6411],[14.1805,.03,-585.0028],[14.1282,.03,-585.3518],[14.0779,.03,-585.6851],[14.0302,.03,-586],[13.9628,.03,-586.3793],[13.8887,.03,-586.7227],[13.817,.03,-587.0474],[13.7566,.03,-587.3704],[13.7165,.03,-587.7089],[13.7055,.03,-588.08],[13.7131,.03,-588.3904],[13.7271,.03,-588.7019],[13.7501,.03,-589.0183],[13.785,.03,-589.3431],[13.8343,.03,-589.6801],[13.9008,.03,-590.0329],[13.987,.03,-590.405],[14.0958,.03,-590.8003],[14.2297,.03,-591.2223],[14.3915,.03,-591.6747],[14.48,.03,-591.9018],[14.5779,.03,-592.1384],[14.6849,.03,-592.3842],[14.8007,.03,-592.6389],[14.925,.03,-592.9022],[15.0575,.03,-593.1738],[15.1979,.03,-593.4533],[15.3458,.03,-593.7406],[15.5011,.03,-594.0352],[15.6633,.03,-594.3369],[15.8322,.03,-594.6453],[16.0074,.03,-594.9602],[16.1888,.03,-595.2812],[16.3758,.03,-595.6081],[16.5684,.03,-595.9405],[16.7661,.03,-596.2781],[16.9686,.03,-596.6206],[17.1757,.03,-596.9677],[17.3871,.03,-597.3191],[17.6024,.03,-597.6745],[17.8213,.03,-598.0336],[18.0436,.03,-598.3961],[18.2689,.03,-598.7616],[18.4969,.03,-599.1299],[18.7274,.03,-599.5007],[18.96,.03,-599.8736],[19.1944,.03,-600.2484],[19.4303,.03,-600.6247],[19.6674,.03,-601.0022],[19.9054,.03,-601.3806],[20.1441,.03,-601.7597],[20.383,.03,-602.139],[20.622,.03,-602.5184],[20.8606,.03,-602.8974],[21.0987,.03,-603.2759],[21.3358,.03,-603.6534],[21.5717,.03,-604.0297],[21.8061,.03,-604.4044],[22.0387,.03,-604.7774],[22.2692,.03,-605.1481],[22.4972,.03,-605.5164],[22.7225,.03,-605.882],[22.9448,.03,-606.2444],[23.1637,.03,-606.6035],[23.379,.03,-606.9589],[23.5903,.03,-607.3104],[23.7974,.03,-607.6575],[24,.03,-608]]},lookbackEnds:{artemis:.32941176470588235,latebris:.46616541353383456,zoomcheck:.968421052631579,investmcp:.375,rulemolt:.8632478632478633,unprimed:1,clickseal:.7851239669421488,"llm-eval-pipeline":.6933333333333334}};function Rd(i){let t=new Uint8Array(65536),n=Array.from({length:18},(r,a)=>{let o=(a+i)*2.39996323,l=4+(a*7+i)%21,c=Math.round(l*Math.cos(o)),h=Math.round(l*Math.sin(o));return{x:c,y:h,phase:Math.sin((a+1)*i)*Math.PI,amplitude:1/Math.sqrt(l)}});for(let r=0;r<128;r++)for(let a=0;a<128;a++){let o=0,l=0;for(let h of n){let u=h.amplitude*Math.cos(2*Math.PI*(a*h.x+r*h.y)/128+h.phase)/Math.hypot(h.x,h.y);o+=h.x*u,l+=h.y*u}let c=4*(a+r*128);t[c]=os.clamp(128+o*46,0,255),t[c+1]=os.clamp(128+l*46,0,255),t[c+3]=255}let s=new Hn(t,128,128);return s.wrapS=s.wrapT=Kn,s.generateMipmaps=!0,s.magFilter=jt,s.minFilter=wn,s.needsUpdate=!0,s}function _p(){let n=new Uint8Array(6291456);function s(o,l,c){for(let h=1;h<o.length;h++){let[u,,d]=o[h-1],[p,,g]=o[h],v=p-u,f=g-d,m=Math.hypot(v,f);if(!m)continue;let y=Math.max(0,Math.floor((Math.min(u,p)+64-.63)/.25)),_=Math.min(511,Math.ceil((Math.max(u,p)+64+.63)/.25)),x=Math.max(0,Math.floor((Math.min(d,g)+736-.63)/.25)),M=Math.min(3071,Math.ceil((Math.max(d,g)+736+.63)/.25));for(let w=x;w<=M;w++)for(let b=y;b<=_;b++){let S=(b+.5)*.25-64-u,F=(w+.5)*.25-736-d,I=os.clamp((S*v+F*f)/(m*m),0,1),T=Math.round(255*Math.exp(-8*((S-I*v)**2+(F-I*f)**2))),L=4*(w*512+b);T>n[L]&&(n[L]=T,n[L+1]=Math.round(255*os.lerp(l,c,(h-1+I)/(o.length-1))))}}}s(li.stem,0,0);let r=[.245,.426,.526,.626,.769,.772,.775,.778];Object.values(li.paths).forEach((o,l)=>s(o,r[l],r[l]+.028));let a=new Hn(n,512,3072);return a.magFilter=a.minFilter=jt,a.needsUpdate=!0,a}function Mp(i,e,t){let n=t==="phone"?4:12,s=Array.from({length:12},()=>new Ut),r=Array.from({length:12},()=>new He),a=Ee.stops.map(({id:o,p:l},c)=>{let h=Ee.comets[c],u=Ee.anchors[o],d=u?[h,u.position]:[h],p={camera:ap(l,t),opening:{phase:l===0?"hold":"done",k:1},p:l,t:0,v:0};e.update(p,pi(l),d,new Float32Array(10).fill(1));let g=e.shadow.image.data,v=e.shadow.image.width,f=[];for(let[y,[_,x,,,M,w]]of i.entries())for(let[b,S]of d.entries()){let F=S[0]-_,I=S[2]-x,T=Math.hypot(F,I);if(T<.5||T>70)continue;let L=Math.floor((Math.atan2(-I,-F)/(2*Math.PI)+.5)*v)%v;if(g[b*v+L]<T-w*.5-.6)continue;let k=Math.cos(e.yaw[y]),P=-Math.sin(e.yaw[y]),N=(k*F+P*I)/T,W=Math.sign(N),H=Math.min(M-.2,S[1]+1),se=(b?550:l===0?24:190+145*l)*Math.abs(N)*w*2.8*.3/(Math.PI*T*T);f.push({x:_+W*.39*k,y:H,z:x+W*.39*P,nx:W*k,nz:W*P,flux:se})}let m=[];for(let y of f.sort((_,x)=>x.flux-_.flux))if(!m.some(_=>Math.hypot(y.x-_.x,y.z-_.z)<2.8)&&(m.push(y),m.length===n))break;return m});return{sites:s,normals:r,count:n,update(o,l,c){let h=a[o],u=Ee.stops[o].p,d=(1-Xe(.004,.05,Math.abs(l-u)))*(1-Xe(.002,.045,Math.abs(c)));for(let p=0;p<n;p++){let g=h[p];g?(s[p].set(g.x,g.y,g.z,g.flux*d),r[p].set(g.nx,g.nz)):s[p].set(0,0,0,0)}}}}var Tp=["artemis","latebris","zoomcheck","investmcp"],tc=Ee.rails.desktop.find(i=>i.p===.57).position,Cb=Ee.wordAnchors.filter(i=>i.beat==="zoomcheck"&&i.slot===0).map(({position:[i,,e]})=>{let t=Math.hypot(tc[0]-i,tc[2]-e),n=(tc[0]-i)/t,s=(tc[2]-e)/t;return{d:t,position:[i+3.2*n+1.1*s,2,e+3.2*s-1.1*n]}}).sort((i,e)=>i.d-e.d).map(i=>i.position),Ap=Ee.wordAnchors.filter(i=>i.beat==="investmcp"),[Ep,,Rp]=Ap[0].position,[Pb,,Ib]=Ap.at(-1).position,[Lb,,Db]=Ee.anchors.investmcp.position,Cp=Ib-Rp,Pp=Ep-Pb,Sp=Cp*(Ep-Lb)+Pp*(Rp-Db),Ip=[Cp/Sp,Pp/Sp];function Fb(i){let e=Ee.anchors[i].position;return i==="artemis"?[e[0]+2.15,e[1],e[2]-3.5]:e}var wp={artemis:460,latebris:510,zoomcheck:125,investmcp:3400},Cd=Object.fromEntries(Tp.map(i=>[i,Fb(i)]));function Lp(i,e,t,n){if(i.p>=.72)return Tp.map(o=>{let l=Math.hypot(...Cd[o].map((h,u)=>h-i.camera.position[u])),c=.815+.092*(1-Math.min(1,l/490));return{id:o,position:Cd[o],power:wp[o]*(1-Xe(c,c+.04,i.p))}}).filter(o=>o.power>.05);let s=Object.entries(e.branches).filter(([a,o])=>o.bloom>.005&&!["github","linkedin"].includes(a)).sort((a,o)=>Math.hypot(a[1].tip[0]-t[0],a[1].tip[2]-t[2])-Math.hypot(o[1].tip[0]-t[0],o[1].tip[2]-t[2])),r=[];for(let[a,o]of s.slice(0,n?2:1)){let l=o.bloom*(wp[a]||90)*(i.hover===a?1.15:1);if(a==="zoomcheck"&&i.p<.617){for(let c of Cb)r.push({id:a,position:c,power:l});break}r.push({id:a,position:Cd[a]||o.tip,power:l})}return r}var Nb="varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",Dp="varying vec2 st;uniform sampler2D source,smaller;uniform vec2 pixel;uniform float first;",Ub=Dp+`
vec3 tap(vec2 d){return texture2D(source,st+pixel*d).rgb;}
vec3 group(vec3 a,vec3 b,vec3 c,vec3 d){
  vec3 luma=vec3(.2126,.7152,.0722);
  vec4 weights=1./(1.+first*vec4(dot(a,luma),dot(b,luma),dot(c,luma),dot(d,luma)));
  return (a*weights.x+b*weights.y+c*weights.z+d*weights.w)/dot(weights,vec4(1.));
}
void main(){
  vec3 a=tap(vec2(-2,2)),b=tap(vec2(0,2)),c=tap(vec2(2,2));
  vec3 d=tap(vec2(-2,0)),e=tap(vec2(0)),f=tap(vec2(2,0));
  vec3 g=tap(vec2(-2,-2)),h=tap(vec2(0,-2)),i=tap(vec2(2,-2));
  vec3 near=group(tap(vec2(-1,1)),tap(vec2(1,1)),tap(vec2(-1,-1)),tap(vec2(1,-1)));
  gl_FragColor=vec4(.5*near+.125*(group(a,b,d,e)+group(b,c,e,f)+group(d,e,g,h)+group(e,f,h,i)),1.);
}`,Ob=Dp+`
void main(){
  vec3 light=vec3(0.);
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
    float w=(x==0?2.:1.)*(y==0?2.:1.);
    light+=w*texture2D(smaller,st+vec2(x,y)*pixel).rgb;
  }
  gl_FragColor=vec4(mix(texture2D(source,st).rgb,light/16.,.58),1.);
}`;function Fp(){let i=()=>new mn(1,1,{type:Rn,depthBuffer:!1}),e=Array.from({length:6},i),t=Array.from({length:5},i),n={source:{value:null},smaller:{value:null},pixel:{value:new He},first:{value:0}},s=o=>new Qt({vertexShader:Nb,fragmentShader:o,uniforms:n,depthTest:!1,depthWrite:!1}),r=s(Ub),a=s(Ob);return{texture:t[0].texture,size(o,l){for(let c=0;c<6;c++)o=Math.max(1,o>>1),l=Math.max(1,l>>1),e[c].setSize(o,l),t[c]?.setSize(o,l)},draw(o,l,c,h,u){c.material=r;for(let[d,p]of e.entries())n.source.value=u.texture,n.pixel.value.set(1/u.width,1/u.height),n.first.value=d===0?.1:0,o.setRenderTarget(p),o.render(l,h),u=p;c.material=a;for(let d=4;d>=0;d--)n.source.value=e[d].texture,n.smaller.value=u.texture,n.pixel.value.set(1/u.width,1/u.height),o.setRenderTarget(t[d]),o.render(l,h),u=t[d]},dispose(){for(let o of[...e,...t,r,a])o.dispose()}}}function Np(i,e,t,n,s,r){let a=new Float32Array(i*6),o=new Float32Array(i*6),l=[],c=[];for(let v=0;v<i;v++){let f=v*2,m=r?r[v]:v/(i-1);l.push(m,-1,m,1),v<i-1&&c.push(f,f+1,f+2,f+1,f+3,f+2)}let h=new gn;h.setAttribute("position",new dn(a,3)),h.setAttribute("ahead",new dn(o,3)),h.setAttribute("uv",new rn(l,2)),h.setIndex(c);let u={lamps:s.lamps,survey:s.survey,mirrorPass:{value:0},blockers:{value:n.depthTexture},mirrorPixels:{value:new He},width:{value:e},power:{value:t},pixels:{value:900},grow:{value:1},endFeather:{value:.004},coverage:{value:1}},d=new Qt({uniforms:u,transparent:!0,depthWrite:!1,side:Un,blending:Da,vertexShader:`attribute vec3 ahead;uniform float width,pixels;varying vec2 strip;varying vec3 site;void main(){
      vec4 a=modelViewMatrix*vec4(position,1.), b=modelViewMatrix*vec4(ahead,1.);
      vec2 d=b.xy/max(.001,-b.z)-a.xy/max(.001,-a.z);
      vec2 normal=vec2(-d.y,d.x)/max(length(d),.000001);
      a.xy+=normal*uv.y*max(2.8*(-a.z)/(pixels*projectionMatrix[1][1]),width);
      site=position;strip=uv;gl_Position=projectionMatrix*a;
    }`,fragmentShader:`uniform float power,grow,survey,coverage,mirrorPass,endFeather;uniform vec2 mirrorPixels;uniform sampler2D blockers;uniform vec3 lamps[5];varying vec2 strip;varying vec3 site;
    void main(){
    if(mirrorPass>.5){
      float depth=texture2D(blockers,gl_FragCoord.xy/mirrorPixels).r;
      if(gl_FragCoord.z>depth+.0000003)discard;
    }
    float w=abs(strip.y);float profile=exp(-4.*w*w)*(1.-smoothstep(.78,1.,w));
    float age=length(site.xz-lamps[0].xz);
    float flux=mix(max(.035,exp(-.07034*age)),.6,survey);
    float a=profile*flux*smoothstep(0.,.016,strip.x)*(1.-smoothstep(grow-endFeather,grow,strip.x));
    gl_FragColor=vec4(vec3(power),a*coverage);}`}),p=new Vt(h,d);p.layers.set(1),p.frustumCulled=!1;function g(v){for(let f=0;f<i;f++){let m=v[f],y=v[f+1];y||(y=m.map((_,x)=>2*_-v[f-1][x]));for(let _=0;_<2;_++)a.set(m,6*f+_*3),o.set(y,6*f+_*3)}h.attributes.position.needsUpdate=h.attributes.ahead.needsUpdate=!0}return{mesh:p,path:g,u}}function Up(i,e,t){let n=new Vt(new qs(.06,20,12),new Vn({color:new Ke(8,8,8)})),s=n.material.color.clone(),r=new Ke(8,6.6,5.2),a=n.material.clone(),o=Np(li.stem.length,.008,.85,e,t,li.writtenAt);o.path(li.stem),i.add(n,o.mesh);let l=new K,c=new K(0,0,1),h=Object.entries(Ee.anchors).filter(([p])=>!["github","linkedin"].includes(p)).map(([p,g])=>{let v=Np(li.paths[p].length,.008,.8,e,t);v.path(li.paths[p]);let f=new Vt(n.geometry,a);return f.position.fromArray(g.position),i.add(f,v.mesh),{id:p,ribbon:v,tip:f}});function u(p,g,v,f){let m=1+.035*g.converge*Math.sin(2*Math.PI*p.t/5);n.material.color.copy(s).lerp(r,g.converge).multiplyScalar(m),n.position.fromArray(v),n.scale.setScalar(p.opening.phase==="arrival"?Zt(4,1,Xe(0,1,p.opening.k)):1);let y=["launch","arrival"].includes(p.opening.phase),_=p.opening.k,x=y?As({...p,opening:{phase:p.opening.phase,k:Math.max(0,_-.006)}},g):Ka(Math.max(0,p.p-.001)).pos;l.set(x[0]-v[0],x[1]-v[1],x[2]-v[2]),l.lengthSq()<1e-6?l.copy(c):l.normalize();let M=y?Math.sin(Math.PI*_)*60:Math.hypot(...g.comet.vel)*Math.abs(p.v||0),w=Math.min(24,M*.27)*(1-g.converge);t.wakeAxis.value.copy(l),t.wakeLength.value=w,n.scale.multiplyScalar((1-.68*p.gather)*Math.min(1,.033*Math.max(1,Math.hypot(...v.map((L,k)=>L-p.camera.position[k])))));let b=li.writtenAt,S=b.length-1,F=0,I=S;for(;I-F>1;){let L=F+I>>1;b[L]<=p.p?F=L:I=L}let T=Zt(li.stem[F][2],li.stem[I][2],(p.p-b[F])/(b[I]-b[F]));t.inkTipZ.value=Zt(v[2],T,t.survey.value),o.u.pixels.value=f,o.u.grow.value=p.p,o.u.power.value=.86*(1-g.converge),o.mesh.visible=p.p>.003&&g.converge<1;for(let{id:L,ribbon:k,tip:P}of h){let N=g.branches[L],W=Xe(.7,.79,p.p);k.u.grow.value=Math.min(N.grow,Zt(1,li.lookbackEnds[L],W)),k.u.endFeather.value=Zt(.004,.09,W),k.u.power.value=(1-g.converge)*(p.hover===L?2.1:1.45),k.mesh.visible=N.grow>.005&&g.converge<1,k.u.pixels.value=f;let H=.24*Xe(.202,.23,p.p)*(1-Xe(.23,.28,p.p));P.visible=L!=="artemis"&&Math.max(N.bloom,H)>.01,P.scale.setScalar(Math.max(H*5,N.bloom))}}let d=[o,...h.map(p=>p.ribbon)];return{update:u,reflect(p,g,v){n.visible=!p;for(let{u:f}of d)f.pixels.value=g,f.mirrorPass.value=p?1:0,f.mirrorPixels.value.set(e.width,e.height),f.coverage.value=p?.7*v:1}}}var Pd={high:{dpr:1.4,air:.5,mirror:.5,steps:24,samples:4},mid:{dpr:1.15,air:.25,mirror:.25,steps:12,samples:0},low:{dpr:.85,air:.18,mirror:.18,steps:0,samples:0}},je=i=>({value:i});async function Op(i,{tier:e="auto",aspect:t="desktop",lang:n="en"}={}){let s=new Xl({canvas:i,alpha:!1,antialias:!1,powerPreference:"high-performance"});s.setClearColor(0),s.outputColorSpace=ln,s.toneMapping=Fa,s.toneMappingExposure=1,s.autoClear=!0;let r=new _s,a=new Nn;r.add(a);let o=Kr(i),l=o.camera,c={current:pi(0),head:Ee.arrival},h=new js,u=new Yl().setMeshoptDecoder(sp),d=C=>Es("hall/"+C),[p,g,v,f,m,y]=await Promise.all([u.loadAsync(d("blade.glb")),fetch(d("field.json")).then(C=>{if(!C.ok)throw Error("Missing blade field");return C.json()}),...["tooling.webp","inscription-"+n+".png"].map(C=>h.loadAsync(d(C))),fetch(d("word-layout.json")).then(C=>C.json()),fetch(d("plates-"+n+".json")).then(C=>C.json())]);v.wrapS=v.wrapT=Kn,dp(f,s);let _=y.opening[t],x=await h.loadAsync(Es(_)),M=yp(g),w=Mp(g,M,t),b=e==="auto"?t==="phone"?"mid":"high":e,S=Pd[b]||Pd.mid,F=(C=!1)=>new mn(1,1,{type:Rn,depthBuffer:C,minFilter:jt,magFilter:jt}),I=F(!0),T=F(!0),L=F(),k=[F(),F()],P=k[0],N=-10,W=new K;T.depthTexture=new di(1,1,ei);let H=Fp(),se=Rd(3),Z=Rd(11),re=_p();T.texture.generateMipmaps=!0,T.texture.minFilter=wn;let oe=0,ve=0;I.samples=S.samples,I.depthTexture=new di(1,1,ei);let ue={vplSites:je(w.sites),vplNormals:je(w.normals),vplCount:je(w.count),capillaryA:je(se),capillaryB:je(Z),strokeField:je(re),inkTipZ:je(0),settleRing:je(0),history:je(k[1].texture),historyWeight:je(0),samplePhase:je(0),previousVP:je(new Qe),bloom:{value:H.texture},emitterRadius:je(.25),wakeAxis:je(new K),wakeLength:je(0),airLamp:je(-1),lamps:je(Array.from({length:5},()=>new K)),powers:je(new Float32Array(5)),direction:je(0),survey:je(0),projectHold:je(0),flood:je(0),time:je(0),opening:je(x),openingMix:je(0),openingRatio:je(x.image.width/x.image.height),...hp(f,m),latticeHash:je(up()),progress:je(0),roleFlux:je(new Float32Array(10)),roleSites:je(Array.from({length:9},()=>new K)),dissolve:je(0),shadowAtlas:je(M.shadow),readPlane:je(new He(...Ip)),readLight:je(-1),tooling:je(v),reflected:je(T.texture),inkReflection:je(L.texture),mirrorPixel:je(new He),pixels:je(new He),airPixel:je(new He),mirror:je(1),image:je(I.texture),air:je(P.texture),surfaceDepth:je(I.depthTexture),mirrorDepth:je(T.depthTexture),eye:je(new K),invVP:je(new Qe),headUV:je(new He),shutter:je(0),defocus:je(0),energy:je(1),traced:je(0),restLight:je(null),restVP:je(new Qe),restInvVP:je(new Qe),restEye:je(new K),restFull:je(new He(1,1))},ae=new Zn(Float32Array.from(g.flatMap(([C,z,,,E,U])=>[C,z,U,E])),4),be=new Float32Array(g.length*4),Ae=new Float32Array(g.length).fill(2.4);for(let C=0;C<g.length;C++)be[C*4]=-1,g[C][3]==="investmcp"&&(be[C*4+1]=-9);for(let C of Ee.wordAnchors){Ae[C.pier]=C.position[1]-(C.beat==="sentence"?m.surveyAnchorOffset:0);let z=Ja(C.id),E=C.position;z?(E=Td(C),z<9&&ue.roleSites.value[z].fromArray(E)):C.id.startsWith("artemis-ring-")?z=-3:C.beat==="threshold"?z=-1:C.beat==="quiet"?z=-2:C.beat==="latebris"?(z=-4-C.slot,E=Ee.anchors.latebris.position):C.beat==="zoomcheck"?(z=C.slot===0?-8:-7,E=Ee.anchors.zoomcheck.position):C.beat==="investmcp"&&(z=be[C.pier*4+1]),be.set([m.slots[C.beat][C.slot],z,E[0],E[2]],C.pier*4)}let Ie=new Zn(be,4),Te=new Zn(Ae,1),Ge=new Zn(M.yaw,1).setUsage(gh);p.scene.updateMatrixWorld(!0),p.scene.traverse(C=>{if(!C.isMesh)return;let z=new Pa().copy(C.geometry);z.instanceCount=g.length,z.setAttribute("placement",ae),z.setAttribute("angle",Ge),z.setAttribute("inscription",Ie),z.setAttribute("wordHeight",Te);let E=new Vt(z,fp(ue,C.matrixWorld.clone()));E.frustumCulled=!1,a.add(E)});let De=Up(a,T,ue),Fe=bp(),tt=xp(a,ue.roleFlux.value,Fe),ft=[!1,!0].map(C=>({water:Sd(ue,!1,C),paving:Sd(ue,!0,C)})),Ue=new Vt(new ui(2600,2600),ft[0].water);Ue.rotation.x=-Math.PI/2,Ue.position.z=-360,r.add(Ue);let Et=new Nn;r.add(Et);for(let[C,z]of[["artemis",44],["latebris",26],["zoomcheck",22],["investmcp",25]]){let[E,,U]=Ee.anchors[C].position,O=C==="artemis"?3:1,q=O===3?.16:.02;for(let Q=0;Q<O;Q++){let ee=z-.7*Q,he=new Vt(new wa(ee,ee,q,128),ft[0].paving);he.position.set(E,q*(Q+.5),U),Et.add(he)}}let st=new Vt(new ui(2,2)),rt=new _s,bt=new ss;st.frustumCulled=!1,rt.add(st);let en=wd(ue,S.steps),Yt=pp(ue),Wt=b==="high"&&t==="desktop"?lp(s,g,{blockers:[Ya]}):null,zt=0,$t=!1,X=new EventTarget,fn=0,Ft=0,It=0,Me=!1,Dt=[],qe=0;function Ve(C,z){X.dispatchEvent(new CustomEvent(C,{detail:z}))}function D(C){C.preventDefault(),Me=!0,Ve("contextlost")}function R(){Me=!1,Ft=0,Ve("contextrestored")}i.addEventListener("webglcontextlost",D),i.addEventListener("webglcontextrestored",R);function ne(C,z){let E=Math.min(devicePixelRatio,S.dpr),U=Math.max(1,Math.round(C*E)),O=Math.max(1,Math.round(z*E));s.setSize(U,O,!1),H.size(U,O),I.setSize(U,O),T.setSize(Math.max(1,Math.round(U*S.mirror)),Math.max(1,Math.round(O*S.mirror))),L.setSize(T.width,T.height),ue.mirrorPixel.value.set(1/T.width,1/T.height);for(let q of k)q.setSize(Math.max(1,Math.round(U*S.air)),Math.max(1,Math.round(O*S.air)));N=-10,ue.airPixel.value.set(1/P.width,1/P.height),ue.pixels.value.set(U,O),Ft=C,It=z}let me=new K,de=new K,B=new K;function j(C,z,E){let U=C.sentence?.pathPx;if(!U?.length||C.p<.945)return null;let O=Math.min(U.length-1,(C.sentence.k||0)*(U.length-1)),q=Math.floor(O),Q=U[q],ee=U[Math.min(q+1,U.length-1)],he=O-q;return B.set(2*Zt(Q[0],ee[0],he)/z-1,1-2*Zt(Q[1],ee[1],he)/E,.5).unproject(l).sub(l.position).normalize(),me.copy(l.position).addScaledVector(B,20/B.dot(l.getWorldDirection(de))).toArray()}function G(C){if(Me)return;let z=performance.now(),[E,U]=o.size();(E!==Ft||U!==It)&&ne(E,U),o.update(C.camera,C.p,t);let O=pi(C.p),q=j(C,E,U)||As(C,O);(Math.abs(C.v)>.003||C.opening.phase==="arrival")&&(oe=C.t),ue.settleRing.value=Math.max(0,C.t-oe);let Q=O.beat!=="sentence"&&Math.abs(C.v)<.003;if(Q&&C.pointer&&["hold","done","gather"].includes(C.opening.phase)){let Re=2*C.pointer.x/E-1,Mt=1-2*C.pointer.y/U,Ct=Math.max(1,Math.hypot(Re,Mt)),it=3*(1-Xe(0,.003,Math.abs(C.v)))/Ct,fe=Re*it,Ye=fe/3*1.32,ze=1.68*Math.sin(Ye),kt=2.46*(1-Math.cos(Ye));q[0]+=ze*l.matrixWorld.elements[0]+kt*l.matrixWorld.elements[8],q[2]+=ze*l.matrixWorld.elements[2]+kt*l.matrixWorld.elements[10],q[1]=Math.max(.18,q[1]+Mt*it)}ue.emitterRadius.value=Zt(.25,.08,C.gather),c.current=O,c.head=q;let ee=[q],he=Xe(.05,.079,C.p)*(1-Xe(.09,.14,C.p));ue.direction.value=he,ue.survey.value=Xe(.68,.79,C.p)*(1-Xe(.83,.94,C.p));let pe=[(Zt(24,190,Xe(.004,.045,C.p))+145*C.p+2700*he+15e3*O.flood)*(1+.65*C.gather)];pe[0]*=Zt(1,.08,ue.survey.value)*Zt(1,.002,Xe(.835,.987,C.p)),C.opening.phase==="arrival"?pe[0]=Zt(3200,24,Xe(0,1,C.opening.k)):C.opening.phase==="launch"&&(pe[0]+=1250*Math.sin(C.opening.k*Math.PI));let ie=Lp(C,O,q,b==="high");ue.readLight.value=-1;for(let Re of ie)Re.id==="investmcp"&&(ue.readLight.value=ee.length),ee.push(Re.position),pe.push(Re.power);let ce=ft[+(ue.readLight.value>=0)];if(Ue.material!==ce.water){Ue.material=ce.water;for(let Re of Et.children)Re.material=ce.paving}for(let Re=0;Re<5;Re++)ue.lamps.value[Re].fromArray(ee[Re]||q),ue.powers.value[Re]=pe[Re]||0;ue.airLamp.value=b==="high"?-1:ie.length?1:0;let le=tt(C,O);ue.progress.value=C.p,ue.projectHold.value=Ed(C.p),M.update(C,O,ee,le),Ge.needsUpdate=!0,ue.flood.value=O.flood,ue.time.value=C.t,ue.dissolve.value=O.converge,ue.eye.value.copy(l.position);let J=Math.max(0,Ee.stops.findIndex(Re=>Re.p>=C.p)-1),ge=Xe(Ee.stops[J].p,Ee.stops[J+1].p,C.p);w.update(ge<.5?J:J+1,C.p,C.v);let Oe=C.opening.phase==="arrival"?(Xe(.14,.21,C.opening.k)-Xe(.21,.31,C.opening.k))/3:0,xe=-1.3*O.flood,Ce=C.t-N;ve=Ce>0&&Ce<.25?Zt(xe,ve,Math.exp(-Ce/(xe<ve?.28:.43))):xe,s.toneMappingExposure=2**(Zt(Ee.stops[J].exposureEV,Ee.stops[J+1].exposureEV,ge)+Oe+ve),ue.invVP.value.multiplyMatrices(l.matrixWorld,l.projectionMatrixInverse);let Se=o.screen(q);ue.headUV.value.set(Se.x/E,1-Se.y/U),ue.shutter.value=b==="high"&&C.t-N<.1?.5*Xe(.002,.025,Math.abs(C.v)):0,ue.openingMix.value=C.opening.phase==="arrival"?1-Xe(0,.18,C.opening.k):0,ue.defocus.value=b==="high"&&Q?1.9:0,ue.energy.value=Se.visible?1:0,De.update(C,O,q,U);let Ze={camera:l,surface:I,p:C.p,t:C.t},nt=!!Wt&&Q&&!["arrival","launch"].includes(C.opening.phase)&&Ee.stops.some(Re=>Math.abs(C.p-Re.p)<.004)&&(!$t||Wt.calm());if(zt=$t&&Wt.continues(Ze)?Math.min(1,Math.max(0,zt+Math.min(.1,C.dt)*(nt?1:-1/.35))):0,De.reflect(!0,T.height,T.height/I.height),ue.traced.value=0,a.scale.y=-1,Ue.visible=Et.visible=!1,l.layers.set(0),s.setRenderTarget(T),s.render(r,l),l.layers.set(1),s.setRenderTarget(L),s.render(r,l),l.layers.enable(0),De.reflect(!1,I.height,1),ue.traced.value=zt*zt*(3-2*zt),a.scale.y=1,Ue.visible=Et.visible=!0,s.setRenderTarget(I),s.render(r,l),nt||zt>0){$t||Wt.reset(),$t=!0;let Re=ue.emitterRadius.value;ue.restLight.value=Wt.render({...Ze,yaw:M.yaw,lamps:ue.lamps.value,powers:ue.powers.value,radii:[Re,.23*Re,.23*Re],blockers:[C.p>.245]});let Mt=Wt.view();ue.restVP.value.copy(Mt.vp),ue.restInvVP.value.copy(Mt.invVP),ue.restEye.value.copy(Mt.eye),ue.restFull.value.copy(Mt.full)}else $t=!1;ue.historyWeight.value=C.t>N&&C.t-N<.12?.78*Math.exp(-4*W.distanceTo(ue.lamps.value[0])-120*Math.abs(C.v)):0,ue.samplePhase.value=.61803399*(Math.floor(C.t*60)%64),W.copy(ue.lamps.value[0]),N=C.t,ue.history.value=P.texture,P=P===k[0]?k[1]:k[0],ue.air.value=P.texture,st.material=en,s.setRenderTarget(P),s.render(rt,bt),H.draw(s,rt,st,bt,I),st.material=Yt,s.setRenderTarget(null),s.render(rt,bt),ue.previousVP.value.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),fn=performance.now()-z,e==="auto"&&C.dt>0&&b!=="poster"&&(qe>0&&Dt.push(z-qe),Dt.length===150&&(Dt.sort((Re,Mt)=>Re-Mt),Dt[75]>24&&Math.abs(Dt[75]*.001-C.dt)<.008&&(b=b==="high"?"mid":b==="mid"?"low":"poster",b!=="poster"&&(S=Pd[b],en.dispose(),en=wd(ue,S.steps),I.dispose(),I.samples=S.samples,Ft=0,Wt?.dispose(),Wt=null,zt=0,$t=!1),Ve("tier",b)),Dt=[]),qe=z)}return{stage:Ee,sample:pi,render:G,...Ql(o,c),on(C,z){let E=U=>z(U.detail);return X.addEventListener(C,E),()=>X.removeEventListener(C,E)},stats:()=>({tier:b,frameMs:fn}),luminanceAt(C){let z=o.screen(c.head),E=Math.hypot(C.x+C.w*.5-z.x,C.y+C.h*.5-z.y);return Math.min(1,c.current.flood*.62+12/(12+E))},dispose(){i.removeEventListener("webglcontextlost",D),i.removeEventListener("webglcontextrestored",R);let C=new Set([st.geometry,Yt,en,...ft.flatMap(z=>[z.water,z.paving])]);r.traverse(z=>{z.geometry&&C.add(z.geometry),z.material&&C.add(z.material),z.material?.map&&C.add(z.material.map)});for(let z of C)z.dispose();H.dispose(),Wt?.dispose();for(let z of[I,T,L,...k,se,Z,re,v,f,x,M.shadow,ue.latticeHash.value,Fe])z.dispose();s.dispose()}}}var kb=[[0,2],[.08,3],[.17,4],[.23,5],[.251,13],[.29,14],[.337,15],[.36,6],[.47,9],[.57,10],[.67,11],[.8,7],[1,8]];function Bb(i,e,t){let n=i.filter(([,o])=>t.has(o));if(!n.length)return[t.get(1),t.get(1),0];let s=n.findIndex(([o])=>o>=e),r=n[s<0?n.length-1:s],a=n[Math.max(0,s<0?n.length-1:s-1)];return[t.get(a[1]),t.get(r[1]),a===r?0:Xe(a[0],r[0],e)]}async function kp(i,{aspect:e="desktop",lang:t="en"}={}){let n=i.getContext("2d",{alpha:!1}),s=await fetch(Es("hall/plates-"+t+".json")).then(d=>d.json()),r=s[e];async function a(d){let p=new Image;return p.src=Es(d),await p.decode(),p}let o=new Map(await Promise.all(Object.entries(r).map(async([d,p])=>[Number(d),await a("hall/"+p)])));o.has(1)||o.set(1,await a(s.opening[e]));let l=Kr(i),c={head:Ee.arrival,current:pi(0)},h=0;function u(d,p,g){let v=Math.max(p/d.width,g/d.height);n.drawImage(d,(p-d.width*v)/2,(g-d.height*v)/2,d.width*v,d.height*v)}return{stage:Ee,sample:pi,...Ql(l,c),render(d){let p=performance.now(),[g,v]=l.size();(i.width!==g||i.height!==v)&&(i.width=g,i.height=v),l.update(d.camera),c.current=pi(d.p),c.head=As(d,c.current);let f=d.opening.phase!=="done",m=f?d.opening.phase==="launch"?[[0,2],[.5,3],[1,3]]:[[0,1],[.52,12],[1,2]]:kb,y=f?d.opening.phase==="arrival"||d.opening.phase==="launch"?d.opening.k:1:d.p,[_,x,M]=Bb(m,y,o);n.globalAlpha=1,u(_,g,v),M&&(n.globalAlpha=nr(M),u(x,g,v)),h=performance.now()-p},luminanceAt(d){let[p,g]=l.size();return(n.getImageData(Math.max(0,Math.min(p-1,Math.round(d.x+d.w/2))),Math.max(0,Math.min(g-1,Math.round(d.y+d.h/2))),1,1).data[0]/255)**2.2},on(){},stats:()=>({frameMs:h,tier:"poster"}),dispose(){o.clear()}}}var Bp={desktop:[{p:0,position:[0,1.6,0],target:[0,1.6,-14],fov:46,shift:.1},{p:.017,position:[0,3.6,-31],target:[3.489949670250097,-.3999999999999999,-130.93908270190957],fov:44,shift:0},{p:.0235,position:[0,4.5,-44.5],target:[10.452846326765346,.5,-143.95218953682735],fov:44,shift:0,line:!0},{p:.031,position:[-1.7,5,-50.8],target:[20.7951054343865,1,-148.23700647852354],fov:44,shift:0},{p:.04,position:[-6.5,5.5,-57],target:[30.241965469843414,-7.072813812931175,-149.15178959867356],fov:47,shift:0},{p:.04355,via:!0,position:[-5.431680298581968,5.278125,-65.82480637762188]},{p:.04610844577663412,via:!0,position:[-4.6617540934585895,5.118222138960367,-72.18474683014037]},{p:.05116774140846586,via:!0,position:[-3.913730684623687,4.802016161970884,-84.83117112690867]},{p:.06864962775761081,via:!0,position:[-3.726492347733541,3.709398265149324,-128.60559081129026]},{p:.0776620270480865,via:!0,position:[-2.824765053363462,3.1461233094945937,-151.15470713383576]},{p:.08,position:[-2.5,3,-157],target:[-8.0694,3,-256.8448],fov:53,shift:.08},{p:.17,position:[0,3,-163],target:[2.8745,10.8459,-262.6503],fov:62,shift:0},{p:.23,position:[-1,2.2,-178],target:[-.8996,2.2,-277.9999],fov:38,shift:.12},{p:.2473132477214759,via:!0,position:[-.021784282670661625,2.173364234274653,-187.73144064244448]},{p:.2573532242161729,via:!0,position:[-.016831799014448392,2.1579181165905035,-193.4031540687871]},{p:.2654941536310063,via:!0,position:[-.550391767492727,2.145393609798452,-197.9710165378108]},{p:.2735149145859372,via:!0,position:[-1.6498995155550722,2.1330539775600967,-202.36662251384865]},{p:.2815430155558268,via:!0,position:[-3.3324068142148593,2.120703052991036,-206.5781580028782]},{p:.2913508291007437,via:!0,position:[-6.072833629829854,2.105614109075779,-211.39354029337204]},{p:.30316944459577,via:!0,position:[-10.096617001642072,2.0874316236988153,-216.72127121575903]},{p:.3189067746259856,via:!0,position:[-16.14930388516208,2.063220346729253,-223.23288390309293]},{p:.36,position:[-33,2,-239.2],target:[-38,2,-272],fov:38,shift:.14},{p:.36667912562016425,via:!0,position:[-22.923404126207377,2.034696756468386,-242.65529675002924]},{p:.37017156900593023,via:!0,position:[-17.835976178972484,2.052839319511326,-244.92336900448112]},{p:.37295671069901065,via:!0,position:[-14.02782743619798,2.0673075880468086,-247.21020527063538]},{p:.3751126617904551,via:!0,position:[-11.37264533944302,2.07850733397639,-249.39504020204905]},{p:.3772440685250673,via:!0,position:[-9.14035923565341,2.0895795767535965,-251.9587715394179]},{p:.3799527233893759,via:!0,position:[-6.926069072890936,2.103650511113641,-255.66817311620696]},{p:.3827777184590466,via:!0,position:[-5.2742570904548955,2.1183258101768656,-259.86005393655154]},{p:.38635227336214606,via:!0,position:[-3.8880761403174815,2.136894926556603,-265.39003114373713]},{p:.3969573420983656,via:!0,position:[-1.2689633657960597,2.1919861927187823,-282.1000650036149]},{p:.4004636135135678,via:!0,position:[.18160585261075518,2.2102005896808716,-287.500814984944]},{p:.4026503757049833,via:!0,position:[1.5708105713742229,2.2215603932726404,-290.69987176359905]},{p:.40473023885712633,via:!0,position:[3.3978589639568786,2.232364877179877,-293.4685475232118]},{p:.4067651896553897,via:!0,position:[5.741430584325973,2.242936050157869,-295.71382033537145]},{p:.4083310090107434,via:!0,position:[7.882877200817198,2.2510701766791863,-296.99867706004744]},{p:.41056551649643497,via:!0,position:[11.247527508295448,2.262678007773688,-298.173388491157]},{p:.41590655622940603,via:!0,position:[19.550883596455524,2.2904236687241872,-300.07549924356175]},{p:.418129131796362,via:!0,position:[22.849153066435473,2.3019695158252573,-301.3743289249731]},{p:.419702239145262,via:!0,position:[24.89354013617511,2.310141502053309,-302.82874396670877]},{p:.42129435415904803,via:!0,position:[26.425380028747107,2.3184122293976523,-304.85392217649786]},{p:.42351110723839835,via:!0,position:[28.08318442818883,2.3299278298098614,-307.97665733716684]},{p:.4250718045455243,via:!0,position:[29.814356679148094,2.3380353482884377,-309.76522033680425]},{p:.4271871721904973,via:!0,position:[32.728902227116585,2.3490242711194664,-311.46462623456915]},{p:.4304305404104525,via:!0,position:[37.41051847607994,2.365872937197156,-313.6648302221443]},{p:.43199614704494416,via:!0,position:[39.445538623176695,2.3740059586750344,-315.11177493361345]},{p:.43357517749194374,via:!0,position:[41.0163363803888,2.3822087142438635,-317.0802586652185]},{p:.43582848383143563,via:!0,position:[42.49802817252617,2.3939142017217434,-320.3544013514948]},{p:.437,position:[43.118,2.4,-322.117],target:[4.4699,2.4,-414.3467],fov:46,shift:0},{p:.47,position:[44.8,1.8,-327.159],target:[6.1519,1.8,-419.3887],fov:46,shift:.13},{p:.4982529614722888,via:!0,position:[23.153767167430303,1.9712300695290232,-350.02137061001355]},{p:.5069019466412555,via:!0,position:[16.942526442792516,2.023648161462155,-357.39115972804257]},{p:.5136720796983063,via:!0,position:[12.551246616049848,2.0646792708988264,-363.52585730603806]},{p:.5203289395610596,via:!0,position:[8.800510041063323,2.105023876127634,-369.92594644299004]},{p:.5277544062161761,via:!0,position:[5.308898506617085,2.150026704340461,-377.427869544167]},{p:.536,position:[2,2.2,-386],target:[-44.9472,2.2,-474.2948],fov:27,shift:0},{p:.553,position:[1.5,1.8,-398],target:[-52.9639,1.8,-481.8671],fov:27,shift:0},{p:.57,position:[1,1.6,-410],target:[-56.3576,1.6,-491.9152],fov:27,shift:.12},{p:.600802551855289,via:!0,position:[2.1856061243457305,1.6616051037105781,-442.4692012674401]},{p:.6292614729329736,via:!0,position:[2.0538841840241204,1.7185229458659472,-472.48766719410725]},{p:.6357120051985177,via:!0,position:[2.5503077967570125,1.7314240103970353,-479.2736196139536]},{p:.6410879654908841,via:!0,position:[3.5368541842452927,1.7421759309817682,-484.85775970285306]},{p:.6463580698632453,via:!0,position:[5.195534933833532,1.7527161397264905,-490.1634926232335]},{p:.6507363943617761,via:!0,position:[7.148662291135863,1.7614727887235522,-494.3484649348851]},{p:.6560659757946418,via:!0,position:[10.167651087941016,1.7721319515892835,-499.0907398131013]},{p:.6624720765889501,via:!0,position:[14.472575931245862,1.7849441531779002,-504.2991593709286]},{p:.67,position:[20,1.8,-510],target:[34,1.8,-554],fov:53,shift:.14},{p:.6908,position:[4.811,1.867,-541.183],target:[1.3211,1.867,-441.2439],fov:18,shift:0},{p:.7129,position:[-12.034,2.722,-589.273],target:[-10.2888,2.722,-489.2882],fov:20,shift:0},{p:.735,position:[-20.597,5.35,-650.696],target:[-13.6214,5.35,-550.9396],fov:18,shift:0},{p:.7571,position:[-15.427,9.685,-701.986],target:[-1.5097,9.685,-602.9592],fov:18,shift:0},{p:.7792,position:[-7.803,14.118,-728.098],target:[9.5618,14.118,-629.6172],fov:20,shift:0},{p:.8,position:[-6,16,-735],target:[2.0816,16,-635.3271],fov:16,shift:-.2},{p:.9,position:[-4.545,6,-717.059],target:[8.4053,6,-617.9011],fov:22,shift:0},{p:.9419352009111587,via:!0,position:[-3.8606676647917437,4.1548511599090165,-711.1521435241377]},{p:.961638550686952,via:!0,position:[-3.0585175379855016,3.28790376977411,-708.4758573774282]},{p:.9807301460512148,via:!0,position:[-1.7217429145951368,2.4478735737465525,-706.1217569906904]},{p:1,position:[0,1.6,-704],target:[12.9503,1.6,-604.8421],fov:27,shift:.08}],phone:[{p:0,position:[0,1.5,0],target:[0,1.5,-14],fov:62,shift:-.03},{p:.017,position:[0,3.6,-31],target:[1.7452406437283512,-.3999999999999999,-130.98476951563913],fov:58,shift:0},{p:.0235,position:[0,4.5,-44.5],target:[8.715574274765817,.5,-144.11946980917457],fov:58,shift:0,line:!0},{p:.031,position:[-1.7,5,-50.8],target:[17.380899537654482,1,-148.96271834476642],fov:58,shift:0},{p:.04,position:[-6.5,5.5,-57],target:[19.358181264727303,-8.3212009266275,-152.60506715978133],fov:56,shift:0},{p:.04507932959663219,via:!0,position:[-3.490151537005849,5.106351956261006,-69.79551881582094]},{p:.04875747031847051,via:!0,position:[-1.957034176279141,4.821296050318535,-79.1898690896533]},{p:.05251146231199441,via:!0,position:[-1.108110284064057,4.530361670820433,-88.86762917874357]},{p:.05788986777789537,via:!0,position:[-.7945544316911534,4.113535247213108,-102.78282405653204]},{p:.08,position:[-1.2,2.4,-160],target:[.5014,2.4,-259.9855],fov:64,shift:.07},{p:.17,position:[0,3,-163],target:[2.8817,6.4899,-262.8975],fov:76,shift:0},{p:.23,position:[-2,1.8,-181],target:[8.3117,1.8,-280.4669],fov:56,shift:.07},{p:.2518895363398086,via:!0,position:[-3.8684302263632704,3.455062503741623,-176.0603063463216]},{p:.26578804297478276,via:!0,position:[-5.534625950727127,4.505925200532355,-173.1502889232682]},{p:.27596340072528824,via:!0,position:[-7.184476688114695,5.2752815182535,-171.33233056335064]},{p:.2898975009147674,via:!0,position:[-9.955400182974692,6.328835435018998,-169.42863432977546]},{p:.312,position:[-14.8,8,-167.2],target:[-39,6,-268],fov:78,shift:0},{p:.327,position:[-18.3,8.6,-181.7],target:[-32.874282132632466,9.12310608133453,-280.630868086488],fov:77,shift:0},{p:.341,position:[-21.8,9.2,-195.4],target:[-64.22489890861002,6.1875300057144,-285.9044362289924],fov:75,shift:0},{p:.36,position:[-35,1.8,-244.9],target:[-42,1.8,-272],fov:58,shift:.08},{p:.3665407014958667,via:!0,position:[-24.666244153791798,1.8339776701083985,-245.29676531526735]},{p:.37019499604189104,via:!0,position:[-18.952118576988767,1.852961018399434,-246.15171615576284]},{p:.3730153095068496,via:!0,position:[-14.703326682473607,1.8676119974381797,-247.50511879658225]},{p:.3751491999685389,via:!0,position:[-11.753500458329892,1.8786971426937087,-249.14261511693297]},{p:.37723885882900055,via:!0,position:[-9.298989201859287,1.8895525133974056,-251.35423048525536]},{p:.3793647507823599,via:!0,position:[-7.348156244775224,1.9005961079603115,-254.0913724874146]},{p:.38216498027946977,via:!0,position:[-5.515507881353016,1.9151427546985442,-258.12165105914283]},{p:.3857744645636113,via:!0,position:[-4.019423962262113,1.9338933224083705,-263.62894043771973]},{p:.3979228723064704,via:!0,position:[-1.1393708414714894,1.9970019340595866,-282.6193905790387]},{p:.4008935146059142,via:!0,position:[.058965739079034456,2.0124338421086456,-287.1607699775901]},{p:.4031216704246475,via:!0,position:[1.4025701863718094,2.0240086775306367,-290.41737767598727]},{p:.40523237805651036,via:!0,position:[3.181621437409432,2.0349733925013527,-293.2408258388276]},{p:.40728695397373665,via:!0,position:[5.475790700142185,2.0456465141492814,-295.5406525213688]},{p:.4088603471000579,via:!0,position:[7.579950567492219,2.053819984935366,-296.86766522313144]},{p:.4110982281008767,via:!0,position:[10.897210823497199,2.0654453407837754,-298.0985695368477]},{p:.41704309521330674,via:!0,position:[20.034727988313254,2.0963277673418537,-300.30147158834154]},{p:.4192492637999748,via:!0,position:[23.241112195010754,2.1077883833764925,-301.67483930352057]},{p:.42081526470619346,via:!0,position:[25.201324845063894,2.115923453019187,-303.18745440300836]},{p:.42241365078459325,via:!0,position:[26.641774570781344,2.1242267573225626,-305.2639229248029]},{p:.42407573141050214,via:!0,position:[27.832396959658023,2.1328609423922193,-307.6066096875432]},{p:.42563273299073434,via:!0,position:[29.503958112898513,2.140949262289529,-309.41383528236906]},{p:.42774540809345174,via:!0,position:[32.38164997746283,2.151924197888061,-311.10987311079805]},{p:.4310131276559824,via:!0,position:[37.07313579985468,2.168899364446662,-313.2738832682296]},{p:.4325971837244424,via:!0,position:[39.13061774985862,2.177128227139961,-314.70195274371]},{p:.43419947426809535,via:!0,position:[40.71472395245874,2.185451814379716,-316.6789364211145]},{p:.4364566060624946,via:!0,position:[42.37564087737878,2.1971771743506214,-319.8375771439466]},{p:.437,position:[42.971,2.2,-320.457],target:[34.2565,2.2,-420.0766],fov:58,shift:0},{p:.47,position:[45.317,1.6,-325.227],target:[19.4361,1.6,-421.8199],fov:58,shift:.07},{p:.5024666944290802,via:!0,position:[20.651385926658694,1.895151767537093,-352.8646051067657]},{p:.5108411204766996,via:!0,position:[14.769531233411893,1.971282913424542,-360.39465716901674]},{p:.5174090430922562,via:!0,position:[10.678627680942531,2.030991300838693,-366.67334131081697]},{p:.5238935338705827,via:!0,position:[7.218738651316959,2.089941217005297,-373.21313261849656]},{p:.5319633420330562,via:!0,position:[3.62945398071711,2.16330310939142,-381.6921568078836]},{p:.536,position:[2,2.2,-386],target:[-43.399,2.2,-475.1007],fov:44,shift:0},{p:.553,position:[1.5,1.8,-398],target:[-51.4919,1.8,-482.8048],fov:44,shift:0},{p:.57,position:[1,1.6,-410],target:[-54.9193,1.6,-492.9038],fov:44,shift:.07},{p:.6037433553456865,via:!0,position:[2.197545308891633,1.6,-442.356076886867]},{p:.6338900300469831,via:!0,position:[2.060677978922114,1.6,-471.2828108719637]},{p:.641973016017344,via:!0,position:[2.61032173857129,1.6,-479.01929040142625]},{p:.6488361975543633,via:!0,position:[3.794264982741192,1.6,-485.4975158031451]},{p:.6546124827178388,via:!0,position:[5.428450285263647,1.6,-490.7937261592943]},{p:.6613233722302712,via:!0,position:[8.007928260438476,1.6,-496.6939021486668]},{p:.67,position:[12,1.6,-504],target:[52.6737,1.6,-595.3545],fov:70,shift:.08},{p:.6908,position:[11.863,1.705,-538.014],target:[8.3731,1.705,-438.0749],fov:32,shift:0},{p:.6930899453804098,via:!0,position:[7.99230666138686,1.8448835413372506,-542.0466226069661]},{p:.6945710335183392,via:!0,position:[5.867844991119796,1.935357251120264,-544.971835663294]},{p:.6960368173514574,via:!0,position:[4.2906885838525755,2.024896082555089,-548.1833881229591]},{p:.6982752301905422,via:!0,position:[2.6509374460778443,2.161631708472033,-553.3954047835596]},{p:.7036533508779711,via:!0,position:[-.3225053386041081,2.490159442771994,-566.1819969268926]},{p:.706334725394121,via:!0,position:[-2.462398822246337,2.653953813668026,-572.3674230052959]},{p:.7090191880138424,via:!0,position:[-5.345329307327724,2.817936824374994,-578.2518160854243]},{p:.7129,position:[-10.388,3.055,-586.271],target:[-8.6428,3.055,-486.2862],fov:32,shift:0},{p:.735,position:[-25.364,7.2,-649.992],target:[-18.3884,7.2,-550.2356],fov:21,shift:0},{p:.7571,position:[-20.856,14.038,-706.301],target:[-6.9387,14.038,-607.2742],fov:21,shift:0},{p:.7792,position:[-10.479,21.032,-736.805],target:[6.8858,21.032,-638.3242],fov:25,shift:0},{p:.8,position:[-6.8,24,-745],target:[1.2688,24,-645.3261],fov:34,shift:-.3},{p:.9,position:[-4.545,6,-717.059],target:[-1.1832,6,-617.1155],fov:36,shift:0},{p:.9419352009111587,via:!0,position:[-3.8606676647917437,4.112915958997858,-711.1521435241377]},{p:.961638550686952,via:!0,position:[-3.0585175379855016,3.226265219087158,-708.4758573774282]},{p:.9807301460512148,via:!0,position:[-1.7217429145951368,2.367143427695338,-706.1217569906904]},{p:1,position:[0,1.5,-704],target:[3.3618,1.5,-604.0565],fov:40,shift:.06}]};var zp={slots:{arrival:[0,1,2,3,4,5,6,7],threshold:[8,9,10,11,12,13,14,15],flood:[16,17,18,19,20,21,22],quiet:[23,24,25],artemis:[26,27,28],latebris:[29,30,31],zoomcheck:[32,33],investmcp:[34],sentence:[35,36,37,38]},offset:2.5,en:[[.106,2.731],[.106,5.856],[.106,4.044],[.106,5.169],[.106,5.138],[.075,5.669],[.106,3.356],[.044,4.7],[.106,3.575],[.075,6.231],[.075,5.044],[.106,5.013],[.075,4.981],[.075,6.481],[.075,6.638],[.044,2.575],[.075,6.013],[.106,4.919],[.106,4.7],[.044,3.981],[.044,5.356],[.075,4.606],[.106,3.544],[.075,5.044],[.075,6.638],[.106,7.981],[.106,3.075],[.075,4.231],[.013,4.138],[.075,2.731],[.044,2.575],[.106,1.825],[.075,4.513],[.106,5.669],[.106,3.231],[.013,2.388],[.044,3.575],[.013,1.544],[.044,2.606],null],ko:[[.013,1.45],[.013,2.95],[.013,4.419],[.013,2.95],[.013,2.888],[.013,4.419],[.013,1.45],[.013,2.919],[.013,4.388],[.013,4.419],[.013,5.919],[.013,2.919],[.013,2.919],[.013,2.919],[.013,4.419],[.013,2.919],[.013,2.919],[.013,2.919],[.013,2.919],[.013,2.919],[.013,2.919],[.013,2.919],[.013,4.419],[.013,5.919],[.013,2.919],[.013,2.919],[.013,2.95],[.013,5.919],[.013,4.388],[.013,2.919],[.013,5.919],[.013,4.419],[.013,2.95],[.013,2.919],[.013,2.919],[.013,1.231],[.013,1.231],[.013,.606],[.013,1.231],null]};var Cn=[{id:"threshold",p:0},{id:"direction",p:.08},{id:"quiet",p:.23},{id:"artemis",p:.36},{id:"latebris",p:.47},{id:"zoomcheck",p:.57},{id:"investmcp",p:.67},{id:"sofar",p:.8},{id:"sentence",p:1}],cs=["artemis","latebris","zoomcheck","investmcp"];var Gp={from:.12,peak:.17,to:.2},Rt={live:1.3,crossfade:.6,arrival:[1.9,8.4],handoff:.18,name:[8.6,9.6],prompt:8.6,pulse:6,gatherMin:.25,gatherRise:.6,launch:2.4,nameToHud:[.15,1.5],hurry:3,returnHold:1.2},Ai={wheelEvent:120,wheelWindow:[.1,260],cut:1.2,still:.8},Gi={chain:.55,settle:.02,quiet:.25,wheel:[60,480],touch:[.06,.5],throw:.1,turn:20,curve:{comet:{a:2.5,peak:.375,span:.85},camera:{hold:.45,peak:.49,fall:[.72,.1]}},into:{artemis:8,latebris:4.4,zoomcheck:4.2,investmcp:4.5,sofar:4.5},launch:{D:5.5,comet:{beta:[5,7.5],from:0,to:2.4},camera:{knots:[[.55,0],[2.75,1],[3.96,.1],[5.5,0]]}},flood:{D:5,comet:{knots:[[0,0],[1.35,1],[1.5,1],[2.05,.7],[2.95,.7],[3.35,.76],[4.3,0]]},camera:{knots:[[.45,0],[1.75,1],[1.9,1],[2.45,.7],[3.5,.7],[3.9,.76],[5,0]]}},sentence:{D:8.6,comet:{knots:[[0,0],[2.4,1],[5.4,.9],[6,.85],[7,.8],[8.6,0]]},camera:{knots:[[.6,0],[3.2,.35],[5.6,.45],[7,1],[8.6,0]]}}},rr={follow:6,reach:48,long:.45,still:10,gather:5},hs={aim:9,shot:.18,lean:4,drift:.15,safe:[.1,.12,.9,.86],follow:.3,roles:{phone:[.315,.351]}},_t={fade:.9,out:.45,near:.3,sentence:{still:1.2,write:3.2,links:2.6},word:.07,guard:{mean:.04,peak:.15},veil:{under:.008,most:.9},clear:10,dark:.04,cell:4,piers:{near:24,fore:.25,pad:8},stone:.6,balance:{desktop:{lines:3,last:.85,period:[.62,.72]},phone:{lines:4,last:.7,period:[.72,.8]}}},sr=i=>440*2**((i-69)/12),Ht={notes:{artemis:[sr(49),sr(56)],latebris:[sr(65)],zoomcheck:[sr(63)],investmcp:[sr(72)]},comet:sr(61),gather:sr(37),predelay:.1,reverb:8,tail:{hz:4500,s:2.5},near:40,send:.9,hold:-14,partials:[[2,-4],[3,-8]],bed:-30,flood:6,tick:-18,note:-12,impact:-8,master:.32};var et=(i,e=0,t=1)=>Math.min(t,Math.max(e,i));var yn=(i,e,t)=>{let n=et((t-i)/(e-i));return n*n*(3-2*n)},ds=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;var nc=new URLSearchParams(location.search),Pn=matchMedia("(prefers-reduced-motion: reduce)").matches||nc.get("motion")==="reduce",S4=matchMedia("(pointer: coarse)").matches,In={manualMode:!1,t:0,dt:0,last:performance.now(),pending:0,manual(){this.manualMode=!0,this.pending=0},step(i){this.pending+=i},tick(i){return this.manualMode?(this.dt=this.pending,this.pending=0):this.dt=Math.min(.1,Math.max(0,(i-this.last)/1e3)),this.last=i,this.t+=this.dt,this.dt}};function ar(i,e,t,n,s){let r=i-t,a=Math.exp(-n*s),o=e+n*r;return[t+(r+o*s)*a,(e-n*o*s)*a]}var ti=Cn.map(i=>i.p),Id=ti.length-1,or=(i,e=0,t=1)=>Math.min(t,Math.max(e,i));function Vp(i){let e=i.beta?i.to:i.knots[i.knots.length-1][0],t=Vb(i),n=4096,s=new Float64Array(n+1),r=new Float64Array(n+1);for(let l=0;l<=n;l++)r[l]=t(e*l/n);for(let l=1;l<=n;l++)s[l]=s[l-1]+(r[l-1]+r[l])/2*e/n;let a=s[n];for(let l=0;l<=n;l++)s[l]/=a,r[l]/=a;let o=(l,c)=>{let h=c/e*n,u=Math.min(n-1,Math.floor(h));return l[u]+(l[u+1]-l[u])*(h-u)};return{T:e,peak:Math.max(...r),F:l=>l<=0?0:l>=e?1:o(s,l),f:l=>l<=0||l>=e?0:o(r,l)}}function Vb(i){if(i.beta){let[t,n]=i.beta,s=i.to-i.from;return r=>{let a=(r-i.from)/s;return a<=0||a>=1?0:a**t*(1-a)**n}}let e=i.knots;return t=>{if(t<=e[0][0]||t>=e[e.length-1][0])return 0;let n=0;for(;t>e[n+1][0];)n++;let[s,r]=e[n],[a,o]=e[n+1],l=(t-s)/(a-s);return r+(o-r)*l*l*(3-2*l)}}function Hb(i,e){let t=e.comet.span*i,n=e.comet.a,s=n*(t-e.comet.peak*i)/(e.comet.peak*i),r=e.camera;return{D:i,comet:{beta:[n,s],from:0,to:t},camera:{knots:[[r.hold,0],[r.peak*i,1],[r.fall[0]*i,r.fall[1]],[i,0]]}}}function Hp(i,e,t,n=!1){if(n)return i.launch;let s=Cn[Math.max(e,t)].id;if(t>e&&s==="quiet")return i.flood;if(t>e&&s==="sentence")return i.sentence;let r=i.into[s]||(s==="quiet"?i.flood.D:s==="sentence"?i.sentence.D:i.launch.D);return Hb(r,i.curve)}var ic=(i,e)=>Math.hypot(i[0]-e[0],i[1]-e[1],i[2]-e[2]),Wb=(i,e)=>2*Math.asin(Math.min(1,ic(i,e)/2)),sc=(i,e)=>[Math.sin(i)*Math.cos(e),Math.sin(e),-Math.cos(i)*Math.cos(e)];function Wp(i,e=600,t=.25){let n=Xp(jp(e),(r,a)=>ic(i(r),i(a)),t),s=[0];for(let r=1;r<n.length;r++)s.push(s[r-1]+Math.max(1e-6,ic(i(n[r-1]),i(n[r]))));return Kp(n,s)}function qp(i,e,t=600,n=.25){let s=(l,c)=>Math.hypot(ic(l.position,c.position),e*Wb(sc(l.yaw,l.pitch),sc(c.yaw,c.pitch))),r=Xp(jp(t),(l,c)=>s(i(l),i(c)),n),a=[0],o=i(r[0]);for(let l=1;l<r.length;l++){let c=i(r[l]);a.push(a[l-1]+Math.max(1e-6,s(o,c))),o=c}return Kp(r,a)}function Xp(i,e,t){let n=[i[0]],s=(r,a,o)=>{let l=(r+a)/2,c=e(r,l),h=e(l,a);o<30&&(c+h>t||Math.abs(c-h)>.001*(c+h)+1e-6)?(s(r,l,o+1),s(l,a,o+1)):n.push(a)};for(let r=1;r<i.length;r++)s(i[r-1],i[r],0);return n}function jp(i){let e=[];for(let t=0;t<Id;t++)for(let n=0;n<i;n++)e.push(ti[t]+(ti[t+1]-ti[t])*n/i);return e.push(ti[Id]),e}function Kp(i,e){let t=(n,s,r)=>{if(r<=n[0])return s[0];if(r>=n[n.length-1])return s[s.length-1];let a=0,o=n.length-1;for(;o-a>1;){let l=a+o>>1;n[l]<=r?a=l:o=l}return s[a]+(s[o]-s[a])*(r-n[a])/(n[o]-n[a])};return{at:n=>t(i,e,n),inv:n=>t(e,i,n)}}function Yp(i){let e=(-.596+Math.sqrt(.355216+1.616*or(i)))/.808;return or(.5-Math.sin(Math.asin(or(1-2*e,-1,1))/3))}function Jp(i,e){let t=new Map,n=(l,c,h)=>{let u=`${l}>${c}${h?"L":""}`;if(!t.has(u)){let d=i(l,c,h);t.set(u,{D:d.D,cp:Vp(d.comet),kp:Vp(d.camera)})}return t.get(u)},s={t:0,p0:0,k0:0,list:[]},r=(l,c,h,u)=>{let d=h==="comet"?l.s.cp:l.s.kp,p=h==="comet"?l.pa:l.ka,g=c.at(ti[l.j])-c.at(p);return[g*d.F(u),g*d.f(u)]},a=(l,c)=>{let h=e()[l],u=h.at(c),d=0;for(let f of s.list){let[m,y]=r(f,h,l,s.t-f.t0);u+=m,d+=y}let p=h.inv(u),g=.001,v=(h.inv(u+g)-h.inv(u-g))/(2*g);return[p,d*v]},o=l=>{let c=0;for(let h=1;h<=Id;h++)Math.abs(ti[h]-l)<Math.abs(ti[c]-l)&&(c=h);return c};return s.dest=()=>s.list.length?s.list[s.list.length-1].j:null,s.base=()=>s.dest()??o(s.p0),s.start=(l,c=!1)=>{let h=s.dest(),u=h??o(s.p0);s.list.push({i:u,j:l,t0:s.t,s:n(u,l,c),pa:h!==null?ti[h]:s.p0,ka:h!==null?ti[h]:s.k0})},s.last=()=>s.list[s.list.length-1]||null,s.free=l=>{let c=s.last(),h=e().camera.back;return!c||s.t-c.t0>=(h&&h.includes(ti[c.j])?Math.max(c.s.cp.T,c.s.kp.T):l*c.s.D)},s.place=l=>{s.list=[],s.p0=s.k0=l},s.update=l=>{s.t+=l;let[c,h]=a("comet",s.p0),[u,d]=a("camera",s.k0);for(;s.list.length&&s.t-s.list[0].t0>=Math.max(s.list[0].s.cp.T,s.list[0].s.kp.T);){let p=s.list.shift(),g=e(),v=(f,m,y)=>m===y?ti[p.j]:g[f].inv(g[f].at(m)+g[f].at(ti[p.j])-g[f].at(y));s.p0=v("comet",s.p0,p.pa),s.k0=v("camera",s.k0,p.ka)}return s.list.length||(s.p0=or(s.p0),s.k0=or(s.k0)),{p:or(c),v:h,k:or(u),vk:d}},s.sway=()=>1-s.list.reduce((l,c)=>l*(1-Math.sin(Math.PI*c.s.kp.F(s.t-c.t0))**2),1),s.share=()=>s.list.length?s.list[0].s.kp.F(s.t-s.list[0].t0):1,s.left=()=>{let l=e().camera,c=0;for(let h of s.list){if(s.t-h.t0<h.s.cp.T)return 1/0;c+=Math.abs(l.at(ti[h.j])-l.at(h.ka))*(1-h.s.kp.F(s.t-h.t0))}return c},s}var qb=Cn.length,mi=qb-1,Vi=Cn.map(i=>i.p),Cs=Vi.slice(1).map((i,e)=>i-Vi[e]),Ps=Vi.map((i,e)=>e===0?Cs[0]:e===mi?Cs[mi-1]:(Cs[e-1]+Cs[e])/2);for(let i=0;i<mi;i++){let e=Ps[i]/Cs[i],t=Ps[i+1]/Cs[i],n=e*e+t*t;if(n>9){let s=3/Math.sqrt(n);Ps[i]=s*e*Cs[i],Ps[i+1]=s*t*Cs[i]}}function Za(i){i=et(i,0,mi);let e=Math.min(mi-1,Math.floor(i)),t=i-e,n=t*t,s=n*t;return(2*s-3*n+1)*Vi[e]+(s-2*n+t)*Ps[e]+(-2*s+3*n)*Vi[e+1]+(s-n)*Ps[e+1]}function Zp(i){i=et(i,0,mi);let e=Math.min(mi-1,Math.floor(i)),t=i-e,n=t*t;return(6*n-6*t)*Vi[e]+(3*n-4*t+1)*Ps[e]+(-6*n+6*t)*Vi[e+1]+(3*n-2*t)*Ps[e+1]}function rc(i){if(i=et(i),Vi.includes(i))return Vi.indexOf(i);let e=0;for(;e<mi-1&&i>Vi[e+1];)e++;let t=e,n=e+1;for(let s=0;s<40;s++){let r=(t+n)/2;Za(r)<i?t=r:n=r}return(t+n)/2}function $p(){let i=jb();return Kb(i),i}var Xb={D:Ai.still,comet:{knots:[[0,1],[Ai.still,1]]},camera:{knots:[[0,1],[Ai.still,1]]}};function jb(){let i=Gi.chain,e={pos:0,vel:0,c:0,vc:0,target:0,from:0,cut:null,drag:null,enabled:!0,onInput:null,onKey:null,ways:null,quiet:1e9},t=0,n=0,s=null,r=null,a=null,o=Jp((h,u,d)=>Pn?Xb:Hp(Gi,h,u,d),()=>e.ways()),l=h=>{let u=o.last();if(u&&Math.sign(u.j-u.i)!==h){s=null;let p=u.j+h;p>=0&&p<=mi&&o.start(p);return}if(s!==null)return;let d=o.base()+h;d<0||d>mi||(o.free(i)?o.start(d):s=d)};e.input=(h,u)=>{if(e.onInput&&e.onInput(h,u)||!e.enabled||!h)return;let[d,p]=u==="wheel"?Gi.wheel:Gi.touch,g=Math.sign(h);(!r||e.quiet>Gi.quiet||g!==r.dir)&&(r={dir:g,sum:0,n:0}),e.quiet=0,r.sum+=Math.abs(h);let v=r.sum<d?0:1+Math.floor((r.sum-d)/p);for(;r.n<v;)r.n++,l(g)},e.release=()=>{},e.go=h=>{if(!e.enabled)return;h=et(Math.round(h),0,mi);let u=s??o.base();if(Math.abs(h-u)>1){e.cut=h;return}h!==u&&l(Math.sign(h-u))},e.place=h=>{t=Za(h),n=0,o.place(t),s=null,r=null,a=null,e.cut=null,c(0,0)},e.launch=()=>{e.enabled=!0,o.place(0),o.start(1,!0),a=o.last(),r={dir:1,sum:1/0,n:1/0}},e.launchK=()=>a?Yp(a.s.cp.F(o.t-a.t0)):1;let c=(h,u)=>{e.pos=rc(t),e.vel=n/Math.max(1e-4,Zp(e.pos)),e.c=rc(h),e.vc=u/Math.max(1e-4,Zp(e.c)),e.target=e.from=s??o.dest()??Math.round(e.pos)};return e.update=h=>{if(h<=0)return e.pos;e.quiet+=h,s!==null&&o.free(i)&&(o.start(s),s=null);let u=o.update(h);return t=u.p,n=u.v,a&&!o.list.includes(a)&&(a=null),c(u.k,u.vk),e.pos},e.p=()=>t,e.v=()=>n,e.at=()=>!o.list.length&&s===null&&Math.abs(e.pos-Math.round(e.pos))<1e-4?Math.round(e.pos):-1,e.settling=()=>e.at()>=0?e.at():s===null&&o.list.length&&o.left()<=Gi.settle?o.dest():-1,e.sway=()=>o.sway(),e.share=()=>o.share(),e.moves=o,e}function Kb(i){let e=[];addEventListener("wheel",r=>{if(r.ctrlKey||r.target.closest&&r.target.closest("[data-scroll]"))return;r.preventDefault();let a=r.deltaMode===1?33:r.deltaMode===2?innerHeight:1,o=et((Math.abs(r.deltaY)>=Math.abs(r.deltaX)?r.deltaY:0)*a,-Ai.wheelEvent,Ai.wheelEvent);for(;e.length&&In.t-e[0][0]>Ai.wheelWindow[0];)e.shift();let l=e.reduce((h,u)=>h+u[1],0),c=Ai.wheelWindow[1];o=et(l+o,-c,c)-l,e.push([In.t,o]),i.input(o,"wheel")},{passive:!1});let t=0,n=0;addEventListener("pointerdown",r=>{!r.isPrimary||r.pointerType==="mouse"||r.target.closest&&r.target.closest("[data-scroll]")||i.claim&&i.claim(r)||(i.drag={id:r.pointerId,y:r.clientY,y0:r.clientY},t=0,n=In.t)}),addEventListener("pointermove",r=>{if(!i.drag||r.pointerId!==i.drag.id)return;let a=(i.drag.y-r.clientY)/innerHeight,o=Math.max(1/240,In.t-n);t+=(a/o-t)*(1-Math.exp(-o/.06)),n=In.t,i.drag.y=r.clientY,i.input(a,"touch")});let s=r=>{if(!i.drag||r.pointerId!==i.drag.id)return;let a=Math.abs(r.clientY-i.drag.y0)>10;i.drag=null,r.type==="pointerup"&&a&&In.t-n<.1&&i.input(t*Gi.throw,"touch"),i.release()};addEventListener("pointerup",s),addEventListener("pointercancel",s),addEventListener("keydown",r=>{if(r.altKey||r.ctrlKey||r.metaKey)return;let a=r.target;if(a&&(a.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)))return;let o=a&&/^(A|BUTTON)$/.test(a.tagName),l=null;if(r.key==="ArrowDown"||r.key==="PageDown"||r.key===" "&&!r.shiftKey&&!o?l=i.from+1:r.key==="ArrowUp"||r.key==="PageUp"||r.key===" "&&r.shiftKey&&!o?l=i.from-1:r.key==="Home"?l=0:r.key==="End"&&(l=mi),i.onKey&&i.onKey(r,l)){r.preventDefault();return}l!==null&&(r.preventDefault(),i.go(l))})}function Qp(){let i=!1;try{i=sessionStorage.getItem("v5.seen")==="1"}catch{}let e={ot:Math.min(Rt.live,performance.now()/1e3),ready:!1,returning:i,hurry:!1,phase:"arrival",k:0,gather:0,pressed:!1,heldT:0,released:!1,lt:-1,silent:!1,crossfade:0,name:0,prompt:0,pulse:0,onPress:null,onLaunch:null,owns:()=>!1},t=Rt.arrival[0],n=Rt.arrival[1];e.start=()=>{e.ready=!0,Pn&&(e.ot=Math.max(e.ot,n))},e.skip=()=>{e.ready=!0,e.ot=Math.max(e.ot,n+1.5)},e.done=()=>{if(e.skip(),e.lt>=0){e.lt=Math.max(e.lt,Rt.launch);return}e.lt=Rt.launch,e.silent=!0,e.pressed=e.released=!1;try{sessionStorage.setItem("v5.seen","1")}catch{}};let s=()=>e.lt>=0,r=()=>e.ready&&!s()&&e.ot>=n;e.launch=c=>{if(!s()){e.lt=0,e.silent=!c,e.pressed=!1;try{sessionStorage.setItem("v5.seen","1")}catch{}e.onLaunch&&e.onLaunch(c)}},e.update=c=>{if(!e.ready)e.ot=Math.min(Rt.live,e.ot+c);else if(!s()){let u=1;e.ot<n&&(u=(i?(n-Rt.live)/Rt.returnHold:1)*(e.hurry?Rt.hurry:1)),e.ot+=c*u}s()?(e.lt+=c,e.phase=e.lt<Rt.launch?"launch":"done",e.k=et(e.lt/Rt.launch),e.gather=Math.max(0,e.gather-c/.5)):e.ot<n?(e.phase="arrival",e.k=et((e.ot-t)/(n-t))):e.pressed||e.released?(e.heldT+=c,e.gather=yn(0,Rt.gatherRise,e.heldT),e.phase="gather",e.k=e.gather,e.released&&e.heldT>=Rt.gatherMin&&e.launch(!0)):(e.phase="hold",e.k=e.ot-n,e.gather=Math.max(0,e.gather-c/.4)),e.crossfade=et((e.ot-Rt.live)/Rt.crossfade),e.name=i||Pn?e.ot>=n?1:0:et((e.ot-Rt.name[0])/(Rt.name[1]-Rt.name[0]));let h=i||Pn?n:Rt.prompt;return e.prompt=s()?0:et((e.ot-h)/.8),e.pulse=s()?0:et((e.ot-h-Rt.pulse)/1.6),e},e.input=(c,h)=>s()?!1:e.ready?e.ot<n?(e.hurry=!0,!0):(c>0&&e.launch(!1),!0):!0,e.key=c=>s()||!e.ready||!/^(Enter| |ArrowDown|PageDown)$/.test(c.key)?!1:e.ot<n?(e.hurry=!0,!0):(e.onPress&&e.onPress(),e.launch(!0),!0);let a=c=>!(c.target.closest&&c.target.closest("a,button,input,[data-scroll]")),o=null;addEventListener("pointerdown",c=>{s()||!c.isPrimary||c.pointerType==="mouse"&&c.button!==0||!a(c)||(o={id:c.pointerId,x:c.clientX,y:c.clientY},e.ready&&(e.ot<n&&(e.hurry=!0),e.pressed=!0,e.released=!1,e.heldT=0,e.onPress&&e.onPress()))}),addEventListener("pointermove",c=>{!o||c.pointerId!==o.id||c.pointerType==="mouse"||e.owns(c.pointerId)||Math.hypot(c.clientX-o.x,c.clientY-o.y)>12&&(e.pressed=!1,e.heldT=0,o=null)});let l=c=>{if(!(!o||c.pointerId!==o.id)&&(o=null,!s())){if(c.type==="pointercancel"){e.pressed=!1;return}e.pressed&&r()?(e.pressed=!1,e.released=!0,e.onPress&&e.onPress()):e.pressed=!1}};return addEventListener("pointerup",l),addEventListener("pointercancel",l),e}var Yb=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),$a=(i,e)=>Math.hypot(i[0]-e[0],i[1]-e[1],i[2]-e[2]);function Jb(i){let e=i.map(t=>({p:t.p,position:t.position,line:!!t.line}));for(let t=!0;t;){t=!1;for(let n=0;n<e.length-1;n++){let s=$a(e[n].position,e[n+1].position),r=n>0?$a(e[n-1].position,e[n].position):1/0,a=n<e.length-2?$a(e[n+1].position,e[n+2].position):1/0,o=Math.min(r,a);if(!(s>3*o)||o<.001)continue;let l=r<=a?2*r/s:1-2*a/s,c=e[n],h=e[n+1];e.splice(n+1,0,{p:c.p+(h.p-c.p)*l,position:c.position.map((u,d)=>u+(h.position[d]-u)*l),line:h.line}),t=!0;break}}return e}function Zb(i,e=[]){let t=Jb(i),n=t.map(T=>T.position),s=n.length;if(s<2)return()=>n[0].slice();let r=[0];for(let T=1;T<s;T++)r.push(r[T-1]+Math.max(1e-4,Math.sqrt($a(n[T-1],n[T]))));let a=T=>t[T+1].line,o=n.map(()=>[0,0,0]),l=(T,L)=>T.map((k,P)=>k-L[P]),c=(T,L)=>T.map(k=>k*L),h=(T,L)=>T.reduce((k,P,N)=>k+P*L[N],0),u=T=>c(l(n[T+1],n[T]),1/(r[T+1]-r[T])),d=(T,L)=>{let k=L-T+1,P=[],N=[],W=[],H=[];for(let se=0;se<k;se++){let Z=T+se;if(se===0)if(T>0&&a(T-1)){let re=r[T+1]-r[T];P.push(0),N.push(2*re),W.push(re),H.push(c(l(u(T),u(T-1)),6))}else P.push(0),N.push(1),W.push(0),H.push([0,0,0]);else if(se===k-1)if(L<s-1&&a(L)){let re=r[L]-r[L-1];P.push(re),N.push(2*re),W.push(0),H.push(c(l(u(L),u(L-1)),6))}else P.push(0),N.push(1),W.push(0),H.push([0,0,0]);else{let re=r[Z]-r[Z-1],oe=r[Z+1]-r[Z];P.push(re),N.push(2*(re+oe)),W.push(oe),H.push(c(l(u(Z),u(Z-1)),6))}}for(let se=1;se<k;se++){let Z=P[se]/N[se-1];N[se]-=Z*W[se-1],H[se]=l(H[se],c(H[se-1],Z))}o[L]=c(H[k-1],1/N[k-1]);for(let se=k-2;se>=0;se--)o[T+se]=c(l(H[se],c(o[T+se+1],W[se])),1/N[se])},p=new Set(e),g=T=>T>0&&T<s-1&&p.has(t[T].p)&&h(l(n[T],n[T-1]),l(n[T+1],n[T]))<0;for(let T=0;T<s-1;){if(a(T)){T++;continue}let L=T;for(;L<s-1&&!a(L)&&!(L>T&&g(L));)L++;d(T,L),T=L}let v=(T,L)=>{let k=r[T+1]-r[T],P=r[T+1]-L,N=L-r[T];return a(T)?n[T].map((W,H)=>(W*P+n[T+1][H]*N)/k):n[T].map((W,H)=>(o[T][H]*P*P*P+o[T+1][H]*N*N*N)/(6*k)+(W/k-o[T][H]*k/6)*P+(n[T+1][H]/k-o[T+1][H]*k/6)*N)},f=(T,L)=>{let k=r[T+1]-r[T],P=r[T+1]-L,N=L-r[T];return a(T)?$a(n[T+1],n[T])/k:Math.hypot(...n[T].map((W,H)=>(o[T+1][H]*N*N-o[T][H]*P*P)/(2*k)+(n[T+1][H]-W)/k-(o[T+1][H]-o[T][H])*k/6))},m=32,y=[r[0]],_=[0],x=[1/Math.max(1e-9,f(0,r[0]))];for(let T=0;T<s-1;T++)for(let L=1;L<=m;L++){let k=y[y.length-1],P=r[T]+(r[T+1]-r[T])*L/m;_.push(_[_.length-1]+(P-k)/6*(f(T,k)+4*f(T,(k+P)/2)+f(T,P))),y.push(P),x.push(1/Math.max(1e-9,f(T,P)))}let M=T=>{let L=0,k=_.length-1;if(T<=0)return y[0];if(T>=_[k])return y[k];for(;k-L>1;){let se=L+k>>1;_[se]<=T?L=se:k=se}let P=_[k]-_[L];if(P<=0)return y[k];let N=(T-_[L])/P,W=N*N,H=W*N;return(2*H-3*W+1)*y[L]+(H-2*W+N)*P*x[L]+(-2*H+3*W)*y[k]+(H-W)*P*x[k]},w=t.map(T=>T.p),b=w.map((T,L)=>_[L*m]),S=[w[0],...e.filter(T=>T>w[0]&&T<w[s-1]),w[s-1]],F=[];for(let T=0;T<S.length-1;T++){let L=w.map((k,P)=>P).filter(k=>w[k]>=S[T]-1e-9&&w[k]<=S[T+1]+1e-9);F.push({lo:S[T],hi:S[T+1],f:$b(L.map(k=>w[k]),L.map(k=>b[k]))})}let I=T=>{let L=Yb(T,w[0],w[s-1]),k=F.find(W=>L<=W.hi)||F[F.length-1],P=M(k.f(L)),N=0;for(;N<s-2&&P>r[N+1];)N++;return v(N,P)};return I.back=t.filter((T,L)=>g(L)).map(T=>T.p),I}function $b(i,e){let t=i.length,n=[],s=[];for(let r=0;r<t-1;r++)n.push(i[r+1]>i[r]?(e[r+1]-e[r])/(i[r+1]-i[r]):0);for(let r=0;r<t;r++)s.push(r===0?n[0]:r===t-1?n[t-2]:n[r-1]*n[r]<=0?0:(n[r-1]+n[r])/2);for(let r=0;r<t-1;r++){if(n[r]===0){s[r]=s[r+1]=0;continue}let a=s[r]/n[r],o=s[r+1]/n[r],l=a*a+o*o;if(l>9){let c=3/Math.sqrt(l);s[r]=c*a*n[r],s[r+1]=c*o*n[r]}}return r=>{let a=0;for(;a<t-2&&r>i[a+1];)a++;let o=i[a+1]-i[a];if(o<=0)return e[a+1];let l=(r-i[a])/o,c=l*l,h=c*l;return(2*h-3*c+1)*e[a]+(h-2*c+l)*o*s[a]+(-2*h+3*c)*e[a+1]+(h-c)*o*s[a+1]}}var e0=Zb;var Ld=Math.PI/180,Qb=Cn.find(i=>i.id==="artemis").p;function ac(i,e){let t=i.length,n=[],s=new Array(t);for(let r=0;r<t-1;r++)n.push((e[r+1]-e[r])/(i[r+1]-i[r]));s[0]=n[0],s[t-1]=n[t-2];for(let r=1;r<t-1;r++)s[r]=n[r-1]*n[r]<=0?0:(n[r-1]+n[r])/2;for(let r=0;r<t-1;r++){if(n[r]===0){s[r]=s[r+1]=0;continue}let a=s[r]/n[r],o=s[r+1]/n[r],l=a*a+o*o;if(l>9){let c=3/Math.sqrt(l);s[r]=c*a*n[r],s[r+1]=c*o*n[r]}}return r=>{if(r<=i[0])return e[0];if(r>=i[t-1])return e[t-1];let a=0;for(;r>i[a+1];)a++;let o=i[a+1]-i[a],l=(r-i[a])/o,c=l*l,h=c*l;return(2*h-3*c+1)*e[a]+(h-2*c+l)*o*s[a]+(-2*h+3*c)*e[a+1]+(h-c)*o*s[a+1]}}var Fd=i=>{let e=i.target[0]-i.position[0],t=i.target[1]-i.position[1],n=i.target[2]-i.position[2];return[Math.atan2(e,-n),Math.atan2(t,Math.hypot(e,n))]},lc=(i,e)=>{for(;i-e>Math.PI;)i-=2*Math.PI;for(;i-e<-Math.PI;)i+=2*Math.PI;return i};function ex(i,e,t,n,s,r=1024){let a=[],o=[0];for(let g=0;g<=r;g++)a.push(i+(e-i)*g/r);let l=t(i);for(let g=1;g<=r;g++){let v=t(a[g]);o.push(o[g-1]+Math.hypot(v[0]-l[0],v[1]-l[1],v[2]-l[2])),l=v}let c=o[r],h=s*c,u=g=>{let v=new Float64Array(r+1),f=0,m=0,y=(x,M)=>{for(;x<r-1&&o[x+1]<=M;)x++;return x},_=(x,M)=>o[x+1]>o[x]?g[x]+(g[x+1]-g[x])*(M-o[x])/(o[x+1]-o[x]):g[x+1];for(let x=0;x<=r;x++){let M=Math.max(0,o[x]-h/2),w=Math.min(c,o[x]+h/2);f=y(f,M),m=y(m,w),v[x]=w>M?(_(m,w)-_(f,M))/(w-M):0}return v},d=g=>{let v=[0];for(let f=1;f<=r;f++)v.push(v[f-1]+(g[f-1]+g[f])/2*(o[f]-o[f-1]));return v},p=n.map(g=>{let v=a.map(g);if(!(h>0))return v;let f=d(u(d(u(v)))),m=v[r]-v[0]-f[r],y=[0];for(let _=1;_<=r;_++)y.push(y[_-1]+Math.abs(f[_]-f[_-1]));return f.map((_,x)=>v[0]+_+(y[r]>0?m*y[x]/y[r]:m*x/r))});return g=>{let v=Math.min(r,Math.max(0,(g-i)/(e-i)*r)),f=Math.min(r-1,Math.floor(v)),m=v-f,y=m*m,_=y*m;return p.map(x=>{let M=(x[Math.min(r,f+1)]-x[Math.max(0,f-1)])/(f>0?2:1),w=(x[Math.min(r,f+2)]-x[f])/(f+2<=r?2:1);return(2*_-3*y+1)*x[f]+(_-2*y+m)*M+(-2*_+3*y)*x[f+1]+(_-y)*w})}}function tx(i,e,t){let n=i.map(p=>p.p),s=[],r=[];for(let p of i){let[g,v]=Fd(p);s.push(s.length?lc(g,s[s.length-1]):g),r.push(v)}let a=ac(n,s),o=ac(n,r),l=ac(n,i.map(p=>p.fov)),c=e0(e,t),h=ac(n,i.map(p=>p.shift||0)),u=t.slice(1).map((p,g)=>ex(t[g],p,c,[a,o,l],hs.shot)),d=p=>{let g=0;for(;g<u.length-1&&p>t[g+1];)g++;let[v,f,m]=u[g](p);return{position:c(p),yaw:v,pitch:f,fov:m,shift:h(p)}};return d.back=c.back,d}var oc=i=>Math.max(0,i),Dd=i=>i<=0?0:i>=1?1:i*i*i*(i*(6*i-15)+10);function t0(i,e){let t={},n=a=>t[a]||(t[a]=tx(i.rails[a],e[a],i.stops.map(o=>o.p))),s={uc:0,vc:0,lean:0,la:0,lv:0,lo:null,lov:[0,0],drift:0,camera:null,pc:0,off:[0,0,0],fixed:!0,restT:-1,fade:1,frozen:[0,0,0]};s.snap=a=>{s.uc=a,s.vc=0,s.la=s.lv=0,s.lo=null},s.rail=n,s.update=(a,{u:o,cam:l,camVel:c=0,sway:h=0,share:u=1,rest:d=!1,aspect:p,flood:g,head:v,locked:f,still:m=!1,arrival:y=1,t:_,w:x,h:M})=>{s.uc=l,s.vc=c,s.pc=Za(s.uc);let w=n(p)(s.pc),b=w.yaw,S=w.pitch,F=w.fov+4*g,I=1,T=b;if(y<1){let Ue=i.openingCameras[p],Et=Fd(Ue)[1];I=yn(0,Rt.handoff,y),T=Fd(Ue)[0],w.position=Ue.position.map((st,rt)=>st+(w.position[rt]-st)*I),F=Ue.fov+(F-Ue.fov)*I,S=Et+(S-Et)*I}if(y<1){let Ue=lc(Math.atan2(v[0]-w.position[0],-(v[2]-w.position[2])),b)-b,Et=Math.atan(Math.tan(F*Ld/2)*(x/M)*(1-2*hs.follow)),st=Math.abs(Ue)-Et,rt=3*Ld,bt=(st+rt)/(2*rt),en=b+Math.sign(Ue)*(st<=-rt?0:st>=rt?st:2*rt*bt*bt*bt*(1-bt/2));b=lc(T,en)+(en-lc(T,en))*I}let L=w.position.slice(),k=v[0]-L[0],P=v[1]-L[1],N=v[2]-L[2],W=Math.atan2(k,-N),H=Math.atan2(P,Math.hypot(k,N)),se=W-b;for(;se>Math.PI;)se-=2*Math.PI;for(;se<-Math.PI;)se+=2*Math.PI;let Z=Math.tan(F*Ld/2),re=Z*(x/M),oe=.5+Math.tan(et(se,-1.5,1.5))/re/2,ve=.5-Math.tan(et(H-S,-1.5,1.5))/Z/2,[ue,ae,be,Ae]=hs.safe,Ie=hs.roles[p],Te=Za(o),Ge=Ie&&Te<=Qb?1-Dd((Te-Ie[0])/(Ie[1]-Ie[0])):1;{let Ue=(oc(ue-oe)+oc(oe-be)+oc(ae-ve)+oc(ve-Ae))/.5,Et=f?0:Dd(Ue)*(1-Dd((Math.abs(se)-.9)/.6));if(f)s.la=s.lv=0;else{let st=Math.max(1,Math.ceil(a*240));for(let rt=0;rt<st;rt++)[s.la,s.lv]=ar(s.la,s.lv,Et,hs.lean,a/st)}s.lean=.6*h*s.la*Ge}let De=[se*s.lean*Ge,(H-S)*s.lean*Ge];if(!s.lo||!(a>0))s.lo=De,s.lov=[0,0];else{let Ue=Math.max(1,Math.ceil(a*240)),Et=a/Ue;for(let st=0;st<Ue;st++)for(let rt=0;rt<2;rt++)[s.lo[rt],s.lov[rt]]=ar(s.lo[rt],s.lov[rt],De[rt],hs.aim,Et)}b+=s.lo[0],S+=s.lo[1];let Fe=Ue=>[Ue*Math.sin(.2*_),Ue*.3*Math.sin(.15*_+1.3),Ue*.5*Math.sin(.17*_+2.1)],tt=d&&!f&&!m;tt?(s.restT<0&&(s.restT=0),s.restT+=a,s.fade=1,s.off=Fe(hs.drift/.2*yn(0,2.4,s.restT)),s.frozen=s.off):(s.restT=-1,s.fade=Math.min(s.fade,1-u),s.off=s.frozen.map(Ue=>Ue*s.fade)),s.drift=tt?1:0,s.fixed=f||m,L[0]+=s.off[0],L[1]+=s.off[1],L[2]+=s.off[2];let ft=sc(b,S);return s.camera={position:L,target:[L[0]+ft[0]*20,L[1]+ft[1]*20,L[2]+ft[2]*20],fov:F,roll:0,shift:w.shift*I},s.camera};let r=()=>{let a=s.camera,o=a.position,l=s.fixed?[0,0,0]:[1,.3,.5].map(g=>g*hs.drift/.2),c=g=>{let v=Math.hypot(...g)||1;return g.map(f=>f/v)},h=c(a.target.map((g,v)=>g-o[v])),u=c([-h[2],0,h[0]]),d=[u[1]*h[2]-u[2]*h[1],u[2]*h[0]-u[0]*h[2],u[0]*h[1]-u[1]*h[0]];return{a:l,F:h,R:u,U:d,span:g=>g.reduce(([v,f],m,y)=>{let _=m*(-l[y]-s.off[y]),x=m*(l[y]-s.off[y]);return[v+Math.min(_,x),f+Math.max(_,x)]},[0,0])}};return s.reach=()=>{let{R:a,span:o}=r();return o(a)},s.carry=(a,o,l)=>{let c=s.camera,h=c.position,{R:u,U:d,F:p,span:g}=r(),v=l/2/Math.tan(c.fov*Math.PI/360),f=a.map((P,N)=>P-h[N]),m=P=>f[0]*P[0]+f[1]*P[1]+f[2]*P[2],y=m(u),_=m(d),x=m(p),[M,w]=g(u),[b,S]=g(d),[F,I]=g(p);if(x<.5)return null;let T=v*y/x,L=-v*_/x,k={left:0,right:0,up:0,down:0};for(let P of[M,w])for(let N of[b,S])for(let W of[F,I]){let H=v/Math.max(.5,x-W),se=(y-P)*H-T,Z=-(_-N)*H-L;k.left=Math.max(k.left,-se),k.right=Math.max(k.right,se),k.up=Math.max(k.up,-Z),k.down=Math.max(k.down,Z)}return k},s.sweep=(a,o)=>{let l=s.camera,c=l.position,{a:h,F:u,R:d,U:p,span:g}=r(),[v,f]=g(d),[m,y]=g(p),[_,x]=g(u),M=o/2/Math.tan(l.fov*Math.PI/360);return w=>{let b=u[1]+(o/2-w)/M*p[1];if(b>-.001||!(h[0]>0))return null;let S=Math.max(1,c[1]/-b),F=M/S;return{left:F*f,right:-F*v,up:-F*m,down:F*y,along:[_/S,x/S]}}},s}var Tn=(i,e=document)=>e.querySelector(i),Is=(i,e=document)=>[...e.querySelectorAll(i)],Nd=Object.fromEntries(Cn.map((i,e)=>[i.id,e]));function n0(i,e,t){let n=Is(".beat").map(B=>({el:B,id:B.dataset.beat,i:Nd[B.dataset.beat],op:0,shown:!1,placed:!1,reading:null})),s=Object.fromEntries(n.map(B=>[B.id,B])),r=Tn(".b-threshold .name span"),a=Tn(".b-threshold .role"),o=Tn(".b-threshold .said"),l=Tn(".b-threshold .prompt"),c=Tn(".hud .who"),h={held:[],placed:{},hover:null,active:null,sentence:{k:0,pathPx:[]},sT:0,phase:"none",layoutKey:"",fit:null},u=[],d=null,p=[],g=1,v=[],f=0,m=0;for(let B of n){let j=Tn(".line",B.el)||Tn(".say[data-k=title]",B.el)||Tn(".sentence",B.el);B.text=B.id==="threshold"?o.textContent:j?j.textContent:"",B.beat=B.id==="direction"?"threshold":B.id}for(let B of n.filter(j=>cs.includes(j.id))){let j=z=>{z==="title"||B.el.dataset.k===z?(delete B.el.dataset.k,z="title"):B.el.dataset.k=z;for(let E of Is(".says .say",B.el))E.classList.toggle("on",E.dataset.k===z);for(let E of Is(".wwh button",B.el))E.setAttribute("aria-pressed",String(E.dataset.k===B.el.dataset.k))};B.fold=()=>j("title");for(let z of Is(".wwh button",B.el))z.addEventListener("click",()=>j(z.dataset.k));let G=["title","what","why","how"];for(let z of[Tn(".lead",B.el),Tn(".says",B.el)])z.addEventListener("click",()=>{document.documentElement.classList.contains("touch")&&j(G[(G.indexOf(B.el.dataset.k||"title")+1)%4])});let C=Tn(".bloom",B.el);C.addEventListener("pointerenter",()=>{h.hover=B.id}),C.addEventListener("pointerleave",()=>{h.hover===B.id&&(h.hover=null)}),B.bloom=C}let y=Is(".tag"),_=new Map,x=null,M=null,w=Tn("#sofar .more-gh"),b={to:null,o:0},S=null,F=null,I=0,T=[r.parentElement,a,o,l],L=B=>{if(B===l){let G=B.firstElementChild.getBoundingClientRect(),C=B.getBoundingClientRect();return{left:G.left,width:G.width,top:C.top,height:C.height}}if(B===r.parentElement)return r.getBoundingClientRect();let j=document.createRange();return j.selectNodeContents(B),j.getBoundingClientRect()};function k(B,{l:j,aspect:G,W:C,H:z}){for(let J of T)J.style.transform="";let E=T.map(L).map(J=>({x:J.left,y:J.top,w:J.width,h:J.height})).filter(J=>J.w>0),U=be(B),O=_t.cell,q=Ue(C,G==="phone"),Q=[{x0:j.x-40,x1:j.x+40,y0:j.y-40,y1:j.y+40}],ee=Math.max(...E.map(J=>J.w)),he=(Math.min(...E.map(J=>J.x))+Math.max(...E.map(J=>J.x+J.w)))/2,pe={dx:E.map(()=>0),dy:0,worst:1/0,cost:1/0},ie=2*O,ce=[];for(let J=0;Math.abs(J)<=.12*z;J=J>0?-J:ie-J)ce.push(J);if(G==="phone"){let J=Math.min(...E.map(Oe=>Oe.y)),ge=Math.max(...E.map(Oe=>Oe.y+Oe.h))-J;for(let Oe=.09*z;Oe===.09*z||Oe+ge<=.3*z;Oe+=ie)ce.push(Oe-J)}for(let J of ce)if(!E.some(ge=>ge.y+J<40||ge.y+ge.h+J>z-40))for(let ge of["center","right","left"]){let Oe=ge==="center"?-C/2:ge==="right"?q+ee:q,xe=ge==="center"?C/2:ge==="right"?C-q:C-q-ee;for(let Ce=Oe;Ce<=xe;Ce+=ie){let Se=E.map(it=>ge==="center"?Ce:ge==="right"?Ce-it.w-it.x:Ce-it.x);if(E.some((it,fe)=>it.x+Se[fe]<q-.5||it.x+it.w+Se[fe]>C-q+.5))continue;let Ze=Math.min(...E.map((it,fe)=>it.x+Se[fe])),nt=Math.max(...E.map((it,fe)=>it.x+it.w+Se[fe])),Re=Math.abs((Ze+nt)/2-he)+1.5*Math.abs(J),Mt=it=>it<pe.worst||it===pe.worst&&Re<pe.cost,Ct=_t.dark;for(let it=0;it<E.length&&Mt(Ct);it++){let fe=E[it],Ye=fe.x+Se[it],ze=fe.y+J;Ct=Math.max(Ct,De(Q,Ye,ze,fe.w,fe.h)?1/0:U(Ye,ze,fe.w,fe.h))}Mt(Ct)&&(pe={dx:Se,dy:J,worst:Ct,cost:Re})}}let le=0;for(let J of T)L(J).width&&(J.style.transform=`translate(${pe.dx[le].toFixed(1)}px,${pe.dy.toFixed(1)}px)`,le++);return{W:C,H:z}}let P=24,N=20,W=8,H=document.createElement("canvas");H.width=P*W,H.height=N*W;let se=H.getContext("2d",{willReadFrequently:!0});se.imageSmoothingQuality="high";let Z=new Float32Array(256).map((B,j)=>(j/255)**2.2);function re(B){let j=new Float32Array(P*N),G=new Float32Array(P*N);se.clearRect(0,0,H.width,H.height),B&&B.width&&B.height&&se.drawImage(B,0,0,H.width,H.height);let C=se.getImageData(0,0,H.width,H.height).data;for(let z=0;z<H.height;z++)for(let E=0;E<H.width;E++){let U=(z*H.width+E)*4,O=(z/W|0)*P+(E/W|0),q=.2126*Z[C[U]]+.7152*Z[C[U+1]]+.0722*Z[C[U+2]];j[O]+=q/(W*W),q>G[O]&&(G[O]=q)}return{mean:j,peak:G}}let oe=(B,j,G,C,z)=>{let E=Math.round(j),U=B.length?Math.round(G):0,O=Math.ceil(j/C),q=Math.ceil(G/C),Q=new Float32Array(O*q);for(let ee=0;ee<U;ee++){let he=(ee/C|0)*O;for(let pe=0,ie=ee*E*4;pe<E;pe++,ie+=4){let ce=.2126*z[B[ie]]+.7152*z[B[ie+1]]+.0722*z[B[ie+2]],le=he+(pe/C|0);ce>Q[le]&&(Q[le]=ce)}}return{peak:Q,gw:O,gh:q}},ve=document.createElement("canvas"),ue=ve.getContext("2d",{willReadFrequently:!0}),ae=(()=>{let B=new Map,j=null,G=0;if(typeof OffscreenCanvas=="function"&&typeof createImageBitmap=="function")try{let C=`const lin=new Float32Array(256).map((_,i)=>(i/255)**2.2),pool=${oe};let cv,cx;onmessage=({data:{id,bmp,W,H,c}})=>{const w=Math.round(W),h=Math.round(H);cv=cv||new OffscreenCanvas(w,h);cx=cx||cv.getContext('2d',{willReadFrequently:true});cv.width=w;cv.height=h;cx.drawImage(bmp,0,0,w,h);bmp.close();const r=pool(cx.getImageData(0,0,w,h).data,W,H,c,lin);postMessage({id,...r},[r.peak.buffer])}`;j=new Worker(URL.createObjectURL(new Blob([C],{type:"text/javascript"}))),j.onmessage=({data:z})=>{let E=B.get(z.id);B.delete(z.id),E&&E(z)},j.onerror=()=>{j=null;for(let z of B.values())z(null);B.clear()}}catch{j=null}return(C,z,E)=>{if(!C||!C.width||!C.height)return Promise.resolve(oe([],z,E,_t.cell,Z));if(!j)return ve.width=Math.round(z),ve.height=Math.round(E),ue.drawImage(C,0,0,ve.width,ve.height),Promise.resolve(oe(ue.getImageData(0,0,ve.width,ve.height).data,z,E,_t.cell,Z));let U=++G,O=j;return new Promise(q=>{B.set(U,q),createImageBitmap(C).then(Q=>{j===O?O.postMessage({id:U,bmp:Q,W:z,H:E,c:_t.cell},[Q]):Q.close()},()=>{B.delete(U),q(null)})})}})();function be({peak:B,gw:j,gh:G}){let C=_t.cell,z=[B];for(let E=1,U=2;U<=G;E++,U*=2){let O=z[E-1],q=new Float32Array((G-U+1)*j),Q=U/2*j;for(let ee=0;ee<q.length;ee++)q[ee]=O[ee]>O[ee+Q]?O[ee]:O[ee+Q];z.push(q)}return(E,U,O,q)=>{let Q=et(Math.floor(U/C)-1,0,G-1),ee=et(Math.floor((U+q)/C)+1,0,G-1),he=31-Math.clz32(ee-Q+1),pe=z[he],ie=Q*j,ce=(ee-(1<<he)+1)*j,le=0;for(let J=Math.max(0,Math.floor(E/C)-1),ge=Math.min(j-1,Math.floor((E+O)/C)+1);J<=ge;J++)le=Math.max(le,pe[ie+J],pe[ce+J]);return le}}let Ae=(B,j)=>{let G=j.project(B);return G.visible&&G.w>8?G:null},Ie=Ee.grid.thickness,Te=[-2.75,12.35];function Ge(B,j,G){let C=[],z=[],E=[];if(!h.field||!B)return{carved:C,letters:z,columns:E};let U=B.camera,O=U.matrixWorldInverse.elements,q=U.projectionMatrix.elements,Q=_t.piers.pad,ee=(ce,le,J)=>-(O[2]*ce+O[6]*le+O[10]*J+O[14]),he=(ce,le,J)=>(1+(q[0]*(O[0]*ce+O[4]*le+O[8]*J+O[12])-q[8]*ee(ce,le,J))/ee(ce,le,J))*j/2,pe=(ce,le,J)=>(1-(q[5]*(O[1]*ce+O[5]*le+O[9]*J+O[13])-q[9]*ee(ce,le,J))/ee(ce,le,J))*G/2,ie=ce=>{let[le,J,,,,ge]=h.field[ce],Oe=U.position.y,xe=ee(le,Oe,J);if(xe<.3)return null;let Ce=he(le,Oe,J),Se=q[0]*Math.hypot(ge,Ie)/2/xe*j/2;return Ce+Se<0||Ce-Se>j?null:{x0:Ce-Se-Q,x1:Ce+Se+Q,half:Se,depth:xe,x:le,z:J}};for(let ce=0;ce<h.field.length;ce++){let le=ie(ce);le&&E.push({x0:le.x0,x1:le.x1,y0:-1/0,y1:1/0,depth:le.depth})}for(let ce of Ee.wordAnchors){let le=ie(ce.pier);if(!le||2*le.half<_t.piers.near)continue;let J=ce.position[1]-(ce.beat==="sentence"?e.offset:0),ge=e[t]&&e[t][e.slots[ce.beat][ce.slot]];for(let Oe of[1,-1]){if(ee(le.x,Oe*ce.position[1],le.z)<=.3)continue;let xe=(Ce,Se)=>{let Ze=Ce.map(nt=>pe(le.x,Oe*Math.max(0,Se+nt),le.z));return{x0:le.x0,x1:le.x1,y0:Math.min(...Ze)-Q,y1:Math.max(...Ze)+Q,depth:le.depth}};C.push(xe(Te,ce.position[1])),ge&&z.push(xe(ge,J))}}return{carved:C,letters:z,columns:E}}let De=(B,j,G,C,z)=>B.some(E=>j<E.x1&&j+C>E.x0&&G<E.y1&&G+z>E.y0),Fe=(B,j)=>{let G=B.camera.matrixWorldInverse.elements;return-(G[2]*j[0]+G[6]*j[1]+G[10]*j[2]+G[14])},tt=(B,j,G,C=1/0)=>{let z=B?B.camera.projectionMatrix.elements[0]*j/2:0;return E=>{let U=z*(1/E-1/C),O=-G[1]*U,q=-G[0]*U;return[Math.min(O,q),Math.max(O,q)]}},ft=(B,j,G,C)=>{let z=tt(B,j,G,C);return E=>{let[U,O]=z(E.depth);return{x0:E.x0+U,x1:E.x1+O,y0:E.y0,y1:E.y1}}},Ue=(B,j)=>j?B*.07:Math.max(24,B*.05);function Et(B,j=B){let G=j.getBoundingClientRect(),C=[],z=document.createTreeWalker(B,NodeFilter.SHOW_TEXT),E=document.createRange(),U=new Set,O=q=>{q.width>1&&q.height>1&&C.push({x:q.left-G.left,y:q.top-G.top,w:q.width,h:q.height})};for(let q=z.nextNode();q;q=z.nextNode()){if(!q.textContent.trim()||q.parentElement.closest(".say:not(.on), .bloom"))continue;let Q=q.parentElement.closest("a, button");if(Q){U.has(Q)||(U.add(Q),O(Q.getBoundingClientRect()));continue}E.selectNodeContents(q);for(let ee of E.getClientRects())O(ee)}return{w:G.width,h:G.height,lines:C}}function st(B,{view:j,W:G,H:C,sweep:z,reach:E},U,O=null){let q=be(B),{peak:Q,gw:ee,gh:he}=B,pe=_t.cell,ie=E?E():[0,0],ce=tt(j,G,ie),le=E?U.columns.map(xe=>{let[Ce,Se]=ce(xe.depth);return{q:xe,lo:Ce,hi:Se,a:xe.x0+Ce,b:xe.x1+Se}}).sort((xe,Ce)=>xe.a-Ce.a):[],J=xe=>{if(xe.whole)return xe.whole;let Ce=Math.max(0,Math.floor(xe.q.x0/pe)-1),Se=Math.min(ee-1,Math.floor((xe.q.x0+(xe.q.x1-xe.q.x0))/pe)+1),Ze=new Float32Array(he);for(let nt=0;nt<he;nt++)for(let Re=Ce;Re<=Se;Re++)Q[nt*ee+Re]>Ze[nt]&&(Ze[nt]=Q[nt*ee+Re]);xe.whole=[Ze];for(let nt=2;nt<=he;nt*=2){let Re=xe.whole[xe.whole.length-1],Mt=new Float32Array(he-nt+1),Ct=nt/2;for(let it=0;it<Mt.length;it++)Mt[it]=Re[it]>Re[it+Ct]?Re[it]:Re[it+Ct];xe.whole.push(Mt)}return xe.whole},ge=le.reduce((xe,Ce)=>Math.max(xe,Ce.b-Ce.a),0),Oe=xe=>{let Ce=0,Se=le.length;for(;Ce<Se;){let Ze=Ce+Se>>1;le[Ze].a<xe?Ce=Ze+1:Se=Ze}return Ce};return(xe,Ce,Se,Ze)=>{let nt=z&&z(et(Ce+Ze,0,C-1)),Re;if(!nt)Re=q(xe,Ce,Se,Ze);else{let Ye=Math.max(Math.abs(nt.along[0]),Math.abs(nt.along[1])),ze=Math.max(nt.left,nt.right)+Ye*Math.max(Math.abs(xe-G/2),Math.abs(xe+Se-G/2)),kt=Math.max(nt.up,nt.down)+Ye*Math.abs(Ce+Ze-C/2);Re=q(xe-ze,Ce-kt,Se+2*ze,Ze+2*kt)}O&&(Re=Math.max(Re,q(xe-O.right,Ce-O.down,Se+O.left+O.right,Ze+O.up+O.down)));let Mt=et(Math.floor(Ce/pe)-1,0,he-1),Ct=et(Math.floor((Ce+Ze)/pe)+1,0,he-1),it=31-Math.clz32(Ct-Mt+1),fe=Ct-(1<<it)+1;for(let Ye=Oe(xe-ge);Ye<le.length&&le[Ye].a<xe+Se;Ye++){let{q:ze,lo:kt,hi:St,b:tn}=le[Ye];if(!(tn<=xe))if(xe-St<=ze.x0&&xe+Se-kt>=ze.x1){let Lt=J(le[Ye])[it];Re=Math.max(Re,Lt[Mt],Lt[fe])}else{let Lt=Math.max(ze.x0,xe-St),dt=Math.min(ze.x1,xe+Se-kt);dt>Lt&&(Re=Math.max(Re,q(Lt,Ce,dt-Lt,Ze)))}}return Re}}function rt(B,j){let{scene:G,view:C,canvas:z,aspect:E,W:U,H:O,reach:q,carry:Q}=j,ee=B.el,he=E==="phone",pe=cs.includes(B.id),ie=Ue(U,he),ce=_t.cell,le=2*ce,J=G.cometScreen(),ge=Q&&Q()||{left:0,right:0,up:0,down:0},Oe=J.r+2*ce,xe=pe?Ae(B.id,G):null,Ce=xe&&Q?Q(Ee.anchors[B.id].position):null,Se=Ge(C,U,O),Ze=q?q():[0,0],nt=Se.letters.map(ft(C,U,Ze)),Re=B.reading={};ee.classList.add("on"),ee.style.opacity="0",ae(z,U,O).then(Ct=>{B.reading===Re&&(B.reading=null,Ct&&Mt(Ct))});function Mt(Ct){let it=ee.style.width,fe=st(Ct,j,Se,Ce),Ye=nt.concat(J.visible===!1?[]:[{x0:J.x-ge.left-Oe,x1:J.x+ge.right+Oe,y0:J.y-ge.up-Oe,y1:J.y+ge.down+Oe}]),ze=[],kt=pe?Is(".says .say",ee):[],St=dt=>{ee.style.width=dt;let xt=Et(ee),Je=kt.find(at=>at.classList.contains("on"));xt.folds=[],xt.grow=0;for(let at of kt){for(let pt of kt)pt.classList.toggle("on",pt===at);xt.folds.push(...Et(at,ee).lines),xt.grow=Math.max(xt.grow,ee.getBoundingClientRect().height-xt.h)}for(let at of kt)at.classList.toggle("on",at===Je);return xt};if(he&&(pe||ee.classList.contains("b-line"))){let dt=[];if(pe)dt.push([ie,0,St(`${Math.round(U-2*ie)}px`)]);else{let xt=parseFloat(getComputedStyle(ee).lineHeight);for(let Je=0;Je<=4;Je++){let at=`${Math.round(U*(.86-.05*Je))}px`,pt=St(at);if(!(Je&&pt.h>5.5*xt))for(let A of Je?["left","right"]:["left"])dt.push([A==="left"?ie:U-ie-pt.w,.04*U*Je,pt])}}for(let[xt,Je,at]of dt)for(let pt=.09*O;pt===.09*O||pt+at.h<=.3*O+.5;pt+=le)ze.push({x:xt,y:pt,box:at,width:`${Math.round(at.w)}px`,pref:Je+.5*(pt-.09*O)})}else if(xe){let dt=St(""),{peak:xt,gw:Je,gh:at}=Ct,pt=new Float32Array(Je);for(let _e=et(Math.floor(xe.y/ce),0,at-1);_e<=et(Math.floor((xe.y+xe.h)/ce),0,at-1);_e++)for(let Ne=0;Ne<Je;Ne++)pt[Ne]=Math.max(pt[Ne],xt[_e*Je+Ne]);let A=et(Math.floor(xe.x/ce),0,Je-1),V=et(Math.floor((xe.x+xe.w)/ce),0,Je-1),te=new Set([xe.x,xe.x+xe.w]);for(let _e=A+1;_e<=V;_e++)pt[_e]>=_t.dark!=pt[_e-1]>=_t.dark&&te.add(_e*ce);let Y=xe.y+xe.h/2,$=Math.max(O*.08,xe.y-dt.h/2),we=Math.min(O-40-dt.grow-dt.h,xe.y+xe.h-dt.h/2),Be=new Map,ye=[];for(let _e of te)for(let Ne of["right","left"])for(let $e=0;$e<=.03*U+.5;$e+=ce)for(let ot=$;ot<=Math.max($,we)+.5;ot+=le){let ke=Ne==="right"?_e+$e:_e-$e-dt.w;if(ke<ie-.5||ke+dt.w>U-ie+.5)continue;let vt=$e+.25*Math.abs(ot+dt.h/2-Y),Kt=`${ke},${ot}`,yt=Be.get(Kt);yt!==void 0&&ye[yt].pref<=vt||(yt!==void 0&&(ye[yt]=null),Be.set(Kt,ye.length),ye.push({x:ke,y:ot,box:dt,width:"",pref:vt}))}for(let _e of ye)_e&&ze.push(_e)}if(!ze.length){let dt=St(""),xt=Math.max(24,U*.075),Je=U-xt-dt.w-30,at=B.id==="direction"?J.x>=U/2:!0,pt=[.64*O,Math.min(.86*O,O-40-dt.grow)-dt.h];for(let A=xt;A<=Math.max(xt,Je)+.5;A+=U*.025){let V=A+dt.w/2<U/2===at?0:.2*U,te=.15*U*Math.min(A-xt,Je-A)/Math.max(1,Je-xt);for(let Y=.1*O;Y<=Math.max(pt[0],O*.9-dt.grow-dt.h)+.5;Y+=le)ze.push({x:A,y:Y,box:dt,width:"",pref:V+te+.4*Math.max(0,Y-pt[0])+3*Math.max(0,pt[0]-Y,Y-pt[1])})}}let tn=(dt,xt)=>{let Je=0,at=_t.dark,pt=_t.dark;for(let te of dt.box.lines)if(De(Ye,dt.x+te.x,dt.y+te.y,te.w,te.h)){Je=1;break}if(xt&&Je>xt.hit)return null;let A=xt&&Je===xt.hit;for(let te of dt.box.lines)if(at=Math.max(at,fe(dt.x+te.x,dt.y+te.y,te.w,te.h)),A&&at>xt.worst)return null;let V=A&&at===xt.worst;for(let te of dt.box.folds)if(pt=Math.max(pt,fe(dt.x+te.x,dt.y+te.y,te.w,te.h)),V&&pt>xt.fold)return null;return V&&pt===xt.fold&&dt.pref>=xt.pref?null:{hit:Je,worst:at,fold:pt}},Lt=null;for(let dt of ze){let xt=tn(dt,Lt);xt&&(Lt={...dt,...xt})}ee.style.width=it,Lt&&(en(B,Lt),h.placed[B.id]={worst:+Lt.worst.toFixed(4),hit:Lt.hit,x:Math.round(Lt.x),y:Math.round(Lt.y),veil:+bt(Lt.worst).toFixed(3),...pe&&{fold:+Lt.fold.toFixed(4),foldVeil:+bt(Lt.fold).toFixed(3)}})}}let bt=B=>Math.min(_t.veil.most,(1-Math.min(1,_t.veil.under/B)**(1/2.2))*yn(_t.dark,2*_t.dark,B));function en(B,j){let G=B.el,C=bt(j.worst),z=Tn(".says",G);if(G.style.width=j.width,G.style.left=`${Math.round(j.x)}px`,G.style.top=`${Math.round(j.y)}px`,G.style.setProperty("--veil",C.toFixed(3)),G.classList.toggle("veil",C>0),z){let E=bt(j.fold);z.style.setProperty("--veil",E.toFixed(3)),z.classList.toggle("veil",E>0)}B.placed=!0}function Yt(B,j){let G=j.map(q=>({x0:et(q.x0-B.x,0,B.w),x1:et(q.x1-B.x,0,B.w),y0:et(q.y0-B.y,0,B.h),y1:et(q.y1-B.y,0,B.h)})).filter(q=>q.x1>q.x0&&q.y1>q.y0);if(!G.length)return"none";let C=(q,Q,ee)=>[...new Set([0,ee,...G.flatMap(he=>[he[q],he[Q]])])].sort((he,pe)=>he-pe),z=C("x0","x1",B.w),E=C("y0","y1",B.h),U=q=>+q.toFixed(1),O="";for(let q=0;q<E.length-1;q++){let Q=(E[q]+E[q+1])/2,ee=null;for(let he=0;he<z.length-1;he++){let pe=(z[he]+z[he+1])/2,ie=!G.some(ce=>pe>ce.x0&&pe<ce.x1&&Q>ce.y0&&Q<ce.y1);ie&&ee===null&&(ee=z[he]),ee!==null&&(!ie||he===z.length-2)&&(O+=`M${U(ee)} ${U(E[q])}H${U(ie?z[he+1]:z[he])}V${U(E[q+1])}H${U(ee)}Z`,ee=null)}}return O?`path('${O}')`:"inset(50%)"}let Wt=B=>[B.el,...Is("a:not(.bloom), button")].map(j=>j.getBoundingClientRect()).filter(j=>j.width&&j.height).map(j=>({x0:j.left-_t.clear,x1:j.right+_t.clear,y0:j.top-_t.clear,y1:j.bottom+_t.clear})),zt=!1;function $t(B,j){let{scene:G,view:C,aspect:z,W:E,H:U,reach:O,carry:q}=B,Q=z==="phone",ee=Ge(C,E,U),{carved:he,columns:pe}=ee,ie=Ue(E,Q),ce=[],le=6,J=_t.cell,ge=2*J,Oe=O?O():[0,0],xe=st(j,B,ee),Ce=ft(C,E,Oe),Se=(Je,at,pt,A)=>ce.some(V=>Je<V.x+V.w+le&&Je+pt+le>V.x&&at<V.y+V.h+le&&at+A+le>V.y),Ze=Je=>C?Fe(C,Ee.anchors[Je].position):0,nt=Q?y.slice().sort((Je,at)=>Ze(at.dataset.anchor)-Ze(Je.dataset.anchor)):y,Re=(Je,at)=>Ze(Je.dataset.anchor)>0&&Math.abs(2*(at.x+at.w/2)/E-1)<1.15&&Math.abs(1-2*(at.y+at.h*.86)/U)<1.15,Mt=[.09*U,.3*U],Ct=nt.filter(Je=>Re(Je,G.project(Je.dataset.anchor))).length;for(let Je of nt){let at=G.project(Je.dataset.anchor),pt=Re(Je,at);pt&&Ct--;let A=_.get(Je);if(A||_.set(Je,A={w:Je.offsetWidth,h:Je.offsetHeight,to:null,o:0}),A.to=null,Je.style.visibility=at.visible?"visible":"hidden",!pt||!A.w)continue;let V=at.x+at.w/2,te=at.y+at.h*.86-12,{w:Y,h:$}=A,we=V-Y/2,Be=Ze(Je.dataset.anchor),ye=pe.filter(lt=>lt.depth<_t.piers.fore*Be),_e=he.concat(ye),Ne=_e.map(Ce),$e=(lt,Pe)=>Math.abs(lt-we)+1.5*Math.abs(Pe-te),ot=[we],ke=Q?E:E/3;for(let lt=1;lt*ge<ke;lt++)ot.push(we-lt*ge,we+lt*ge);for(let lt of _e.concat(Ne))ot.push(lt.x1,lt.x0-Y);for(let lt of ce)ot.push(lt.x+lt.w+le,lt.x-le-Y);let vt=[],Kt=()=>!0;if(Q){let lt=ce.length?ce[ce.length-1]:null,Pe=Math.max(Mt[0],lt?lt.y+lt.h+le:0)+$,nn=Math.max(Pe,Mt[1]-Ct*($+le));for(let ct=Pe;ct<=nn;ct+=ge)vt.push(ct)}else{let lt=V,Pe=V;for(let Ot=!0;Ot;){Ot=!1;for(let Jt of ye)Jt.x0<Pe&&Jt.x1>lt&&(Jt.x0<lt||Jt.x1>Pe)&&(lt=Math.min(lt,Jt.x0),Pe=Math.max(Pe,Jt.x1),Ot=!0)}let nn=Math.max(ie,...ye.filter(Ot=>Ot.x1<=lt).map(Ot=>Ot.x1)),ct=Math.min(E-ie,...ye.filter(Ot=>Ot.x0>=Pe).map(Ot=>Ot.x0));ct-nn>=Y&&(Kt=Ot=>Ot>=nn-.5&&Ot+Y<=ct+.5),ot.push(nn,ct-Y);for(let Ot=0,Jt=2*Math.max(2,Math.floor(U/6/($+le)));Ot<=Jt;Ot++)vt.push(et(te+(Ot%2?-1:1)*Math.ceil(Ot/2)*($+le),40+$,U-40))}let yt=null,Bt=lt=>!yt||lt<yt.cost;for(let lt of vt){let Pe=lt-$;for(let nn of ot){let ct=et(nn,ie,E-ie-Y),Ot=$e(ct,lt);!Bt(Ot)||Se(ct,Pe,Y,$)||!Kt(ct)||Bt(Ot+=De(_e,ct,Pe,Y,$)?8*(E+U):De(Ne,ct,Pe,Y,$)?4*(E+U):0)&&Bt(Ot+=xe(ct,Pe,Y,$)>=_t.dark?2*(E+U):0)&&(yt={x:ct,yb:lt,cost:Ot})}}yt||(yt={x:et(we,ie,E-ie-Y),yb:et(Q?Mt[0]+$:te,40+$,U-40)}),A.to=[yt.x,yt.yb],ce.push({x:yt.x,y:yt.yb-$,w:Y,h:$}),Je.style.transform=`translate(${yt.x.toFixed(1)}px,${yt.yb.toFixed(1)}px) translate(0,-100%)`}let it=w&&w.firstElementChild;if(!it||!w.offsetWidth)return;w.style.transform="";let{x:fe,y:Ye,width:ze,height:kt}=it.getBoundingClientRect(),St=G.cometScreen(),tn=q&&q()||{left:0,right:0,up:0,down:0},Lt=St.r+2*J,dt=[{x0:St.x-tn.left-Lt,x1:St.x+tn.right+Lt,y0:St.y-tn.up-Lt,y1:St.y+tn.down+Lt},...he,...he.map(Ce)],xt={x:fe,y:Ye,cost:1/0};for(let Je=0;Je>=-U/6;Je-=ge){let at=Ye+Je;for(let pt=ie;pt<=E-ie-ze;pt+=ge){let A=Math.abs(pt-fe)+1.5*Math.abs(Je);A>=xt.cost||Se(pt,at,ze,kt)||(A+=De(dt,pt,at,ze,kt)?8*(E+U):0)>=xt.cost||(A+=xe(pt,at,ze,kt)>=_t.dark?2*(E+U):0)<xt.cost&&(xt={x:pt,y:at,cost:A})}}b.to=[xt.x-fe,xt.y-Ye],w.style.transform=`translate(${b.to[0].toFixed(1)}px,${b.to[1].toFixed(1)}px)`}let X=[];function fn(B,j,G){B.style.fontSize="";let C=parseFloat(getComputedStyle(B).fontSize),z=null;for(let E=1;E>=.8-1e-9&&(E<1&&(B.style.fontSize=`${(C*E).toFixed(2)}px`),z=Ft(B,j,G),!z.ok);E-=.04);return z}function Ft(B,j,G){let C=_t.balance[j];for(;X.length;)X.pop().remove();B.classList.remove("set");let z=u.map(Ce=>Ce.getBoundingClientRect().width),E=document.createElement("span");E.style.cssText="position:absolute;visibility:hidden;white-space:pre",E.textContent="x x",B.appendChild(E);let U=E.getBoundingClientRect().width;E.textContent="xx";let O=U-E.getBoundingClientRect().width;B.removeChild(E);let q=d.getBoundingClientRect().width,Q=document.createRange();Q.selectNodeContents(d);let ee=Q.getBoundingClientRect(),he=ee.left+ee.width/2-d.getBoundingClientRect().left,pe=G*(j==="phone"?.88:.8),ie=z.length,ce=(Ce,Se)=>{let Ze=0;for(let nt=Ce;nt<Se;nt++)Ze+=z[nt];return Ze+O*(Se-Ce-1)},le=u.map(Ce=>/[,;:]$/.test(Ce.textContent)),J=(C.period[0]+C.period[1])/2,ge=null,Oe=Ce=>{let Se=[],Ze=0;for(let ze of[...Ce,ie])Se.push(ce(Ze,ze)),Ze=ze;Se[Se.length-1]+=q;let nt=Math.max(...Se),Re=Se[Se.length-1],Mt=(G/2+Re/2-q+he)/G,Ct=Math.max(0,C.period[0]+.005-Mt,Mt-C.period[1]+.005),it=Math.max(0,C.last-Re/nt)+Ct+Math.max(0,nt-pe)/G,fe=le.filter((ze,kt)=>ze&&kt<ie-1&&!Ce.includes(kt+1)).length,Ye=Se.reduce((ze,kt)=>ze+((nt-kt)/nt)**2,0)+4*(Mt-J)**2+.02*Se.length+.3*fe+50*it;return{cuts:Ce,cost:Ye,lines:Se,period:Mt,ratio:Re/nt,ok:it===0}},xe=(Ce,Se,Ze)=>{let nt=Oe(Se);if((!ge||nt.cost<ge.cost)&&(ge=nt),!!Ze)for(let Re=Ce+1;Re<ie;Re++)xe(Re,[...Se,Re],Ze-1)};xe(0,[],C.lines-1);for(let Ce of ge.cuts){let Se=u[Ce-1].nextSibling,Ze=document.createElement("br");Se&&Se.nodeType===3?Se.after(Ze):u[Ce-1].after(Ze),X.push(Ze)}return B.classList.add("set"),{lines:ge.lines.length,ratio:+ge.ratio.toFixed(3),period:+ge.period.toFixed(3),glyph:he,ok:ge.ok}}function It(B,j){let G=Tn(".sentence");if(!G)return;u=Is(".w",G),d=Tn(".dot",G),G.style.translate="",Ve=null;let C=fn(G,B,j),z=getComputedStyle(G),E=parseFloat(z.fontSize),U=parseFloat(z.lineHeight)||E*1.32,O=document.createElement("i");O.style.cssText="display:inline-block;width:0;height:0;vertical-align:baseline",d.after(O);let q=O.getBoundingClientRect().top;d.parentNode.removeChild(O);let Q=[];for(let le of[...u,d]){let J=le.getBoundingClientRect(),ge=Q.find(Oe=>Math.abs(Oe.top-J.top)<E*.5);ge?(ge.right=Math.max(ge.right,J.right),ge.els.push(le)):Q.push({top:J.top,left:J.left,right:J.right,els:[le]})}Q.sort((le,J)=>le.top-J.top),p=[],v=[];let ee=d.getBoundingClientRect(),he=ee.left+C.glyph,pe=q-E*.07;Q.forEach((le,J)=>{let ge=q-(Q.length-1-J)*U,Oe=J===Q.length-1;p.push([le.left,ge],Oe?[he,pe]:[le.right,ge])});let ie=[];g=0;for(let le=1;le<p.length;le++){let J=Math.hypot(p[le][0]-p[le-1][0],p[le][1]-p[le-1][1]);ie.push(J),g+=J}let ce=0;Q.forEach((le,J)=>{let ge=ce;ce+=ie[2*J]+(ie[2*J+1]||0);for(let Oe of le.els)Oe!==d&&v.push(ge+(Oe.getBoundingClientRect().left-le.left))}),h.fit={...C,rows:Q.length,periodX:+(he/j).toFixed(3),periodY:+(pe/innerHeight).toFixed(3),size:+E.toFixed(1)},Me=null}let Me=null,Dt=0;function qe(B){if(!p.length)return;B&&(Me=[B.x,B.y]);let j=Me?[Me,...p]:p;Dt=Me?Math.hypot(p[0][0]-Me[0],p[0][1]-Me[1]):0;let G=Dt+g,C=Math.max(3,G/240),z=[j[0]];for(let E=1;E<j.length;E++){let[U,O]=j[E-1],[q,Q]=j[E],ee=Math.max(1,Math.ceil(Math.hypot(q-U,Q-O)/C));for(let he=1;he<=ee;he++)z.push([U+(q-U)*he/ee,O+(Q-O)*he/ee])}h.sentence.pathPx=z.map(([E,U])=>[Math.round(E*10)/10,Math.round(U*10)/10])}let Ve=null,D=!1,R=document.createElement("canvas");R.width=R.height=96;let ne=R.getContext("2d",{willReadFrequently:!0});function me(B,j,G,C){let z=B.width/C,E=48;ne.clearRect(0,0,96,96),ne.drawImage(B,(j-E)*z,(G-E)*z,2*E*z,2*E*z,0,0,96,96);let U=ne.getImageData(0,0,96,96).data,O=0,q=0,Q=0;for(let ee=0;ee<96;ee++)for(let he=0;he<96;he++){let pe=(ee*96+he)*4,ie=.2126*Z[U[pe]]+.7152*Z[U[pe+1]]+.0722*Z[U[pe+2]]-.5;ie>0&&(O+=ie*he,q+=ie*ee,Q+=ie)}return Q?{x:j-E+(O/Q+.5)*(2*E/96),y:G-E+(q/Q+.5)*(2*E/96)}:{x:j,y:G}}function de(B,{canvas:j,still:G,W:C,H:z,aspect:E}){let U=Tn(".sentence");if(!U||!p.length)return;U.style.translate="",Ve=null;let O=G==="plates"?re(j):null,q=C/P,Q=z/N,ee=(J,ge,Oe)=>{let xe=0;for(let Ce=0;Ce<N;Ce++)for(let Se=0;Se<P;Se++)Math.hypot((Se+.5)*q-J,(Ce+.5)*Q-ge)<Oe+Math.max(q,Q)/2&&(xe=Math.max(xe,O.peak[Ce*P+Se]));return xe},[he,pe]=p[p.length-1],ie=U.getBoundingClientRect(),ce=E==="phone"?C*.05:Math.max(24,C*.05);if(O&&B&&B.visible!==!1&&ee(B.x,B.y,40)>.5){let J=me(j,B.x,B.y,C),ge=J.x-he,Oe=J.y-pe;ie.left+ge>=ce&&ie.right+ge<=C-ce&&ie.top+Oe>=z*.1&&ie.bottom+Oe<=z*.72&&(Ve=J,U.style.translate=`${ge.toFixed(1)}px ${Oe.toFixed(1)}px`,U.style.setProperty("--ox",`${(J.x-ie.left-ge).toFixed(1)}px`),U.style.setProperty("--oy",`${(J.y-ie.top-Oe).toFixed(1)}px`))}let le=G==="poster";if(O){let J=U.getBoundingClientRect(),ge=0,Oe=0,xe=0;for(let Ce=Math.max(0,Math.floor(J.top/Q));Ce<=Math.min(N-1,Math.floor(J.bottom/Q));Ce++)for(let Se=Math.max(0,Math.floor(J.left/q));Se<=Math.min(P-1,Math.floor(J.right/q));Se++)Ve&&Math.hypot((Se+.5)*q-Ve.x,(Ce+.5)*Q-Ve.y)<70||(ge+=O.mean[Ce*P+Se],Oe++,xe=Math.max(xe,O.peak[Ce*P+Se]));le=Oe>0&&(ge/Oe>_t.guard.mean||xe>_t.guard.peak)}U.classList.toggle("veil",le),U.classList.toggle("orb",!!Ve),h.fit={...h.fit,orb:Ve&&{x:+(Ve.x/C).toFixed(3),y:+(Ve.y/z).toFixed(3)},veil:le}}return addEventListener("resize",()=>{h.layoutKey="";for(let B of n)B.shown=B.placed=!1,B.reading=null}),h.update=(B,{t:j,u:G,s:C,scene:z,view:E,canvas:U,comet:O,opening:q,at:Q,settle:ee,aspect:he,W:pe,H:ie,still:ce,sweep:le,reach:J,carry:ge})=>{let Oe=`${pe}x${ie}:${he}`;h.layoutKey!==Oe&&document.fonts.status==="loaded"&&(h.layoutKey=Oe,It(he,pe),D=!1);let xe=q.lt>=0,Ce=fe=>1-yn(.12,_t.near,Math.abs(G-fe)),Se={};Se.threshold=xe?0:1,Se.direction=xe?Ce(1):0,Se.quiet=Ce(2);for(let fe of cs)Se[fe]=ee===Nd[fe]?yn(.35,.85,C.branches[fe]?C.branches[fe].bloom:0):0;Se.sofar=Ce(7),Se.sentence=yn(7.6,7.97,G),h.held=[];for(let fe of n)fe.id!=="threshold"&&Se[fe.id]>.01&&fe.text&&!i.ready(fe.text,fe.beat,j)&&(Se[fe.id]=0,h.held.push(fe.id));let Ze=null;for(let fe of n)Se[fe.id]>.01&&(!Ze||Se[fe.id]>Se[Ze])&&(Ze=fe.id);xe&&q.lt<Rt.nameToHud[1]&&(Ze="threshold"),h.active=Ze;let nt={scene:z,view:E,canvas:U,aspect:he,W:pe,H:ie,sweep:!ce&&le&&le(pe,ie),reach:!ce&&J,carry:!ce&&ge};for(let fe of n){if(fe.id==="threshold")continue;let Ye=fe.id===Ze&&Se[fe.id]>.01;Ye&&!fe.placed&&!fe.reading&&(fe.id==="sentence"||ee===fe.i)&&(fe.id==="sofar"&&fe.el.classList.toggle("listed",!!ce),fe.id==="sentence"||fe.id==="sofar"&&!ce?(fe.el.classList.add("on"),fe.placed=!0):rt(fe,nt)),fe.op+=et((Ye&&fe.placed?Se[fe.id]:0)-fe.op,-B/_t.out,B/_t.fade),fe.op<=0&&!Ye&&(fe.placed||fe.reading)&&(fe.el.classList.remove("on"),fe.placed=!1,fe.reading=null,fe.fold&&fe.fold()),fe.el.style.opacity=fe.placed?ds(et(fe.op)).toFixed(3):"0",(fe.id==="direction"||fe.id==="quiet")&&(fe.el.style.filter=!Pn&&fe.op<1?`blur(${(8*(1-et(fe.op))**2).toFixed(2)}px)`:"")}let Re=s.threshold;if(Re.el.style.opacity="1",xe){let fe=ds(et((q.lt-Rt.nameToHud[0])/(Rt.nameToHud[1]-Rt.nameToHud[0]))),Ye=1-et(q.lt/.5);a.style.opacity=(Ye*yn(.35,1,q.name)).toFixed(3);let ze=fe>=1&&ee===0&&Ce(0)>.99;if(ze&&(!S||S.W!==pe||S.H!==ie)&&!F){let St=F=ae(U,pe,ie),tn={l:z.cometScreen(),aspect:he,W:pe,H:ie};St.then(Lt=>{F===St&&(F=null,Lt&&(S=k(Lt,tn)))})}let kt=ze&&S&&i.ready(Re.text,Re.beat,j);if(I=et(I+(kt?B/_t.fade:-B/_t.out)),o.style.opacity=Math.max(Ye*f,ds(I)).toFixed(3),l.style.opacity=(Ye*f).toFixed(3),r.style.filter="",fe<1){r.style.transform="";let St=r.getBoundingClientRect(),tn=c.getBoundingClientRect(),Lt=tn.width/Math.max(1,St.width),dt=(tn.left-St.left)*fe,xt=(tn.top-St.top)*fe;r.style.transform=`translate(${dt.toFixed(1)}px,${xt.toFixed(1)}px) scale(${(1+(Lt-1)*fe).toFixed(4)})`,r.style.opacity=(1-yn(.8,1,fe)).toFixed(3),c.style.visibility="visible",c.style.opacity=yn(.75,1,fe).toFixed(3)}else r.style.opacity="0",c.style.visibility="visible",c.style.opacity="1"}else{let fe=q.name;if(fe>0&&(!S||S.W!==pe||S.H!==ie)&&!F){let ze=F=ae(U,pe,ie),kt={l:z.cometScreen(),aspect:he,W:pe,H:ie};ze.then(St=>{F===ze&&(F=null,St&&(S=k(St,kt)))})}r.style.opacity=(S?fe:0).toFixed(3),r.style.filter=fe<1?`blur(${(10*(1-fe)**2).toFixed(2)}px)`:"",r.style.transform="",a.style.opacity=yn(.35,1,fe).toFixed(3);let Ye=i.ready(Re.text,Re.beat,j);q.prompt>0&&!Ye&&h.held.push("threshold"),m=q.prompt>0&&Ye?Math.min(1,m+B/(Rt.name[1]-Rt.name[0])):0,f=Math.min(q.prompt,ds(m)),o.style.opacity=f.toFixed(3),l.style.opacity=(f*(.82+.18*Math.sin(Math.PI*q.pulse))).toFixed(3),c.style.opacity="0",c.style.visibility="hidden"}Re.shown&&xe&&q.lt>Rt.nameToHud[1]+.1&&I<=0&&(Re.el.classList.remove("on"),Re.shown=!1,Re.op=0),xe&&I>0&&!Re.shown&&(Re.el.classList.add("on"),Re.shown=!0),!xe&&!Re.shown&&(Re.el.classList.add("on"),Re.shown=!0);for(let fe of cs){let Ye=s[fe],ze=Ye.bloom;if(Q===Nd[fe]&&Ye.op>.5){let St=z.project(fe);if(St.visible&&St.w>8){let tn=Yt(St,Wt(Ye));ze.classList.add("live"),ze.style.transform=`translate(${St.x.toFixed(1)}px,${St.y.toFixed(1)}px)`,ze.style.width=`${St.w.toFixed(1)}px`,ze.style.height=`${St.h.toFixed(1)}px`,ze.style.clipPath=tn;continue}}ze.classList.remove("live"),h.hover===fe&&(h.hover=null)}if(s.sofar.placed&&!s.sofar.el.classList.contains("listed")){let fe=ee===s.sofar.i;if(fe&&!x&&!M){let Ye=M=ae(U,pe,ie);Ye.then(ze=>{M===Ye&&(M=null,ze&&(x=ze))})}fe&&x&&!zt&&($t(nt,x),zt=!0);for(let Ye of y){let ze=_.get(Ye);ze&&(ze.o=fe&&ze.to?Math.min(1,ze.o+B/_t.fade):Math.max(0,ze.o-B/_t.out),Ye.style.opacity=ze.o<1?ds(ze.o).toFixed(3):"")}if(w&&(b.o=fe&&b.to?Math.min(1,b.o+B/_t.fade):Math.max(0,b.o-B/_t.out),w.style.opacity=b.o<1?ds(b.o).toFixed(3):""),!fe&&zt&&[..._.values()].every(Ye=>!Ye.o)&&!b.o){x=M=null,zt=!1,b.to=null;for(let Ye of _.values())Ye.to=null}}else if(_.size){x=M=null,zt=!1,_.clear();for(let fe of y)fe.style.opacity="";w&&(b.to=null,b.o=0,w.style.opacity=w.style.transform="")}let Mt=G>7.995&&i.ready(s.sentence.text,"sentence",j);h.sT=Mt?h.sT+B:0;let Ct=_t.sentence,it=et((h.sT-Ct.still)/Ct.write);if(h.phase=Mt?h.sT<Ct.still?"still":it<1?"write":"done":"none",h.sentence.k=it,qe(it>0||ce?null:O),Mt?ce&&!D&&(D=!0,de(O,{canvas:U,still:ce,W:pe,H:ie,aspect:he})):D=!1,s.sentence.placed&&u.length){let fe=Dt+g,Ye=Math.max(0,h.sT-Ct.still)/Ct.write;u.forEach((St,tn)=>{let Lt=et((Ye*fe-Dt-v[tn])/(_t.word*g));St.style.opacity=Lt.toFixed(3),St.style.filter=Lt<1?`blur(${(7*(1-Lt)**3).toFixed(2)}px)`:""}),d&&(d.style.opacity=ce&&!Ve?yn(.96,1,it).toFixed(3):"0");let ze=et((h.sT-Ct.still-Ct.write)/Ct.links);s.sentence.el.querySelectorAll(".out a").forEach((St,tn)=>St.style.setProperty("--g",yn(.32*tn,.68+.32*tn,ze).toFixed(3))),Tn(".out",s.sentence.el).classList.toggle("on",ze>0),Tn(".foot",s.sentence.el).style.opacity=yn(.62,1,ze).toFixed(3)}},h}var Bn="https://github.com/ianlyoo";var i0={en:"We go forward with intelligence by letting go of the work, and never of the decision.",ko:"\uC9C0\uB2A5\uACFC \uD568\uAED8 \uB098\uC544\uAC04\uB2E4\uB294 \uAC74, \uC77C\uC740 \uB193\uC544\uB3C4 \uACB0\uC815\uC740 \uB193\uC9C0 \uC54A\uB294 \uAC70\uC608\uC694."},Ud={en:{lang:"en",path:"/",other:{label:"\uD55C\uAD6D\uC5B4",lang:"ko"},title:"Youngin (Ian) Lyoo \u2014 AI systems that carry the work",description:"Youngin (Ian) Lyoo builds AI systems that carry the work and leave people the decisions: Artemis, Latebris, ZoomCheck, InvestMCP.",ogAlt:"One white light crossing a dark hall of standing blades over still water.",skip:"Skip to the projects",name:"Youngin (Ian) Lyoo",role:"AI systems \xB7 multi-agent harnesses",prompt:{line:"This light is attention. It moves on your yes.",act:"Press, or scroll",touch:"Tap, or swipe"},direction:"How do people go forward with superintelligence? I build my answers.",quiet:"With many AI agents at work, a person\u2019s attention becomes the bottleneck.",projects:{artemis:{name:"Artemis",desc:"agent harness",title:"One lead, a team of agents, one ledger.",what:"A self-hosted home for AI agents. You talk to one lead; coding agents do the work on your own machine, inside your rules.",why:"Run several agents yourself and you become the bottleneck: every project in your head, approving things you did not read.",how:"Every project lives in one ledger, so another model can pick up where one stopped. A judge other than the worker checks each result; anything irreversible waits for your yes.",repo:`${Bn}/artemis`,more:[["Demo film","https://youtu.be/Yxw6hL3c57o"]]},latebris:{name:"Latebris",desc:"location QA",title:"Play back a whole place, not one coordinate.",what:"An Android tool that plays back a GPS position, a Wi-Fi scan and LTE cells from one preset, for testing location features on devices you own.",why:"A mock-GPS app changes one signal. Wi-Fi and cells still say where the phone really is, so an app that cross-checks them sees it in two places.",how:"An LSPosed module replays all three for the apps you pick. A six-step probe verifies it on Android 14 and 15 emulators; the docs list what defenders can still detect.",repo:`${Bn}/latebris`,more:[["Project page","https://ianlyoo.github.io/latebris/"]]},zoomcheck:{name:"ZoomCheck",desc:"Zoom attendance",title:"Six people\u2019s watch, now three.",what:"A Windows dashboard that matches an Excel roster against a live Zoom meeting and sends only the ambiguous names to a person.",why:"The Korean Society of Radiology\u2019s course has 150+ live participants. Attendance and conduct took one staff member per 30: six or more people.",how:"With live matching and logging, and a vision tool I built for the course, the H2 2026 sessions ran with three: a lead, support, and attendance.",repo:`${Bn}/zoomcheck`,more:[["Project page","https://ianlyoo.github.io/zoomcheck/"]]},investmcp:{name:"InvestMCP",desc:"MCP server",title:"An assistant that reads the account, never trades it.",what:"Lets any MCP-capable AI assistant answer questions about your own brokerage and crypto-futures accounts, next to live market data and research.",why:"Useful only if it is safe: there is no order, transfer or withdrawal tool anywhere in the code.",how:"28 tools behind one auth boundary. Accounts are read only through official APIs, keys stay on your machine, and every answer carries its source and time.",repo:`${Bn}/investmcp`,more:[]}},sprigs:[["rulemolt",`${Bn}/rulemolt`],["unprimed",`${Bn}/unprimed`],["clickseal",`${Bn}/clickseal`],["llm-eval-pipeline",`${Bn}/llm-eval-pipeline`]],moreOnGithub:"+4 on GitHub",sentence:i0.en,footer:["Samsung SCPC 2026 AI Challenge \xB7 10th of 640","Suwon, Korea","Open to internships"],labels:{what:"What",why:"Why",how:"How",github:"GitHub",linkedin:"LinkedIn",view:"View on GitHub",sound:["Sound off","Sound on"],rail:"Journey",top:"Back to the start",stops:{threshold:"Start",direction:"Direction",quiet:"The bottleneck",artemis:"Artemis",latebris:"Latebris",zoomcheck:"ZoomCheck",investmcp:"InvestMCP",sofar:"So far",sentence:"The sentence"}},fallback:{reduce:"Your device asks for reduced motion, so the 3D space is shown as still renders.",plates:"Your browser could not run the 3D space, so it is shown as still renders.",poster:"Your browser could not load the 3D space, so it is shown as a single still."}},ko:{lang:"ko",path:"/ko/",other:{label:"English",lang:"en"},title:"\uC720\uC601\uC778 \u2014 \uC77C\uC744 \uC774\uC5B4\uAC00\uB294 AI \uC2DC\uC2A4\uD15C",description:"\uC77C\uC740 AI\uAC00 \uC774\uC5B4\uAC00\uACE0 \uACB0\uC815\uC740 \uC0AC\uB78C\uC774 \uB0B4\uB9AC\uB294 \uC2DC\uC2A4\uD15C\uC744 \uB9CC\uB4DC\uB294 \uC720\uC601\uC778\uC758 \uD3EC\uD2B8\uD3F4\uB9AC\uC624\uC608\uC694. Artemis, Latebris, ZoomCheck, InvestMCP.",ogAlt:"\uACE0\uC694\uD55C \uBB3C \uC704, \uB298\uC5B4\uC120 \uD310\uB4E4 \uC0AC\uC774\uB97C \uC9C0\uB098\uB294 \uD558\uC580 \uBE5B \uD55C \uC904\uAE30.",skip:"\uD504\uB85C\uC81D\uD2B8\uB85C \uAC74\uB108\uB6F0\uAE30",name:"\uC720\uC601\uC778",role:"AI \uC2DC\uC2A4\uD15C \xB7 \uBA40\uD2F0 \uC5D0\uC774\uC804\uD2B8 \uD558\uB124\uC2A4",prompt:{line:"\uC774 \uBE5B\uC740 \uC5B4\uD150\uC158\uC774\uC5D0\uC694. \uC2B9\uC778\uD558\uBA74 \uC6C0\uC9C1\uC5EC\uC694.",act:"\uB204\uB974\uAC70\uB098 \uC2A4\uD06C\uB864",touch:"\uB204\uB974\uAC70\uB098 \uBC00\uC5B4 \uC62C\uB9AC\uAE30"},direction:"\uC0AC\uB78C\uC740 \uCD08\uC9C0\uB2A5\uACFC \uC5B4\uB5BB\uAC8C \uD568\uAED8 \uB098\uC544\uAC08\uAE4C\uC694. \uC800\uB294 \uADF8 \uB2F5\uC744 \uC9C1\uC811 \uB9CC\uB4E4\uC5B4 \uBD10\uC694.",quiet:"AI \uC5D0\uC774\uC804\uD2B8\uAC00 \uB9CE\uC774 \uC77C\uD560\uC218\uB85D, \uADF8 \uC77C\uC744 \uB2E4 \uCC59\uACA8\uC57C \uD558\uB294 \uC0AC\uB78C\uC774 \uBCD1\uBAA9\uC774 \uB3FC\uC694.",projects:{artemis:{name:"Artemis",desc:"\uC5D0\uC774\uC804\uD2B8 \uD558\uB124\uC2A4",title:"\uB9AC\uB4DC \uD558\uB098, \uC5D0\uC774\uC804\uD2B8 \uD300, \uC7A5\uBD80 \uD558\uB098.",what:"\uC790\uAE30 \uCEF4\uD4E8\uD130\uC5D0\uC11C \uC9C1\uC811 \uC6B4\uC601\uD558\uB294 AI \uC5D0\uC774\uC804\uD2B8 \uD558\uB124\uC2A4\uC608\uC694. \uC0AC\uC6A9\uC790\uB294 \uB9AC\uB4DC \uD558\uB098\uC640 \uB300\uD654\uD558\uACE0, \uCF54\uB529 \uC5D0\uC774\uC804\uD2B8\uB4E4\uC740 \uC0AC\uC6A9\uC790\uAC00 \uC815\uD55C \uADDC\uCE59 \uC548\uC5D0\uC11C \uADF8 \uCEF4\uD4E8\uD130\uB85C \uC77C\uD574\uC694.",why:"\uC5D0\uC774\uC804\uD2B8 \uC5EC\uB7FF\uC744 \uC9C1\uC811 \uB3CC\uB9AC\uB2E4 \uBCF4\uBA74 \uC81C\uAC00 \uBCD1\uBAA9\uC774 \uB3FC\uC694. \uBAA8\uB4E0 \uD504\uB85C\uC81D\uD2B8\uB97C \uBA38\uB9AC\uC5D0 \uB2F4\uACE0 \uC788\uC5B4\uC57C \uD558\uACE0, \uC77D\uC9C0\uB3C4 \uC54A\uC740 \uAC78 \uC2B9\uC778\uD558\uAC8C \uB418\uC8E0.",how:"\uBAA8\uB4E0 \uD504\uB85C\uC81D\uD2B8\uAC00 \uC7A5\uBD80 \uD558\uB098\uC5D0 \uB0A8\uC544\uC11C, \uB2E4\uB978 \uBAA8\uB378\uC774 \uC55E\uC758 \uBAA8\uB378\uC774 \uBA48\uCD98 \uACF3\uBD80\uD130 \uC774\uC5B4\uBC1B\uC544\uC694. \uACB0\uACFC\uB294 \uC77C\uD55C \uC5D0\uC774\uC804\uD2B8\uAC00 \uC544\uB2CC \uBCC4\uB3C4\uC758 \uD310\uC815\uC790\uAC00 \uD655\uC778\uD558\uACE0, \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uB294 \uC77C\uC740 \uC0AC\uB78C\uC758 \uC2B9\uC778\uC744 \uAE30\uB2E4\uB824\uC694.",repo:`${Bn}/artemis`,more:[["\uC2DC\uC5F0 \uC601\uC0C1","https://youtu.be/xpm92sPcbAo"]]},latebris:{name:"Latebris",desc:"\uC704\uCE58 \uAE30\uB2A5 QA",title:"\uC88C\uD45C \uD558\uB098\uAC00 \uC544\uB2C8\uB77C, \uC7A5\uC18C \uC804\uCCB4\uB97C \uC7AC\uC0DD\uD574\uC694.",what:"\uD504\uB9AC\uC14B \uD558\uB098\uB85C GPS \uC704\uCE58, Wi-Fi \uC2A4\uCE94, LTE \uAE30\uC9C0\uAD6D \uBAA9\uB85D\uC744 \uD568\uAED8 \uC7AC\uC0DD\uD558\uB294 \uC548\uB4DC\uB85C\uC774\uB4DC \uB3C4\uAD6C\uC608\uC694. \uBCF8\uC778 \uAE30\uAE30\uC5D0\uC11C \uC704\uCE58 \uAE30\uB2A5\uC744 \uD14C\uC2A4\uD2B8\uD560 \uB54C \uC368\uC694.",why:"\uBCF4\uD1B5\uC758 \uAC00\uC9DC GPS \uC571\uC740 \uC2E0\uD638 \uD558\uB098\uB9CC \uBC14\uAFD4\uC694. Wi-Fi\uC640 \uAE30\uC9C0\uAD6D\uC740 \uC5EC\uC804\uD788 \uC2E4\uC81C \uC704\uCE58\uB97C \uAC00\uB9AC\uD0A4\uB2C8, \uB458\uC744 \uB300\uC870\uD558\uB294 \uC571\uC5D0\uB294 \uD3F0\uC774 \uB450 \uACF3\uC5D0 \uC788\uB294 \uAC83\uCC98\uB7FC \uBCF4\uC5EC\uC694.",how:"LSPosed \uBAA8\uB4C8\uC774 \uACE0\uB978 \uC571\uC5D0\uB9CC \uC138 \uC2E0\uD638\uB97C \uD568\uAED8 \uC7AC\uC0DD\uD574\uC694. \uC548\uB4DC\uB85C\uC774\uB4DC 14\xB715 \uC5D0\uBBAC\uB808\uC774\uD130\uC5D0\uC11C 6\uB2E8\uACC4 \uD504\uB85C\uBE0C\uB85C \uAC80\uC99D\uD558\uACE0, \uBC29\uC5B4\uD558\uB294 \uCABD\uC774 \uC5EC\uC804\uD788 \uC7A1\uC544\uB0BC \uC218 \uC788\uB294 \uC2E0\uD638\uB3C4 \uBB38\uC11C\uB85C \uC815\uB9AC\uD588\uC5B4\uC694.",repo:`${Bn}/latebris`,more:[["\uD504\uB85C\uC81D\uD2B8 \uD398\uC774\uC9C0","https://ianlyoo.github.io/latebris/"]]},zoomcheck:{name:"ZoomCheck",desc:"Zoom \uCD9C\uC11D \uD655\uC778",title:"\uC5EC\uC12F \uBA85\uC774 \uC9C0\uCF1C\uBCF4\uB358 \uAD50\uC721, \uC774\uC81C \uC138 \uBA85\uC774\uBA74 \uB3FC\uC694.",what:"\uC9C4\uD589 \uC911\uC778 Zoom \uD68C\uC758\uB97C \uC5D1\uC140 \uBA85\uB2E8\uACFC \uC2E4\uC2DC\uAC04\uC73C\uB85C \uB9DE\uCD94\uACE0, \uC560\uB9E4\uD55C \uC774\uB984\uB9CC \uC0AC\uB78C\uC5D0\uAC8C \uB118\uAE30\uB294 Windows \uB300\uC2DC\uBCF4\uB4DC\uC608\uC694.",why:"\uB300\uD55C\uC601\uC0C1\uC758\uD559\uD68C \uAD50\uC721\uC5D0\uB294 150\uBA85 \uB118\uAC8C \uC2E4\uC2DC\uAC04\uC73C\uB85C \uCC38\uC5EC\uD574\uC694. \uCD9C\uC11D\uACFC \uC218\uC5C5 \uD0DC\uB3C4\uB97C \uBCF4\uB290\uB77C 30\uBA85\uB9C8\uB2E4 \uC9C1\uC6D0 \uD55C \uBA85, \uBAA8\uB450 \uC5EC\uC12F \uBA85 \uB118\uAC8C \uD544\uC694\uD588\uC5B4\uC694.",how:"\uC2E4\uC2DC\uAC04 \uB9E4\uCE6D\xB7\uB85C\uAE45\uC5D0 \uC81C\uAC00 \uAD50\uC721\uC6A9\uC73C\uB85C \uB530\uB85C \uB9CC\uB4E0 \uD654\uBA74 \uC778\uC2DD \uB3C4\uAD6C\uB97C \uB354\uD574, 2026\uB144 \uD558\uBC18\uAE30 \uAD50\uC721\uC740 \uCD1D\uAD04\xB7\uC751\uB300\xB7\uCD9C\uC11D \uB2F4\uB2F9 \uC138 \uBA85\uC774 \uC6B4\uC601\uD588\uC5B4\uC694.",repo:`${Bn}/zoomcheck`,more:[["\uD504\uB85C\uC81D\uD2B8 \uD398\uC774\uC9C0","https://ianlyoo.github.io/zoomcheck/"]]},investmcp:{name:"InvestMCP",desc:"MCP \uC11C\uBC84",title:"\uACC4\uC88C\uB294 \uC77D\uB418, \uAC70\uB798\uB294 \uBABB \uD558\uB294 \uC5B4\uC2DC\uC2A4\uD134\uD2B8.",what:"MCP\uB97C \uC4F0\uB294 AI \uC5B4\uC2DC\uC2A4\uD134\uD2B8\uAC00 \uC0AC\uC6A9\uC790\uC758 \uC99D\uAD8C\xB7\uD06C\uB9BD\uD1A0 \uC120\uBB3C \uACC4\uC88C\uB97C \uC2E4\uC2DC\uAC04 \uC2DC\uC138, \uC885\uBAA9 \uB9AC\uC11C\uCE58\uC640 \uD568\uAED8 \uBCFC \uC218 \uC788\uAC8C \uD574 \uC918\uC694.",why:"\uC548\uC804\uD574\uC57C \uC4F8\uBAA8\uAC00 \uC788\uC5B4\uC694. \uADF8\uB798\uC11C \uCF54\uB4DC \uC5B4\uB514\uC5D0\uB3C4 \uC8FC\uBB38\xB7\uC774\uCCB4\xB7\uCD9C\uAE08 \uB3C4\uAD6C\uAC00 \uC5C6\uC5B4\uC694.",how:"\uB3C4\uAD6C 28\uAC1C\uAC00 \uC778\uC99D \uACBD\uACC4 \uD558\uB098 \uB4A4\uC5D0 \uC788\uC5B4\uC694. \uACC4\uC88C\uB294 \uACF5\uC2DD API\uB85C\uB9CC \uC77D\uACE0, \uD0A4\uB294 \uC0AC\uC6A9\uC790 \uAE30\uAE30\uC5D0\uB9CC \uB450\uACE0, \uBAA8\uB4E0 \uC751\uB2F5\uC5D0 \uCD9C\uCC98\uC640 \uAE30\uC900 \uC2DC\uAC01\uC774 \uBD99\uC5B4\uC694.",repo:`${Bn}/investmcp`,more:[]}},sprigs:[["rulemolt",`${Bn}/rulemolt`],["unprimed",`${Bn}/unprimed`],["clickseal",`${Bn}/clickseal`],["llm-eval-pipeline",`${Bn}/llm-eval-pipeline`]],moreOnGithub:"GitHub\uC5D0 4\uAC1C \uB354",sentence:i0.ko,footer:["\uC0BC\uC131 SCPC 2026 AI \uCC4C\uB9B0\uC9C0 \xB7 640\uBA85 \uC911 10\uC704","\uACBD\uAE30 \uC218\uC6D0","\uC778\uD134\uC2ED \uAD6C\uC9C1 \uC911"],labels:{what:"\uBB34\uC5C7",why:"\uC65C",how:"\uC5B4\uB5BB\uAC8C",github:"GitHub",linkedin:"LinkedIn",view:"GitHub\uC5D0\uC11C \uBCF4\uAE30",sound:["\uC18C\uB9AC \uB054","\uC18C\uB9AC \uCF2C"],rail:"\uC5EC\uC815",top:"\uCC98\uC74C\uC73C\uB85C",stops:{threshold:"\uC2DC\uC791",direction:"\uBC29\uD5A5",quiet:"\uBCD1\uBAA9",artemis:"Artemis",latebris:"Latebris",zoomcheck:"ZoomCheck",investmcp:"InvestMCP",sofar:"\uC9C0\uB098\uC628 \uAE38",sentence:"\uD55C \uBB38\uC7A5"}},fallback:{reduce:"\uB3D9\uC791 \uC904\uC774\uAE30 \uC124\uC815\uC744 \uCF1C \uB450\uC154\uC11C 3D \uACF5\uAC04\uC744 \uC815\uC9C0 \uD654\uBA74\uC73C\uB85C \uBCF4\uC5EC \uB4DC\uB824\uC694.",plates:"\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C\uB294 3D \uACF5\uAC04\uC744 \uC2E4\uD589\uD560 \uC218 \uC5C6\uC5B4\uC11C \uC815\uC9C0 \uD654\uBA74\uC73C\uB85C \uBCF4\uC5EC \uB4DC\uB824\uC694.",poster:"3D \uACF5\uAC04\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD574\uC11C \uC815\uC9C0 \uD654\uBA74 \uD55C \uC7A5\uC73C\uB85C \uBCF4\uC5EC \uB4DC\uB824\uC694."}}};function s0(i,e){let t=i.toLowerCase(),n=s=>t.search(new RegExp(`(^|[\\s,.])${s}`,"u"));return e.filter(s=>n(s)>=0).sort((s,r)=>n(s)-n(r))}var r0={en:{arrival:["rain","harbour","piano","market","lantern","orchard","river","winter"],threshold:["build","systems","agents","people","decide","direction","attention","yes"],flood:["approve","review","merge","failed","waiting","status","retry"],quiet:["agents","attention","bottleneck"],artemis:["lead","agent","judge"],latebris:["gps","wifi","lte"],zoomcheck:["check","present"],investmcp:["read"],sentence:s0(Ud.en.sentence,["forward","intelligence","work","decision"])},ko:{arrival:["\uBE44","\uD56D\uAD6C","\uD53C\uC544\uB178","\uC2DC\uC7A5","\uB4F1\uBD88","\uACFC\uC218\uC6D0","\uAC15","\uACA8\uC6B8"],threshold:["\uB9CC\uB4E4\uB2E4","\uC2DC\uC2A4\uD15C","\uC5D0\uC774\uC804\uD2B8","\uC0AC\uB78C","\uACB0\uC815","\uBC29\uD5A5","\uC5B4\uD150\uC158","\uC2B9\uC778"],flood:["\uC2B9\uC778","\uAC80\uD1A0","\uBCD1\uD569","\uC2E4\uD328","\uB300\uAE30","\uC0C1\uD0DC","\uC7AC\uC2DC\uB3C4"],quiet:["\uC5D0\uC774\uC804\uD2B8","\uC0AC\uB78C","\uBCD1\uBAA9"],artemis:["\uB9AC\uB4DC","\uC5D0\uC774\uC804\uD2B8","\uD310\uC815\uC790"],latebris:["\uC704\uCE58","\uC640\uC774\uD30C\uC774","\uAE30\uC9C0\uAD6D"],zoomcheck:["\uD655\uC778","\uCD9C\uC11D"],investmcp:["\uC77D\uAE30"],sentence:s0(Ud.ko.sentence,["\uC9C0\uB2A5","\uD568\uAED8","\uC77C","\uACB0\uC815"])}};var nx=i=>i.length>3?[i,i.replace(/(?:'s|’s|s)$/,""),i.replace(/(?:es|ed|ing)$/,""),i.replace(/d$/,"")]:[i],ix=(i,e)=>i.toLowerCase().split(e==="en"?/[^a-z]+/:/[^가-힣a-z]+/).filter(Boolean),sx=i=>i==="en"?(e,t)=>nx(e).includes(t):(e,t)=>e.startsWith(t.length>1?t.replace(/[다기]$/,""):t);function a0(i,e){let t=i.wordEvents||[],n=new Set(t.flatMap(p=>p.anchorIds)),s=(i.wordAnchors||[]).filter(p=>n.has(p.id)).map(p=>({...p,word:(r0[e][p.beat]||[])[p.slot]})),r=new Map(s.map(p=>[p.id,p])),a=sx(e),o=new Map,l=new Map,c=new Set,h=new Set,u=(p,g)=>{let v=g+`
`+p;if(!l.has(v)){let f=ix(p,e),m=new Map;for(let y of s)y.beat===g&&y.word&&f.some(_=>a(_,y.word))&&(m.has(y.word)||m.set(y.word,[]),m.get(y.word).push(y.id));l.set(v,[...m.values()])}return l.get(v)},d={count:0};return d.update=(p,g,v)=>{c.clear();for(let f of s)!o.has(f.id)&&v(f.position)&&c.add(f.id);for(let f of t){let m=g[f.clock];if(!(m==null||m<f.at))for(let y of f.anchorIds)c.has(y)&&(o.set(y,p),c.delete(y))}d.count=o.size},d.ready=(p,g,v)=>{let f=g+`
`+p;if(h.has(f))return!0;let m=0,y=0;for(let _ of u(p,g))_.some(x=>o.has(x)&&v-o.get(x)>=_t.stone)&&m++,_.some(x=>o.has(x)||c.has(x))&&y++;return m<Math.min(2,y)?!1:(h.add(f),!0)},d.words=(p,g)=>u(p,g).map(v=>r.get(v[0]).word),d}var Qa=i=>document.querySelector(i),rx=i=>[...document.querySelectorAll(i)],ax=Object.fromEntries(Cn.map((i,e)=>[i.id,e]));function o0({glide:i,sound:e,text:t,onJump:n}){let s=Qa(".rail"),r=Qa(".rail .dot"),a=rx(".rail a"),o=Qa(".hud .who"),l=Qa(".hud .sound"),c={pending:null,current:-1};c.go=(p,g)=>{let v=ax[p];return v===void 0?!1:(n&&n(v),i.go(v),c.pending=g?p:null,!0)},a.forEach(p=>p.addEventListener("click",g=>{g.preventDefault(),c.go(p.hash.slice(1),g.detail===0)})),o.addEventListener("click",p=>{p.preventDefault(),c.go("threshold")});let h=Qa(".skip");h&&h.addEventListener("click",p=>{p.preventDefault(),c.go(h.hash.slice(1),!0)}),addEventListener("hashchange",()=>{c.go(location.hash.slice(1),!1)&&history.replaceState(null,"",location.pathname+location.search)});let u=()=>{l.setAttribute("aria-pressed",String(e.on)),l.setAttribute("aria-label",e.on?l.dataset.on:l.dataset.off)};l.addEventListener("click",()=>{e.toggle(),u()}),e.onChange=u,u();let d=0;for(let p of["pointermove","pointerdown","wheel","keydown"])addEventListener(p,()=>{d=0},{passive:!0});return c.update=({p,at:g,launched:v,aspect:f,dt:m})=>{s.classList.toggle("on",v),d=g>=0?d+m:0,s.classList.toggle("idle",d>=2);let y=s.getBoundingClientRect();if(f==="phone"?r.style.transform=`translateX(${(et(p)*y.width).toFixed(1)}px)`:r.style.transform=`translateY(${(et(p)*y.height).toFixed(1)}px)`,g!==c.current&&(a.forEach((_,x)=>{x===g?_.setAttribute("aria-current","step"):_.removeAttribute("aria-current")}),c.current=g),c.pending&&t.active===c.pending){let _=document.getElementById(c.pending);_&&_.classList.contains("on")&&(_.focus({preventScroll:!0}),c.pending=null)}},c}var Ln=i=>10**(i/20),l0="v5.sound";function c0(){let i=null;try{i=localStorage.getItem(l0)}catch{}let e={on:!1,armed:i!=="off",ctx:null,onChange:null},t=null,n=null,s=!1,r=!1,a=0;function o(f,m,y=!0){let _=Math.floor(f.sampleRate*m),x=f.createBuffer(2,_,f.sampleRate);for(let M=0;M<2;M++){let w=x.getChannelData(M),b=0,S=0,F=0;for(let I=0;I<_;I++){let T=Math.random()*2-1;if(!y){w[I]=T;continue}b=.99765*b+T*.099,S=.963*S+T*.2965,F=.57*F+T*1.0526,w[I]=(b+S+F+T*.1848)*.2}}return x}function l(f,m){let y=Math.floor(f.sampleRate*m),_=f.createBuffer(2,y,f.sampleRate);for(let x=0;x<2;x++){let M=_.getChannelData(x),w=0;for(let b=0;b<y;b++){let S=b/f.sampleRate,F=1-Math.exp(-2*Math.PI*Math.max(180,Ht.tail.hz*Math.exp(-S/Ht.tail.s))/f.sampleRate);w+=(Math.random()*2-1-w)*F,M[b]=w*Math.sqrt((2-F)/F)*Math.exp(-6.9*S/m)*(S<.012?S/.012:1)}}return _}function c(f,m){let y=f.createBufferSource();return y.buffer=m,y.loop=!0,y.loopStart=0,y.loopEnd=m.duration,y.start(),y}function h(){let f=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"playback"}),m=f.createGain();m.gain.value=0;let y=f.createDynamicsCompressor();y.threshold.value=-14,y.ratio.value=3,y.attack.value=.01,y.release.value=.4,m.connect(y).connect(f.destination);let _=f.createConvolver();_.buffer=l(f,Ht.reverb);let x=f.createDelay(.5);x.delayTime.value=Ht.predelay;let M=f.createGain();M.gain.value=.55,M.connect(x).connect(_).connect(m);let w=f.createGain();w.connect(m);let b=(Et,st)=>{let rt=f.createGain();if(rt.gain.value=Et,rt.connect(w),st){let bt=f.createGain();bt.gain.value=st,rt.connect(bt).connect(M)}return rt},S=o(f,5),F=o(f,3,!1),I=b(Ln(Ht.bed),.8),T=f.createBiquadFilter();T.type="lowpass",T.frequency.value=170,T.Q.value=.4;let L=f.createOscillator(),k=f.createGain();L.frequency.value=.07,k.gain.value=50,L.connect(k).connect(T.frequency),L.start(),c(f,S).connect(T).connect(I);let P=f.createBiquadFilter();P.type="bandpass",P.frequency.value=900,P.Q.value=.6;let N=f.createGain();N.gain.value=.08,c(f,S).connect(P).connect(N).connect(I);let W=f.createGain(),H=f.createStereoPanner(),se=f.createGain(),Z=f.createGain();se.gain.value=0,Z.gain.value=Ht.send,W.connect(H).connect(se).connect(w),W.connect(Z).connect(M);let re=f.createGain();re.gain.value=0,re.connect(W);let oe=f.createOscillator();oe.frequency.value=Ht.comet,oe.connect(re),oe.start();let ve=f.createOscillator(),ue=f.createGain();ve.frequency.value=Ht.comet*2,ue.gain.value=.18,ve.connect(ue).connect(re),ve.start();let ae=f.createBiquadFilter();ae.type="bandpass",ae.frequency.value=1200,ae.Q.value=1.4;let be=f.createGain();be.gain.value=0,c(f,F).connect(ae).connect(be).connect(W);let Ae=f.createBiquadFilter();Ae.type="lowpass",Ae.frequency.value=520,Ae.Q.value=.3;let Ie=f.createBiquadFilter();Ie.type="peaking",Ie.frequency.value=160,Ie.gain.value=6;let Te=f.createGain();Te.gain.value=0,c(f,S).connect(Ae).connect(Ie).connect(Te).connect(b(1,.5));let Ge=f.createGain();Ge.gain.value=0,Ge.connect(b(1,.6));let De=f.createOscillator();De.frequency.value=Ht.gather,De.connect(Ge),De.start();let Fe=f.createOscillator(),tt=f.createGain();Fe.frequency.value=Ht.gather*1.5,tt.gain.value=.25,Fe.connect(tt).connect(Ge),Fe.start();let ft=b(1,.9),Ue=Array.from({length:5},(Et,st)=>{let rt=Math.floor(f.sampleRate*.09),bt=f.createBuffer(1,rt,f.sampleRate),en=bt.getChannelData(0),Yt=2100+st*640,Wt=Math.exp(-1/(f.sampleRate*.012)),zt=0,$t=0,X=2*Math.PI*Yt/f.sampleRate,fn=2*Wt*Math.cos(X),Ft=-Wt*Wt;for(let It=0;It<rt;It++){let Me=It<40?Math.random()*2-1:0,Dt=Me+fn*zt+Ft*$t;$t=zt,zt=Dt,en[It]=Dt*.06*Math.exp(-It/(f.sampleRate*.02))}return bt});return{ctx:f,master:m,wet:M,pan:H,near:se,tone:re,airG:be,air:ae,roar:Te,gat:Ge,fx:ft,ticks:Ue,white:F,bed:I}}function u(f,m,y){let{ctx:_,fx:x,white:M}=t,w=m||_.currentTime,b=_.createBiquadFilter();b.type="lowpass",b.frequency.value=1800,b.Q.value=.2;let S=_.createGain();S.gain.value=y,b.connect(S).connect(x),[[1,1,4.5],[2,.38,2.6],[3,.16,1.6],[4.2,.07,.9]].forEach(([L,k,P])=>{let N=_.createOscillator(),W=_.createGain();N.frequency.value=f*L*(1+(L-1)*6e-4),W.gain.setValueAtTime(0,w),W.gain.linearRampToValueAtTime(k,w+.012),W.gain.setTargetAtTime(0,w+.012,P/4),N.connect(W).connect(b),N.start(w),N.stop(w+P*1.6+.1)});let F=_.createBufferSource(),I=_.createBiquadFilter(),T=_.createGain();F.buffer=M,I.type="lowpass",I.frequency.value=900,T.gain.setValueAtTime(.12,w),T.gain.setTargetAtTime(0,w,.012),F.connect(I).connect(T).connect(b),F.start(w,Math.random()),F.stop(w+.1)}function d(){let{ctx:f,fx:m,ticks:y}=t,_=f.createBufferSource(),x=f.createStereoPanner(),M=f.createGain();_.buffer=y[Math.random()*y.length|0],_.playbackRate.value=.85+Math.random()*.3,x.pan.value=Math.random()*1.6-.8,M.gain.value=Ln(Ht.tick)*(.5+Math.random()*.5),_.connect(M).connect(x).connect(m),_.start()}function p(f){let{ctx:m,fx:y,white:_}=t,x=m.currentTime,M=m.createOscillator(),w=m.createGain();M.frequency.setValueAtTime(70,x),M.frequency.exponentialRampToValueAtTime(38,x+.9),w.gain.setValueAtTime(0,x),w.gain.linearRampToValueAtTime(Ln(Ht.impact),x+.015),w.gain.setTargetAtTime(0,x+.05,.45),M.connect(w).connect(y),M.start(x),M.stop(x+3);for(let[k,P]of Ht.partials){let N=m.createOscillator(),W=m.createGain();N.frequency.setValueAtTime(70*k,x),N.frequency.exponentialRampToValueAtTime(38*k,x+.9),W.gain.setValueAtTime(0,x),W.gain.linearRampToValueAtTime(Ln(Ht.impact+P),x+.015),W.gain.setTargetAtTime(0,x+.05,.45/k**.5),N.connect(W).connect(y),N.start(x),N.stop(x+3)}let b=m.createBufferSource(),S=m.createBiquadFilter(),F=m.createGain();b.buffer=_,S.type="lowpass",S.frequency.value=900,F.gain.setValueAtTime(Ln(Ht.impact-6),x),F.gain.setTargetAtTime(0,x,.12),b.connect(S).connect(F).connect(y),b.start(x),b.stop(x+1.2);let I=m.createBufferSource(),T=m.createBiquadFilter(),L=m.createGain();I.buffer=_,I.loop=!0,T.type="bandpass",T.Q.value=.9,T.frequency.setValueAtTime(2800,x),T.frequency.exponentialRampToValueAtTime(380,x+f),L.gain.setValueAtTime(0,x),L.gain.linearRampToValueAtTime(Ln(-22),x+.25),L.gain.setTargetAtTime(0,x+f*.55,f*.18),I.connect(T).connect(L).connect(y),I.start(x),I.stop(x+f+2)}let g=()=>r||!e.on?0:Ht.master,v=(f,m,y=.12)=>{t&&f.setTargetAtTime(m,t.ctx.currentTime,y)};return e.start=()=>{if(!e.armed||navigator.userActivation&&!navigator.userActivation.isActive)return!1;t||(t=h(),e.ctx=t.ctx),t.ctx.state!=="running"&&t.ctx.resume();let f=t.ctx.createBuffer(1,1,t.ctx.sampleRate),m=t.ctx.createBufferSource();return m.buffer=f,m.connect(t.ctx.destination),m.start(),e.on||(e.on=!0,v(t.master.gain,g(),.6),e.onChange&&e.onChange()),!0},e.toggle=()=>{e.on?(e.on=!1,e.armed=!1,v(t.master.gain,0,.15)):(e.armed=!0,e.start());try{localStorage.setItem(l0,e.armed?"on":"off")}catch{}e.onChange&&e.onChange()},e.launch=f=>{t&&e.on&&p(f)},document.addEventListener("visibilitychange",()=>{r=document.hidden,t&&v(t.master.gain,g(),r?.15:.6)}),e.update=(f,{p:m,v:y,s:_,opening:x,sentence:M,comet:w,dist:b,rest:S,W:F})=>{let I={p:m,flood:_.flood,bloom:Object.fromEntries(cs.map(oe=>[oe,_.branches[oe].bloom])),grow:cs.reduce((oe,ve)=>oe+_.branches[ve].grow,0)},T=n;if(n=I,!t||!e.on||f<=0||!T)return;let L=Math.hypot(..._.comet.vel)*Math.abs(y),k=et(L/30),P=M.phase==="still"?0:1,N=M.phase==="write";a+=((S?1:0)-a)*(1-Math.exp(-f/(S?.7:.15)));let W=1+(Ln(Ht.hold)-1)*a,H=(x.phase==="arrival"?yn(.2,.9,x.k):1)*(Ln(-38)*W+Ln(-24)*k)*P+(N?Ln(-26):0);v(t.tone.gain,H,.15),v(t.airG.gain,(Ln(-40)*W+Ln(-20)*k*k)*P,.1),v(t.air.frequency,900+3600*k,.1),v(t.pan.pan,et(w.x/Math.max(1,F)*1.6-.8,-.8,.8),.1),v(t.near.gain,Ht.near/Math.max(Ht.near,b),.06);let se=m>Gp.peak+.006;v(t.roar.gain,se?0:Ln(Ht.bed+Ht.flood)*4*et(_.flood)**1.5,se?.05:.25);let Z=Math.min(24,Math.abs(I.flood-T.flood)/f*60*(se?0:1)+Math.abs(I.grow-T.grow)/f*14);Math.random()<Z*f&&d(),v(t.gat.gain,Ln(-20)*x.gather,x.phase==="gather"?.2:.35);for(let oe of cs)T.bloom[oe]<.5&&I.bloom[oe]>=.5&&y>=0&&Ht.notes[oe].forEach((ve,ue)=>u(ve,t.ctx.currentTime+ue*.09,Ln(Ht.note)));let re=M.phase==="still"?0:1;if(v(t.bed.gain,Ln(Ht.bed)*W*re,re?1.2:.25),v(t.wet.gain,.55*re,re?1.2:.3),M.phase==="done"&&!s){s=!0;let oe=t.ctx.currentTime;[...Ht.notes.artemis,...Ht.notes.latebris,...Ht.notes.zoomcheck,...Ht.notes.investmcp].forEach((ve,ue)=>u(ve,oe+ue*.035,Ln(Ht.note-3)))}M.phase==="none"&&(s=!1)},e.state=()=>({on:e.on,armed:e.armed,ctx:t?t.ctx.state:"none"}),e}function h0(i){let e={pointer:null,gather:0,at:()=>!1,later:()=>!1,light:()=>null},t=null,n=!1,s=0,r=0,a=0,o=0,l=null,c=null,h=!1,u=0,d=f=>!(f.target.closest&&f.target.closest("a,button,input,[data-scroll]")),p=f=>{t={x:f.clientX,y:f.clientY},n||(n=!0,s=innerWidth/2,r=innerHeight/2,a=o=0)},g=(f,m)=>{l=f,c=null,h=!0,m&&p(m)};e.claim=f=>{if(Pn||l!==null||!e.at()||!d(f))return!1;let m=e.light();return!m||Math.hypot(f.clientX-m.x,f.clientY-m.y)>rr.reach?!1:(g(f.pointerId,f),!0)},e.owns=f=>l===f,addEventListener("pointerdown",f=>{if(!(Pn||!f.isPrimary)){if(f.pointerType==="mouse"){f.button===0&&d(f)&&(h=!0),p(f);return}l===null&&d(f)&&(c={id:f.pointerId,x:f.clientX,y:f.clientY,at:{x:f.clientX,y:f.clientY},t:0})}}),addEventListener("pointermove",f=>{if(!Pn){if(f.pointerType==="mouse"){p(f);return}l===f.pointerId?p(f):c&&c.id===f.pointerId&&(Math.hypot(f.clientX-c.x,f.clientY-c.y)>rr.still?c=null:c.at={x:f.clientX,y:f.clientY})}},{passive:!0});let v=f=>{if(f.pointerType==="mouse"){h=!1;return}c&&c.id===f.pointerId&&(c=null),l===f.pointerId&&(l=null,h=!1,t=null)};return addEventListener("pointerup",v),addEventListener("pointercancel",v),addEventListener("pointerout",f=>{f.pointerType==="mouse"&&!f.relatedTarget&&(t=null)}),addEventListener("blur",()=>{t=null,h=!1,l=null,c=null}),e.update=f=>{if(c&&(c.t+=f)>=rr.long&&e.at()){i.drag&&i.drag.id===c.id&&(i.drag=null);let m=c;g(m.id,null),t=m.at,n||(n=!0,s=innerWidth/2,r=innerHeight/2,a=o=0)}if(n){let m=innerWidth/2,y=innerHeight/2,_=t?t.x:m,x=t?t.y:y;[s,a]=ar(s,a,_,rr.follow,f),[r,o]=ar(r,o,x,rr.follow,f),!t&&Math.hypot(s-m,r-y)<.5&&Math.hypot(a,o)<5&&(n=!1)}return e.pointer=n?{x:s,y:r}:null,[e.gather,u]=ar(e.gather,u,h&&e.later()&&e.at()?1:0,rr.gather,f),e.gather<1e-4&&!h?e.gather=u=0:e.gather=Math.min(1,Math.max(0,e.gather)),e},e}var Ei=document.documentElement,Hi=document.querySelector(".stage canvas"),g0=()=>innerWidth/innerHeight<1?"phone":"desktop",Gd=Ei.lang==="ko"?"ko":"en",Bd={},b0={},Ds=i=>{i in Bd||(Bd[i]=+In.t.toFixed(3),b0[i]=Math.round(performance.now()))},ox=()=>({stage:Ee,sample:pi,render(){},project:()=>({x:0,y:0,w:0,h:0,visible:!1}),pick:()=>null,cometScreen:()=>({x:innerWidth/2,y:innerHeight*.45,r:0}),on(){},stats:()=>({frameMs:0,tier:"poster"}),dispose(){}}),gt=$p(),mt=Qp(),ii=t0(Ee,Bp),Jr=c0(),Vd=a0(Ee,Gd),Xn=n0(Vd,zp,Gd),eo=Kr(document.querySelector(".stage"));fetch(Es("hall/field.json")).then(i=>i.json()).then(i=>{Xn.field=i}).catch(()=>{});var Yr=document.createElement("canvas"),lx=Yr.getContext("2d");Yr.className="cut";document.querySelector(".stage").appendChild(Yr);var Ls=-1,cx=Cn.findIndex(i=>i.id==="artemis"),An=null,gi=g0(),us=!1,to=null,cc=null,zd=[0,0,0],x0=null,Zr=nc.get("scene")==="plates"||Pn?"plates":"live",hx=Zr==="plates"&&Pn,Od=null,d0=i=>{i?Ei.dataset.still=i:delete Ei.dataset.still};gt.enabled=!1;gt.onInput=mt.input;gt.onKey=mt.key;var u0={};gt.ways=()=>u0[gi]||(u0[gi]={comet:Wp(i=>Ka(i).pos),camera:Object.assign(qp(ii.rail(gi),Gi.turn),{back:ii.rail(gi).back})});mt.onPress=()=>Jr.start();mt.onLaunch=i=>{Ds("launched"),i&&Jr.start(),gt.launch(Rt.launch),Jr.launch(Rt.launch)};var dx=o0({glide:gt,sound:Jr,text:Xn,onJump:i=>mt.lt>=0?!1:(mt.done(),gt.enabled=!0,gt.place(i),ii.snap(i),!0)}),bi=h0(gt),ux=Cn.length-1;bi.at=()=>mt.lt<0?mt.phase==="hold"||mt.phase==="gather":mt.phase==="done"&&gt.at()>=0&&gt.at()<ux;bi.later=()=>mt.lt>=0;bi.light=()=>An&&!us?An.cometScreen():null;gt.claim=bi.claim;mt.owns=bi.owns;async function Hd(){for(let i of Zr==="live"?["live","plates"]:["plates"]){let e=document.createElement("canvas");e.style.opacity="0",Hi.after(e);try{let t=await(i==="live"?Op:kp)(e,{tier:nc.get("tier")||"auto",aspect:gi,lang:Gd});i==="live"&&(t.on("contextlost",()=>f0("the live scene lost its WebGL context")),t.on("tier",n=>{Ds("tier:"+n),n==="poster"&&f0("the live scene missed its frame budget at its lowest tier")})),Zr=i,to={s:t,c:e},us=!1,Ei.classList.remove("poster-only"),d0(i==="live"?null:hx?"reduce":"plates");break}catch(t){e.parentNode.removeChild(e),console.warn(`the ${i} scene is unavailable`,t&&t.message)}}!to&&!An&&(An=ox(),us=!0,Ei.classList.add("poster-only"),d0("poster"),console.warn("the poster alone is shown")),Ds("ready"),mt.start()}var f0=i=>{Zr!=="plates"&&(console.warn(`${i}; the keyframes take over`),Zr="plates",Hd())},fx=()=>{let{s:i,c:e}=to;to=null,An&&An.dispose&&An.dispose(),e.style.opacity=Hi.style.opacity,Hi.parentNode.removeChild(Hi),Hi=e,An=i};addEventListener("resize",()=>{let i=g0();i!==gi&&(gi=i,Hd())});var kd=Cn.findIndex(i=>i.id===location.hash.slice(1));kd>0&&(mt.done(),gt.enabled=!0,gt.place(kd),ii.snap(kd));var ni={n:0,sum:0,long:0,worst:0,last:0},p0=!1,m0=!1,px=()=>{let i=document.querySelector(".poster img");return i&&i.getAnimations?i.getAnimations():[]};function v0(i){if(requestAnimationFrame(v0),ni.last){let M=i-ni.last;ni.n++,ni.sum+=M,M>25&&ni.long++,ni.worst=Math.max(ni.worst,M)}ni.last=i;let e=In.tick(i);if(In.manualMode&&!m0&&(m0=!0,mt.lt<0&&mt.ot<=Rt.live&&(mt.ot=0)),In.manualMode&&mt.ot<=Rt.live+Rt.crossfade+.1)for(let M of px())M.pause(),M.currentTime=mt.ot*1e3;if(e<=0&&p0||(mt.update(e),mt.lt>=0&&!gt.enabled&&(gt.enabled=!0),gt.update(e),to&&fx(),!An))return;p0=!0;let t=innerWidth,n=innerHeight,s=gt.pos,r=gt.p(),a=gt.v(),o=An.sample(r);bi.update(e);let l={phase:mt.phase,k:mt.phase==="launch"?gt.launchK():mt.k},c=l.phase==="arrival"||l.phase==="hold"||l.phase==="gather",h=As({opening:l},o);zd=h;let u=us?"poster":An.stats().tier==="poster"?"plates":null,d=ii.update(e,{u:s,aspect:gi,flood:o.flood,head:h,locked:c,still:!!u,t:In.t,w:t,h:n,cam:gt.c,camVel:gt.vc,sway:gt.sway(),share:gt.share(),rest:gt.at()>=0,arrival:l.phase==="arrival"?l.k:1}),p={t:In.t,dt:e,p:r,v:a,opening:l,gather:Math.max(mt.gather,bi.gather),camera:d,hover:Xn.hover,pointer:bi.pointer,sentence:{k:Xn.sentence.k,pathPx:Xn.sentence.pathPx},reducedMotion:Pn};An.render(p),eo.update(d,r,gi);{let M=eo.screen(h);x0=[+(M.x/t).toFixed(4),+(M.y/n).toFixed(4),M.visible?1:0]}if(gt.cut!==null){let M=gt.cut;Yr.width=Hi.width,Yr.height=Hi.height,lx.drawImage(Hi,0,0),gt.place(M),ii.snap(M),Ls=0,Ds("cut")}else Ls>=0&&(Ls+=e);Yr.style.opacity=Ls>=0&&Ls<Ai.cut?(1-ds(Ls/Ai.cut)).toFixed(3):"0",us||Ds("frame");let g=gt.at(),v=g>=0&&Math.abs(ii.uc-g)<.002?g:-1,f=Ls===0?-1:gt.settling();cc=g===cx?cc===null?0:cc+e:null;let m=mt.lt>=0,y=M=>{let w=eo.screen(M);return w.visible&&w.x>=0&&w.x<=t&&w.y>=0&&w.y<=n};Vd.update(In.t,{arrival:m?1/0:mt.ot,launch:m?mt.lt:null,progress:r,artemis:cc},y),Xn.update(e,{t:In.t,u:s,s:o,scene:An,view:eo,canvas:Hi,comet:eo.screen(h),opening:mt,at:g,settle:f,aspect:gi,W:t,H:n,still:u,sweep:ii.sweep,reach:ii.reach,carry:M=>ii.carry(M||h,t,n)}),dx.update({p:r,at:g,launched:mt.lt>=0,aspect:gi,dt:e}),Ei.dataset.still&&(Od??(Od=s),Math.abs(s-Od)>.5&&Ei.classList.add("moved"));let _=d.position,x=Math.hypot(h[0]-_[0],h[1]-_[1],h[2]-_[2]);Jr.update(e,{p:r,v:a,s:o,opening:mt,sentence:Xn,comet:An.cometScreen(),dist:x,rest:v>=0,W:t}),us||(Hi.style.opacity=mt.crossfade.toFixed(3),mt.crossfade>=1&&!Ei.classList.contains("live")&&(Ei.classList.add("live"),Ds("live"))),mt.ot>=Rt.arrival[1]&&!Ei.classList.contains("ready")&&(Ei.classList.add("ready"),Ds("held")),Xn.phase==="done"&&Ds("written")}requestAnimationFrame(v0);Hd();var mx=()=>{let i=gt.at();return i>=0?Cn[i].id:null},gx=()=>{if(!An||us)return null;let i=An.cometScreen();return[+i.x.toFixed(1),+i.y.toFixed(1)]};window.__v5={clock:In,report(){let i=An?An.stats():{frameMs:0,tier:"none"},e=ii.camera;return{phase:mt.phase,k:+mt.k.toFixed(4),ot:+mt.ot.toFixed(3),lt:+mt.lt.toFixed(3),gather:+mt.gather.toFixed(3),u:+gt.pos.toFixed(5),p:+gt.p().toFixed(5),v:+gt.v().toFixed(5),vel:+gt.vel.toFixed(5),target:gt.target,camU:+gt.c.toFixed(5),stop:mx(),uc:+ii.uc.toFixed(5),cam:e&&e.position.map(t=>+t.toFixed(3)),fov:e&&+e.fov.toFixed(2),look:e&&e.target.map(t=>+t.toFixed(3)),shift:e&&+(e.shift||0).toFixed(4),head:zd.map(t=>+t.toFixed(3)),lean:+ii.lean.toFixed(4),seen:x0,drawn:gx(),hand:{pointer:bi.pointer&&[+bi.pointer.x.toFixed(1),+bi.pointer.y.toFixed(1)],gather:+bi.gather.toFixed(3)},headRaw:zd.slice(),camRaw:e&&e.position.slice(),lookRaw:e&&e.target.slice(),moves:gt.moves.list.map(t=>`${t.i}>${t.j}@${t.t0.toFixed(4)}:${t.s.D}`),active:Xn.active,held:Xn.held,placed:Xn.placed,settle:gt.settling(),lit:Vd.count,sentence:{phase:Xn.phase,k:+Xn.sentence.k.toFixed(3),path:Xn.sentence.pathPx,fit:Xn.fit},scene:us?"poster":Zr,tier:i.tier,frameMs:+(i.frameMs||0).toFixed(2),aspect:gi,reduce:Pn,poster:us,frames:{n:ni.n,mean:ni.n?+(ni.sum/ni.n).toFixed(2):0,long:ni.long,worst:+ni.worst.toFixed(1)},sound:Jr.state(),marks:{...Bd},marksMs:{...b0}}},seek(i){mt.done(),gt.enabled=!0,gt.place(i),ii.snap(i),Ls=-1},seekP(i){this.seek(rc(i))},skipIntro(){mt.done(),gt.enabled=!0},yes(){mt.skip(),mt.launch(!1)},glide:gt,opening:mt};
