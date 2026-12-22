var Ep=Object.defineProperty;var yf=(n,e)=>{for(var t in e)Ep(n,t,{get:e[t],enumerable:!0})};var rf={};yf(rf,{$:()=>ae,H:()=>Ta,MAT:()=>Wn,brand:()=>es,closeWin:()=>Pa,core:()=>ka,dbg:()=>IM,enter:()=>Sn,esc:()=>Yt,frame:()=>qh,goRoom:()=>Qr,hint:()=>qn,hooks:()=>Ut,hourTo:()=>ts,kick:()=>ot,match:()=>Ul,measure:()=>Bl,note:()=>Xa,num:()=>qa,openFloor:()=>Gn,paint:()=>Dt,pick:()=>oi,planSvg:()=>nr,relang:()=>Vh,setCard:()=>ar,setPanel:()=>Xn,share:()=>Gl,st:()=>k,stName:()=>ci,stack:()=>Hn,stopTour:()=>Na,toBuilding:()=>Ci,toMaket:()=>Kh,toggleCmp:()=>jl,tour:()=>rp,tween:()=>tr,wait:()=>ri,win:()=>dn});var ru=0,Ed=1,su=2;var Bs=1,ou=2,Dr=3,Ba=0,Gt=1,At=2,Vi=0,Lr=1,js=2,Ad=3,Td=4,cu=5;var Wi=100,lu=101,du=102,hu=103,fu=104,uu=200,bu=201,pu=202,mu=203,kd=204,Rd=205,gu=206,vu=207,xu=208,yu=209,Mu=210,_u=211,wu=212,Su=213,Eu=214,Qo=0,ec=1,tc=2,_r=3,ac=4,nc=5,ic=6,rc=7,Id=0,Au=1,Tu=2,nn=0,Cd=1,Nd=2,Pd=3,Dd=4,Gs=5,Ld=6,Fd=7;var Ud=300,ti=301,yi=302,Hs=303,Vs=304,wr=1e3,en=1001,sc=1002,Mt=1003,Rc=1004;var zd=1005;var jt=1006,ku=1007;var Dn=1008;var Sa=1009,Od=1010,Bd=1011,Fr=1012,Ic=1013,ja=1014,Ga=1015,pa=1016,Cc=1017,Nc=1018,qi=1020,jd=35902,Gd=35899,Hd=1021,Vd=1022,Mn=1023,Rn=1026,Ln=1027,Pc=1028,Dc=1029,Mi=1030,Lc=1031;var Fc=1033,Ws=33776,qs=33777,Xs=33778,Js=33779,Uc=35840,zc=35841,Oc=35842,Bc=35843,jc=36196,Gc=37492,Hc=37496,Vc=37488,Wc=37489,Ks=37490,qc=37491,Xc=37808,Jc=37809,Kc=37810,Yc=37811,$c=37812,Zc=37813,Qc=37814,el=37815,tl=37816,al=37817,nl=37818,il=37819,rl=37820,sl=37821,ol=36492,cl=36494,ll=36495,dl=36283,hl=36284,Ys=36285,fl=36286;var fs=2300,oc=2301,Yo=2302,bd=2303,pd=2400,md=2401,gd=2402;var Ru=3200;var Wd=0,Iu=1,ma="",qt="srgb",us="srgb-linear",bs="linear",lt="srgb";var $o=7680;var Cu=519,Nu=512,Pu=513,Du=514,qd=515,Lu=516,Fu=517,Xd=518,Jd=519,Kd=35044;var Yd="300 es",tn=2e3,ps=2001;function Ap(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Tp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Tp.Float16Array=Float16Array);function kp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Sr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Uu(){let n=Sr("canvas");return n.style.display="block",n}var Mf={},Er=null;function ms(...n){let e="THREE."+n.shift();Er?Er("log",e,...n):console.log(e,...n)}function zu(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Fe(...n){n=zu(n);let e="THREE."+n.shift();if(Er)Er("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ne(...n){n=zu(n);let e="THREE."+n.shift();if(Er)Er("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function kn(...n){let e=n.join(" ");e in Mf||(Mf[e]=!0,Fe(...n))}function Ou(n,e,t){return new Promise(function(a,i){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:a()}}setTimeout(r,t)})}var Bu={[Qo]:Qo,[tc]:ic,[ac]:ac,[_r]:nc,[ec]:ec,[ic]:tc,[rc]:rc,[nc]:_r},In=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let a=this._listeners;a[e]===void 0&&(a[e]=[]),a[e].indexOf(t)===-1&&a[e].push(t)}hasEventListener(e,t){let a=this._listeners;return a===void 0?!1:a[e]!==void 0&&a[e].indexOf(t)!==-1}removeEventListener(e,t){let a=this._listeners;if(a===void 0)return;let i=a[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let a=t[e.type];if(a!==void 0){e.target=this;let i=a.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,e);e.target=null}}},ha=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_f=1234567,ds=Math.PI/180,Ar=180/Math.PI;function _i(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(ha[n&255]+ha[n>>8&255]+ha[n>>16&255]+ha[n>>24&255]+"-"+ha[e&255]+ha[e>>8&255]+"-"+ha[e>>16&15|64]+ha[e>>24&255]+"-"+ha[t&63|128]+ha[t>>8&255]+"-"+ha[t>>16&255]+ha[t>>24&255]+ha[a&255]+ha[a>>8&255]+ha[a>>16&255]+ha[a>>24&255]).toLowerCase()}function We(n,e,t){return Math.max(e,Math.min(t,n))}function $d(n,e){return(n%e+e)%e}function Rp(n,e,t,a,i){return a+(n-e)*(i-a)/(t-e)}function Ip(n,e,t){return n!==e?(t-n)/(e-n):0}function hs(n,e,t){return(1-t)*n+t*e}function Cp(n,e,t,a){return hs(n,e,1-Math.exp(-t*a))}function Np(n,e=1){return e-Math.abs($d(n,e*2)-e)}function Pp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Dp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Lp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Fp(n,e){return n+Math.random()*(e-n)}function Up(n){return n*(.5-Math.random())}function zp(n){n!==void 0&&(_f=n);let e=_f+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Op(n){return n*ds}function Bp(n){return n*Ar}function jp(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Gp(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function $s(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Hp(n,e,t,a,i){let r=Math.cos,s=Math.sin,o=r(t/2),c=s(t/2),l=r((e+a)/2),d=s((e+a)/2),u=r((e-a)/2),f=s((e-a)/2),b=r((a-e)/2),m=s((a-e)/2);switch(i){case"XYX":n.set(o*d,c*u,c*f,o*l);break;case"YZY":n.set(c*f,o*d,c*u,o*l);break;case"ZXZ":n.set(c*u,c*f,o*d,o*l);break;case"XZX":n.set(o*d,c*m,c*b,o*l);break;case"YXY":n.set(c*b,o*d,c*m,o*l);break;case"ZYZ":n.set(c*m,c*b,o*d,o*l);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ul(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zd(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=ul(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Qd(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=ul(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var eh={DEG2RAD:ds,RAD2DEG:Ar,generateUUID:_i,clamp:We,euclideanModulo:$d,mapLinear:Rp,inverseLerp:Ip,lerp:hs,damp:Cp,pingpong:Np,smoothstep:Pp,smootherstep:Dp,randInt:Lp,randFloat:Fp,randFloatSpread:Up,seededRandom:zp,degToRad:Op,radToDeg:Bp,isPowerOfTwo:jp,ceilPowerOfTwo:Gp,floorPowerOfTwo:$s,setQuaternionFromProperEuler:Hp,normalize:Qd,denormalize:Zd},rh=class rh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,a=this.y,i=e.elements;return this.x=i[0]*t+i[3]*a+i[6],this.y=i[1]*t+i[4]*a+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let a=this.length();return this.divideScalar(a||1).multiplyScalar(We(a,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let a=this.dot(e)/t;return Math.acos(We(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,a=this.y-e.y;return t*t+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let a=Math.cos(t),i=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*a-s*i+e.x,this.y=r*i+s*a+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};rh.prototype.isVector2=!0;var Oe=rh,Ra=class{constructor(e=0,t=0,a=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=a,this._w=i}static slerpFlat(e,t,a,i,r,s,o){let c=a[i+0],l=a[i+1],d=a[i+2],u=a[i+3],f=r[s+0],b=r[s+1],m=r[s+2],g=r[s+3];if(u!==g||c!==f||l!==b||d!==m){let h=c*f+l*b+d*m+u*g;h<0&&(f=-f,b=-b,m=-m,g=-g,h=-h);let p=1-o;if(h<.9995){let y=Math.acos(h),S=Math.sin(y);p=Math.sin(p*y)/S,o=Math.sin(o*y)/S,c=c*p+f*o,l=l*p+b*o,d=d*p+m*o,u=u*p+g*o}else{c=c*p+f*o,l=l*p+b*o,d=d*p+m*o,u=u*p+g*o;let y=1/Math.sqrt(c*c+l*l+d*d+u*u);c*=y,l*=y,d*=y,u*=y}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,a,i,r,s){let o=a[i],c=a[i+1],l=a[i+2],d=a[i+3],u=r[s],f=r[s+1],b=r[s+2],m=r[s+3];return e[t]=o*m+d*u+c*b-l*f,e[t+1]=c*m+d*f+l*u-o*b,e[t+2]=l*m+d*b+o*f-c*u,e[t+3]=d*m-o*u-c*f-l*b,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,a,i){return this._x=e,this._y=t,this._z=a,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let a=e._x,i=e._y,r=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(a/2),d=o(i/2),u=o(r/2),f=c(a/2),b=c(i/2),m=c(r/2);switch(s){case"XYZ":this._x=f*d*u+l*b*m,this._y=l*b*u-f*d*m,this._z=l*d*m+f*b*u,this._w=l*d*u-f*b*m;break;case"YXZ":this._x=f*d*u+l*b*m,this._y=l*b*u-f*d*m,this._z=l*d*m-f*b*u,this._w=l*d*u+f*b*m;break;case"ZXY":this._x=f*d*u-l*b*m,this._y=l*b*u+f*d*m,this._z=l*d*m+f*b*u,this._w=l*d*u-f*b*m;break;case"ZYX":this._x=f*d*u-l*b*m,this._y=l*b*u+f*d*m,this._z=l*d*m-f*b*u,this._w=l*d*u+f*b*m;break;case"YZX":this._x=f*d*u+l*b*m,this._y=l*b*u+f*d*m,this._z=l*d*m-f*b*u,this._w=l*d*u-f*b*m;break;case"XZY":this._x=f*d*u-l*b*m,this._y=l*b*u-f*d*m,this._z=l*d*m+f*b*u,this._w=l*d*u+f*b*m;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let a=t/2,i=Math.sin(a);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,a=t[0],i=t[4],r=t[8],s=t[1],o=t[5],c=t[9],l=t[2],d=t[6],u=t[10],f=a+o+u;if(f>0){let b=.5/Math.sqrt(f+1);this._w=.25/b,this._x=(d-c)*b,this._y=(r-l)*b,this._z=(s-i)*b}else if(a>o&&a>u){let b=2*Math.sqrt(1+a-o-u);this._w=(d-c)/b,this._x=.25*b,this._y=(i+s)/b,this._z=(r+l)/b}else if(o>u){let b=2*Math.sqrt(1+o-a-u);this._w=(r-l)/b,this._x=(i+s)/b,this._y=.25*b,this._z=(c+d)/b}else{let b=2*Math.sqrt(1+u-a-o);this._w=(s-i)/b,this._x=(r+l)/b,this._y=(c+d)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let a=e.dot(t)+1;return a<1e-8?(a=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=a):(this._x=0,this._y=-e.z,this._z=e.y,this._w=a)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=a),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let a=this.angleTo(e);if(a===0)return this;let i=Math.min(1,t/a);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let a=e._x,i=e._y,r=e._z,s=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=a*d+s*o+i*l-r*c,this._y=i*d+s*c+r*o-a*l,this._z=r*d+s*l+a*c-i*o,this._w=s*d-a*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){let a=e._x,i=e._y,r=e._z,s=e._w,o=this.dot(e);o<0&&(a=-a,i=-i,r=-r,s=-s,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+a*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+s*t,this._onChangeCallback()}else this._x=this._x*c+a*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+s*t,this.normalize();return this}slerpQuaternions(e,t,a){return this.copy(e).slerp(t,a)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),a=Math.random(),i=Math.sqrt(1-a),r=Math.sqrt(a);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},sh=class sh{constructor(e=0,t=0,a=0){this.x=e,this.y=t,this.z=a}set(e,t,a){return a===void 0&&(a=this.z),this.x=e,this.y=t,this.z=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,a=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*a+r[6]*i,this.y=r[1]*t+r[4]*a+r[7]*i,this.z=r[2]*t+r[5]*a+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,a=this.y,i=this.z,r=e.elements,s=1/(r[3]*t+r[7]*a+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*a+r[8]*i+r[12])*s,this.y=(r[1]*t+r[5]*a+r[9]*i+r[13])*s,this.z=(r[2]*t+r[6]*a+r[10]*i+r[14])*s,this}applyQuaternion(e){let t=this.x,a=this.y,i=this.z,r=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*i-o*a),d=2*(o*t-r*i),u=2*(r*a-s*t);return this.x=t+c*l+s*u-o*d,this.y=a+c*d+o*l-r*u,this.z=i+c*u+r*d-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,a=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*a+r[8]*i,this.y=r[1]*t+r[5]*a+r[9]*i,this.z=r[2]*t+r[6]*a+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let a=this.length();return this.divideScalar(a||1).multiplyScalar(We(a,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this.z=e.z+(t.z-e.z)*a,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let a=e.x,i=e.y,r=e.z,s=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*s-a*c,this.z=a*o-i*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let a=e.dot(this)/t;return this.copy(e).multiplyScalar(a)}projectOnPlane(e){return ql.copy(this).projectOnVector(e),this.sub(ql)}reflect(e){return this.sub(ql.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let a=this.dot(e)/t;return Math.acos(We(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,a=this.y-e.y,i=this.z-e.z;return t*t+a*a+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,a){let i=Math.sin(t)*e;return this.x=i*Math.sin(a),this.y=Math.cos(t)*e,this.z=i*Math.cos(a),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,a){return this.x=e*Math.sin(t),this.y=a,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),a=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=a,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,a=Math.sqrt(1-t*t);return this.x=a*Math.cos(e),this.y=t,this.z=a*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};sh.prototype.isVector3=!0;var B=sh,ql=new B,wf=new Ra,oh=class oh{constructor(e,t,a,i,r,s,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,a,i,r,s,o,c,l)}set(e,t,a,i,r,s,o,c,l){let d=this.elements;return d[0]=e,d[1]=i,d[2]=o,d[3]=t,d[4]=r,d[5]=c,d[6]=a,d[7]=s,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,a=e.elements;return t[0]=a[0],t[1]=a[1],t[2]=a[2],t[3]=a[3],t[4]=a[4],t[5]=a[5],t[6]=a[6],t[7]=a[7],t[8]=a[8],this}extractBasis(e,t,a){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let a=e.elements,i=t.elements,r=this.elements,s=a[0],o=a[3],c=a[6],l=a[1],d=a[4],u=a[7],f=a[2],b=a[5],m=a[8],g=i[0],h=i[3],p=i[6],y=i[1],S=i[4],x=i[7],_=i[2],M=i[5],v=i[8];return r[0]=s*g+o*y+c*_,r[3]=s*h+o*S+c*M,r[6]=s*p+o*x+c*v,r[1]=l*g+d*y+u*_,r[4]=l*h+d*S+u*M,r[7]=l*p+d*x+u*v,r[2]=f*g+b*y+m*_,r[5]=f*h+b*S+m*M,r[8]=f*p+b*x+m*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],a=e[1],i=e[2],r=e[3],s=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*s*d-t*o*l-a*r*d+a*o*c+i*r*l-i*s*c}invert(){let e=this.elements,t=e[0],a=e[1],i=e[2],r=e[3],s=e[4],o=e[5],c=e[6],l=e[7],d=e[8],u=d*s-o*l,f=o*c-d*r,b=l*r-s*c,m=t*u+a*f+i*b;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=u*g,e[1]=(i*l-d*a)*g,e[2]=(o*a-i*s)*g,e[3]=f*g,e[4]=(d*t-i*c)*g,e[5]=(i*r-o*t)*g,e[6]=b*g,e[7]=(a*c-l*t)*g,e[8]=(s*t-a*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,a,i,r,s,o){let c=Math.cos(r),l=Math.sin(r);return this.set(a*c,a*l,-a*(c*s+l*o)+s+e,-i*l,i*c,-i*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xl.makeScale(e,t)),this}rotate(e){return kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xl.makeRotation(-e)),this}translate(e,t){return kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),a=Math.sin(e);return this.set(t,-a,0,a,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,a=e.elements;for(let i=0;i<9;i++)if(t[i]!==a[i])return!1;return!0}fromArray(e,t=0){for(let a=0;a<9;a++)this.elements[a]=e[a+t];return this}toArray(e=[],t=0){let a=this.elements;return e[t]=a[0],e[t+1]=a[1],e[t+2]=a[2],e[t+3]=a[3],e[t+4]=a[4],e[t+5]=a[5],e[t+6]=a[6],e[t+7]=a[7],e[t+8]=a[8],e}clone(){return new this.constructor().fromArray(this.elements)}};oh.prototype.isMatrix3=!0;var Be=oh,Xl=new Be,Sf=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ef=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vp(){let n={enabled:!0,workingColorSpace:us,spaces:{},convert:function(i,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===lt&&(i.r=Qn(i.r),i.g=Qn(i.g),i.b=Qn(i.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===lt&&(i.r=Mr(i.r),i.g=Mr(i.g),i.b=Mr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ma?bs:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,s){return i.copy(this.spaces[s].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],a=[.3127,.329];return n.define({[us]:{primaries:e,whitePoint:a,transfer:bs,toXYZ:Sf,fromXYZ:Ef,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:a,transfer:lt,toXYZ:Sf,fromXYZ:Ef,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),n}var tt=Vp();function Qn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Mr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ir,cc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let a;if(e instanceof HTMLCanvasElement)a=e;else{ir===void 0&&(ir=Sr("canvas")),ir.width=e.width,ir.height=e.height;let i=ir.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),a=ir}return a.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Sr("canvas");t.width=e.width,t.height=e.height;let a=t.getContext("2d");a.drawImage(e,0,0,e.width,e.height);let i=a.getImageData(0,0,e.width,e.height),r=i.data;for(let s=0;s<r.length;s++)r[s]=Qn(r[s]/255)*255;return a.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let a=0;a<t.length;a++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[a]=Math.floor(Qn(t[a]/255)*255):t[a]=Qn(t[a]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Wp=0,Tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=_i(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let a={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let s=0,o=i.length;s<o;s++)i[s].isDataTexture?r.push(Jl(i[s].image)):r.push(Jl(i[s]))}else r=Jl(i);a.url=r}return t||(e.images[this.uuid]=a),a}};function Jl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?cc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var qp=0,Kl=new B,ba=class n extends In{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,a=en,i=en,r=jt,s=Dn,o=Mn,c=Sa,l=n.DEFAULT_ANISOTROPY,d=ma){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=_i(),this.name="",this.source=new Tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=a,this.wrapT=i,this.magFilter=r,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kl).x}get height(){return this.source.getSize(Kl).y}get depth(){return this.source.getSize(Kl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let a=e[t];if(a===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&a&&i.isVector2&&a.isVector2||i&&a&&i.isVector3&&a.isVector3||i&&a&&i.isMatrix3&&a.isMatrix3?i.copy(a):this[t]=a}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),t||(e.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ud)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wr:e.x=e.x-Math.floor(e.x);break;case en:e.x=e.x<0?0:1;break;case sc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wr:e.y=e.y-Math.floor(e.y);break;case en:e.y=e.y<0?0:1;break;case sc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ba.DEFAULT_IMAGE=null;ba.DEFAULT_MAPPING=Ud;ba.DEFAULT_ANISOTROPY=1;var ch=class ch{constructor(e=0,t=0,a=0,i=1){this.x=e,this.y=t,this.z=a,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,a,i){return this.x=e,this.y=t,this.z=a,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,a=this.y,i=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*a+s[8]*i+s[12]*r,this.y=s[1]*t+s[5]*a+s[9]*i+s[13]*r,this.z=s[2]*t+s[6]*a+s[10]*i+s[14]*r,this.w=s[3]*t+s[7]*a+s[11]*i+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=We(e.w,-1,1);this.w=2*Math.acos(t);let a=Math.sqrt(1-t*t);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/a,this.y=e.y/a,this.z=e.z/a),this}setAxisAngleFromRotationMatrix(e){let t,a,i,r,c=e.elements,l=c[0],d=c[4],u=c[8],f=c[1],b=c[5],m=c[9],g=c[2],h=c[6],p=c[10];if(Math.abs(d-f)<.01&&Math.abs(u-g)<.01&&Math.abs(m-h)<.01){if(Math.abs(d+f)<.1&&Math.abs(u+g)<.1&&Math.abs(m+h)<.1&&Math.abs(l+b+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,x=(b+1)/2,_=(p+1)/2,M=(d+f)/4,v=(u+g)/4,w=(m+h)/4;return S>x&&S>_?S<.01?(a=0,i=.707106781,r=.707106781):(a=Math.sqrt(S),i=M/a,r=v/a):x>_?x<.01?(a=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),a=M/i,r=w/i):_<.01?(a=.707106781,i=.707106781,r=0):(r=Math.sqrt(_),a=v/r,i=w/r),this.set(a,i,r,t),this}let y=Math.sqrt((h-m)*(h-m)+(u-g)*(u-g)+(f-d)*(f-d));return Math.abs(y)<.001&&(y=1),this.x=(h-m)/y,this.y=(u-g)/y,this.z=(f-d)/y,this.w=Math.acos((l+b+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let a=this.length();return this.divideScalar(a||1).multiplyScalar(We(a,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,a){return this.x=e.x+(t.x-e.x)*a,this.y=e.y+(t.y-e.y)*a,this.z=e.z+(t.z-e.z)*a,this.w=e.w+(t.w-e.w)*a,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ch.prototype.isVector4=!0;var $e=ch,lc=class extends In{constructor(e=1,t=1,a={}){super(),a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},a),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=a.depth,this.scissor=new $e(0,0,e,t),this.scissorTest=!1,this.viewport=new $e(0,0,e,t),this.textures=[];let i=a.count;for(let r=0;r<i;r++)this.textures[r]=new ba({width:e,height:t,depth:a.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(a),this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveColorBuffer=a.resolveColorBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this.storeMultisampledColorBuffer=a.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=a.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=a.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=a.depthTexture,this.samples=a.samples,this.multiview=a.multiview,this.useArrayDepthTexture=a.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let a=0;a<this.textures.length;a++)this.textures[a].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,a=1){if(this.width!==e||this.height!==t||this.depth!==a){this.width=e,this.height=t,this.depth=a;for(let r=0,s=this.textures.length;r<s;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=a,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=a),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,a=e.textures.length;t<a;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Tr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ta=class extends lc{constructor(e=1,t=1,a={}){super(e,t,a),this.isWebGLRenderTarget=!0}},gs=class extends ba{constructor(e=null,t=1,a=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:a,depth:i},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var dc=class extends ba{constructor(e=null,t=1,a=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:a,depth:i},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var kc=class kc{constructor(e,t,a,i,r,s,o,c,l,d,u,f,b,m,g,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,a,i,r,s,o,c,l,d,u,f,b,m,g,h)}set(e,t,a,i,r,s,o,c,l,d,u,f,b,m,g,h){let p=this.elements;return p[0]=e,p[4]=t,p[8]=a,p[12]=i,p[1]=r,p[5]=s,p[9]=o,p[13]=c,p[2]=l,p[6]=d,p[10]=u,p[14]=f,p[3]=b,p[7]=m,p[11]=g,p[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new kc().fromArray(this.elements)}copy(e){let t=this.elements,a=e.elements;return t[0]=a[0],t[1]=a[1],t[2]=a[2],t[3]=a[3],t[4]=a[4],t[5]=a[5],t[6]=a[6],t[7]=a[7],t[8]=a[8],t[9]=a[9],t[10]=a[10],t[11]=a[11],t[12]=a[12],t[13]=a[13],t[14]=a[14],t[15]=a[15],this}copyPosition(e){let t=this.elements,a=e.elements;return t[12]=a[12],t[13]=a[13],t[14]=a[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,a){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),a.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this)}makeBasis(e,t,a){return this.set(e.x,t.x,a.x,0,e.y,t.y,a.y,0,e.z,t.z,a.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,a=e.elements,i=1/rr.setFromMatrixColumn(e,0).length(),r=1/rr.setFromMatrixColumn(e,1).length(),s=1/rr.setFromMatrixColumn(e,2).length();return t[0]=a[0]*i,t[1]=a[1]*i,t[2]=a[2]*i,t[3]=0,t[4]=a[4]*r,t[5]=a[5]*r,t[6]=a[6]*r,t[7]=0,t[8]=a[8]*s,t[9]=a[9]*s,t[10]=a[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,a=e.x,i=e.y,r=e.z,s=Math.cos(a),o=Math.sin(a),c=Math.cos(i),l=Math.sin(i),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=s*d,b=s*u,m=o*d,g=o*u;t[0]=c*d,t[4]=-c*u,t[8]=l,t[1]=b+m*l,t[5]=f-g*l,t[9]=-o*c,t[2]=g-f*l,t[6]=m+b*l,t[10]=s*c}else if(e.order==="YXZ"){let f=c*d,b=c*u,m=l*d,g=l*u;t[0]=f+g*o,t[4]=m*o-b,t[8]=s*l,t[1]=s*u,t[5]=s*d,t[9]=-o,t[2]=b*o-m,t[6]=g+f*o,t[10]=s*c}else if(e.order==="ZXY"){let f=c*d,b=c*u,m=l*d,g=l*u;t[0]=f-g*o,t[4]=-s*u,t[8]=m+b*o,t[1]=b+m*o,t[5]=s*d,t[9]=g-f*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){let f=s*d,b=s*u,m=o*d,g=o*u;t[0]=c*d,t[4]=m*l-b,t[8]=f*l+g,t[1]=c*u,t[5]=g*l+f,t[9]=b*l-m,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){let f=s*c,b=s*l,m=o*c,g=o*l;t[0]=c*d,t[4]=g-f*u,t[8]=m*u+b,t[1]=u,t[5]=s*d,t[9]=-o*d,t[2]=-l*d,t[6]=b*u+m,t[10]=f-g*u}else if(e.order==="XZY"){let f=s*c,b=s*l,m=o*c,g=o*l;t[0]=c*d,t[4]=-u,t[8]=l*d,t[1]=f*u+g,t[5]=s*d,t[9]=b*u-m,t[2]=m*u-b,t[6]=o*d,t[10]=g*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xp,e,Jp)}lookAt(e,t,a){let i=this.elements;return La.subVectors(e,t),La.lengthSq()===0&&(La.z=1),La.normalize(),di.crossVectors(a,La),di.lengthSq()===0&&(Math.abs(a.z)===1?La.x+=1e-4:La.z+=1e-4,La.normalize(),di.crossVectors(a,La)),di.normalize(),xo.crossVectors(La,di),i[0]=di.x,i[4]=xo.x,i[8]=La.x,i[1]=di.y,i[5]=xo.y,i[9]=La.y,i[2]=di.z,i[6]=xo.z,i[10]=La.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let a=e.elements,i=t.elements,r=this.elements,s=a[0],o=a[4],c=a[8],l=a[12],d=a[1],u=a[5],f=a[9],b=a[13],m=a[2],g=a[6],h=a[10],p=a[14],y=a[3],S=a[7],x=a[11],_=a[15],M=i[0],v=i[4],w=i[8],I=i[12],T=i[1],N=i[5],D=i[9],C=i[13],L=i[2],O=i[6],j=i[10],F=i[14],X=i[3],G=i[7],$=i[11],oe=i[15];return r[0]=s*M+o*T+c*L+l*X,r[4]=s*v+o*N+c*O+l*G,r[8]=s*w+o*D+c*j+l*$,r[12]=s*I+o*C+c*F+l*oe,r[1]=d*M+u*T+f*L+b*X,r[5]=d*v+u*N+f*O+b*G,r[9]=d*w+u*D+f*j+b*$,r[13]=d*I+u*C+f*F+b*oe,r[2]=m*M+g*T+h*L+p*X,r[6]=m*v+g*N+h*O+p*G,r[10]=m*w+g*D+h*j+p*$,r[14]=m*I+g*C+h*F+p*oe,r[3]=y*M+S*T+x*L+_*X,r[7]=y*v+S*N+x*O+_*G,r[11]=y*w+S*D+x*j+_*$,r[15]=y*I+S*C+x*F+_*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],a=e[4],i=e[8],r=e[12],s=e[1],o=e[5],c=e[9],l=e[13],d=e[2],u=e[6],f=e[10],b=e[14],m=e[3],g=e[7],h=e[11],p=e[15],y=c*b-l*f,S=o*b-l*u,x=o*f-c*u,_=s*b-l*d,M=s*f-c*d,v=s*u-o*d;return t*(g*y-h*S+p*x)-a*(m*y-h*_+p*M)+i*(m*S-g*_+p*v)-r*(m*x-g*M+h*v)}determinantAffine(){let e=this.elements,t=e[0],a=e[4],i=e[8],r=e[1],s=e[5],o=e[9],c=e[2],l=e[6],d=e[10];return t*(s*d-o*l)-a*(r*d-o*c)+i*(r*l-s*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,a){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=a),this}invert(){let e=this.elements,t=e[0],a=e[1],i=e[2],r=e[3],s=e[4],o=e[5],c=e[6],l=e[7],d=e[8],u=e[9],f=e[10],b=e[11],m=e[12],g=e[13],h=e[14],p=e[15],y=t*o-a*s,S=t*c-i*s,x=t*l-r*s,_=a*c-i*o,M=a*l-r*o,v=i*l-r*c,w=d*g-u*m,I=d*h-f*m,T=d*p-b*m,N=u*h-f*g,D=u*p-b*g,C=f*p-b*h,L=y*C-S*D+x*N+_*T-M*I+v*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/L;return e[0]=(o*C-c*D+l*N)*O,e[1]=(i*D-a*C-r*N)*O,e[2]=(g*v-h*M+p*_)*O,e[3]=(f*M-u*v-b*_)*O,e[4]=(c*T-s*C-l*I)*O,e[5]=(t*C-i*T+r*I)*O,e[6]=(h*x-m*v-p*S)*O,e[7]=(d*v-f*x+b*S)*O,e[8]=(s*D-o*T+l*w)*O,e[9]=(a*T-t*D-r*w)*O,e[10]=(m*M-g*x+p*y)*O,e[11]=(u*x-d*M-b*y)*O,e[12]=(o*I-s*N-c*w)*O,e[13]=(t*N-a*I+i*w)*O,e[14]=(g*S-m*_-h*y)*O,e[15]=(d*_-u*S+f*y)*O,this}scale(e){let t=this.elements,a=e.x,i=e.y,r=e.z;return t[0]*=a,t[4]*=i,t[8]*=r,t[1]*=a,t[5]*=i,t[9]*=r,t[2]*=a,t[6]*=i,t[10]*=r,t[3]*=a,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],a=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,a,i))}makeTranslation(e,t,a){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,a,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),a=Math.sin(e);return this.set(1,0,0,0,0,t,-a,0,0,a,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),a=Math.sin(e);return this.set(t,0,a,0,0,1,0,0,-a,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),a=Math.sin(e);return this.set(t,-a,0,0,a,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let a=Math.cos(t),i=Math.sin(t),r=1-a,s=e.x,o=e.y,c=e.z,l=r*s,d=r*o;return this.set(l*s+a,l*o-i*c,l*c+i*o,0,l*o+i*c,d*o+a,d*c-i*s,0,l*c-i*o,d*c+i*s,r*c*c+a,0,0,0,0,1),this}makeScale(e,t,a){return this.set(e,0,0,0,0,t,0,0,0,0,a,0,0,0,0,1),this}makeShear(e,t,a,i,r,s){return this.set(1,a,r,0,e,1,s,0,t,i,1,0,0,0,0,1),this}compose(e,t,a){let i=this.elements,r=t._x,s=t._y,o=t._z,c=t._w,l=r+r,d=s+s,u=o+o,f=r*l,b=r*d,m=r*u,g=s*d,h=s*u,p=o*u,y=c*l,S=c*d,x=c*u,_=a.x,M=a.y,v=a.z;return i[0]=(1-(g+p))*_,i[1]=(b+x)*_,i[2]=(m-S)*_,i[3]=0,i[4]=(b-x)*M,i[5]=(1-(f+p))*M,i[6]=(h+y)*M,i[7]=0,i[8]=(m+S)*v,i[9]=(h-y)*v,i[10]=(1-(f+g))*v,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,a){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return a.set(1,1,1),t.identity(),this;let s=rr.set(i[0],i[1],i[2]).length(),o=rr.set(i[4],i[5],i[6]).length(),c=rr.set(i[8],i[9],i[10]).length();r<0&&(s=-s),bn.copy(this);let l=1/s,d=1/o,u=1/c;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=d,bn.elements[5]*=d,bn.elements[6]*=d,bn.elements[8]*=u,bn.elements[9]*=u,bn.elements[10]*=u,t.setFromRotationMatrix(bn),a.x=s,a.y=o,a.z=c,this}makePerspective(e,t,a,i,r,s,o=tn,c=!1){let l=this.elements,d=2*r/(t-e),u=2*r/(a-i),f=(t+e)/(t-e),b=(a+i)/(a-i),m,g;if(c)m=r/(s-r),g=s*r/(s-r);else if(o===tn)m=-(s+r)/(s-r),g=-2*s*r/(s-r);else if(o===ps)m=-s/(s-r),g=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=b,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,a,i,r,s,o=tn,c=!1){let l=this.elements,d=2/(t-e),u=2/(a-i),f=-(t+e)/(t-e),b=-(a+i)/(a-i),m,g;if(c)m=1/(s-r),g=s/(s-r);else if(o===tn)m=-2/(s-r),g=-(s+r)/(s-r);else if(o===ps)m=-1/(s-r),g=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=b,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,a=e.elements;for(let i=0;i<16;i++)if(t[i]!==a[i])return!1;return!0}fromArray(e,t=0){for(let a=0;a<16;a++)this.elements[a]=e[a+t];return this}toArray(e=[],t=0){let a=this.elements;return e[t]=a[0],e[t+1]=a[1],e[t+2]=a[2],e[t+3]=a[3],e[t+4]=a[4],e[t+5]=a[5],e[t+6]=a[6],e[t+7]=a[7],e[t+8]=a[8],e[t+9]=a[9],e[t+10]=a[10],e[t+11]=a[11],e[t+12]=a[12],e[t+13]=a[13],e[t+14]=a[14],e[t+15]=a[15],e}};kc.prototype.isMatrix4=!0;var Ke=kc,rr=new B,bn=new Ke,Xp=new B(0,0,0),Jp=new B(1,1,1),di=new B,xo=new B,La=new B,Af=new Ke,Tf=new Ra,za=class n{constructor(e=0,t=0,a=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=a,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,a,i=this._order){return this._x=e,this._y=t,this._z=a,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,a=!0){let i=e.elements,r=i[0],s=i[4],o=i[8],c=i[1],l=i[5],d=i[9],u=i[2],f=i[6],b=i[10];switch(t){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,b),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-We(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,b),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,b),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,b),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(We(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,b));break;case"XZY":this._z=Math.asin(-We(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,b),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,a===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,a){return Af.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Af,t,a)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tf.setFromEuler(this),this.setFromQuaternion(Tf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};za.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Kp=0,kf=new B,sr=new Ra,Jn=new Ke,yo=new B,ns=new B,Yp=new B,$p=new Ra,Rf=new B(1,0,0),If=new B(0,1,0),Cf=new B(0,0,1),Nf={type:"added"},Zp={type:"removed"},or={type:"childadded",child:null},Yl={type:"childremoved",child:null},$l=!0,Zl=!0,vn=class n extends In{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new za,a=new Ra,i=new B(1,1,1);function r(){a.setFromEuler(t,!1)}function s(){t.setFromQuaternion(a,void 0,!1)}t._onChange(r),a._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ke},normalMatrix:{value:new Be}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=$l,this.matrixWorldAutoUpdate=Zl,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.multiply(sr),this}rotateOnWorldAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.premultiply(sr),this}rotateX(e){return this.rotateOnAxis(Rf,e)}rotateY(e){return this.rotateOnAxis(If,e)}rotateZ(e){return this.rotateOnAxis(Cf,e)}translateOnAxis(e,t){return kf.copy(e).applyQuaternion(this.quaternion),this.position.add(kf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rf,e)}translateY(e){return this.translateOnAxis(If,e)}translateZ(e){return this.translateOnAxis(Cf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,t,a){e.isVector3?yo.copy(e):yo.set(e,t,a);let i=this.parent;this.updateWorldMatrix(!0,!1),ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(ns,yo,this.up):Jn.lookAt(yo,ns,this.up),this.quaternion.setFromRotationMatrix(Jn),i&&(Jn.extractRotation(i.matrixWorld),sr.setFromRotationMatrix(Jn),this.quaternion.premultiply(sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nf),or.child=e,this.dispatchEvent(or),or.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zp),Yl.child=e,this.dispatchEvent(Yl),Yl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nf),or.child=e,this.dispatchEvent(or),or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let a=0,i=this.children.length;a<i;a++){let s=this.children[a].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,a=[]){this[e]===t&&a.push(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].getObjectsByProperty(e,t,a);return a}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,e,Yp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,$p,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let a=0,i=t.length;a<i;a++)t[a].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let a=0,i=t.length;a<i;a++)t[a].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,a=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*a-r[8]*i,r[13]+=a-r[1]*t-r[5]*a-r[9]*i,r[14]+=i-r[2]*t-r[6]*a-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let a=0,i=t.length;a<i;a++)t[a].updateMatrixWorld(e)}updateWorldMatrix(e,t,a=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(a=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||a)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,a=!0),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0,a)}return a}toJSON(e){let t=e===void 0||typeof e=="string",a={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=s(e.geometries),c=s(e.materials),l=s(e.textures),d=s(e.images),u=s(e.shapes),f=s(e.skeletons),b=s(e.animations),m=s(e.nodes);o.length>0&&(a.geometries=o),c.length>0&&(a.materials=c),l.length>0&&(a.textures=l),d.length>0&&(a.images=d),u.length>0&&(a.shapes=u),f.length>0&&(a.skeletons=f),b.length>0&&(a.animations=b),m.length>0&&(a.nodes=m)}return a.object=i,a;function s(o){let c=[];for(let l in o){let d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let a=0;a<e.children.length;a++){let i=e.children[a];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$l}static set DEFAULT_MATRIX_AUTO_UPDATE(e){kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$l=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zl=e}};vn.DEFAULT_UP=new B(0,1,0);var ua=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qp={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ua,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ua,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ua,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let a of e.hand.values())this._getHandJoint(t,a)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,a){let i=null,r=null,s=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let g of e.hand.values()){let h=t.getJointPose(g,a),p=this._getHandJoint(l,g);h!==null&&(p.matrix.fromArray(h.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=h.radius),p.visible=h!==null}let d=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=d.position.distanceTo(u.position),b=.02,m=.005;l.inputState.pinching&&f>b+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=b-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,a),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,a),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qp)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let a=new ua;a.matrixAutoUpdate=!1,a.visible=!1,e.joints[t.jointName]=a,e.add(a)}return e.joints[t.jointName]}},ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pn={h:0,s:0,l:0},Li={h:0,s:0,l:0};function Ql(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ze=class{constructor(e,t,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,a)}set(e,t,a){if(t===void 0&&a===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,a);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,a,i=tt.workingColorSpace){return this.r=e,this.g=t,this.b=a,tt.colorSpaceToWorking(this,i),this}setHSL(e,t,a,i=tt.workingColorSpace){if(e=$d(e,1),t=We(t,0,1),a=We(a,0,1),t===0)this.r=this.g=this.b=a;else{let r=a<=.5?a*(1+t):a+t-a*t,s=2*a-r;this.r=Ql(s,r,e+1/3),this.g=Ql(s,r,e),this.b=Ql(s,r,e-1/3)}return tt.colorSpaceToWorking(this,i),this}setStyle(e,t=qt){function a(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,s=i[1],o=i[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return a(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return a(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return a(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let a=ju[e.toLowerCase()];return a!==void 0?this.setHex(a,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}copyLinearToSRGB(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return tt.workingToColorSpace(fa.copy(this),e),Math.round(We(fa.r*255,0,255))*65536+Math.round(We(fa.g*255,0,255))*256+Math.round(We(fa.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(fa.copy(this),t);let a=fa.r,i=fa.g,r=fa.b,s=Math.max(a,i,r),o=Math.min(a,i,r),c,l,d=(o+s)/2;if(o===s)c=0,l=0;else{let u=s-o;switch(l=d<=.5?u/(s+o):u/(2-s-o),s){case a:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-a)/u+2;break;case r:c=(a-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(fa.copy(this),t),e.r=fa.r,e.g=fa.g,e.b=fa.b,e}getStyle(e=qt){tt.workingToColorSpace(fa.copy(this),e);let t=fa.r,a=fa.g,i=fa.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${a.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(a*255)},${Math.round(i*255)})`}offsetHSL(e,t,a){return this.getHSL(pn),this.setHSL(pn.h+e,pn.s+t,pn.l+a)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,a){return this.r=e.r+(t.r-e.r)*a,this.g=e.g+(t.g-e.g)*a,this.b=e.b+(t.b-e.b)*a,this}lerpHSL(e,t){this.getHSL(pn),e.getHSL(Li),pn.s===0&&(pn.h=Li.h),Li.s===0&&(Li.h=pn.h);let a=hs(pn.h,Li.h,t),i=hs(pn.s,Li.s,t),r=hs(pn.l,Li.l,t);return this.setHSL(a,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,a=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*a+r[6]*i,this.g=r[1]*t+r[4]*a+r[7]*i,this.b=r[2]*t+r[5]*a+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fa=new Ze;Ze.NAMES=ju;var Bi=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new za,this.environmentIntensity=1,this.environmentRotation=new za,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mn=new B,Kn=new B,ed=new B,Yn=new B,cr=new B,lr=new B,Pf=new B,td=new B,ad=new B,nd=new B,id=new $e,rd=new $e,sd=new $e,vs=class n{constructor(e=new B,t=new B,a=new B){this.a=e,this.b=t,this.c=a}static getNormal(e,t,a,i){i.subVectors(a,t),mn.subVectors(e,t),i.cross(mn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,a,i,r){mn.subVectors(i,t),Kn.subVectors(a,t),ed.subVectors(e,t);let s=mn.dot(mn),o=mn.dot(Kn),c=mn.dot(ed),l=Kn.dot(Kn),d=Kn.dot(ed),u=s*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,b=(l*c-o*d)*f,m=(s*d-o*c)*f;return r.set(1-b-m,m,b)}static containsPoint(e,t,a,i){return this.getBarycoord(e,t,a,i,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(e,t,a,i,r,s,o,c){return this.getBarycoord(e,t,a,i,Yn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Yn.x),c.addScaledVector(s,Yn.y),c.addScaledVector(o,Yn.z),c)}static getInterpolatedAttribute(e,t,a,i,r,s){return id.setScalar(0),rd.setScalar(0),sd.setScalar(0),id.fromBufferAttribute(e,t),rd.fromBufferAttribute(e,a),sd.fromBufferAttribute(e,i),s.setScalar(0),s.addScaledVector(id,r.x),s.addScaledVector(rd,r.y),s.addScaledVector(sd,r.z),s}static isFrontFacing(e,t,a,i){return mn.subVectors(a,t),Kn.subVectors(e,t),mn.cross(Kn).dot(i)<0}set(e,t,a){return this.a.copy(e),this.b.copy(t),this.c.copy(a),this}setFromPointsAndIndices(e,t,a,i){return this.a.copy(e[t]),this.b.copy(e[a]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,a,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,a),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),mn.cross(Kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,a,i,r){return n.getInterpolation(e,this.a,this.b,this.c,t,a,i,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let a=this.a,i=this.b,r=this.c,s,o;cr.subVectors(i,a),lr.subVectors(r,a),td.subVectors(e,a);let c=cr.dot(td),l=lr.dot(td);if(c<=0&&l<=0)return t.copy(a);ad.subVectors(e,i);let d=cr.dot(ad),u=lr.dot(ad);if(d>=0&&u<=d)return t.copy(i);let f=c*u-d*l;if(f<=0&&c>=0&&d<=0&&c-d>0)return s=c/(c-d),t.copy(a).addScaledVector(cr,s);nd.subVectors(e,r);let b=cr.dot(nd),m=lr.dot(nd);if(m>=0&&b<=m)return t.copy(r);let g=b*l-c*m;if(g<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(a).addScaledVector(lr,o);let h=d*m-b*u;if(h<=0&&u-d>=0&&b-m>=0)return Pf.subVectors(r,i),o=(u-d)/(u-d+(b-m)),t.copy(i).addScaledVector(Pf,o);let p=1/(h+g+f);return s=g*p,o=f*p,t.copy(a).addScaledVector(cr,s).addScaledVector(lr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},aa=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,a=e.length;t<a;t+=3)this.expandByPoint(gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,a=e.count;t<a;t++)this.expandByPoint(gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,a=e.length;t<a;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let a=gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(a),this.max.copy(e).add(a),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let a=e.geometry;if(a!==void 0){let r=a.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=r.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,gn):gn.fromBufferAttribute(r,s),gn.applyMatrix4(e.matrixWorld),this.expandByPoint(gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mo.copy(e.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),Mo.copy(a.boundingBox)),Mo.applyMatrix4(e.matrixWorld),this.union(Mo)}let i=e.children;for(let r=0,s=i.length;r<s;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,gn),gn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,a;return e.normal.x>0?(t=e.normal.x*this.min.x,a=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,a=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,a+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,a+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,a+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,a+=e.normal.z*this.min.z),t<=-e.constant&&a>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(is),_o.subVectors(this.max,is),dr.subVectors(e.a,is),hr.subVectors(e.b,is),fr.subVectors(e.c,is),!od(em,dr,hr,fr,_o)))return!1;hi.subVectors(hr,dr),fi.subVectors(fr,hr),Fi.subVectors(dr,fr);let t=[0,-hi.z,hi.y,0,-fi.z,fi.y,0,-Fi.z,Fi.y,hi.z,0,-hi.x,fi.z,0,-fi.x,Fi.z,0,-Fi.x,-hi.y,hi.x,0,-fi.y,fi.x,0,-Fi.y,Fi.x,0];return od(t,dr,hr,fr,_o)?(wo.crossVectors(hi,fi),t=[wo.x,wo.y,wo.z],od(t,dr,hr,fr,_o)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$n=[new B,new B,new B,new B,new B,new B,new B,new B],gn=new B,Mo=new aa,dr=new B,hr=new B,fr=new B,hi=new B,fi=new B,Fi=new B,is=new B,_o=new B,wo=new B,Ui=new B,em=[1,0,0,0,1,0,0,0,1];function od(n,e,t,a,i){for(let r=0,s=n.length-3;r<=s;r+=3){Ui.fromArray(n,r);let o=i.x*Math.abs(Ui.x)+i.y*Math.abs(Ui.y)+i.z*Math.abs(Ui.z),c=e.dot(Ui),l=t.dot(Ui),d=a.dot(Ui);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}var Bt=new B,So=new Oe,tm=0,at=class extends In{constructor(e,t,a=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=a,this.usage=Kd,this.updateRanges=[],this.gpuType=Ga,this.version=0,this._normalizationScale=e!==void 0?ul(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,a){e*=this.itemSize,a*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[a+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,a=this.count;t<a;t++)So.fromBufferAttribute(this,t),So.applyMatrix3(e),this.setXY(t,So.x,So.y);else if(this.itemSize===3)for(let t=0,a=this.count;t<a;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,a=this.count;t<a;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,a=this.count;t<a;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,a=this.count;t<a;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let a=this.array[e*this.itemSize+t];return this.normalized&&(a=this._denormalize(a)),a}setComponent(e,t,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize+t]=a,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=a,this}setXYZ(e,t,a,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),a=this._normalize(a),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=a,this.array[e+2]=i,this}setXYZW(e,t,a,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),a=this._normalize(a),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=a,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qd(e,this.array)}};var xs=class extends at{constructor(e,t,a){super(new Uint16Array(e),t,a)}};var ys=class extends at{constructor(e,t,a){super(new Uint32Array(e),t,a)}};var ft=class extends at{constructor(e,t,a){super(new Float32Array(e),t,a)}},am=new aa,rs=new B,cd=new B,wa=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let a=this.center;t!==void 0?a.copy(t):am.setFromPoints(e).getCenter(a);let i=0;for(let r=0,s=e.length;r<s;r++)i=Math.max(i,a.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let a=this.center.distanceToSquared(e);return t.copy(e),a>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rs.subVectors(e,this.center);let t=rs.lengthSq();if(t>this.radius*this.radius){let a=Math.sqrt(t),i=(a-this.radius)*.5;this.center.addScaledVector(rs,i/a),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rs.copy(e.center).add(cd)),this.expandByPoint(rs.copy(e.center).sub(cd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},nm=0,Qa=new Ke,ld=new vn,ur=new B,Fa=new aa,ss=new aa,An=new B,Eo=new B,Ao=new B,Rt=class n extends In{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ap(e)?ys:xs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,a=0){this.groups.push({start:e,count:t,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let a=this.attributes.normal;if(a!==void 0){let r=new Be().getNormalMatrix(e);a.applyNormalMatrix(r),a.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Qa.makeRotationFromQuaternion(e),this.applyMatrix4(Qa),this}rotateX(e){return Qa.makeRotationX(e),this.applyMatrix4(Qa),this}rotateY(e){return Qa.makeRotationY(e),this.applyMatrix4(Qa),this}rotateZ(e){return Qa.makeRotationZ(e),this.applyMatrix4(Qa),this}translate(e,t,a){return Qa.makeTranslation(e,t,a),this.applyMatrix4(Qa),this}scale(e,t,a){return Qa.makeScale(e,t,a),this.applyMatrix4(Qa),this}lookAt(e){return ld.lookAt(e),ld.updateMatrix(),this.applyMatrix4(ld.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let a=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];a.push(s.x,s.y,s.z||0)}this.setAttribute("position",new ft(a,3))}else{let a=Math.min(e.length,t.count);for(let i=0;i<a;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new aa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let a=0,i=t.length;a<i;a++){let r=t[a];Fa.setFromBufferAttribute(r),this.morphTargetsRelative?(Eo.addVectors(this.boundingBox.min,Fa.min),Ao.addVectors(this.boundingBox.max,Fa.max),this.boundingBox.expandByPoint(Eo),this.boundingBox.expandByPoint(Ao)):(this.boundingBox.expandByPoint(Fa.min),this.boundingBox.expandByPoint(Fa.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let a=this.boundingSphere.center;if(Fa.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){let o=t[r];ss.setFromBufferAttribute(o),this.morphTargetsRelative?(Eo.addVectors(Fa.min,ss.min),Ao.addVectors(Fa.max,ss.max),Fa.expandByPoint(Eo),Fa.expandByPoint(Ao)):(Fa.expandByPoint(ss.min),Fa.expandByPoint(ss.max))}Fa.getCenter(a);let i=0;for(let r=0,s=e.count;r<s;r++)An.fromBufferAttribute(e,r),i=Math.max(i,a.distanceToSquared(An));if(t)for(let r=0,s=t.length;r<s;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)An.fromBufferAttribute(o,l),c&&(ur.fromBufferAttribute(e,l),An.add(ur)),i=Math.max(i,a.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let a=t.position,i=t.normal,r=t.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==a.count)&&(s=new at(new Float32Array(4*a.count),4),this.setAttribute("tangent",s));let o=[],c=[],l=new Uint8Array(a.count);for(let I=0;I<a.count;I++)o[I]=new B,c[I]=new B;let d=new B,u=new B,f=new B,b=new Oe,m=new Oe,g=new Oe,h=new B,p=new B;function y(I,T,N){l[I]=l[T]=l[N]=1,d.fromBufferAttribute(a,I),u.fromBufferAttribute(a,T),f.fromBufferAttribute(a,N),b.fromBufferAttribute(r,I),m.fromBufferAttribute(r,T),g.fromBufferAttribute(r,N),u.sub(d),f.sub(d),m.sub(b),g.sub(b);let D=1/(m.x*g.y-g.x*m.y);isFinite(D)&&(h.copy(u).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(D),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(D),o[I].add(h),o[T].add(h),o[N].add(h),c[I].add(p),c[T].add(p),c[N].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let I=0,T=S.length;I<T;++I){let N=S[I],D=N.start,C=N.count;for(let L=D,O=Math.min(e.count,D+C);L<O;L+=3)y(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let x=new B,_=new B,M=new B,v=new B;function w(I){M.fromBufferAttribute(i,I),v.copy(M);let T=o[I];x.copy(T),x.sub(M.multiplyScalar(M.dot(T))).normalize(),x.lengthSq()===0&&(Math.abs(v.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(v,x).normalize()),_.crossVectors(v,T);let D=_.dot(c[I])<0?-1:1;s.setXYZW(I,x.x,x.y,x.z,D)}for(let I=0,T=a.count;I<T;++I)l[I]&&w(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let a=this.getAttribute("normal");if(a===void 0||a.count!==t.count)a=new at(new Float32Array(t.count*3),3),this.setAttribute("normal",a);else for(let f=0,b=a.count;f<b;f++)a.setXYZ(f,0,0,0);let i=new B,r=new B,s=new B,o=new B,c=new B,l=new B,d=new B,u=new B;if(e)for(let f=0,b=e.count;f<b;f+=3){let m=e.getX(f+0),g=e.getX(f+1),h=e.getX(f+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,h),d.subVectors(s,r),u.subVectors(i,r),d.cross(u),o.fromBufferAttribute(a,m),c.fromBufferAttribute(a,g),l.fromBufferAttribute(a,h),o.add(d),c.add(d),l.add(d),a.setXYZ(m,o.x,o.y,o.z),a.setXYZ(g,c.x,c.y,c.z),a.setXYZ(h,l.x,l.y,l.z)}else for(let f=0,b=t.count;f<b;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),d.subVectors(s,r),u.subVectors(i,r),d.cross(u),a.setXYZ(f+0,d.x,d.y,d.z),a.setXYZ(f+1,d.x,d.y,d.z),a.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,a=e.count;t<a;t++)An.fromBufferAttribute(e,t),An.normalize(),e.setXYZ(t,An.x,An.y,An.z)}toNonIndexed(){function e(o,c){let l=o.array,d=o.itemSize,u=o.normalized,f=new l.constructor(c.length*d),b=0,m=0;for(let g=0,h=c.length;g<h;g++){o.isInterleavedBufferAttribute?b=c[g]*o.data.stride+o.offset:b=c[g]*d;for(let p=0;p<d;p++)f[m++]=l[b++]}return new at(f,d,u)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,a=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,a);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let d=0,u=l.length;d<u;d++){let f=l[d],b=e(f,a);c.push(b)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,c=s.length;o<c;o++){let l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let a=this.attributes;for(let c in a){let l=a[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let u=0,f=l.length;u<f;u++){let b=l[u];d.push(b.toJSON(e.data))}d.length>0&&(i[c]=d,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let a=e.index;a!==null&&this.setIndex(a.clone());let i=e.attributes;for(let l in i){let d=i[l];this.setAttribute(l,d.clone(t))}let r=e.morphAttributes;for(let l in r){let d=[],u=r[l];for(let f=0,b=u.length;f<b;f++)d.push(u[f].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,d=s.length;l<d;l++){let u=s[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},hc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Kd,this.updateRanges=[],this.version=0,this.uuid=_i()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,a){e*=this.stride,a*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[a+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Df(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let a=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(a,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Df(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let a={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return a.usage=this.usage,a}};function Df(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=_i()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var _a=new B,xn=class n{constructor(e,t,a,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=a,this.normalized=i,this._normalizationScale=e!==void 0?ul(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,a=this.data.count;t<a;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix4(e),this.setXYZ(t,_a.x,_a.y,_a.z);return this}applyNormalMatrix(e){for(let t=0,a=this.count;t<a;t++)_a.fromBufferAttribute(this,t),_a.applyNormalMatrix(e),this.setXYZ(t,_a.x,_a.y,_a.z);return this}transformDirection(e){for(let t=0,a=this.count;t<a;t++)_a.fromBufferAttribute(this,t),_a.transformDirection(e),this.setXYZ(t,_a.x,_a.y,_a.z);return this}getComponent(e,t){let a=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(a=this._denormalize(a)),a}setComponent(e,t,a){return this.normalized&&(a=this._normalize(a)),this.data.array[e*this.data.stride+this.offset+t]=a,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=a,this}setXYZ(e,t,a,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),a=this._normalize(a),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=a,this.data.array[e+2]=i,this}setXYZW(e,t,a,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),a=this._normalize(a),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=a,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ms("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let a=0;a<this.count;a++){let i=a*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new at(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ms("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let a=0;a<this.count;a++){let i=a*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qd(e,this.data.array)}},dd=new B,im=new B,rm=new Be,Ua=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,a,i){return this.normal.set(e,t,a),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,a){let i=dd.subVectors(a,t).cross(im.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,a=!0){let i=e.delta(dd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return a===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),a=this.distanceToPoint(e.end);return t<0&&a>0||a<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let a=t||rm.getNormalMatrix(e),i=this.coplanarPoint(dd).applyMatrix4(e),r=this.normal.applyMatrix3(a).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},sm=0,bi=class extends In{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=_i(),this.name="",this.type="Material",this.blending=Lr,this.side=Ba,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kd,this.blendDst=Rd,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$o,this.stencilZFail=$o,this.stencilZPass=$o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let a=e[t];if(a===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(a):i&&i.isVector2&&a&&a.isVector2||i&&i.isEuler&&a&&a.isEuler||i&&i.isVector3&&a&&a.isVector3?i.copy(a):this[t]=a}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let a={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,a.blending=this.blending,a.side=this.side,a.shadowSide=this.shadowSide,a.vertexColors=this.vertexColors,a.opacity=this.opacity,a.transparent=this.transparent,a.blendSrc=this.blendSrc,a.blendDst=this.blendDst,a.blendEquation=this.blendEquation,a.blendSrcAlpha=this.blendSrcAlpha,a.blendDstAlpha=this.blendDstAlpha,a.blendEquationAlpha=this.blendEquationAlpha,a.blendColor=this.blendColor.getHex(),a.blendAlpha=this.blendAlpha,a.depthFunc=this.depthFunc,a.depthTest=this.depthTest,a.depthWrite=this.depthWrite,a.colorWrite=this.colorWrite,a.clipIntersection=this.clipIntersection,a.clipShadows=this.clipShadows,a.stencilWriteMask=this.stencilWriteMask,a.stencilFunc=this.stencilFunc,a.stencilRef=this.stencilRef,a.stencilFuncMask=this.stencilFuncMask,a.stencilFail=this.stencilFail,a.stencilZFail=this.stencilZFail,a.stencilZPass=this.stencilZPass,a.stencilWrite=this.stencilWrite,a.polygonOffset=this.polygonOffset,a.polygonOffsetFactor=this.polygonOffsetFactor,a.polygonOffsetUnits=this.polygonOffsetUnits,a.dithering=this.dithering,a.alphaTest=this.alphaTest,a.alphaHash=this.alphaHash,a.alphaToCoverage=this.alphaToCoverage,a.premultipliedAlpha=this.premultipliedAlpha,a.forceSinglePass=this.forceSinglePass,a.allowOverride=this.allowOverride,a.visible=this.visible,a.toneMapped=this.toneMapped,a.name=this.name,this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(a.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(a.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(a.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(a.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(a.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(a.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(a.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(e).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(e).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(e).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(e).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(e).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(a.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(a.rotation=this.rotation),this.depthPacking!==void 0&&(a.depthPacking=this.depthPacking),this.linewidth!==void 0&&(a.linewidth=this.linewidth),this.linecap!==void 0&&(a.linecap=this.linecap),this.linejoin!==void 0&&(a.linejoin=this.linejoin),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.wireframe!==void 0&&(a.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(a.flatShading=this.flatShading),this.fog!==void 0&&(a.fog=this.fog),Object.keys(this.userData).length>0&&(a.userData=this.userData);function i(r){let s=[];for(let o in r){let c=r[o];delete c.metadata,s.push(c)}return s}if(t){let r=i(e.textures),s=i(e.images);r.length>0&&(a.textures=r),s.length>0&&(a.images=s)}return a}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(a=>new Ua().fromJSON(a))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let a=e.normalScale;Array.isArray(a)===!1&&(a=[a,a]),this.normalScale=new Oe().fromArray(a)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,a=null;if(t!==null){let i=t.length;a=new Array(i);for(let r=0;r!==i;++r)a[r]=t[r].clone()}return this.clippingPlanes=a,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Zn=new B,hd=new B,To=new B,ko=new B,Ir=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let a=t.dot(this.direction);return a<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zn.copy(this.origin).addScaledVector(this.direction,t),Zn.distanceToSquared(e))}distanceSqToSegment(e,t,a,i){hd.copy(e).add(t).multiplyScalar(.5),To.copy(t).sub(e).normalize(),ko.copy(this.origin).sub(hd);let r=e.distanceTo(t)*.5,s=-this.direction.dot(To),o=ko.dot(this.direction),c=-ko.dot(To),l=ko.lengthSq(),d=Math.abs(1-s*s),u,f,b,m;if(d>0)if(u=s*c-o,f=s*o-c,m=r*d,u>=0)if(f>=-m)if(f<=m){let g=1/d;u*=g,f*=g,b=u*(u+s*f+2*o)+f*(s*u+f+2*c)+l}else f=r,u=Math.max(0,-(s*f+o)),b=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(s*f+o)),b=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-s*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),b=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),b=f*(f+2*c)+l):(u=Math.max(0,-(s*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),b=-u*u+f*(f+2*c)+l);else f=s>0?-r:r,u=Math.max(0,-(s*f+o)),b=-u*u+f*(f+2*c)+l;return a&&a.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(hd).addScaledVector(To,f),b}intersectSphere(e,t){if(e.radius<0)return null;Zn.subVectors(e.center,this.origin);let a=Zn.dot(this.direction),i=Zn.dot(Zn)-a*a,r=e.radius*e.radius;if(i>r)return null;let s=Math.sqrt(r-i),o=a-s,c=a+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let a=-(this.origin.dot(e.normal)+e.constant)/t;return a>=0?a:null}intersectPlane(e,t){let a=this.distanceToPlane(e);return a===null?null:this.at(a,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let a,i,r,s,o,c,l=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(a=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(a=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),d>=0?(r=(e.min.y-f.y)*d,s=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,s=(e.min.y-f.y)*d),a>s||r>i||((r>a||isNaN(a))&&(a=r),(s<i||isNaN(i))&&(i=s),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),a>c||o>i)||((o>a||a!==a)&&(a=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(a>=0?a:i,t)}intersectsBox(e){return this.intersectBox(e,Zn)!==null}intersectTriangle(e,t,a,i,r){let s=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,u=e.x-s.x,f=e.y-s.y,b=e.z-s.z,m=t.x-s.x,g=t.y-s.y,h=t.z-s.z,p=a.x-s.x,y=a.y-s.y,S=a.z-s.z,x=Math.abs(c),_=Math.abs(l),M=Math.abs(d),v,w,I,T,N,D,C,L,O,j,F,X;if(x>=_&&x>=M?(I=c,D=u,O=m,X=p,c>=0?(v=l,w=d,T=f,N=b,C=g,L=h,j=y,F=S):(v=d,w=l,T=b,N=f,C=h,L=g,j=S,F=y)):_>=M?(I=l,D=f,O=g,X=y,l>=0?(v=d,w=c,T=b,N=u,C=h,L=m,j=S,F=p):(v=c,w=d,T=u,N=b,C=m,L=h,j=p,F=S)):(I=d,D=b,O=h,X=S,d>=0?(v=c,w=l,T=u,N=f,C=m,L=g,j=p,F=y):(v=l,w=c,T=f,N=u,C=g,L=m,j=y,F=p)),I===0)return null;let G=v/I,$=w/I,oe=1/I,de=T-G*D,Ue=N-$*D,Y=C-G*O,se=L-$*O,_e=j-G*X,Ie=F-$*X,xe=_e*se-Ie*Y,Ve=de*Ie-Ue*_e,zt=Y*Ue-se*de;if(i){if(xe<0||Ve<0||zt<0)return null}else if((xe<0||Ve<0||zt<0)&&(xe>0||Ve>0||zt>0))return null;let Pe=xe+Ve+zt;if(Pe===0)return null;let ht=oe*(xe*D+Ve*O+zt*X);return(Pe>0?ht<0:ht>0)?null:this.at(ht/Pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ei=class extends bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new za,this.combine=Id,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Lf=new Ke,zi=new Ir,Ro=new wa,Ff=new B,Io=new B,Co=new B,No=new B,Uf=new B,zf=new B,Of=new B,Po=new Oe,Do=new Oe,Lo=new Oe,fd=new $e,Fo=new $e,Bf=new B,Uo=new B,nt=class extends vn{constructor(e=new Rt,t=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,a=Object.keys(t);if(a.length>0){let i=t[a[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,a){let i=this.geometry,r=i.attributes[e],s=i.morphAttributes[e],o=i.morphTargetsRelative;a.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(s&&c){Fo.setScalar(0);for(let l=0,d=s.length;l<d;l++){let u=c[l];u!==0&&(fd.fromBufferAttribute(s[l],t),o?Fo.addScaledVector(fd,u):Fo.addScaledVector(fd.sub(a),u))}a.add(Fo)}return a}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let a=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),Ro.copy(a.boundingSphere),Ro.applyMatrix4(r),zi.copy(e.ray).recast(e.near),!(Ro.containsPoint(zi.origin)===!1&&(zi.intersectSphere(Ro,Ff)===null||zi.origin.distanceToSquared(Ff)>(e.far-e.near)**2))&&(Lf.copy(r).invert(),zi.copy(e.ray).applyMatrix4(Lf),!(a.boundingBox!==null&&zi.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(e,t,zi)))}_computeIntersections(e,t,a){let i,r=this.geometry,s=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,f=r.groups,b=r.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,g=f.length;m<g;m++){let h=f[m],p=s[h.materialIndex],y=Math.max(h.start,b.start),S=Math.min(o.count,Math.min(h.start+h.count,b.start+b.count));for(let x=y,_=S;x<_;x+=3){let M=o.getX(x),v=o.getX(x+1),w=o.getX(x+2);i=zo(this,p,e,a,l,d,u,M,v,w),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=h.materialIndex,t.push(i))}}else{let m=Math.max(0,b.start),g=Math.min(o.count,b.start+b.count);for(let h=m,p=g;h<p;h+=3){let y=o.getX(h),S=o.getX(h+1),x=o.getX(h+2);i=zo(this,s,e,a,l,d,u,y,S,x),i&&(i.faceIndex=Math.floor(h/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(s))for(let m=0,g=f.length;m<g;m++){let h=f[m],p=s[h.materialIndex],y=Math.max(h.start,b.start),S=Math.min(c.count,Math.min(h.start+h.count,b.start+b.count));for(let x=y,_=S;x<_;x+=3){let M=x,v=x+1,w=x+2;i=zo(this,p,e,a,l,d,u,M,v,w),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=h.materialIndex,t.push(i))}}else{let m=Math.max(0,b.start),g=Math.min(c.count,b.start+b.count);for(let h=m,p=g;h<p;h+=3){let y=h,S=h+1,x=h+2;i=zo(this,s,e,a,l,d,u,y,S,x),i&&(i.faceIndex=Math.floor(h/3),t.push(i))}}}};function om(n,e,t,a,i,r,s,o){let c;if(e.side===Gt?c=a.intersectTriangle(s,r,i,!0,o):c=a.intersectTriangle(i,r,s,e.side===Ba,o),c===null)return null;Uo.copy(o),Uo.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Uo);return l<t.near||l>t.far?null:{distance:l,point:Uo.clone(),object:n}}function zo(n,e,t,a,i,r,s,o,c,l){n.getVertexAttribute("position",o,Io),n.getVertexAttribute("position",c,Co),n.getVertexAttribute("position",l,No);let d=om(n,e,t,a,Io,Co,No,Bf);if(d){let u=new B;vs.getBarycoord(Bf,Io,Co,No,u),i&&(n.getVertexAttribute("uv",o,Po),n.getVertexAttribute("uv",c,Do),n.getVertexAttribute("uv",l,Lo),d.uv=new Oe().addScaledVector(Po,u.x).addScaledVector(Do,u.y).addScaledVector(Lo,u.z)),r&&(n.getVertexAttribute("uv1",o,Po),n.getVertexAttribute("uv1",c,Do),n.getVertexAttribute("uv1",l,Lo),d.uv1=new Oe().addScaledVector(Po,u.x).addScaledVector(Do,u.y).addScaledVector(Lo,u.z)),s&&(n.getVertexAttribute("normal",o,Uf),n.getVertexAttribute("normal",c,zf),n.getVertexAttribute("normal",l,Of),d.normal=new B().addScaledVector(Uf,u.x).addScaledVector(zf,u.y).addScaledVector(Of,u.z),d.normal.dot(a.direction)>0&&d.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new B,materialIndex:0};vs.getNormal(Io,Co,No,f.normal),d.face=f,d.barycoord=u}return d}var Ms=class extends ba{constructor(e=null,t=1,a=1,i,r,s,o,c,l=Mt,d=Mt,u,f){super(null,s,o,c,l,d,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=class extends at{constructor(e,t,a,i=1){super(e,t,a),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},br=new Ke,jf=new Ke,Oo=[],Gf=new aa,cm=new Ke,os=new nt,cs=new wa,Cn=class extends nt{constructor(e,t,a){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pi(new Float32Array(a*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=a,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<a;i++)this.setMatrixAt(i,cm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new aa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let a=0;a<t;a++)this.getMatrixAt(a,br),Gf.copy(e.boundingBox).applyMatrix4(br),this.boundingBox.union(Gf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let a=0;a<t;a++)this.getMatrixAt(a,br),cs.copy(e.boundingSphere).applyMatrix4(br),this.boundingSphere.union(cs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let a=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=a.length+1,s=e*r+1;for(let o=0;o<a.length;o++)a[o]=i[s+o]}raycast(e,t){let a=this.matrixWorld,i=this.count;if(os.geometry=this.geometry,os.material=this.material,os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cs.copy(this.boundingSphere),cs.applyMatrix4(a),e.ray.intersectsSphere(cs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,br),jf.multiplyMatrices(a,br),os.matrixWorld=jf,os.raycast(e,Oo);for(let s=0,o=Oo.length;s<o;s++){let c=Oo[s];c.instanceId=r,c.object=this,t.push(c)}Oo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let a=t.morphTargetInfluences,i=a.length+1;this.morphTexture===null&&(this.morphTexture=new Ms(new Float32Array(i*this.count),i,this.count,Pc,Ga));let r=this.morphTexture.source.data.data,s=0;for(let l=0;l<a.length;l++)s+=a[l];let o=this.geometry.morphTargetsRelative?1:1-s,c=i*e;return r[c]=o,r.set(a,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Oi=new wa,lm=new Oe(.5,.5),Bo=new B,ji=class{constructor(e=new Ua,t=new Ua,a=new Ua,i=new Ua,r=new Ua,s=new Ua){this.planes=[e,t,a,i,r,s]}set(e,t,a,i,r,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(a),o[3].copy(i),o[4].copy(r),o[5].copy(s),this}copy(e){let t=this.planes;for(let a=0;a<6;a++)t[a].copy(e.planes[a]);return this}setFromProjectionMatrix(e,t=tn,a=!1){let i=this.planes,r=e.elements,s=r[0],o=r[1],c=r[2],l=r[3],d=r[4],u=r[5],f=r[6],b=r[7],m=r[8],g=r[9],h=r[10],p=r[11],y=r[12],S=r[13],x=r[14],_=r[15];if(i[0].setComponents(l-s,b-d,p-m,_-y).normalize(),i[1].setComponents(l+s,b+d,p+m,_+y).normalize(),i[2].setComponents(l+o,b+u,p+g,_+S).normalize(),i[3].setComponents(l-o,b-u,p-g,_-S).normalize(),a)i[4].setComponents(c,f,h,x).normalize(),i[5].setComponents(l-c,b-f,p-h,_-x).normalize();else if(i[4].setComponents(l-c,b-f,p-h,_-x).normalize(),t===tn)i[5].setComponents(l+c,b+f,p+h,_+x).normalize();else if(t===ps)i[5].setComponents(c,f,h,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(e){Oi.center.set(0,0,0);let t=lm.distanceTo(e.center);return Oi.radius=.7071067811865476+t,Oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(e){let t=this.planes,a=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(a)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let a=0;a<6;a++){let i=t[a];if(Bo.x=i.normal.x>0?e.max.x:e.min.x,Bo.y=i.normal.y>0?e.max.y:e.min.y,Bo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Bo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let a=0;a<6;a++)if(t[a].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hf=new Ke,fc=class n{constructor(){this.coordinateSystem=tn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,a=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Hf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),a[i]===void 0&&(a[i]=new ji),a[i].setFromProjectionMatrix(Hf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let a=0;a<this._count;a++)if(t[a].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let a=0;a<this._count;a++)if(t[a].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let a=0;a<this._count;a++)if(t[a].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let a=0;a<this._count;a++)if(t[a].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let a=0;a<this._count;a++)if(t[a].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,a=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new ji),t[i].copy(a[i]);return this._count=e._count,this}clone(){return new n().copy(this)}};var uc=class extends bi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vf=new Ke,vd=new Ir,jo=new wa,Go=new B,_s=class extends vn{constructor(e=new Rt,t=new uc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let a=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,s=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),jo.copy(a.boundingSphere),jo.applyMatrix4(i),jo.radius+=r,e.ray.intersectsSphere(jo)===!1)return;Vf.copy(i).invert(),vd.copy(e.ray).applyMatrix4(Vf);let o=r/i.getMaxScaleOnAxis(),c=o*o,l=a.index,u=a.attributes.position;if(l!==null){let f=Math.max(0,s.start),b=Math.min(l.count,s.start+s.count);for(let m=f,g=b;m<g;m++){let h=l.getX(m);Go.fromBufferAttribute(u,h),Wf(Go,h,c,i,e,t,this)}}else{let f=Math.max(0,s.start),b=Math.min(u.count,s.start+s.count);for(let m=f,g=b;m<g;m++)Go.fromBufferAttribute(u,m),Wf(Go,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,a=Object.keys(t);if(a.length>0){let i=t[a[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wf(n,e,t,a,i,r,s){let o=vd.distanceSqToPoint(n);if(o<t){let c=new B;vd.closestPointToPoint(n,c),c.applyMatrix4(a);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var ws=class extends ba{constructor(e=[],t=ti,a,i,r,s,o,c,l,d){super(e,t,a,i,r,s,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ss=class extends ba{constructor(e,t,a,i,r,s,o,c,l){super(e,t,a,i,r,s,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yn=class extends ba{constructor(e,t,a=ja,i,r,s,o=Mt,c=Mt,l,d=Rn,u=1){if(d!==Rn&&d!==Ln)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,r,s,o,c,d,a,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Es=class extends yn{constructor(e,t=ja,a=ti,i,r,s=Mt,o=Mt,c,l=Rn){let d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,t,a,i,r,s,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},As=class extends ba{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Nn=class n extends Rt{constructor(e=1,t=1,a=1,i=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:a,widthSegments:i,heightSegments:r,depthSegments:s};let o=this;i=Math.floor(i),r=Math.floor(r),s=Math.floor(s);let c=[],l=[],d=[],u=[],f=0,b=0;m("z","y","x",-1,-1,a,t,e,s,r,0),m("z","y","x",1,-1,a,t,-e,s,r,1),m("x","z","y",1,1,e,a,t,i,s,2),m("x","z","y",1,-1,e,a,-t,i,s,3),m("x","y","z",1,-1,e,t,a,i,r,4),m("x","y","z",-1,-1,e,t,-a,i,r,5),this.setIndex(c),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(u,2));function m(g,h,p,y,S,x,_,M,v,w,I){let T=x/v,N=_/w,D=x/2,C=_/2,L=M/2,O=v+1,j=w+1,F=0,X=0,G=new B;for(let $=0;$<j;$++){let oe=$*N-C;for(let de=0;de<O;de++){let Ue=de*T-D;G[g]=Ue*y,G[h]=oe*S,G[p]=L,l.push(G.x,G.y,G.z),G[g]=0,G[h]=0,G[p]=M>0?1:-1,d.push(G.x,G.y,G.z),u.push(de/v),u.push(1-$/w),F+=1}}for(let $=0;$<w;$++)for(let oe=0;oe<v;oe++){let de=f+oe+O*$,Ue=f+oe+O*($+1),Y=f+(oe+1)+O*($+1),se=f+(oe+1)+O*$;c.push(de,Ue,se),c.push(Ue,Y,se),X+=6}o.addGroup(b,X,I),b+=X,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ts=class n extends Rt{constructor(e=1,t=32,a=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:a,thetaLength:i},t=Math.max(3,t);let r=[],s=[],o=[],c=[],l=new B,d=new Oe;s.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let b=a+u/t*i;l.x=e*Math.cos(b),l.y=e*Math.sin(b),s.push(l.x,l.y,l.z),o.push(0,0,1),d.x=(s[f]/e+1)/2,d.y=(s[f+1]/e+1)/2,c.push(d.x,d.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ft(s,3)),this.setAttribute("normal",new ft(o,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};function dm(n,e,t=2){let a=e&&e.length,i=a?e[0]*t:n.length,r=Gu(n,0,i,t,!0),s=[];if(!r||r.next===r.prev)return s;let o,c,l;if(a&&(r=pm(n,e,r,t)),n.length>80*t){o=n[0],c=n[1];let d=o,u=c;for(let f=t;f<i;f+=t){let b=n[f],m=n[f+1];b<o&&(o=b),m<c&&(c=m),b>d&&(d=b),m>u&&(u=m)}l=Math.max(d-o,u-c),l=l!==0?32767/l:0}return ks(r,s,t,o,c,l,0),s}function Gu(n,e,t,a,i){let r;if(i===Am(n,e,t,a)>0)for(let s=e;s<t;s+=a)r=qf(s/a|0,n[s],n[s+1],r);else for(let s=t-a;s>=e;s-=a)r=qf(s/a|0,n[s],n[s+1],r);return r&&Cr(r,r.next)&&(Is(r),r=r.next),r}function Gi(n,e){if(!n)return n;e||(e=n);let t=n,a;do if(a=!1,!t.steiner&&(Cr(t,t.next)||kt(t.prev,t,t.next)===0)){if(Is(t),t=e=t.prev,t===t.next)break;a=!0}else t=t.next;while(a||t!==e);return e}function ks(n,e,t,a,i,r,s){if(!n)return;!s&&r&&ym(n,a,i,r);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?fm(n,a,i,r):hm(n)){e.push(c.i,n.i,l.i),Is(n),n=l.next,o=l.next;continue}if(n=l,n===o){s?s===1?(n=um(Gi(n),e),ks(n,e,t,a,i,r,2)):s===2&&bm(n,e,t,a,i,r):ks(Gi(n),e,t,a,i,r,1);break}}}function hm(n){let e=n.prev,t=n,a=n.next;if(kt(e,t,a)>=0)return!1;let i=e.x,r=t.x,s=a.x,o=e.y,c=t.y,l=a.y,d=Math.min(i,r,s),u=Math.min(o,c,l),f=Math.max(i,r,s),b=Math.max(o,c,l),m=a.next;for(;m!==e;){if(m.x>=d&&m.x<=f&&m.y>=u&&m.y<=b&&ls(i,o,r,c,s,l,m.x,m.y)&&kt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function fm(n,e,t,a){let i=n.prev,r=n,s=n.next;if(kt(i,r,s)>=0)return!1;let o=i.x,c=r.x,l=s.x,d=i.y,u=r.y,f=s.y,b=Math.min(o,c,l),m=Math.min(d,u,f),g=Math.max(o,c,l),h=Math.max(d,u,f),p=xd(b,m,e,t,a),y=xd(g,h,e,t,a),S=n.prevZ,x=n.nextZ;for(;S&&S.z>=p&&x&&x.z<=y;){if(S.x>=b&&S.x<=g&&S.y>=m&&S.y<=h&&S!==i&&S!==s&&ls(o,d,c,u,l,f,S.x,S.y)&&kt(S.prev,S,S.next)>=0||(S=S.prevZ,x.x>=b&&x.x<=g&&x.y>=m&&x.y<=h&&x!==i&&x!==s&&ls(o,d,c,u,l,f,x.x,x.y)&&kt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;S&&S.z>=p;){if(S.x>=b&&S.x<=g&&S.y>=m&&S.y<=h&&S!==i&&S!==s&&ls(o,d,c,u,l,f,S.x,S.y)&&kt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;x&&x.z<=y;){if(x.x>=b&&x.x<=g&&x.y>=m&&x.y<=h&&x!==i&&x!==s&&ls(o,d,c,u,l,f,x.x,x.y)&&kt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function um(n,e){let t=n;do{let a=t.prev,i=t.next.next;!Cr(a,i)&&Vu(a,t,t.next,i)&&Rs(a,i)&&Rs(i,a)&&(e.push(a.i,t.i,i.i),Is(t),Is(t.next),t=n=i),t=t.next}while(t!==n);return Gi(t)}function bm(n,e,t,a,i,r){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&wm(s,o)){let c=Wu(s,o);s=Gi(s,s.next),c=Gi(c,c.next),ks(s,e,t,a,i,r,0),ks(c,e,t,a,i,r,0);return}o=o.next}s=s.next}while(s!==n)}function pm(n,e,t,a){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r]*a,c=r<s-1?e[r+1]*a:n.length,l=Gu(n,o,c,a,!1);l===l.next&&(l.steiner=!0),i.push(_m(l))}i.sort(mm);for(let r=0;r<i.length;r++)t=gm(i[r],t);return t}function mm(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let a=(n.next.y-n.y)/(n.next.x-n.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=a-i}return t}function gm(n,e){let t=vm(n,e);if(!t)return e;let a=Wu(t,n);return Gi(a,a.next),Gi(t,t.next)}function vm(n,e){let t=e,a=n.x,i=n.y,r=-1/0,s;if(Cr(n,t))return t;do{if(Cr(n,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=a&&u>r&&(r=u,s=t.x<t.next.x?t:t.next,u===a))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,c=s.x,l=s.y,d=1/0;t=s;do{if(a>=t.x&&t.x>=c&&a!==t.x&&Hu(i<l?a:r,i,c,l,i<l?r:a,i,t.x,t.y)){let u=Math.abs(i-t.y)/(a-t.x);Rs(t,n)&&(u<d||u===d&&(t.x>s.x||t.x===s.x&&xm(s,t)))&&(s=t,d=u)}t=t.next}while(t!==o);return s}function xm(n,e){return kt(n.prev,n,e.prev)<0&&kt(e.next,n,n.next)<0}function ym(n,e,t,a){let i=n;do i.z===0&&(i.z=xd(i.x,i.y,e,t,a)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==n);i.prevZ.nextZ=null,i.prevZ=null,Mm(i)}function Mm(n){let e,t=1;do{let a=n,i;n=null;let r=null;for(e=0;a;){e++;let s=a,o=0;for(let l=0;l<t&&(o++,s=s.nextZ,!!s);l++);let c=t;for(;o>0||c>0&&s;)o!==0&&(c===0||!s||a.z<=s.z)?(i=a,a=a.nextZ,o--):(i=s,s=s.nextZ,c--),r?r.nextZ=i:n=i,i.prevZ=r,r=i;a=s}r.nextZ=null,t*=2}while(e>1);return n}function xd(n,e,t,a,i){return n=(n-t)*i|0,e=(e-a)*i|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function _m(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Hu(n,e,t,a,i,r,s,o){return(i-s)*(e-o)>=(n-s)*(r-o)&&(n-s)*(a-o)>=(t-s)*(e-o)&&(t-s)*(r-o)>=(i-s)*(a-o)}function ls(n,e,t,a,i,r,s,o){return!(n===s&&e===o)&&Hu(n,e,t,a,i,r,s,o)}function wm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Sm(n,e)&&(Rs(n,e)&&Rs(e,n)&&Em(n,e)&&(kt(n.prev,n,e.prev)||kt(n,e.prev,e))||Cr(n,e)&&kt(n.prev,n,n.next)>0&&kt(e.prev,e,e.next)>0)}function kt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Cr(n,e){return n.x===e.x&&n.y===e.y}function Vu(n,e,t,a){let i=Vo(kt(n,e,t)),r=Vo(kt(n,e,a)),s=Vo(kt(t,a,n)),o=Vo(kt(t,a,e));return!!(i!==r&&s!==o||i===0&&Ho(n,t,e)||r===0&&Ho(n,a,e)||s===0&&Ho(t,n,a)||o===0&&Ho(t,e,a))}function Ho(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Vo(n){return n>0?1:n<0?-1:0}function Sm(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Vu(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Rs(n,e){return kt(n.prev,n,n.next)<0?kt(n,e,n.next)>=0&&kt(n,n.prev,e)>=0:kt(n,e,n.prev)<0||kt(n,n.next,e)<0}function Em(n,e){let t=n,a=!1,i=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(a=!a),t=t.next;while(t!==n);return a}function Wu(n,e){let t=yd(n.i,n.x,n.y),a=yd(e.i,e.x,e.y),i=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=i,i.prev=t,a.next=t,t.prev=a,r.next=a,a.prev=r,a}function qf(n,e,t,a){let i=yd(n,e,t);return a?(i.next=a.next,i.prev=a,a.next.prev=i,a.next=i):(i.prev=i,i.next=i),i}function Is(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function yd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Am(n,e,t,a){let i=0;for(let r=e,s=t-a;r<t;r+=a)i+=(n[s]-n[r])*(n[r+1]+n[s+1]),s=r;return i}var Md=class{static triangulate(e,t,a=2){return dm(e,t,a)}},Cs=class n{static area(e){let t=e.length,a=0;for(let i=t-1,r=0;r<t;i=r++)a+=e[i].x*e[r].y-e[r].x*e[i].y;return a*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let a=[],i=[],r=[];Xf(e),Jf(a,e);let s=e.length;t.forEach(Xf);for(let c=0;c<t.length;c++)i.push(s),s+=t[c].length,Jf(a,t[c]);let o=Md.triangulate(a,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Xf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Jf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var an=class n extends Rt{constructor(e=1,t=1,a=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:a,heightSegments:i};let r=e/2,s=t/2,o=Math.floor(a),c=Math.floor(i),l=o+1,d=c+1,u=e/o,f=t/c,b=[],m=[],g=[],h=[];for(let p=0;p<d;p++){let y=p*f-s;for(let S=0;S<l;S++){let x=S*u-r;m.push(x,-y,0),g.push(0,0,1),h.push(S/o),h.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){let S=y+l*p,x=y+l*(p+1),_=y+1+l*(p+1),M=y+1+l*p;b.push(S,x,M),b.push(x,_,M)}this.setIndex(b),this.setAttribute("position",new ft(m,3)),this.setAttribute("normal",new ft(g,3)),this.setAttribute("uv",new ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ns=class n extends Rt{constructor(e=.5,t=1,a=32,i=1,r=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:a,phiSegments:i,thetaStart:r,thetaLength:s},a=Math.max(3,a),i=Math.max(1,i);let o=[],c=[],l=[],d=[],u=e,f=(t-e)/i,b=new B,m=new Oe;for(let g=0;g<=i;g++){for(let h=0;h<=a;h++){let p=r+h/a*s;b.x=u*Math.cos(p),b.y=u*Math.sin(p),c.push(b.x,b.y,b.z),l.push(0,0,1),m.x=(b.x/t+1)/2,m.y=(b.y/t+1)/2,d.push(m.x,m.y)}u+=f}for(let g=0;g<i;g++){let h=g*(a+1);for(let p=0;p<a;p++){let y=p+h,S=y,x=y+a+1,_=y+a+2,M=y+1;o.push(S,x,M),o.push(x,_,M)}}this.setIndex(o),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ps=class n extends Rt{constructor(e=1,t=32,a=16,i=0,r=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:a,phiStart:i,phiLength:r,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),a=Math.max(2,Math.floor(a));let c=Math.min(s+o,Math.PI),l=0,d=[],u=new B,f=new B,b=[],m=[],g=[],h=[];for(let p=0;p<=a;p++){let y=[],S=p/a,x=s+S*o,_=e*Math.cos(x),M=Math.sqrt(e*e-_*_),v=0;p===0&&s===0?v=.5/t:p===a&&c===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){let I=w/t,T=i+I*r;u.x=-M*Math.cos(T),u.y=_,u.z=M*Math.sin(T),m.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),h.push(I+v,1-S),y.push(l++)}d.push(y)}for(let p=0;p<a;p++)for(let y=0;y<t;y++){let S=d[p][y+1],x=d[p][y],_=d[p+1][y],M=d[p+1][y+1];(p!==0||s>0)&&b.push(S,x,M),(p!==a-1||c<Math.PI)&&b.push(x,_,M)}this.setIndex(b),this.setAttribute("position",new ft(m,3)),this.setAttribute("normal",new ft(g,3)),this.setAttribute("uv",new ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ds=class extends Rt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],a=new Set,i=new B,r=new B;if(e.index!==null){let s=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,d=c.length;l<d;++l){let u=c[l],f=u.start,b=u.count;for(let m=f,g=Math.min(o.count,f+b);m<g;m+=3)for(let h=0;h<3;h++){let p=o.getX(m+h),y=o.getX(m+(h+1)%3);i.fromBufferAttribute(s,p),r.fromBufferAttribute(s,y),Kf(i,r,a)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let s=e.attributes.position;for(let o=0,c=s.count/3;o<c;o++)for(let l=0;l<3;l++){let d=3*o+l,u=3*o+(l+1)%3;i.fromBufferAttribute(s,d),r.fromBufferAttribute(s,u),Kf(i,r,a)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new ft(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Kf(n,e,t){let a=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(a)===!0||t.has(i)===!0?!1:(t.add(a),t.add(i),!0)}function Xi(n){let e={};for(let t in n){e[t]={};for(let a in n[t]){let i=n[t][a];if(Yf(i))i.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][a]=null):e[t][a]=i.clone();else if(Array.isArray(i))if(Yf(i[0])){let r=[];for(let s=0,o=i.length;s<o;s++)r[s]=i[s].clone();e[t][a]=r}else e[t][a]=i.slice();else e[t][a]=i}}return e}function ga(n){let e={};for(let t=0;t<n.length;t++){let a=Xi(n[t]);for(let i in a)e[i]=a[i]}return e}function Yf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Tm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function th(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Zs={clone:Xi,merge:ga},km=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,na=class extends bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=km,this.fragmentShader=Rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xi(e.uniforms),this.uniformsGroups=Tm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let a={};for(let i in this.extensions)this.extensions[i]===!0&&(a[i]=!0);return Object.keys(a).length>0&&(t.extensions=a),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let a in e.uniforms){let i=e.uniforms[a];switch(this.uniforms[a]={},i.type){case"t":this.uniforms[a].value=t[i.value]||null;break;case"c":this.uniforms[a].value=new Ze().setHex(i.value);break;case"v2":this.uniforms[a].value=new Oe().fromArray(i.value);break;case"v3":this.uniforms[a].value=new B().fromArray(i.value);break;case"v4":this.uniforms[a].value=new $e().fromArray(i.value);break;case"m3":this.uniforms[a].value=new Be().fromArray(i.value);break;case"m4":this.uniforms[a].value=new Ke().fromArray(i.value);break;default:this.uniforms[a].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let a in e.extensions)this.extensions[a]=e.extensions[a];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},bc=class extends na{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var pc=class extends bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ru,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mc=class extends bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Wo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var mi=class{constructor(e,t,a,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(a),this.sampleValues=t,this.valueSize=a,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,a=this._cachedIndex,i=t[a],r=t[a-1];a:{e:{let s;t:{n:if(!(e<i)){for(let o=a+2;;){if(i===void 0){if(e<r)break n;return a=t.length,this._cachedIndex=a,this.copySampleValue_(a-1)}if(a===o)break;if(r=i,i=t[++a],e<i)break e}s=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(a=2,r=o);for(let c=a-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===c)break;if(i=r,r=t[--a-1],e>=r)break e}s=a,a=0;break t}break a}for(;a<s;){let o=a+s>>>1;e<t[o]?s=o:a=o+1}if(i=t[a],r=t[a-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return a=t.length,this._cachedIndex=a,this.copySampleValue_(a-1)}this._cachedIndex=a,this.intervalChanged_(a,r,i)}return this.interpolate_(a,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,a=this.sampleValues,i=this.valueSize,r=e*i;for(let s=0;s!==i;++s)t[s]=a[r+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gc=class extends mi{constructor(e,t,a,i){super(e,t,a,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pd,endingEnd:pd}}intervalChanged_(e,t,a){let i=this.parameterPositions,r=e-2,s=e+1,o=i[r],c=i[s];if(o===void 0)switch(this.getSettings_().endingStart){case md:r=e,o=2*t-a;break;case gd:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=a}if(c===void 0)switch(this.getSettings_().endingEnd){case md:s=e,c=2*a-t;break;case gd:s=1,c=a+i[1]-i[0];break;default:s=e-1,c=t}let l=(a-t)*.5,d=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-a),this._offsetPrev=r*d,this._offsetNext=s*d}interpolate_(e,t,a,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,b=this._weightNext,m=(a-t)/(i-t),g=m*m,h=g*m,p=-f*h+2*f*g-f*m,y=(1+f)*h+(-1.5-2*f)*g+(-.5+f)*m+1,S=(-1-b)*h+(1.5+b)*g+.5*m,x=b*h-b*g;for(let _=0;_!==o;++_)r[_]=p*s[d+_]+y*s[l+_]+S*s[c+_]+x*s[u+_];return r}},vc=class extends mi{constructor(e,t,a,i){super(e,t,a,i)}interpolate_(e,t,a,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=(a-t)/(i-t),u=1-d;for(let f=0;f!==o;++f)r[f]=s[l+f]*u+s[c+f]*d;return r}},xc=class extends mi{constructor(e,t,a,i){super(e,t,a,i)}interpolate_(e){return this.copySampleValue_(e-1)}},yc=class extends mi{interpolate_(e,t,a,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this.inTangents,u=this.outTangents;if(!d||!u){let m=(a-t)/(i-t),g=1-m;for(let h=0;h!==o;++h)r[h]=s[l+h]*g+s[c+h]*m;return r}let f=o*2,b=e-1;for(let m=0;m!==o;++m){let g=s[l+m],h=s[c+m],p=b*f+m*2,y=u[p],S=u[p+1],x=e*f+m*2,_=d[x],M=d[x+1],v=Cm(a,t,y,_,i);r[m]=qu(v,g,S,M,h)}return r}};function qu(n,e,t,a,i){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*a+n*n*n*i}function Im(n,e,t,a,i){let r=1-n;return 3*r*r*(t-e)+6*r*n*(a-t)+3*n*n*(i-a)}function Cm(n,e,t,a,i){let r=(n-e)/(i-e);for(let s=0;s<8;s++){let o=qu(r,e,t,a,i)-n;if(Math.abs(o)<1e-10)break;let c=Im(r,e,t,a,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Oa=class{constructor(e,t,a,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=pr(t,this.TimeBufferType),this.values=pr(a,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,a;if(t.toJSON!==this.toJSON)a=t.toJSON(e);else{a={name:e.name,times:pr(e.times,Array),values:pr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(a.interpolation=i),Wo(e.settings)&&(a.settings={inTangents:pr(e.settings.inTangents,Array),outTangents:pr(e.settings.outTangents,Array)})}return a.type=e.ValueTypeName,a}InterpolantFactoryMethodDiscrete(e){return new xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fs:t=this.InterpolantFactoryMethodDiscrete;break;case oc:t=this.InterpolantFactoryMethodLinear;break;case Yo:t=this.InterpolantFactoryMethodSmooth;break;case bd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let a="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(a);return Fe("KeyframeTrack:",a),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fs;case this.InterpolantFactoryMethodLinear:return oc;case this.InterpolantFactoryMethodSmooth:return Yo;case this.InterpolantFactoryMethodBezier:return bd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let a=0,i=t.length;a!==i;++a)t[a]+=e;Wo(this.settings)&&($f(this.settings.inTangents,e),$f(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let a=0,i=t.length;a!==i;++a)t[a]*=e;Wo(this.settings)&&(Zf(this.settings.inTangents,e),Zf(this.settings.outTangents,e))}return this}trim(e,t){let a=this.times,i=a.length,r=0,s=i-1;for(;r!==i&&a[r]<e;)++r;for(;s!==-1&&a[s]>t;)--s;if(++s,r!==0||s!==i){r>=s&&(s=Math.max(s,1),r=s-1);let o=this.getValueSize();this.times=a.slice(r,s),this.values=this.values.slice(r*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let a=this.times,i=this.values,r=a.length;r===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==r;o++){let c=a[o];if(typeof c=="number"&&isNaN(c)){Ne("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(s!==null&&s>c){Ne("KeyframeTrack: Out of order keys.",this,o,c,s),e=!1;break}s=c}if(i!==void 0&&kp(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){Ne("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),a=this.getValueSize(),i=this.getInterpolation()===Yo,r=e.length-1,s=1;for(let o=1;o<r;++o){let c=!1,l=e[o],d=e[o+1];if(l!==d&&(o!==1||l!==e[0]))if(i)c=!0;else{let u=o*a,f=u-a,b=u+a;for(let m=0;m!==a;++m){let g=t[u+m];if(g!==t[f+m]||g!==t[b+m]){c=!0;break}}}if(c){if(o!==s){e[s]=e[o];let u=o*a,f=s*a;for(let b=0;b!==a;++b)t[f+b]=t[u+b]}++s}}if(r>0){e[s]=e[r];for(let o=r*a,c=s*a,l=0;l!==a;++l)t[c+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*a)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),a=this.constructor,i=new a(this.name,e,t);return i.createInterpolant=this.createInterpolant,Wo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function $f(n,e){for(let t=0,a=n.length;t!==a;t+=2)n[t]+=e}function Zf(n,e){for(let t=0,a=n.length;t!==a;t+=2)n[t]*=e}Oa.prototype.ValueTypeName="";Oa.prototype.TimeBufferType=Float32Array;Oa.prototype.ValueBufferType=Float32Array;Oa.prototype.DefaultInterpolation=oc;var gi=class extends Oa{constructor(e,t,a){super(e,t,a)}};gi.prototype.ValueTypeName="bool";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=fs;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Mc=class extends Oa{constructor(e,t,a,i){super(e,t,a,i)}};Mc.prototype.ValueTypeName="color";var _c=class extends Oa{constructor(e,t,a,i){super(e,t,a,i)}};_c.prototype.ValueTypeName="number";var wc=class extends mi{constructor(e,t,a,i){super(e,t,a,i)}interpolate_(e,t,a,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=(a-t)/(i-t),l=e*o;for(let d=l+o;l!==d;l+=4)Ra.slerpFlat(r,0,s,l-o,s,l,c);return r}},Ls=class extends Oa{constructor(e,t,a,i){super(e,t,a,i)}InterpolantFactoryMethodLinear(e){return new wc(this.times,this.values,this.getValueSize(),e)}};Ls.prototype.ValueTypeName="quaternion";Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends Oa{constructor(e,t,a){super(e,t,a)}};vi.prototype.ValueTypeName="string";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=fs;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Sc=class extends Oa{constructor(e,t,a,i){super(e,t,a,i)}};Sc.prototype.ValueTypeName="vector";var Zo={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Qf(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Qf(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Qf(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ec=class{constructor(e,t,a){let i=this,r=!1,s=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=a,this._abortController=null,this.itemStart=function(d){o++,r===!1&&i.onStart!==void 0&&i.onStart(d,s,o),r=!0},this.itemEnd=function(d){s++,i.onProgress!==void 0&&i.onProgress(d,s,o),s===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(d){i.onError!==void 0&&i.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,u){return l.push(d,u),this},this.removeHandler=function(d){let u=l.indexOf(d);return u!==-1&&l.splice(u,2),this},this.getHandler=function(d){for(let u=0,f=l.length;u<f;u+=2){let b=l[u],m=l[u+1];if(b.global&&(b.lastIndex=0),b.test(d))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xu=new Ec,Nr=class{constructor(e){this.manager=e!==void 0?e:Xu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let a=this;return new Promise(function(i,r){a.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Nr.DEFAULT_MATERIAL_NAME="__DEFAULT";var mr=new WeakMap,Ac=class extends Nr{constructor(e){super(e)}load(e,t,a,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,s=Zo.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(s),r.manager.itemEnd(e)},0);else{let u=mr.get(s);u===void 0&&(u=[],mr.set(s,u)),u.push({onLoad:t,onError:i})}return s}let o=Sr("img");function c(){d(),t&&t(this);let u=mr.get(this)||[];for(let f=0;f<u.length;f++){let b=u[f];b.onLoad&&b.onLoad(this)}mr.delete(this),r.manager.itemEnd(e)}function l(u){d(),i&&i(u),Zo.remove(`image:${e}`);let f=mr.get(this)||[];for(let b=0;b<f.length;b++){let m=f[b];m.onError&&m.onError(u)}mr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Zo.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Fs=class extends Nr{constructor(e){super(e)}load(e,t,a,i){let r=new ba,s=new Ac(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},a,i),r}};var qo=new B,Xo=new Ra,Tn=new B,Us=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(qo,Xo,Tn),Tn.x===1&&Tn.y===1&&Tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qo,Xo,Tn.set(1,1,1)).invert()}updateWorldMatrix(e,t,a=!1){let i=super.updateWorldMatrix(e,t,a);return this.matrixWorld.decompose(qo,Xo,Tn),Tn.x===1&&Tn.y===1&&Tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qo,Xo,Tn.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ui=new B,eu=new Oe,tu=new Oe,ea=class extends Us{constructor(e=50,t=1,a=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=a,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ds*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,a){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ui.x,ui.y).multiplyScalar(-e/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(ui.x,ui.y).multiplyScalar(-e/ui.z)}getViewSize(e,t){return this.getViewBounds(e,eu,tu),t.subVectors(tu,eu)}setViewOffset(e,t,a,i,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=a,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ds*.5*this.fov)/this.zoom,a=2*t,i=this.aspect*a,r=-.5*i,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;r+=s.offsetX*i/c,t-=s.offsetY*a/l,i*=s.width/c,a*=s.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-a,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Pr=class extends Us{constructor(e=-1,t=1,a=1,i=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=a,this.bottom=i,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,a,i,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=a,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=a-e,s=a+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,s=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,s,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Hi=class extends Rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},xi=class extends hc{constructor(e,t,a=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var gr=-90,vr=1,Pn=class extends vn{constructor(e,t,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ea(gr,vr,e,t);i.layers=this.layers,this.add(i);let r=new ea(gr,vr,e,t);r.layers=this.layers,this.add(r);let s=new ea(gr,vr,e,t);s.layers=this.layers,this.add(s);let o=new ea(gr,vr,e,t);o.layers=this.layers,this.add(o);let c=new ea(gr,vr,e,t);c.layers=this.layers,this.add(c);let l=new ea(gr,vr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[a,i,r,s,o,c]=t;for(let l of t)this.remove(l);if(e===tn)a.up.set(0,1,0),a.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ps)a.up.set(0,-1,0),a.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:a,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,s,o,c,l,d]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),b=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=a.texture.mipmapsAutoUpdate;a.texture.mipmapsAutoUpdate=!1;let h=!1;e.isWebGLRenderer===!0?h=e.state.buffers.depth.getReversed():h=e.reversedDepthBuffer,e.setRenderTarget(a,0,i),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(a,1,i),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(a,2,i),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(a,3,i),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(a,4,i),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),a.texture.mipmapsAutoUpdate=g,e.setRenderTarget(a,5,i),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(u,f,b),e.xr.enabled=m,a.texture.needsPMREMUpdate=!0}},Tc=class extends ea{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ah="\\[\\]\\.:\\/",Nm=new RegExp("["+ah+"]","g"),nh="[^"+ah+"]",Pm="[^"+ah.replace("\\.","")+"]",Dm=/((?:WC+[\/:])*)/.source.replace("WC",nh),Lm=/(WCOD+)?/.source.replace("WCOD",Pm),Fm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nh),Um=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nh),zm=new RegExp("^"+Dm+Lm+Fm+Um+"$"),Om=["material","materials","bones","map"],Jo=["__proto__","constructor","prototype"],_d=class{constructor(e,t,a){let i=a||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let a=this._targetGroup.nCachedObjects_,i=this._bindings[a];i!==void 0&&i.getValue(e,t)}setValue(e,t){let a=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=a.length;i!==r;++i)a[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,a=e.length;t!==a;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,a=e.length;t!==a;++t)e[t].unbind()}},yt=class n{constructor(e,t,a){this.path=t,this.parsedPath=a||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,a){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,a):new n(e,t,a)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Nm,"")}static parseTrackName(e){let t=zm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let a={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=a.nodeName&&a.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=a.nodeName.substring(i+1);Om.indexOf(r)!==-1&&(a.nodeName=a.nodeName.substring(0,i),a.objectName=r)}if(a.propertyName===null||a.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return a}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let a=e.skeleton.getBoneByName(t);if(a!==void 0)return a}if(e.children){let a=function(r){for(let s=0;s<r.length;s++){let o=r[s];if(o.name===t||o.uuid===t)return o;let c=a(o.children);if(c)return c}return null},i=a(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let a=this.resolvedProperty;for(let i=0,r=a.length;i!==r;++i)e[t++]=a[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let a=this.resolvedProperty;for(let i=0,r=a.length;i!==r;++i)a[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let a=this.resolvedProperty;for(let i=0,r=a.length;i!==r;++i)a[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let a=this.resolvedProperty;for(let i=0,r=a.length;i!==r;++i)a[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,a=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Jo.includes(a)||Jo.includes(t.objectIndex)||Jo.includes(i)||Jo.includes(r)){Ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(a){let l=t.objectIndex;switch(a){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[a]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[a]}if(l!==void 0){if(e[l]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let s=e[i];if(s===void 0){let l=t.nodeName;Ne("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(s[r]===void 0){Ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=_d;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var NM=new Float32Array(1);var au=new Ke,zs=class{constructor(e,t,a=0,i=1/0){this.ray=new Ir(e,t),this.near=a,this.far=i,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ne("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return au.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(au),this}intersectObject(e,t=!0,a=[]){return wd(e,this,a,t),a.sort(nu),a}intersectObjects(e,t=!0,a=[]){for(let i=0,r=e.length;i<r;i++)wd(e[i],this,a,t);return a.sort(nu),a}};function nu(n,e){return n.distance-e.distance}function wd(n,e,t,a){let i=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(i=!1),i===!0&&a===!0){let r=n.children;for(let s=0,o=r.length;s<o;s++)wd(r[s],e,t,!0)}}var lh=class lh{constructor(e,t,a,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,a,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let a=0;a<4;a++)this.elements[a]=e[a+t];return this}set(e,t,a,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=a,r[3]=i,this}};lh.prototype.isMatrix2=!0;var Sd=lh;var iu=new B,Ko=new B,xr=new B,yr=new B,ud=new B,Bm=new B,jm=new B,Os=class{constructor(e=new B,t=new B){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){iu.subVectors(e,this.start),Ko.subVectors(this.end,this.start);let a=Ko.dot(Ko);if(a===0)return 0;let r=Ko.dot(iu)/a;return t&&(r=We(r,0,1)),r}closestPointToPoint(e,t,a){let i=this.closestPointToPointParameter(e,t);return this.delta(a).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=Bm,a=jm){let i=10000000000000001e-32,r,s,o=this.start,c=e.start,l=this.end,d=e.end;xr.subVectors(l,o),yr.subVectors(d,c),ud.subVectors(o,c);let u=xr.dot(xr),f=yr.dot(yr),b=yr.dot(ud);if(u<=i&&f<=i)return t.copy(o),a.copy(c),t.distanceToSquared(a);if(u<=i)r=0,s=b/f,s=We(s,0,1);else{let m=xr.dot(ud);if(f<=i)s=0,r=We(-m/u,0,1);else{let g=xr.dot(yr),h=u*f-g*g;h!==0?r=We((g*b-m*f)/h,0,1):r=0,s=(g*r+b)/f,s<0?(s=0,r=We(-m/u,0,1)):s>1&&(s=1,r=We((g-m)/u,0,1))}}return t.copy(o).addScaledVector(xr,r),a.copy(c).addScaledVector(yr,s),t.distanceToSquared(a)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function ih(n,e,t,a){let i=Gm(a);switch(t){case Hd:return n*e;case Pc:return n*e/i.components*i.byteLength;case Dc:return n*e/i.components*i.byteLength;case Mi:return n*e*2/i.components*i.byteLength;case Lc:return n*e*2/i.components*i.byteLength;case Vd:return n*e*3/i.components*i.byteLength;case Mn:return n*e*4/i.components*i.byteLength;case Fc:return n*e*4/i.components*i.byteLength;case Ws:case qs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xs:case Js:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zc:case Bc:return Math.max(n,16)*Math.max(e,8)/4;case Uc:case Oc:return Math.max(n,8)*Math.max(e,8)/2;case jc:case Gc:case Vc:case Wc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Hc:case Ks:case qc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case $c:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case el:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case tl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case al:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case nl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case il:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case rl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case sl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ol:case cl:case ll:return Math.ceil(n/4)*Math.ceil(e/4)*16;case dl:case hl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ys:case fl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gm(n){switch(n){case Sa:case Od:return{byteLength:1,components:1};case Fr:case Bd:case pa:return{byteLength:2,components:1};case Cc:case Nc:return{byteLength:2,components:4};case ja:case Ic:case Ga:return{byteLength:4,components:1};case jd:case Gd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function pb(){let n=null,e=!1,t=null,a=null;function i(r,s){a=n.requestAnimationFrame(i),t(r,s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(a=n.requestAnimationFrame(i),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(a),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Vm(n){let e=new WeakMap;function t(c,l){let d=c.array,u=c.usage,f=d.byteLength,b=n.createBuffer();n.bindBuffer(l,b),n.bufferData(l,d,u),c.onUploadCallback();let m;if(d instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)m=n.HALF_FLOAT;else if(d instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)m=n.SHORT;else if(d instanceof Uint32Array)m=n.UNSIGNED_INT;else if(d instanceof Int32Array)m=n.INT;else if(d instanceof Int8Array)m=n.BYTE;else if(d instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:b,type:m,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:f}}function a(c,l,d){let u=l.array,f=l.updateRanges;if(n.bindBuffer(d,c),f.length===0)n.bufferSubData(d,0,u);else{f.sort(i);let b=0;for(let m=1;m<f.length;m++){let g=f[b],h=f[m];h.start<=g.start+g.count+1?g.count=Math.max(g.count,h.start+h.count-g.start):(++b,f[b]=h)}f.length=b+1;for(let m=0,g=f.length;m<g;m++){let h=f[m];n.bufferSubData(d,h.start*u.BYTES_PER_ELEMENT,u,h.start,h.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function s(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let d=e.get(c);if(d===void 0)e.set(c,t(c,l));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(d.buffer,c,l),d.version=c.version}}return{get:r,remove:s,update:o}}var Wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qm=`#ifdef USE_ALPHAHASH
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
#endif`,Xm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Km=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$m=`#ifdef USE_AOMAP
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
#endif`,Zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qm=`#ifdef USE_BATCHING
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
#endif`,eg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ag=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ng=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ig=`#ifdef USE_IRIDESCENCE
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
#endif`,rg=`#ifdef USE_BUMPMAP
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
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bg=`#define PI 3.141592653589793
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
} // validated`,pg=`vec3 transformedNormal = objectNormal;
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
#endif`,mg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_g=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sg=`#ifdef USE_ENVMAP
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
#endif`,Eg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Tg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ig=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cg=`#ifdef USE_GRADIENTMAP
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
}`,Ng=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Fg=`#ifdef USE_ANISOTROPY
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
#endif`,Ug=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Og=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jg=`PhysicalMaterial material;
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
#endif`,Gg=`uniform sampler2D dfgLUT;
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
}`,Hg=`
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
#endif`,Vg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e0=`#if defined( USE_POINTS_UV )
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
#endif`,t0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i0=`#if defined( USE_MORPHCOLORS )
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
#endif`,r0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s0=`#ifdef USE_MORPHTARGETS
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
#endif`,o0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,l0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,d0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,u0=`#ifdef USE_NORMALMAP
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
#endif`,b0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,x0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,E0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R0=`float getShadowMask() {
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
}`,I0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C0=`#ifdef USE_SKINNING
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
#endif`,N0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P0=`#ifdef USE_SKINNING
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
#endif`,D0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z0=`#ifdef USE_TRANSMISSION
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
#endif`,O0=`#ifdef USE_TRANSMISSION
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,V0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W0=`uniform sampler2D t2D;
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
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X0=`uniform float backgroundBlurriness;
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`#include <common>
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
}`,$0=`#if DEPTH_PACKING == 3200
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
}`,Z0=`#define DISTANCE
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
}`,Q0=`#define DISTANCE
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
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,av=`uniform float scale;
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
}`,nv=`uniform vec3 diffuse;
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
}`,iv=`#include <common>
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
}`,rv=`uniform vec3 diffuse;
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
}`,sv=`#define LAMBERT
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
}`,ov=`#define LAMBERT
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
}`,cv=`#define MATCAP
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
}`,lv=`#define MATCAP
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
}`,dv=`#define NORMAL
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
}`,hv=`#define NORMAL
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
}`,fv=`#define PHONG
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
}`,uv=`#define PHONG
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
}`,bv=`#define STANDARD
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
}`,pv=`#define STANDARD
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
}`,mv=`#define TOON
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
}`,gv=`#define TOON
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
}`,vv=`uniform float size;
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
}`,xv=`uniform vec3 diffuse;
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
}`,yv=`#include <common>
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
}`,Mv=`uniform vec3 color;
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
}`,_v=`uniform float rotation;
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
}`,wv=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:Wm,alphahash_pars_fragment:qm,alphamap_fragment:Xm,alphamap_pars_fragment:Jm,alphatest_fragment:Km,alphatest_pars_fragment:Ym,aomap_fragment:$m,aomap_pars_fragment:Zm,batching_pars_vertex:Qm,batching_vertex:eg,begin_vertex:tg,beginnormal_vertex:ag,bsdfs:ng,iridescence_fragment:ig,bumpmap_pars_fragment:rg,clipping_planes_fragment:sg,clipping_planes_pars_fragment:og,clipping_planes_pars_vertex:cg,clipping_planes_vertex:lg,color_fragment:dg,color_pars_fragment:hg,color_pars_vertex:fg,color_vertex:ug,common:bg,defaultnormal_vertex:pg,displacementmap_pars_vertex:mg,displacementmap_vertex:gg,emissivemap_fragment:vg,emissivemap_pars_fragment:xg,colorspace_fragment:yg,colorspace_pars_fragment:Mg,envmap_fragment:_g,envmap_common_pars_fragment:wg,envmap_pars_fragment:Sg,envmap_pars_vertex:Eg,envmap_physical_pars_fragment:Fg,envmap_vertex:Ag,fog_vertex:Tg,fog_pars_vertex:kg,fog_fragment:Rg,fog_pars_fragment:Ig,gradientmap_pars_fragment:Cg,lightmap_pars_fragment:Ng,lights_lambert_fragment:Pg,lights_lambert_pars_fragment:Dg,lights_pars_begin:Lg,lights_toon_fragment:Ug,lights_toon_pars_fragment:zg,lights_phong_fragment:Og,lights_phong_pars_fragment:Bg,lights_physical_fragment:jg,lights_physical_pars_fragment:Gg,lights_fragment_begin:Hg,lights_fragment_maps:Vg,lights_fragment_end:Wg,lightprobes_pars_fragment:qg,logdepthbuf_fragment:Xg,logdepthbuf_pars_fragment:Jg,logdepthbuf_pars_vertex:Kg,logdepthbuf_vertex:Yg,map_fragment:$g,map_pars_fragment:Zg,map_particle_fragment:Qg,map_particle_pars_fragment:e0,metalnessmap_fragment:t0,metalnessmap_pars_fragment:a0,morphinstance_vertex:n0,morphcolor_vertex:i0,morphnormal_vertex:r0,morphtarget_pars_vertex:s0,morphtarget_vertex:o0,normal_fragment_begin:c0,normal_fragment_maps:l0,normal_pars_fragment:d0,normal_pars_vertex:h0,normal_vertex:f0,normalmap_pars_fragment:u0,clearcoat_normal_fragment_begin:b0,clearcoat_normal_fragment_maps:p0,clearcoat_pars_fragment:m0,iridescence_pars_fragment:g0,opaque_fragment:v0,packing:x0,premultiplied_alpha_fragment:y0,project_vertex:M0,dithering_fragment:_0,dithering_pars_fragment:w0,roughnessmap_fragment:S0,roughnessmap_pars_fragment:E0,shadowmap_pars_fragment:A0,shadowmap_pars_vertex:T0,shadowmap_vertex:k0,shadowmask_pars_fragment:R0,skinbase_vertex:I0,skinning_pars_vertex:C0,skinning_vertex:N0,skinnormal_vertex:P0,specularmap_fragment:D0,specularmap_pars_fragment:L0,tonemapping_fragment:F0,tonemapping_pars_fragment:U0,transmission_fragment:z0,transmission_pars_fragment:O0,uv_pars_fragment:B0,uv_pars_vertex:j0,uv_vertex:G0,worldpos_vertex:H0,background_vert:V0,background_frag:W0,backgroundCube_vert:q0,backgroundCube_frag:X0,cube_vert:J0,cube_frag:K0,depth_vert:Y0,depth_frag:$0,distance_vert:Z0,distance_frag:Q0,equirect_vert:ev,equirect_frag:tv,linedashed_vert:av,linedashed_frag:nv,meshbasic_vert:iv,meshbasic_frag:rv,meshlambert_vert:sv,meshlambert_frag:ov,meshmatcap_vert:cv,meshmatcap_frag:lv,meshnormal_vert:dv,meshnormal_frag:hv,meshphong_vert:fv,meshphong_frag:uv,meshphysical_vert:bv,meshphysical_frag:pv,meshtoon_vert:mv,meshtoon_frag:gv,points_vert:vv,points_frag:xv,shadow_vert:yv,shadow_frag:Mv,sprite_vert:_v,sprite_frag:wv},ai=class extends ta{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let a={width:e,height:e,depth:1},i=[a,a,a,a,a,a];this.texture=new ws(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Nn(5,5,5),r=new na({name:"CubemapFromEquirect",uniforms:Xi(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:Gt,blending:Vi});r.uniforms.tEquirect.value=t;let s=new nt(i,r),o=t.minFilter;return t.minFilter===Dn&&(t.minFilter=jt),new Pn(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,a=!0,i=!0){let r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,a,i);e.setRenderTarget(r)}},ml=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Pn(1,10,null),this._boxMesh=new nt(new Nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let a;return e.mapping===ti||e.mapping===yi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ku(this._name)),a=this._cubemapMaterial,a.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ju(this._name)),a=this._equirectMaterial),a.uniforms.envMap.value=e,this.render(t,0,a),t}render(e,t,a){let i=this._boxMesh,r=this._cubeCamera;i.material=a,r.renderTarget=e,r.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ku(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ju(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function gl(n,e,t){return new ai(n,{minFilter:Dn,generateMipmaps:e,type:pa,colorSpace:us,depthBuffer:t})}function zr(n,e,t){return new na({name:n,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:t,side:Gt,blending:Vi,depthTest:!1,depthWrite:!1})}function Ju(n){return zr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ku(n){return zr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Sv=256,Yu=256,Ev=512,fh=class{constructor(e){this._cubeMapGenerator=new ml(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,a=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,s=Math.min(Math.max($s(6/r),16),Sv),o=Math.min(2*s,Yu),c=2/o,l=2/s,d=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);a!==null&&a.width!==s&&(a.dispose(),a=null),a===null&&(a=gl(s,!1,!1),a.texture.minFilter=jt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Av());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(d*d),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=s>16?Math.ceil(4*d/c):0,this._cubeMapGenerator.render(a,0,this._blurMaterial),a}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===ti||e.mapping===yi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max($s(i),Yu),Ev);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=gl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Av(){return zr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ge={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Ea={basic:{uniforms:ga([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:ga([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:ga([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:ga([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:ga([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Ze(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:ga([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:ga([ge.points,ge.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:ga([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:ga([ge.common,ge.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:ga([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:ga([ge.sprite,ge.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:ga([ge.common,ge.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:ga([ge.lights,ge.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Ea.physical={uniforms:ga([Ea.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var bl={r:0,b:0,g:0},Tv=new Ke,mb=new Be;mb.set(-1,0,0,0,1,0,0,0,1);function kv(n,e,t,a,i,r){let s=new Ze(0),o=i===!0?0:1,c,l,d=null,u=0,f=null,b=new WeakMap,m=null;function g(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let v=M.mapping;(v===ti||v===yi||v===Hs||v===Vs)&&_.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=h(_):M=e.get(M)}return M}function h(_){let M=_.background,v=b.get(_);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},b.set(_,v));let w=_.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==w){let I=M.image;if(!(I&&(M.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new fh(n)),v.renderTarget=m.fromTexture(M,w,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=w}return v.renderTarget.texture}function p(_){let M=!1,v=g(_);v===null?S(s,o):v&&v.isColor&&(S(v,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(_,M){let v=g(M);v&&v.isCubeTexture?(l===void 0&&(l=new nt(new Nn(1,1,1),new na({name:"BackgroundCubeMaterial",uniforms:Xi(Ea.backgroundCube.uniforms),vertexShader:Ea.backgroundCube.vertexShader,fragmentShader:Ea.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,I,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Tv.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(mb),l.material.toneMapped=tt.getTransfer(v.colorSpace)!==lt,(d!==v||u!==v.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=v,u=v.version,f=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new nt(new an(2,2),new na({name:"BackgroundMaterial",uniforms:Xi(Ea.background.uniforms),vertexShader:Ea.background.vertexShader,fragmentShader:Ea.background.fragmentShader,side:Ba,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=tt.getTransfer(v.colorSpace)!==lt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=v,u=v.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function S(_,M){_.getRGB(bl,th(n)),t.buffers.color.setClear(bl.r,bl.g,bl.b,M,r)}function x(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),b=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return s},setClearColor:function(_,M=1){s.set(_),o=M,S(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,S(s,o)},render:p,addToRenderList:y,dispose:x}}function Rv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),a={},i=f(null),r=i,s=!1;function o(N,D,C,L,O){let j=!1,F=u(N,L,C,D);r!==F&&(r=F,l(r.object)),j=b(N,L,C,O),j&&m(N,L,C,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(j||s)&&(s=!1,x(N,D,C,L),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return n.createVertexArray()}function l(N){return n.bindVertexArray(N)}function d(N){return n.deleteVertexArray(N)}function u(N,D,C,L){let O=L.wireframe===!0,j=a[D.id];j===void 0&&(j={},a[D.id]=j);let F=N.isInstancedMesh===!0?N.id:0,X=j[F];X===void 0&&(X={},j[F]=X);let G=X[C.id];G===void 0&&(G={},X[C.id]=G);let $=G[O];return $===void 0&&($=f(c()),G[O]=$),$}function f(N){let D=[],C=[],L=[];for(let O=0;O<t;O++)D[O]=0,C[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:C,attributeDivisors:L,object:N,attributes:{},index:null}}function b(N,D,C,L){let O=r.attributes,j=D.attributes,F=0,X=C.getAttributes();for(let G in X)if(X[G].location>=0){let oe=O[G],de=j[G];if(de===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(de=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(de=N.instanceColor)),oe===void 0||oe.attribute!==de||de&&oe.data!==de.data)return!0;F++}return r.attributesNum!==F||r.index!==L}function m(N,D,C,L){let O={},j=D.attributes,F=0,X=C.getAttributes();for(let G in X)if(X[G].location>=0){let oe=j[G];oe===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(oe=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(oe=N.instanceColor));let de={};de.attribute=oe,oe&&oe.data&&(de.data=oe.data),O[G]=de,F++}r.attributes=O,r.attributesNum=F,r.index=L}function g(){let N=r.newAttributes;for(let D=0,C=N.length;D<C;D++)N[D]=0}function h(N){p(N,0)}function p(N,D){let C=r.newAttributes,L=r.enabledAttributes,O=r.attributeDivisors;C[N]=1,L[N]===0&&(n.enableVertexAttribArray(N),L[N]=1),O[N]!==D&&(n.vertexAttribDivisor(N,D),O[N]=D)}function y(){let N=r.newAttributes,D=r.enabledAttributes;for(let C=0,L=D.length;C<L;C++)D[C]!==N[C]&&(n.disableVertexAttribArray(C),D[C]=0)}function S(N,D,C,L,O,j,F){F===!0?n.vertexAttribIPointer(N,D,C,O,j):n.vertexAttribPointer(N,D,C,L,O,j)}function x(N,D,C,L){g();let O=L.attributes,j=C.getAttributes(),F=D.defaultAttributeValues;for(let X in j){let G=j[X];if(G.location>=0){let $=O[X];if($===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&($=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&($=N.instanceColor)),$!==void 0){let oe=$.normalized,de=$.itemSize,Ue=e.get($);if(Ue===void 0)continue;let Y=Ue.buffer,se=Ue.type,_e=Ue.bytesPerElement,Ie=se===n.INT||se===n.UNSIGNED_INT||$.gpuType===Ic;if($.isInterleavedBufferAttribute){let xe=$.data,Ve=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,zt=$.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Pe=0;Pe<G.locationSize;Pe++)p(G.location+Pe,xe.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Pe=0;Pe<G.locationSize;Pe++)h(G.location+Pe);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Pe=0;Pe<G.locationSize;Pe++)S(G.location+Pe,de/G.locationSize,se,oe,Ve*_e,(zt+de/G.locationSize*Pe)*_e,Ie)}else{if($.isInstancedBufferAttribute){for(let xe=0;xe<G.locationSize;xe++)p(G.location+xe,$.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let xe=0;xe<G.locationSize;xe++)h(G.location+xe);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let xe=0;xe<G.locationSize;xe++)S(G.location+xe,de/G.locationSize,se,oe,de*_e,de/G.locationSize*xe*_e,Ie)}}else if(F!==void 0){let oe=F[X];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(G.location,oe);break;case 3:n.vertexAttrib3fv(G.location,oe);break;case 4:n.vertexAttrib4fv(G.location,oe);break;default:n.vertexAttrib1fv(G.location,oe)}}}}y()}function _(){I();for(let N in a){let D=a[N];for(let C in D){let L=D[C];for(let O in L){let j=L[O];for(let F in j)d(j[F].object),delete j[F];delete L[O]}}delete a[N]}}function M(N){if(a[N.id]===void 0)return;let D=a[N.id];for(let C in D){let L=D[C];for(let O in L){let j=L[O];for(let F in j)d(j[F].object),delete j[F];delete L[O]}}delete a[N.id]}function v(N){for(let D in a){let C=a[D];for(let L in C){let O=C[L];if(O[N.id]===void 0)continue;let j=O[N.id];for(let F in j)d(j[F].object),delete j[F];delete O[N.id]}}}function w(N){for(let D in a){let C=a[D],L=N.isInstancedMesh===!0?N.id:0,O=C[L];if(O!==void 0){for(let j in O){let F=O[j];for(let X in F)d(F[X].object),delete F[X];delete O[j]}delete C[L],Object.keys(C).length===0&&delete a[D]}}}function I(){T(),s=!0,r!==i&&(r=i,l(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:T,dispose:_,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:g,enableAttribute:h,disableUnusedAttributes:y}}function Iv(n,e,t){let a;function i(c){a=c}function r(c,l){n.drawArrays(a,c,l),t.update(l,a,1)}function s(c,l,d){d!==0&&(n.drawArraysInstanced(a,c,l,d),t.update(l,a,d))}function o(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,c,0,l,0,d);let f=0;for(let b=0;b<d;b++)f+=l[b];t.update(f,a,1)}this.setMode=i,this.render=r,this.renderInstances=s,this.renderMultiDraw=o}function Cv(n,e,t,a){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(v){return!(v!==Mn&&a.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let w=v===pa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Sa&&v!==Ga&&!w&&a.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",d=c(l);d!==l&&(Fe("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let b=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),h=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:b,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:h,maxAttributes:p,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:x,maxSamples:_,samples:M}}function Nv(n){let e=this,t=null,a=0,i=!1,r=!1,s=new Ua,o=new Be,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let b=u.length!==0||f||a!==0||i;return i=f,a=u.length,b},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=d(u,f,0)},this.setState=function(u,f,b){let m=u.clippingPlanes,g=u.clipIntersection,h=u.clipShadows,p=n.get(u);if(!i||m===null||m.length===0||r&&!h)r?d(null):l();else{let y=r?0:a,S=y*4,x=p.clippingState||null;c.value=x,x=d(m,f,S,b);for(let _=0;_!==S;++_)x[_]=t[_];p.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=a>0),e.numPlanes=a,e.numIntersection=0}function d(u,f,b,m){let g=u!==null?u.length:0,h=null;if(g!==0){if(h=c.value,m!==!0||h===null){let p=b+g*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(h===null||h.length<p)&&(h=new Float32Array(p));for(let S=0,x=b;S!==g;++S,x+=4)s.copy(u[S]).applyMatrix4(y,o),s.normal.toArray(h,x),h[x+3]=s.constant}c.value=h,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,h}}var $u=256,Pv=3,Dv=20,gb=256,vb=16,Lv=3,Fv=new B,Uv=new Ze,vl=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ml(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,a=.1,i=100,r={}){let{size:s=256,position:o=Fv}=r,c=this._renderer;this._setSize(s);let l=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,b=c.autoClearDepth,m=c.autoClearStencil,g=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,g===null&&(e.background=c.getClearColor(Uv));let h=new Pn(a,i,d);return h.position.copy(o),h.update(c,e),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=b,c.autoClearStencil=m,e.background=g,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max($u,$s(e))}_fromTexture(e,t){e.mapping===ti||e.mapping===yi?this._setSize(e.image.length===0?$u:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let a=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(a),a}_allocateTarget(){let e=this._cubeSize,t=gl(e,!1,!1),a=Math.log2(e)-Pv;for(let i=0;i<=a;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,a=this._sourceTarget;return(a===null||a.width!==t||e&&a.depthBuffer===!1)&&(a!==null&&a.dispose(),this._sourceTarget=gl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=zv(),this._integrationMaterial=Ov());let t=this._cubeSize,a=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/vb);for(let s=0;s<=a;s++){let o=n.lodToRoughness(s,a);if(s>a-Lv)r.roughness.value=o,this._cubeMapGenerator.render(e,s,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(gb*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=c,this._cubeMapGenerator.render(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Bv());let a=this._blurMaterial,i=a.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,a),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,a)}};function zv(){return zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gb}u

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
	`)}function Ov(){return zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vb}},`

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
	`)}function Bv(){return zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dv}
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
	`)}function jv(n){let e=new WeakMap,t=new WeakMap,a=null;function i(f,b=!1){return f==null?null:b?s(f):r(f)}function r(f){if(f&&f.isTexture){let b=f.mapping;if(b===Hs||b===Vs)if(e.has(f)){let m=e.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let g=new ai(m.height);return g.fromEquirectangularTexture(n,f),e.set(f,g),f.addEventListener("dispose",l),o(g.texture,f.mapping)}else return null}}return f}function s(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let b=f.mapping,m=b===Hs||b===Vs,g=b===ti||b===yi;if(m||g){let h=t.get(f),p=h!==void 0?h.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return a===null&&(a=new vl(n)),h=m?a.fromEquirectangular(f,h):a.fromCubemap(f,h),h.texture.pmremVersion=f.pmremVersion,t.set(f,h),h.texture;if(h!==void 0)return h.texture;{let y=f.image;return m&&y&&y.height>0||g&&y&&c(y)?(a===null&&(a=new vl(n)),h=m?a.fromEquirectangular(f):a.fromCubemap(f),h.texture.pmremVersion=f.pmremVersion,t.set(f,h),f.addEventListener("dispose",d),h.texture):null}}}return f}function o(f,b){return b===Hs?f.mapping=ti:b===Vs&&(f.mapping=yi),f}function c(f){let b=0,m=6;for(let g=0;g<m;g++)f[g]!==void 0&&b++;return b===m}function l(f){let b=f.target;b.removeEventListener("dispose",l);let m=e.get(b);m!==void 0&&(e.delete(b),m.dispose())}function d(f){let b=f.target;b.removeEventListener("dispose",d);let m=t.get(b);m!==void 0&&(t.delete(b),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:i,dispose:u}}function Gv(n){let e={};function t(a){if(e[a]!==void 0)return e[a];let i=n.getExtension(a);return e[a]=i,i}return{has:function(a){return t(a)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(a){let i=t(a);return i===null&&kn("WebGLRenderer: "+a+" extension not supported."),i}}}function Hv(n,e,t,a){let i={},r=new WeakMap,s=new FinalizationRegistry(m=>delete i[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let h in m.attributes)e.remove(m.attributes[h]);m.removeEventListener("dispose",o),delete i[m.id],s.unregister(m);let g=r.get(m);g&&(e.remove(g),r.delete(m)),a.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,g){return i[g.id]!==void 0||(g.addEventListener("dispose",o),i[g.id]=new WeakRef(g),s.register(g,g.id,g),t.memory.geometries++),g}function d(m){let g=m.attributes;for(let h in g)e.update(g[h],n.ARRAY_BUFFER)}function u(m){let g=m.index,h=m.attributes.position,p=0;if(h===void 0)return;let y=g!==null?g.count:h.count-1,S=h.count>=65535?ys:xs,x=new S(Math.ceil(y/3)*6,1),_=x.array;if(g!==null){let v=g.array;p=g.version;for(let w=0,I=0;w<y;w+=3){let T=v[w+0],N=v[w+1],D=v[w+2];_[I++]=T,_[I++]=N,_[I++]=N,_[I++]=D,_[I++]=D,_[I++]=T}}else{p=h.version;for(let v=0,w=0;v<y;v+=3){let I=v+0,T=v+1,N=v+2;_[w++]=I,_[w++]=T,_[w++]=T,_[w++]=N,_[w++]=N,_[w++]=I}}x.version=p;let M=r.get(m);M&&e.remove(M),r.set(m,x)}function f(m){let g=r.get(m);if(g){let h=m.index;h!==null&&g.version<h.version&&u(m)}else u(m);return r.get(m)}function b(){for(let m in i){let g=i[m].deref();g!==void 0&&c(g)}}return{get:l,update:d,getWireframeAttribute:f,dispose:b}}function Vv(n,e,t){let a;function i(u){a=u}let r,s;function o(u){r=u.type,s=u.bytesPerElement}function c(u,f){n.drawElements(a,f,r,u*s),t.update(f,a,1)}function l(u,f,b){b!==0&&(n.drawElementsInstanced(a,f,r,u*s,b),t.update(f,a,b))}function d(u,f,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,f,0,r,u,0,b);let g=0;for(let h=0;h<b;h++)g+=f[h];t.update(g,a,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function Wv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function a(r,s,o){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ne("WebGLInfo: Unknown draw mode:",s);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:a}}function qv(n,e,t){let a=new WeakMap,i=new $e;function r(s,o,c){let l=s.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0,f=a.get(o);if(f===void 0||f.count!==u){let I=function(){v.dispose(),a.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let b=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;b===!0&&(S=1),m===!0&&(S=2),g===!0&&(S=3);let x=o.attributes.position.count*S,_=1;x>e.maxTextureSize&&(_=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let M=new Float32Array(x*_*4*u),v=new gs(M,x,_,u);v.type=Ga,v.needsUpdate=!0;let w=S*4;for(let T=0;T<u;T++){let N=h[T],D=p[T],C=y[T],L=x*_*4*T;for(let O=0;O<N.count;O++){let j=O*w;b===!0&&(i.fromBufferAttribute(N,O),M[L+j+0]=i.x,M[L+j+1]=i.y,M[L+j+2]=i.z,M[L+j+3]=0),m===!0&&(i.fromBufferAttribute(D,O),M[L+j+4]=i.x,M[L+j+5]=i.y,M[L+j+6]=i.z,M[L+j+7]=0),g===!0&&(i.fromBufferAttribute(C,O),M[L+j+8]=i.x,M[L+j+9]=i.y,M[L+j+10]=i.z,M[L+j+11]=C.itemSize===4?i.w:1)}}f={count:u,texture:v,size:new Oe(x,_)},a.set(o,f),o.addEventListener("dispose",I)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let b=0;for(let g=0;g<l.length;g++)b+=l[g];let m=o.morphTargetsRelative?1:1-b;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Xv(n,e,t,a,i){let r=new WeakMap;function s(l){let d=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==d&&(e.update(f),r.set(f,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==d&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,d))),l.isSkinnedMesh){let b=l.skeleton;r.get(b)!==d&&(b.update(),r.set(b,d))}return f}function o(){r=new WeakMap}function c(l){let d=l.target;d.removeEventListener("dispose",c),a.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:s,dispose:o}}var Jv={[Cd]:"LINEAR_TONE_MAPPING",[Nd]:"REINHARD_TONE_MAPPING",[Pd]:"CINEON_TONE_MAPPING",[Dd]:"ACES_FILMIC_TONE_MAPPING",[Ld]:"AGX_TONE_MAPPING",[Fd]:"NEUTRAL_TONE_MAPPING",[Gs]:"CUSTOM_TONE_MAPPING"};function Kv(n,e,t,a,i,r){let s=new ta(e,t,{type:n,depthBuffer:i,stencilBuffer:r,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,d=new Rt;d.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new ft([0,2,0,0,2,0],2));let u=new bc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new nt(d,u),b=new Pr(-1,1,1,-1,0,1),m=null,g=null,h=!1,p,y=null,S=[],x=!1,_=performance.now();this.setSize=function(M,v){s.setSize(M,v),o!==null&&o.setSize(M,v),c!==null&&c.setSize(M,v);for(let w=0;w<S.length;w++){let I=S[w];I.setSize&&I.setSize(M,v)}},this.setEffects=function(M){S=M,x=S.length>0&&S[0].isRenderPass===!0;let v=s.width,w=s.height;S.length>0&&o===null&&(o=new ta(v,w,{type:pa,depthBuffer:!1,stencilBuffer:!1}),c=new ta(v,w,{type:pa,depthBuffer:!1,stencilBuffer:!1}));let I=i===!0&&S.some(T=>T.needsDepthTexture===!0);I!==(s.depthTexture!==null)&&(I===!0&&l===null&&(l=new yn(v,w),r===!0&&(l.format=Ln,l.type=qi)),s.dispose(),s.depthTexture=I?l:null,s.resolveDepthBuffer=I,s.storeMultisampledDepthBuffer=I);for(let T=0;T<S.length;T++){let N=S[T];N.setSize&&N.setSize(v,w),I&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(M,v){if(h||M.toneMapping===nn&&S.length===0)return!1;if(y=v,v!==null){let w=v.width,I=v.height;(s.width!==w||s.height!==I)&&this.setSize(w,I)}return x===!1&&M.setRenderTarget(s),p=M.toneMapping,M.toneMapping=nn,!0},this.hasRenderPass=function(){return x},this.end=function(M){M.toneMapping=p,h=!0;let v=performance.now(),w=(v-_)/1e3;_=v;let I=s,T=o;for(let N=0;N<S.length;N++){let D=S[N];D.enabled!==!1&&(D.render(M,T,I,w),D.needsSwap!==!1&&(I=T,T=T===o?c:o))}if(m!==M.outputColorSpace||g!==M.toneMapping){m=M.outputColorSpace,g=M.toneMapping,u.defines={},tt.getTransfer(m)===lt&&(u.defines.SRGB_TRANSFER="");let N=Jv[g];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,M.setRenderTarget(y),M.render(f,b),y=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),d.dispose(),u.dispose()}}var xb=new ba,yb=new yn(1,1),Mb=new Es(1),_b=new gs,wb=new dc,Sb=new ws,Zu=[],Qu=[],eb=new Float32Array(16),tb=new Float32Array(9),ab=new Float32Array(4);function Or(n,e,t){let a=n[0];if(a<=0||a>0)return n;let i=e*t,r=Zu[i];if(r===void 0&&(r=new Float32Array(i),Zu[i]=r),e!==0){a.toArray(r,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(r,o)}return r}function Xt(n,e){if(n.length!==e.length)return!1;for(let t=0,a=n.length;t<a;t++)if(n[t]!==e[t])return!1;return!0}function Jt(n,e){for(let t=0,a=e.length;t<a;t++)n[t]=e[t]}function yl(n,e){let t=Qu[e];t===void 0&&(t=new Int32Array(e),Qu[e]=t);for(let a=0;a!==e;++a)t[a]=n.allocateTextureUnit();return t}function Yv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function $v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2fv(this.addr,e),Jt(t,e)}}function Zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;n.uniform3fv(this.addr,e),Jt(t,e)}}function Qv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4fv(this.addr,e),Jt(t,e)}}function ex(n,e){let t=this.cache,a=e.elements;if(a===void 0){if(Xt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Xt(t,a))return;ab.set(a),n.uniformMatrix2fv(this.addr,!1,ab),Jt(t,a)}}function tx(n,e){let t=this.cache,a=e.elements;if(a===void 0){if(Xt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Xt(t,a))return;tb.set(a),n.uniformMatrix3fv(this.addr,!1,tb),Jt(t,a)}}function ax(n,e){let t=this.cache,a=e.elements;if(a===void 0){if(Xt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Xt(t,a))return;eb.set(a),n.uniformMatrix4fv(this.addr,!1,eb),Jt(t,a)}}function nx(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ix(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2iv(this.addr,e),Jt(t,e)}}function rx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3iv(this.addr,e),Jt(t,e)}}function sx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4iv(this.addr,e),Jt(t,e)}}function ox(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function cx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2uiv(this.addr,e),Jt(t,e)}}function lx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3uiv(this.addr,e),Jt(t,e)}}function dx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4uiv(this.addr,e),Jt(t,e)}}function Ml(n){return n.version===0&&(n.compareFunction=Jd,n.needsUpdate=!0),n}function hx(n,e,t){let a=this.cache,i=t.allocateTextureUnit();a[0]!==i&&(n.uniform1i(this.addr,i),a[0]=i);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ml(yb):r=xb,t.setTexture2D(e||r,i)}function fx(n,e,t){let a=this.cache,i=t.allocateTextureUnit();a[0]!==i&&(n.uniform1i(this.addr,i),a[0]=i),t.setTexture3D(e||wb,i)}function ux(n,e,t){let a=this.cache,i=t.allocateTextureUnit();a[0]!==i&&(n.uniform1i(this.addr,i),a[0]=i);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ml(Mb):r=Sb,t.setTextureCube(e||r,i)}function bx(n,e,t){let a=this.cache,i=t.allocateTextureUnit();a[0]!==i&&(n.uniform1i(this.addr,i),a[0]=i),t.setTexture2DArray(e||_b,i)}function px(n){switch(n){case 5126:return Yv;case 35664:return $v;case 35665:return Zv;case 35666:return Qv;case 35674:return ex;case 35675:return tx;case 35676:return ax;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return rx;case 35669:case 35673:return sx;case 5125:return ox;case 36294:return cx;case 36295:return lx;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return fx;case 35680:case 36300:case 36308:case 36293:return ux;case 36289:case 36303:case 36311:case 36292:return bx}}function mx(n,e){n.uniform1fv(this.addr,e)}function gx(n,e){let t=Or(e,this.size,2);n.uniform2fv(this.addr,t)}function vx(n,e){let t=Or(e,this.size,3);n.uniform3fv(this.addr,t)}function xx(n,e){let t=Or(e,this.size,4);n.uniform4fv(this.addr,t)}function yx(n,e){let t=Or(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Mx(n,e){let t=Or(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function _x(n,e){let t=Or(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function wx(n,e){n.uniform1iv(this.addr,e)}function Sx(n,e){n.uniform2iv(this.addr,e)}function Ex(n,e){n.uniform3iv(this.addr,e)}function Ax(n,e){n.uniform4iv(this.addr,e)}function Tx(n,e){n.uniform1uiv(this.addr,e)}function kx(n,e){n.uniform2uiv(this.addr,e)}function Rx(n,e){n.uniform3uiv(this.addr,e)}function Ix(n,e){n.uniform4uiv(this.addr,e)}function Cx(n,e,t){let a=this.cache,i=e.length,r=yl(t,i);Xt(a,r)||(n.uniform1iv(this.addr,r),Jt(a,r));let s;this.type===n.SAMPLER_2D_SHADOW?s=Ml(yb):s=xb;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||s,r[o])}function Nx(n,e,t){let a=this.cache,i=e.length,r=yl(t,i);Xt(a,r)||(n.uniform1iv(this.addr,r),Jt(a,r));for(let s=0;s!==i;++s)t.setTexture3D(e[s]||wb,r[s])}function Px(n,e,t){let a=this.cache,i=e.length,r=yl(t,i);Xt(a,r)||(n.uniform1iv(this.addr,r),Jt(a,r));let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Ml(Mb):s=Sb;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||s,r[o])}function Dx(n,e,t){let a=this.cache,i=e.length,r=yl(t,i);Xt(a,r)||(n.uniform1iv(this.addr,r),Jt(a,r));for(let s=0;s!==i;++s)t.setTexture2DArray(e[s]||_b,r[s])}function Lx(n){switch(n){case 5126:return mx;case 35664:return gx;case 35665:return vx;case 35666:return xx;case 35674:return yx;case 35675:return Mx;case 35676:return _x;case 5124:case 35670:return wx;case 35667:case 35671:return Sx;case 35668:case 35672:return Ex;case 35669:case 35673:return Ax;case 5125:return Tx;case 36294:return kx;case 36295:return Rx;case 36296:return Ix;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Nx;case 35680:case 36300:case 36308:case 36293:return Px;case 36289:case 36303:case 36311:case 36292:return Dx}}var uh=class{constructor(e,t,a){this.id=e,this.addr=a,this.cache=[],this.type=t.type,this.setValue=px(t.type)}},bh=class{constructor(e,t,a){this.id=e,this.addr=a,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Lx(t.type)}},ph=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,a){let i=this.seq;for(let r=0,s=i.length;r!==s;++r){let o=i[r];o.setValue(e,t[o.id],a)}}},dh=/(\w+)(\])?(\[|\.)?/g;function nb(n,e){n.seq.push(e),n.map[e.id]=e}function Fx(n,e,t){let a=n.name,i=a.length;for(dh.lastIndex=0;;){let r=dh.exec(a),s=dh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&s+2===i){nb(t,l===void 0?new uh(o,n,e):new bh(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new ph(o),nb(t,u)),t=u}}}var Ur=class{constructor(e,t){this.seq=[],this.map={};let a=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<a;++s){let o=e.getActiveUniform(t,s),c=e.getUniformLocation(t,o.name);Fx(o,c,this)}let i=[],r=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(s):r.push(s);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,a,i){let r=this.map[t];r!==void 0&&r.setValue(e,a,i)}setOptional(e,t,a){let i=t[a];i!==void 0&&this.setValue(e,a,i)}static upload(e,t,a,i){for(let r=0,s=t.length;r!==s;++r){let o=t[r],c=a[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let a=[];for(let i=0,r=e.length;i!==r;++i){let s=e[i];s.id in t&&a.push(s)}return a}};function ib(n,e,t){let a=n.createShader(e);return n.shaderSource(a,t),n.compileShader(a),a}var Ux=37297,zx=0;function Ox(n,e){let t=n.split(`
`),a=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let s=i;s<r;s++){let o=s+1;a.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return a.join(`
`)}var rb=new Be;function Bx(n){tt._getMatrix(rb,tt.workingColorSpace,n);let e=`mat3( ${rb.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case bs:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function sb(n,e,t){let a=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(a&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Ox(n.getShaderSource(e),o)}else return r}function jx(n,e){let t=Bx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Gx={[Cd]:"Linear",[Nd]:"Reinhard",[Pd]:"Cineon",[Dd]:"ACESFilmic",[Ld]:"AgX",[Fd]:"Neutral",[Gs]:"Custom"};function Hx(n,e){let t=Gx[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pl=new B;function Vx(){tt.getLuminanceCoefficients(pl);let n=pl.x.toFixed(4),e=pl.y.toFixed(4),t=pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(eo).join(`
`)}function qx(n){let e=[];for(let t in n){let a=n[t];a!==!1&&e.push("#define "+t+" "+a)}return e.join(`
`)}function Xx(n,e){let t={},a=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let i=0;i<a;i++){let r=n.getActiveAttrib(e,i),s=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[s]={type:r.type,location:n.getAttribLocation(e,s),locationSize:o}}return t}function eo(n){return n!==""}function ob(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function cb(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Jx=/^[ \t]*#include +<([\w\d./]+)>/gm;function mh(n){return n.replace(Jx,Kx)}function Kx(n,e){let t=qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return mh(t)}var Yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lb(n){return n.replace(Yx,$x)}function $x(n,e,t,a){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=a.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function db(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Zx={[Bs]:"SHADOWMAP_TYPE_PCF",[Dr]:"SHADOWMAP_TYPE_VSM"};function Qx(n){return Zx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ey={[yi]:"ENVMAP_MODE_REFRACTION"};function ty(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ey[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ay={[Id]:"ENVMAP_BLENDING_MULTIPLY",[Au]:"ENVMAP_BLENDING_MIX",[Tu]:"ENVMAP_BLENDING_ADD"};function ny(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ay[n.combine]||"ENVMAP_BLENDING_NONE"}function iy(n,e,t,a){let i=n.getContext(),r=t.defines,s=t.vertexShader,o=t.fragmentShader,c=Qx(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=ty(t),u=ny(t),f=Wx(t),b=qx(r),m=i.createProgram(),g,h,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(eo).join(`
`),g.length>0&&(g+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(eo).join(`
`),h.length>0&&(h+=`
`)):(g=[db(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(eo).join(`
`),h=[db(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==nn?"#define TONE_MAPPING":"",t.toneMapping!==nn?qe.tonemapping_pars_fragment:"",t.toneMapping!==nn?Hx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,jx("linearToOutputTexel",t.outputColorSpace),Vx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(eo).join(`
`)),s=mh(s),s=ob(s,t),s=cb(s,t),o=mh(o),o=ob(o,t),o=cb(o,t),s=lb(s),o=lb(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,h=["#define varying in",t.glslVersion===Yd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let y=p+g+s,S=p+h+o,x=ib(i,i.VERTEX_SHADER,y),_=ib(i,i.FRAGMENT_SHADER,S);i.attachShader(m,x),i.attachShader(m,_),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function M(T){if(n.debug.checkShaderErrors){let N=i.getProgramInfoLog(m)||"",D=i.getShaderInfoLog(x)||"",C=i.getShaderInfoLog(_)||"",L=N.trim(),O=D.trim(),j=C.trim(),F=!0,X=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,m,x,_);else{let G=sb(i,x,"vertex"),$=sb(i,_,"fragment");Ne("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+G+`
`+$)}else L!==""?Fe("WebGLProgram: Program Info Log:",L):(O===""||j==="")&&(X=!1);X&&(T.diagnostics={runnable:F,programLog:L,vertexShader:{log:O,prefix:g},fragmentShader:{log:j,prefix:h}})}i.deleteShader(x),i.deleteShader(_),v=new Ur(i,m),w=Xx(i,m)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(m,Ux)),I},this.destroy=function(){a.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zx++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=_,this}var ry=0,gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,a){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(a)===!1&&(i.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let a of t)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,a=t.get(e);return a===void 0&&(a=new Set,t.set(e,a)),a}_getShaderStage(e){let t=this.shaderCache,a=t.get(e);return a===void 0&&(a=new vh(e),t.set(e,a)),a}},vh=class{constructor(e){this.id=ry++,this.code=e,this.usedTimes=0}};function sy(n){return n===Mi||n===Ks||n===Ys}function oy(n,e,t,a,i,r){let s=new kr,o=new gh,c=new Set,l=[],d=new Map,u=a.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,w,I,T,N,D){let C=T.fog,L=N.geometry,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,j=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,F=e.get(v.envMap||O,j),X=f[v.type],G=a.precision;v.precision!==null&&(G=a.getMaxPrecision(v.precision),G!==v.precision&&Fe("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));let $=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,oe=$!==void 0?$.length:0,de=0;L.morphAttributes.position!==void 0&&(de=1),L.morphAttributes.normal!==void 0&&(de=2),L.morphAttributes.color!==void 0&&(de=3);let Ue,Y,se,_e;if(X){let Me=Ea[X];Ue=Me.vertexShader,Y=Me.fragmentShader}else{Ue=v.vertexShader,Y=v.fragmentShader;let Me=o.getVertexShaderStage(v),Je=o.getFragmentShaderStage(v);o.update(v,Me,Je),se=Me.id,_e=Je.id}let Ie=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),Ve=N.isInstancedMesh===!0,zt=N.isBatchedMesh===!0,Pe=!!v.map,ht=!!v.matcap,_t=!!F,Qe=_t&&F.isPMREMTexture===!0,Zt=!!v.aoMap,Ct=!!v.lightMap,Ka=!!v.bumpMap&&v.wireframe===!1,wt=!!v.normalMap,hn=!!v.displacementMap,Qt=!!v.emissiveMap,Da=!!v.metalnessMap,Ya=!!v.roughnessMap,$a=v.anisotropy>0,z=v.clearcoat>0,Za=v.diffuseRoughness>0,St=v.dispersion>0,Et=v.retroreflectivity>0,ue=v.iridescence>0,Vt=v.sheen>0,De=v.transmission>0,je=$a&&!!v.anisotropyMap,R=z&&!!v.clearcoatMap,E=z&&!!v.clearcoatNormalMap,H=z&&!!v.clearcoatRoughnessMap,ne=Za&&!!v.diffuseRoughnessMap,te=ue&&!!v.iridescenceMap,he=ue&&!!v.iridescenceThicknessMap,be=Vt&&!!v.sheenColorMap,Q=Vt&&!!v.sheenRoughnessMap,ee=!!v.specularMap,fe=!!v.specularColorMap,Se=!!v.specularIntensityMap,P=De&&!!v.transmissionMap,Z=De&&!!v.thicknessMap,ie=!!v.gradientMap,ce=!!v.alphaMap,ve=v.alphaTest>0,ye=!!v.alphaHash,Le=!!v.extensions,re=nn;v.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(re=n.toneMapping);let Xe=Qe?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,ke={shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:Ue,fragmentShader:Y,defines:v.defines,customVertexShaderID:se,customFragmentShaderID:_e,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:zt,batchingColor:zt&&N._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&N.instanceColor!==null,instancingMorph:Ve&&N.morphTexture!==null,outputColorSpace:Ie===null?n.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Pe,matcap:ht,envMap:_t,envMapMode:_t&&F.mapping,envMapPMREM:Qe,envMapMaxLod:Qe?Xe.length-1:null,envMapSize:Qe?Xe[0].width:null,aoMap:Zt,lightMap:Ct,bumpMap:Ka,normalMap:wt,displacementMap:hn,emissiveMap:Qt,normalMapObjectSpace:wt&&v.normalMapType===Iu,normalMapTangentSpace:wt&&v.normalMapType===Wd,packedNormalMap:wt&&v.normalMapType===Wd&&sy(v.normalMap.format),metalnessMap:Da,roughnessMap:Ya,anisotropy:$a,anisotropyMap:je,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:H,diffuseRoughness:Za,diffuseRoughnessMap:ne,dispersion:St,retroreflection:Et,iridescence:ue,iridescenceMap:te,iridescenceThicknessMap:he,sheen:Vt,sheenColorMap:be,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:fe,specularIntensityMap:Se,transmission:De,transmissionMap:P,thicknessMap:Z,gradientMap:ie,opaque:v.transparent===!1&&v.blending===Lr&&v.alphaToCoverage===!1,alphaMap:ce,alphaTest:ve,alphaHash:ye,combine:v.combine,mapUv:Pe&&b(v.map.channel),aoMapUv:Zt&&b(v.aoMap.channel),lightMapUv:Ct&&b(v.lightMap.channel),bumpMapUv:Ka&&b(v.bumpMap.channel),normalMapUv:wt&&b(v.normalMap.channel),displacementMapUv:hn&&b(v.displacementMap.channel),emissiveMapUv:Qt&&b(v.emissiveMap.channel),metalnessMapUv:Da&&b(v.metalnessMap.channel),roughnessMapUv:Ya&&b(v.roughnessMap.channel),anisotropyMapUv:je&&b(v.anisotropyMap.channel),clearcoatMapUv:R&&b(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&b(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&b(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&b(v.diffuseRoughnessMap.channel),iridescenceMapUv:te&&b(v.iridescenceMap.channel),iridescenceThicknessMapUv:he&&b(v.iridescenceThicknessMap.channel),sheenColorMapUv:be&&b(v.sheenColorMap.channel),sheenRoughnessMapUv:Q&&b(v.sheenRoughnessMap.channel),specularMapUv:ee&&b(v.specularMap.channel),specularColorMapUv:fe&&b(v.specularColorMap.channel),specularIntensityMapUv:Se&&b(v.specularIntensityMap.channel),transmissionMapUv:P&&b(v.transmissionMap.channel),thicknessMapUv:Z&&b(v.thicknessMap.channel),alphaMapUv:ce&&b(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(wt||$a),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(Pe||ce),fog:!!C,useFog:v.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&wt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xe,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:de,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:Pe&&v.map.isVideoTexture===!0&&tt.getTransfer(v.map.colorSpace)===lt,decodeVideoTextureEmissive:Qt&&v.emissiveMap.isVideoTexture===!0&&tt.getTransfer(v.emissiveMap.colorSpace)===lt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===At,flipSided:v.side===Gt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Le&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&v.extensions.multiDraw===!0||zt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ke.vertexUv1s=c.has(1),ke.vertexUv2s=c.has(2),ke.vertexUv3s=c.has(3),c.clear(),ke}function g(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)w.push(I),w.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(h(w,v),p(w,v)),w.push(v.customProgramCacheKey),w.join()}function h(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function p(v,w){s.disableAll(),w.instancing&&s.enable(0),w.instancingColor&&s.enable(1),w.instancingMorph&&s.enable(2),w.matcap&&s.enable(3),w.envMap&&s.enable(4),w.normalMapObjectSpace&&s.enable(5),w.normalMapTangentSpace&&s.enable(6),w.clearcoat&&s.enable(7),w.iridescence&&s.enable(8),w.alphaTest&&s.enable(9),w.vertexColors&&s.enable(10),w.vertexAlphas&&s.enable(11),w.vertexUv1s&&s.enable(12),w.vertexUv2s&&s.enable(13),w.vertexUv3s&&s.enable(14),w.vertexTangents&&s.enable(15),w.anisotropy&&s.enable(16),w.alphaHash&&s.enable(17),w.batching&&s.enable(18),w.dispersion&&s.enable(19),w.retroreflection&&s.enable(24),w.diffuseRoughness&&s.enable(25),w.batchingColor&&s.enable(20),w.gradientMap&&s.enable(21),w.packedNormalMap&&s.enable(22),w.vertexNormals&&s.enable(23),v.push(s.mask),s.disableAll(),w.fog&&s.enable(0),w.useFog&&s.enable(1),w.flatShading&&s.enable(2),w.logarithmicDepthBuffer&&s.enable(3),w.reversedDepthBuffer&&s.enable(4),w.skinning&&s.enable(5),w.morphTargets&&s.enable(6),w.morphNormals&&s.enable(7),w.morphColors&&s.enable(8),w.premultipliedAlpha&&s.enable(9),w.shadowMapEnabled&&s.enable(10),w.doubleSided&&s.enable(11),w.flipSided&&s.enable(12),w.useDepthPacking&&s.enable(13),w.dithering&&s.enable(14),w.transmission&&s.enable(15),w.sheen&&s.enable(16),w.opaque&&s.enable(17),w.pointsUvs&&s.enable(18),w.decodeVideoTexture&&s.enable(19),w.decodeVideoTextureEmissive&&s.enable(20),w.alphaToCoverage&&s.enable(21),w.numLightProbeGrids>0&&s.enable(22),w.hasPositionAttribute&&s.enable(23),v.push(s.mask)}function y(v){let w=f[v.type],I;if(w){let T=Ea[w];I=Zs.clone(T.uniforms)}else I=v.uniforms;return I}function S(v,w){let I=d.get(w);return I!==void 0?++I.usedTimes:(I=new iy(n,w,v,i),l.push(I),d.set(w,I)),I}function x(v){if(--v.usedTimes===0){let w=l.indexOf(v);l[w]=l[l.length-1],l.pop(),d.delete(v.cacheKey),v.destroy()}}function _(v){o.remove(v)}function M(){o.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:y,acquireProgram:S,releaseProgram:x,releaseShaderCache:_,programs:l,dispose:M}}function cy(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function a(s){n.delete(s)}function i(s,o,c){n.get(s)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:a,update:i,dispose:r}}function ly(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function hb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function fb(){let n=[],e=0,t=[],a=[],i=[];function r(){e=0,t.length=0,a.length=0,i.length=0}function s(f){let b=0;return f.isInstancedMesh&&(b+=2),f.isSkinnedMesh&&(b+=1),b}function o(f,b,m,g,h,p){let y=n[e];return y===void 0?(y={id:f.id,object:f,geometry:b,material:m,materialVariant:s(f),groupOrder:g,renderOrder:f.renderOrder,z:h,group:p},n[e]=y):(y.id=f.id,y.object=f,y.geometry=b,y.material=m,y.materialVariant=s(f),y.groupOrder=g,y.renderOrder=f.renderOrder,y.z=h,y.group=p),e++,y}function c(f,b,m,g,h,p,y){y.reversedDepth===!0&&(h=-h);let S=o(f,b,m,g,h,p);m.transmission>0?a.push(S):m.transparent===!0?i.push(S):t.push(S)}function l(f,b,m,g,h,p){let y=o(f,b,m,g,h,p);m.transmission>0?a.unshift(y):m.transparent===!0?i.unshift(y):t.unshift(y)}function d(f,b){t.length>1&&t.sort(f||ly),a.length>1&&a.sort(b||hb),i.length>1&&i.sort(b||hb)}function u(){for(let f=e,b=n.length;f<b;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:a,transparent:i,init:r,push:c,unshift:l,finish:u,sort:d}}function dy(){let n=new WeakMap;function e(a,i){let r=n.get(a),s;return r===void 0?(s=new fb,n.set(a,[s])):i>=r.length?(s=new fb,r.push(s)):s=r[i],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function hy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Ze};break;case"SpotLight":t={position:new B,direction:new B,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function fy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var uy=0;function by(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function py(n){let e=new hy,t=fy(),a={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,r=new Ke,s=new Ke;function o(l){let d=0,u=0,f=0,b=0,m=0,g=0,h=0,p=0,y=0,S=0,x=0,_=0,M=0,v=0,w=0,I=0;l.sort(by);for(let N=0,D=l.length;N<D;N++){let C=l[N],L=C.color,O=C.intensity,j=C.distance,F=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Mi?F=C.shadow.map.texture:F=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)d+=L.r*O,u+=L.g*O,f+=L.b*O;else if(C.isSunLight){let X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,$=t.get(C);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),a.sunShadow[m]=$,a.sunShadowMap[m]=F;let oe=G.getViewportCount();for(let de=0;de<oe;de++)a.sunShadowMatrix[g+de]=G.getMatrix(de),a.sunShadowCascade[g+de]=G._cascadeData[de];g+=oe,m++}a.sun[b]=X,b++}else if(C.isDirectionalLight){let X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,$=t.get(C);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,a.directionalShadow[h]=$,a.directionalShadowMap[h]=F,a.directionalShadowMatrix[h]=C.shadow.matrix,_++}a.directional[h]=X,h++}else if(C.isSpotLight){let X=e.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(L).multiplyScalar(O),X.distance=j,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,a.spot[y]=X;let G=C.shadow;if(C.map&&(a.spotLightMap[w]=C.map,w++,G.updateMatrices(C),C.castShadow&&I++),a.spotLightMatrix[y]=G.matrix,C.castShadow){let $=t.get(C);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,a.spotShadow[y]=$,a.spotShadowMap[y]=F,v++}y++}else if(C.isRectAreaLight){let X=e.get(C);X.color.copy(L).multiplyScalar(O),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),a.rectArea[S]=X,S++}else if(C.isPointLight){let X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){let G=C.shadow,$=t.get(C);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,$.shadowCameraNear=G.camera.near,$.shadowCameraFar=G.camera.far,a.pointShadow[p]=$,a.pointShadowMap[p]=F,a.pointShadowMatrix[p]=C.shadow.matrix,M++}a.point[p]=X,p++}else if(C.isHemisphereLight){let X=e.get(C);X.skyColor.copy(C.color).multiplyScalar(O),X.groundColor.copy(C.groundColor).multiplyScalar(O),a.hemi[x]=X,x++}}S>0&&(n.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=ge.LTC_FLOAT_1,a.rectAreaLTC2=ge.LTC_FLOAT_2):(a.rectAreaLTC1=ge.LTC_HALF_1,a.rectAreaLTC2=ge.LTC_HALF_2)),a.ambient[0]=d,a.ambient[1]=u,a.ambient[2]=f;let T=a.hash;(T.sunLength!==b||T.directionalLength!==h||T.pointLength!==p||T.spotLength!==y||T.rectAreaLength!==S||T.hemiLength!==x||T.numSunShadows!==m||T.numDirectionalShadows!==_||T.numPointShadows!==M||T.numSpotShadows!==v||T.numSpotMaps!==w)&&(a.sun.length=b,a.directional.length=h,a.spot.length=y,a.rectArea.length=S,a.point.length=p,a.hemi.length=x,a.sunShadow.length=m,a.sunShadowMap.length=m,a.sunShadowMatrix.length=g,a.sunShadowCascade.length=g,a.directionalShadow.length=_,a.directionalShadowMap.length=_,a.directionalShadowMatrix.length=_,a.pointShadow.length=M,a.pointShadowMap.length=M,a.pointShadowMatrix.length=M,a.spotShadow.length=v,a.spotShadowMap.length=v,a.spotLightMatrix.length=v+w-I,a.spotLightMap.length=w,a.numSpotLightShadowsWithMaps=I,T.sunLength=b,T.directionalLength=h,T.pointLength=p,T.spotLength=y,T.rectAreaLength=S,T.hemiLength=x,T.numSunShadows=m,T.numDirectionalShadows=_,T.numPointShadows=M,T.numSpotShadows=v,T.numSpotMaps=w,a.version=uy++)}function c(l,d){let u=0,f=0,b=0,m=0,g=0,h=0,p=d.matrixWorldInverse;for(let y=0,S=l.length;y<S;y++){let x=l[y];if(x.isSunLight){let _=a.sun[u];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(p),u++}else if(x.isDirectionalLight){let _=a.directional[f];_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),f++}else if(x.isSpotLight){let _=a.spot[m];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),m++}else if(x.isRectAreaLight){let _=a.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(p),s.identity(),r.copy(x.matrixWorld),r.premultiply(p),s.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(s),_.halfHeight.applyMatrix4(s),g++}else if(x.isPointLight){let _=a.point[b];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(p),b++}else if(x.isHemisphereLight){let _=a.hemi[h];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(p),h++}}}return{setup:o,setupView:c,state:a}}function ub(n){let e=new py(n),t=[],a=[],i=[];function r(u){d.camera=u,t.length=0,a.length=0,i.length=0}function s(u){u.isLightProbeGrid?i.push(u):t.push(u)}function o(u){a.push(u)}function c(){e.setup(t),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:a,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:l,pushLight:s,pushShadow:o}}function my(n){let e=new WeakMap;function t(i,r=0){let s=e.get(i),o;return s===void 0?(o=new ub(n),e.set(i,[o])):r>=s.length?(o=new ub(n),s.push(o)):o=s[r],o}function a(){e=new WeakMap}return{get:t,dispose:a}}var gy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vy=`uniform sampler2D shadow_pass;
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
}`,xy=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],yy=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],bb=new Ke,Qs=new B,hh=new B;function My(n,e,t){let a=new ji,i=new Oe,r=new Oe,s=new $e,o=new pc,c=new mc,l={},d=t.maxTextureSize,u={[Ba]:Gt,[Gt]:Ba,[At]:At},f=new na({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:gy,fragmentShader:vy}),b=f.clone();b.defines.HORIZONTAL_PASS=1;let m=new Rt;m.setAttribute("position",new at(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new nt(m,f),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bs;let p=this.type;this.render=function(M,v,w){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||M.length===0)return;this.type===ou&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Bs);let I=n.getRenderTarget(),T=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Vi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let C=p!==this.type;C&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(O=>O.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,O=M.length;L<O;L++){let j=M[L],F=j.shadow;if(F===void 0){Fe("WebGLShadowMap:",j,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);let X=F.getFrameExtents();i.multiply(X),r.copy(F.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(r.x=Math.floor(d/X.x),i.x=r.x*X.x,F.mapSize.x=r.x),i.y>d&&(r.y=Math.floor(d/X.y),i.y=r.y*X.y,F.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=G,F.map===null||C===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Dr){if(j.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new ta(i.x,i.y,{format:Mi,type:pa,minFilter:jt,magFilter:jt,generateMipmaps:!1}),F.map.texture.name=j.name+".shadowMap",F.map.depthTexture=new yn(i.x,i.y,Ga),F.map.depthTexture.name=j.name+".shadowMapDepth",F.map.depthTexture.format=Rn,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Mt,F.map.depthTexture.magFilter=Mt}else j.isPointLight?(F.map=new ai(i.x),F.map.depthTexture=new Es(i.x,ja)):(F.map=new ta(i.x,i.y),F.map.depthTexture=new yn(i.x,i.y,ja)),F.map.depthTexture.name=j.name+".shadowMap",F.map.depthTexture.format=Rn,this.type===Bs?(F.map.depthTexture.compareFunction=G?Xd:qd,F.map.depthTexture.minFilter=jt,F.map.depthTexture.magFilter=jt):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Mt,F.map.depthTexture.magFilter=Mt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==i.x||F.map.height!==i.y)&&F.map.setSize(i.x,i.y);let $=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();j.isPointLight!==!0&&F.updateMatrices(j,w);let oe=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:w.layers;for(let de=0;de<$;de++){let Ue=F.getCamera(de);if(j.isPointLight){let Y=F.camera,se=F.matrix,_e=j.distance||Y.far;_e!==Y.far&&(Y.far=_e,Y.updateProjectionMatrix()),Qs.setFromMatrixPosition(j.matrixWorld),Y.position.copy(Qs),hh.copy(Y.position),hh.add(xy[de]),Y.up.copy(yy[de]),Y.lookAt(hh),Y.updateMatrixWorld(),se.makeTranslation(-Qs.x,-Qs.y,-Qs.z),bb.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),F._frustum.setFromProjectionMatrix(bb,Y.coordinateSystem,Y.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,de),n.clear();else{de===0&&(n.setRenderTarget(F.map),n.clear());let Y=F.getViewport(de);s.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),D.viewport(s)}a=F.getFrustum(de),x(v,w,Ue,j,oe,this.type)}F.isPointLightShadow!==!0&&this.type===Dr&&y(F,w),F.needsUpdate=!1}p=this.type,h.needsUpdate=!1,n.setRenderTarget(I,T,N)};function y(M,v){let w=e.update(g);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,b.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,b.needsUpdate=!0),M.mapPass===null?M.mapPass=new ta(i.x,i.y,{format:Mi,type:pa}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(v,null,w,f,g,null),b.uniforms.shadow_pass.value=M.mapPass.texture,b.uniforms.resolution.value.set(M.map.width,M.map.height),b.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(v,null,w,b,g,null)}function S(M,v,w,I){let T=null,N=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)T=N;else if(T=w.isPointLight===!0?c:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let D=T.uuid,C=v.uuid,L=l[D];L===void 0&&(L={},l[D]=L);let O=L[C];O===void 0&&(O=T.clone(),L[C]=O,v.addEventListener("dispose",_)),T=O}if(T.visible=v.visible,T.wireframe=v.wireframe,I===Dr?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:u[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let D=n.properties.get(T);D.light=w}return T}function x(M,v,w,I,T,N){if(M.visible===!1)return;if(M.layers.test(T)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===Dr)&&(!M.frustumCulled||M.intersectsFrustum(a))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let L=e.update(M),O=M.material;if(Array.isArray(O)){let j=L.groups;for(let F=0,X=j.length;F<X;F++){let G=j[F],$=O[G.materialIndex];if($&&$.visible){let oe=S(M,$,I,N);M.onBeforeShadow(n,M,v,w,L,oe,G),n.renderBufferDirect(w,null,L,oe,M,G),M.onAfterShadow(n,M,v,w,L,oe,G)}}}else if(O.visible){let j=S(M,O,I,N);M.onBeforeShadow(n,M,v,w,L,j,null),n.renderBufferDirect(w,null,L,j,M,null),M.onAfterShadow(n,M,v,w,L,j,null)}}let C=M.children;for(let L=0,O=C.length;L<O;L++)x(C[L],v,w,I,T,N)}function _(M){M.target.removeEventListener("dispose",_);for(let w in l){let I=l[w],T=M.target.uuid;T in I&&(I[T].dispose(),delete I[T])}}}function _y(n,e){function t(){let P=!1,Z=new $e,ie=null,ce=new $e(0,0,0,0);return{setMask:function(ve){ie!==ve&&!P&&(n.colorMask(ve,ve,ve,ve),ie=ve)},setLocked:function(ve){P=ve},setClear:function(ve,ye,Le,re,Xe){Xe===!0&&(ve*=re,ye*=re,Le*=re),Z.set(ve,ye,Le,re),ce.equals(Z)===!1&&(n.clearColor(ve,ye,Le,re),ce.copy(Z))},reset:function(){P=!1,ie=null,ce.set(-1,0,0,0)}}}function a(){let P=!1,Z=!1,ie=null,ce=null,ve=null;return{setReversed:function(ye){if(Z!==ye){let Le=e.get("EXT_clip_control");ye?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),Z=ye;let re=ve;ve=null,this.setClear(re)}},getReversed:function(){return Z},setTest:function(ye){ye?xe(n.DEPTH_TEST):Ve(n.DEPTH_TEST)},setMask:function(ye){ie!==ye&&!P&&(n.depthMask(ye),ie=ye)},setFunc:function(ye){if(Z&&(ye=Bu[ye]),ce!==ye){switch(ye){case Qo:n.depthFunc(n.NEVER);break;case ec:n.depthFunc(n.ALWAYS);break;case tc:n.depthFunc(n.LESS);break;case _r:n.depthFunc(n.LEQUAL);break;case ac:n.depthFunc(n.EQUAL);break;case nc:n.depthFunc(n.GEQUAL);break;case ic:n.depthFunc(n.GREATER);break;case rc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ce=ye}},setLocked:function(ye){P=ye},setClear:function(ye){ve!==ye&&(ve=ye,Z&&(ye=1-ye),n.clearDepth(ye))},reset:function(){P=!1,ie=null,ce=null,ve=null,Z=!1}}}function i(){let P=!1,Z=null,ie=null,ce=null,ve=null,ye=null,Le=null,re=null,Xe=null;return{setTest:function(ke){P||(ke?xe(n.STENCIL_TEST):Ve(n.STENCIL_TEST))},setMask:function(ke){Z!==ke&&!P&&(n.stencilMask(ke),Z=ke)},setFunc:function(ke,Me,Je){(ie!==ke||ce!==Me||ve!==Je)&&(n.stencilFunc(ke,Me,Je),ie=ke,ce=Me,ve=Je)},setOp:function(ke,Me,Je){(ye!==ke||Le!==Me||re!==Je)&&(n.stencilOp(ke,Me,Je),ye=ke,Le=Me,re=Je)},setLocked:function(ke){P=ke},setClear:function(ke){Xe!==ke&&(n.clearStencil(ke),Xe=ke)},reset:function(){P=!1,Z=null,ie=null,ce=null,ve=null,ye=null,Le=null,re=null,Xe=null}}}let r=new t,s=new a,o=new i,c={},l=new WeakMap,d={},u={},f={},b=new WeakMap,m=[],g=null,h=!1,p=null,y=null,S=null,x=null,_=null,M=null,v=null,w=new Ze(0,0,0),I=0,T=!1,N=null,D=null,C=null,L=null,O=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,X=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=X>=1):G.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=X>=2);let $=null,oe={},de=n.getParameter(n.SCISSOR_BOX),Ue=n.getParameter(n.VIEWPORT),Y=new $e().fromArray(de),se=new $e().fromArray(Ue);function _e(P,Z,ie,ce){let ve=new Uint8Array(4),ye=n.createTexture();n.bindTexture(P,ye),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<ie;Le++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(Z,0,n.RGBA,1,1,ce,0,n.RGBA,n.UNSIGNED_BYTE,ve):n.texImage2D(Z+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ve);return ye}let Ie={};Ie[n.TEXTURE_2D]=_e(n.TEXTURE_2D,n.TEXTURE_2D,1),Ie[n.TEXTURE_CUBE_MAP]=_e(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[n.TEXTURE_2D_ARRAY]=_e(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ie[n.TEXTURE_3D]=_e(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),xe(n.DEPTH_TEST),s.setFunc(_r),wt(!1),hn(Ed),xe(n.CULL_FACE),Ct(Vi);function xe(P){d[P]!==!0&&(n.enable(P),d[P]=!0)}function Ve(P){d[P]!==!1&&(n.disable(P),d[P]=!1)}function zt(P,Z){return P===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===Z&&f[n.READ_FRAMEBUFFER]===Z?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Z),f[n.DRAW_FRAMEBUFFER]=Z,f[n.READ_FRAMEBUFFER]=Z,!0):f[P]===Z?!1:(n.bindFramebuffer(P,Z),f[P]=Z,!0)}function Pe(P){return P===n.FRAMEBUFFER&&(P=n.DRAW_FRAMEBUFFER),f[P]||null}function ht(P,Z){let ie=m,ce=!1;if(P){ie=b.get(Z),ie===void 0&&(ie=[],b.set(Z,ie));let ve=P.textures;if(ie.length!==ve.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let ye=0,Le=ve.length;ye<Le;ye++)ie[ye]=n.COLOR_ATTACHMENT0+ye;ie.length=ve.length,ce=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,ce=!0);ce&&n.drawBuffers(ie)}function _t(P){return g!==P?(n.useProgram(P),g=P,!0):!1}let Qe={[Wi]:n.FUNC_ADD,[lu]:n.FUNC_SUBTRACT,[du]:n.FUNC_REVERSE_SUBTRACT};Qe[hu]=n.MIN,Qe[fu]=n.MAX;let Zt={[uu]:n.ZERO,[bu]:n.ONE,[pu]:n.SRC_COLOR,[kd]:n.SRC_ALPHA,[Mu]:n.SRC_ALPHA_SATURATE,[xu]:n.DST_COLOR,[gu]:n.DST_ALPHA,[mu]:n.ONE_MINUS_SRC_COLOR,[Rd]:n.ONE_MINUS_SRC_ALPHA,[yu]:n.ONE_MINUS_DST_COLOR,[vu]:n.ONE_MINUS_DST_ALPHA,[_u]:n.CONSTANT_COLOR,[wu]:n.ONE_MINUS_CONSTANT_COLOR,[Su]:n.CONSTANT_ALPHA,[Eu]:n.ONE_MINUS_CONSTANT_ALPHA};function Ct(P,Z,ie,ce,ve,ye,Le,re,Xe,ke){if(P===Vi){h===!0&&(Ve(n.BLEND),h=!1);return}if(h===!1&&(xe(n.BLEND),h=!0),P!==cu){if(P!==p||ke!==T){if((y!==Wi||_!==Wi)&&(n.blendEquation(n.FUNC_ADD),y=Wi,_=Wi),ke)switch(P){case Lr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case js:n.blendFunc(n.ONE,n.ONE);break;case Ad:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Td:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ne("WebGLState: Invalid blending: ",P);break}else switch(P){case Lr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case js:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ad:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Td:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",P);break}S=null,x=null,M=null,v=null,w.set(0,0,0),I=0,p=P,T=ke}return}ve=ve||Z,ye=ye||ie,Le=Le||ce,(Z!==y||ve!==_)&&(n.blendEquationSeparate(Qe[Z],Qe[ve]),y=Z,_=ve),(ie!==S||ce!==x||ye!==M||Le!==v)&&(n.blendFuncSeparate(Zt[ie],Zt[ce],Zt[ye],Zt[Le]),S=ie,x=ce,M=ye,v=Le),(re.equals(w)===!1||Xe!==I)&&(n.blendColor(re.r,re.g,re.b,Xe),w.copy(re),I=Xe),p=P,T=!1}function Ka(P,Z){P.side===At?Ve(n.CULL_FACE):xe(n.CULL_FACE);let ie=P.side===Gt;Z&&(ie=!ie),wt(ie),P.blending===Lr&&P.transparent===!1?Ct(Vi):Ct(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),s.setFunc(P.depthFunc),s.setTest(P.depthTest),s.setMask(P.depthWrite),r.setMask(P.colorWrite);let ce=P.stencilWrite;o.setTest(ce),ce&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Da(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?xe(n.SAMPLE_ALPHA_TO_COVERAGE):Ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function wt(P){N!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),N=P)}function hn(P){P!==ru?(xe(n.CULL_FACE),P!==D&&(P===Ed?n.cullFace(n.BACK):P===su?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ve(n.CULL_FACE),D=P}function Qt(P){P!==C&&(F&&n.lineWidth(P),C=P)}function Da(P,Z,ie){P?(xe(n.POLYGON_OFFSET_FILL),(L!==Z||O!==ie)&&(L=Z,O=ie,s.getReversed()&&(Z=-Z,ie=-ie),n.polygonOffset(Z,ie))):Ve(n.POLYGON_OFFSET_FILL)}function Ya(P){P?xe(n.SCISSOR_TEST):Ve(n.SCISSOR_TEST)}function $a(P){P===void 0&&(P=n.TEXTURE0+j-1),$!==P&&(n.activeTexture(P),$=P)}function z(P,Z,ie){ie===void 0&&($===null?ie=n.TEXTURE0+j-1:ie=$);let ce=oe[ie];ce===void 0&&(ce={type:void 0,texture:void 0},oe[ie]=ce),(ce.type!==P||ce.texture!==Z)&&($!==ie&&(n.activeTexture(ie),$=ie),n.bindTexture(P,Z||Ie[P]),ce.type=P,ce.texture=Z)}function Za(){let P=oe[$];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function St(){try{n.compressedTexImage2D(...arguments)}catch(P){Ne("WebGLState:",P)}}function Et(){try{n.compressedTexImage3D(...arguments)}catch(P){Ne("WebGLState:",P)}}function ue(){try{n.texSubImage2D(...arguments)}catch(P){Ne("WebGLState:",P)}}function Vt(){try{n.texSubImage3D(...arguments)}catch(P){Ne("WebGLState:",P)}}function De(){try{n.compressedTexSubImage2D(...arguments)}catch(P){Ne("WebGLState:",P)}}function je(){try{n.compressedTexSubImage3D(...arguments)}catch(P){Ne("WebGLState:",P)}}function R(){try{n.texStorage2D(...arguments)}catch(P){Ne("WebGLState:",P)}}function E(){try{n.texStorage3D(...arguments)}catch(P){Ne("WebGLState:",P)}}function H(){try{n.texImage2D(...arguments)}catch(P){Ne("WebGLState:",P)}}function ne(){try{n.texImage3D(...arguments)}catch(P){Ne("WebGLState:",P)}}function te(P){return u[P]!==void 0?u[P]:n.getParameter(P)}function he(P,Z){u[P]!==Z&&(n.pixelStorei(P,Z),u[P]=Z)}function be(P){Y.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),Y.copy(P))}function Q(P){se.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),se.copy(P))}function ee(P,Z){let ie=l.get(Z);ie===void 0&&(ie=new WeakMap,l.set(Z,ie));let ce=ie.get(P);ce===void 0&&(ce=n.getUniformBlockIndex(Z,P.name),n.uniformBlockBinding(Z,ce,ce),ie.set(P,ce))}function fe(P,Z,ie){let ve=l.get(Z).get(P);c[ve]!==ie&&(n.bindBufferBase(n.UNIFORM_BUFFER,ve,ie),c[ve]=ie)}function Se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},u={},$=null,oe={},f={},c={},b=new WeakMap,m=[],g=null,h=!1,p=null,y=null,S=null,x=null,_=null,M=null,v=null,w=new Ze(0,0,0),I=0,T=!1,N=null,D=null,C=null,L=null,O=null,Y.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:xe,disable:Ve,bindFramebuffer:zt,getBoundFramebuffer:Pe,drawBuffers:ht,useProgram:_t,setBlending:Ct,setMaterial:Ka,setFlipSided:wt,setCullFace:hn,setLineWidth:Qt,setPolygonOffset:Da,setScissorTest:Ya,activeTexture:$a,bindTexture:z,unbindTexture:Za,compressedTexImage2D:St,compressedTexImage3D:Et,texImage2D:H,texImage3D:ne,pixelStorei:he,getParameter:te,updateUBOMapping:ee,uniformBlockBinding:fe,texStorage2D:R,texStorage3D:E,texSubImage2D:ue,texSubImage3D:Vt,compressedTexSubImage2D:De,compressedTexSubImage3D:je,scissor:be,viewport:Q,reset:Se}}function wy(n,e,t,a,i,r,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Oe,d=new WeakMap,u=new Set,f,b=new WeakMap,m=new Set,g=new FinalizationRegistry(R=>m.delete(R)),h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,E){return h?new OffscreenCanvas(R,E):Sr("canvas")}function y(R,E,H){let ne=1,te=je(R);if((te.width>H||te.height>H)&&(ne=H/Math.max(te.width,te.height)),ne<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let he=Math.floor(ne*te.width),be=Math.floor(ne*te.height);f===void 0&&(f=p(he,be));let Q=E?p(he,be):f;return Q.width=he,Q.height=be,Q.getContext("2d").drawImage(R,0,0,he,be),Fe("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+he+"x"+be+")."),Q}else return"data"in R&&Fe("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function S(R){return R.type===Ga&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function x(R){n.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(R,E,H,ne,te,he=!1){if(R!==null){if(n[R]!==void 0)return n[R];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let be;ne&&(be=e.get("EXT_texture_norm16"),be||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=E;if(E===n.RED&&(H===n.FLOAT&&(Q=n.R32F),H===n.HALF_FLOAT&&(Q=n.R16F),H===n.UNSIGNED_BYTE&&(Q=n.R8),H===n.UNSIGNED_SHORT&&be&&(Q=be.R16_EXT),H===n.SHORT&&be&&(Q=be.R16_SNORM_EXT)),E===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.R8UI),H===n.UNSIGNED_SHORT&&(Q=n.R16UI),H===n.UNSIGNED_INT&&(Q=n.R32UI),H===n.BYTE&&(Q=n.R8I),H===n.SHORT&&(Q=n.R16I),H===n.INT&&(Q=n.R32I)),E===n.RG&&(H===n.FLOAT&&(Q=n.RG32F),H===n.HALF_FLOAT&&(Q=n.RG16F),H===n.UNSIGNED_BYTE&&(Q=n.RG8),H===n.UNSIGNED_SHORT&&be&&(Q=be.RG16_EXT),H===n.SHORT&&be&&(Q=be.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RG8UI),H===n.UNSIGNED_SHORT&&(Q=n.RG16UI),H===n.UNSIGNED_INT&&(Q=n.RG32UI),H===n.BYTE&&(Q=n.RG8I),H===n.SHORT&&(Q=n.RG16I),H===n.INT&&(Q=n.RG32I)),E===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),H===n.UNSIGNED_INT&&(Q=n.RGB32UI),H===n.BYTE&&(Q=n.RGB8I),H===n.SHORT&&(Q=n.RGB16I),H===n.INT&&(Q=n.RGB32I)),E===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),H===n.UNSIGNED_INT&&(Q=n.RGBA32UI),H===n.BYTE&&(Q=n.RGBA8I),H===n.SHORT&&(Q=n.RGBA16I),H===n.INT&&(Q=n.RGBA32I)),E===n.RGB&&(H===n.UNSIGNED_SHORT&&be&&(Q=be.RGB16_EXT),H===n.SHORT&&be&&(Q=be.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),E===n.RGBA){let ee=he?bs:tt.getTransfer(te);H===n.FLOAT&&(Q=n.RGBA32F),H===n.HALF_FLOAT&&(Q=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Q=ee===lt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&be&&(Q=be.RGBA16_EXT),H===n.SHORT&&be&&(Q=be.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function v(R,E){let H;return R?E===null||E===ja||E===qi?H=n.DEPTH24_STENCIL8:E===Ga?H=n.DEPTH32F_STENCIL8:E===Fr&&(H=n.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ja||E===qi?H=n.DEPTH_COMPONENT24:E===Ga?H=n.DEPTH_COMPONENT32F:E===Fr&&(H=n.DEPTH_COMPONENT16),H}function w(R,E){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==Mt&&R.minFilter!==jt?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function I(R){let E=new WeakRef(R);a.get(R).__ref=E,m.add(E),g.register(R,E,E)}function T(R){let E=a.get(R).__ref;E!==void 0&&(m.delete(E),g.unregister(E))}function N(R){C(R.target)}function D(R){L(R.target)}function C(R){R.removeEventListener("dispose",N),T(R),j(R),R.isVideoTexture&&d.delete(R),R.isHTMLTexture&&u.delete(R)}function L(R){R.removeEventListener("dispose",D),T(R),X(R)}function O(){for(let R of m){let E=R.deref();E!==void 0&&(E.isRenderTarget===!0?L(E):C(E))}m.clear(),u.clear()}function j(R){let E=a.get(R);if(E.__webglInit===void 0)return;let H=R.source,ne=b.get(H);if(ne){let te=ne[E.__cacheKey];te.usedTimes--,te.usedTimes===0&&F(R),Object.keys(ne).length===0&&b.delete(H)}a.remove(R)}function F(R){let E=a.get(R);n.deleteTexture(E.__webglTexture);let H=R.source,ne=b.get(H);delete ne[E.__cacheKey],s.memory.textures--}function X(R){let E=a.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();let H=R.depthTexture;if(H&&H.renderTarget===R&&C(H),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(E.__webglFramebuffer[te]))for(let he=0;he<E.__webglFramebuffer[te].length;he++)n.deleteFramebuffer(E.__webglFramebuffer[te][he]);else n.deleteFramebuffer(E.__webglFramebuffer[te]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[te])}else{if(Array.isArray(E.__webglFramebuffer))for(let te=0;te<E.__webglFramebuffer.length;te++)n.deleteFramebuffer(E.__webglFramebuffer[te]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let te=0;te<E.__webglColorRenderbuffer.length;te++)E.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[te]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ne=R.textures;for(let te=0,he=ne.length;te<he;te++){let be=a.get(ne[te]);be.__webglTexture&&(n.deleteTexture(be.__webglTexture),s.memory.textures--),a.remove(ne[te])}a.remove(R)}let G=0;function $(){G=0}function oe(){return G}function de(R){G=R}function Ue(){let R=G;return R>=i.maxTextures&&Fe("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),G+=1,R}function Y(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function se(R,E){let H=a.get(R);if(R.isVideoTexture&&Vt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let ne=R.image;if(ne===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(H,R,E);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+E)}function _e(R,E){let H=a.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){Ct(H,R,E);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+E)}function Ie(R,E){let H=a.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){Ct(H,R,E);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+E)}function xe(R,E){let H=a.get(R);if(R.version>0&&H.__version!==R.version){Ka(H,R,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+E)}let Ve={[wr]:n.REPEAT,[en]:n.CLAMP_TO_EDGE,[sc]:n.MIRRORED_REPEAT},zt={[Mt]:n.NEAREST,[Rc]:n.NEAREST_MIPMAP_NEAREST,[zd]:n.NEAREST_MIPMAP_LINEAR,[jt]:n.LINEAR,[ku]:n.LINEAR_MIPMAP_NEAREST,[Dn]:n.LINEAR_MIPMAP_LINEAR},Pe={[Nu]:n.NEVER,[Jd]:n.ALWAYS,[Pu]:n.LESS,[qd]:n.LEQUAL,[Du]:n.EQUAL,[Xd]:n.GEQUAL,[Lu]:n.GREATER,[Fu]:n.NOTEQUAL};function ht(R,E){let H=E.magFilter,ne=E.minFilter;if(E.type===Ga&&E.format!==Rn&&E.format!==Ln&&e.has("OES_texture_float_linear")===!1&&((H!==Mt||ne!==Mt&&ne!==Rc)&&kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Mt,ne=ne!==Mt&&ne!==jt&&E.mipmaps.length>0?Rc:Mt),n.texParameteri(R,n.TEXTURE_WRAP_S,Ve[E.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Ve[E.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Ve[E.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,zt[H]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,zt[ne]),E.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Pe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Mt||E.minFilter!==zd&&E.minFilter!==Dn||E.type===Ga&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||a.get(E).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),a.get(E).__currentAnisotropy=E.anisotropy}}}function _t(R,E){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",N),I(E));let ne=E.source,te=b.get(ne);te===void 0&&(te={},b.set(ne,te));let he=Y(E);if(he!==R.__cacheKey){te[he]===void 0&&(te[he]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,H=!0),te[he].usedTimes++;let be=te[R.__cacheKey];be!==void 0&&(te[R.__cacheKey].usedTimes--,be.usedTimes===0&&F(E)),R.__cacheKey=he,R.__webglTexture=te[he].texture}return H}function Qe(R,E,H){return Math.floor(Math.floor(R/H)/E)}function Zt(R,E,H,ne){let he=R.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,H,ne,E.data);else{he.sort((Se,P)=>Se.start-P.start);let be=0;for(let Se=1;Se<he.length;Se++){let P=he[be],Z=he[Se],ie=P.start+P.count,ce=Qe(Z.start,E.width,4),ve=Qe(P.start,E.width,4);Z.start<=ie+1&&ce===ve&&Qe(Z.start+Z.count-1,E.width,4)===ce?P.count=Math.max(P.count,Z.start+Z.count-P.start):(++be,he[be]=Z)}he.length=be+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),fe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let Se=0,P=he.length;Se<P;Se++){let Z=he[Se],ie=Math.floor(Z.start/4),ce=Math.ceil(Z.count/4),ve=ie%E.width,ye=Math.floor(ie/E.width),Le=ce,re=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(n.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(n.TEXTURE_2D,0,ve,ye,Le,re,H,ne,E.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function Ct(R,E,H){let ne=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ne=n.TEXTURE_3D);let te=_t(R,E),he=E.source;t.bindTexture(ne,R.__webglTexture,n.TEXTURE0+H);let be=a.get(he);if(he.version!==be.__version||te===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let re=tt.getPrimaries(tt.workingColorSpace),Xe=E.colorSpace===ma?null:tt.getPrimaries(E.colorSpace),ke=E.colorSpace===ma||re===Xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let ee=y(E.image,!1,i.maxTextureSize);ee=De(E,ee);let fe=r.convert(E.format,E.colorSpace),Se=r.convert(E.type),P=M(E.internalFormat,fe,Se,E.normalized,E.colorSpace,E.isVideoTexture);ht(ne,E);let Z,ie=E.mipmaps,ce=E.isVideoTexture!==!0,ve=be.__version===void 0||te===!0,ye=he.dataReady,Le=w(E,ee);if(E.isDepthTexture)P=v(E.format===Ln,E.type),ve&&(ce?t.texStorage2D(n.TEXTURE_2D,1,P,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,P,ee.width,ee.height,0,fe,Se,null));else if(E.isDataTexture)if(ie.length>0){ce&&ve&&t.texStorage2D(n.TEXTURE_2D,Le,P,ie[0].width,ie[0].height);for(let re=0,Xe=ie.length;re<Xe;re++)Z=ie[re],ce?ye&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,Z.width,Z.height,fe,Se,Z.data):t.texImage2D(n.TEXTURE_2D,re,P,Z.width,Z.height,0,fe,Se,Z.data);E.generateMipmaps=!1}else ce?(ve&&t.texStorage2D(n.TEXTURE_2D,Le,P,ee.width,ee.height),ye&&Zt(E,ee,fe,Se)):t.texImage2D(n.TEXTURE_2D,0,P,ee.width,ee.height,0,fe,Se,ee.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ce&&ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,P,ie[0].width,ie[0].height,ee.depth);for(let re=0,Xe=ie.length;re<Xe;re++)if(Z=ie[re],E.format!==Mn)if(fe!==null)if(ce){if(ye)if(E.layerUpdates.size>0){let ke=ih(Z.width,Z.height,E.format,E.type);for(let Me of E.layerUpdates){let Je=Z.data.subarray(Me*ke/Z.data.BYTES_PER_ELEMENT,(Me+1)*ke/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,Me,Z.width,Z.height,1,fe,Je)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,Z.width,Z.height,ee.depth,fe,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,P,Z.width,Z.height,ee.depth,0,Z.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?ye&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,Z.width,Z.height,ee.depth,fe,Se,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,P,Z.width,Z.height,ee.depth,0,fe,Se,Z.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ce&&ve&&t.texStorage2D(n.TEXTURE_2D,Le,P,ie[0].width,ie[0].height);for(let re=0,Xe=ie.length;re<Xe;re++)Z=ie[re],E.format!==Mn?fe!==null?ce?ye&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,Z.width,Z.height,fe,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,re,P,Z.width,Z.height,0,Z.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?ye&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,Z.width,Z.height,fe,Se,Z.data):t.texImage2D(n.TEXTURE_2D,re,P,Z.width,Z.height,0,fe,Se,Z.data)}else if(E.isDataArrayTexture)if(ce){if(ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,P,ee.width,ee.height,ee.depth),ye)if(E.layerUpdates.size>0){let re=ih(ee.width,ee.height,E.format,E.type);for(let Xe of E.layerUpdates){let ke=ee.data.subarray(Xe*re/ee.data.BYTES_PER_ELEMENT,(Xe+1)*re/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Xe,ee.width,ee.height,1,fe,Se,ke)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,fe,Se,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,P,ee.width,ee.height,ee.depth,0,fe,Se,ee.data);else if(E.isData3DTexture)ce?(ve&&t.texStorage3D(n.TEXTURE_3D,Le,P,ee.width,ee.height,ee.depth),ye&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,fe,Se,ee.data)):t.texImage3D(n.TEXTURE_3D,0,P,ee.width,ee.height,ee.depth,0,fe,Se,ee.data);else if(E.isFramebufferTexture){if(ve)if(ce)t.texStorage2D(n.TEXTURE_2D,Le,P,ee.width,ee.height);else{let re=ee.width,Xe=ee.height;for(let ke=0;ke<Le;ke++)t.texImage2D(n.TEXTURE_2D,ke,P,re,Xe,0,fe,Se,null),re>>=1,Xe>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let re=n.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==re){re.appendChild(ee),u.add(E),re.onpaint=Je=>{let Ot=Je.changedElements;for(let fn of u)Ot.includes(fn.image)&&(fn.needsUpdate=!0)},re.requestPaint();return}let Xe;try{Xe=re.getElementImageDefaultSize(ee)}catch(Je){if(Je.name!=="InvalidStateError")throw Je;re.requestPaint();return}let ke=Math.ceil(Xe.width),Me=Math.ceil(Xe.height);if(ke===0||Me===0)return;(ve||R.__width!==ke||R.__height!==Me)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ke,Me,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=ke,R.__height=Me),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ee,{width:ke,height:Me}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ie.length>0){if(ce&&ve){let re=je(ie[0]);t.texStorage2D(n.TEXTURE_2D,Le,P,re.width,re.height)}for(let re=0,Xe=ie.length;re<Xe;re++)Z=ie[re],ce?ye&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,fe,Se,Z):t.texImage2D(n.TEXTURE_2D,re,P,fe,Se,Z);E.generateMipmaps=!1}else if(ce){if(ve){let re=je(ee);t.texStorage2D(n.TEXTURE_2D,Le,P,re.width,re.height)}ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,Se,ee)}else t.texImage2D(n.TEXTURE_2D,0,P,fe,Se,ee);S(E)&&E.mipmapsAutoUpdate===!0&&x(ne),be.__version=he.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Ka(R,E,H){if(E.image.length!==6)return;let ne=_t(R,E),te=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+H);let he=a.get(te);if(te.version!==he.__version||ne===!0){t.activeTexture(n.TEXTURE0+H);let be=tt.getPrimaries(tt.workingColorSpace),Q=E.colorSpace===ma?null:tt.getPrimaries(E.colorSpace),ee=E.colorSpace===ma||be===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let fe=E.isCompressedTexture||E.image[0].isCompressedTexture,Se=E.image[0]&&E.image[0].isDataTexture,P=[];for(let Me=0;Me<6;Me++)!fe&&!Se?P[Me]=y(E.image[Me],!0,i.maxCubemapSize):P[Me]=Se?E.image[Me].image:E.image[Me],P[Me]=De(E,P[Me]);let Z=P[0],ie=r.convert(E.format,E.colorSpace),ce=r.convert(E.type),ve=M(E.internalFormat,ie,ce,E.normalized,E.colorSpace),ye=E.isVideoTexture!==!0,Le=he.__version===void 0||ne===!0,re=te.dataReady,Xe=w(E,Z);ht(n.TEXTURE_CUBE_MAP,E);let ke;if(E.isDepthTexture){if(ve=v(E.format===Ln,E.type),Le)if(ye)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ve,Z.width,Z.height);else for(let Me=0;Me<6;Me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ve,Z.width,Z.height,0,ie,ce,null)}else if(fe){ye&&Le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,ve,Z.width,Z.height);for(let Me=0;Me<6;Me++){ke=P[Me].mipmaps;for(let Je=0;Je<ke.length;Je++){let Ot=ke[Je];E.format!==Mn?ie!==null?ye?re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je,0,0,Ot.width,Ot.height,ie,Ot.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je,ve,Ot.width,Ot.height,0,Ot.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je,0,0,Ot.width,Ot.height,ie,ce,Ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je,ve,Ot.width,Ot.height,0,ie,ce,Ot.data)}}}else{if(ke=E.mipmaps,ye&&Le){ke.length>0&&Xe++;let Me=je(P[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,ve,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(Se){ye?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,P[Me].width,P[Me].height,ie,ce,P[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ve,P[Me].width,P[Me].height,0,ie,ce,P[Me].data);for(let Je=0;Je<ke.length;Je++){let fn=ke[Je].image[Me].image;ye?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je+1,0,0,fn.width,fn.height,ie,ce,fn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je+1,ve,fn.width,fn.height,0,ie,ce,fn.data)}}else{ye?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ie,ce,P[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ve,ie,ce,P[Me]);for(let Je=0;Je<ke.length;Je++){let Ot=ke[Je];ye?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je+1,0,0,ie,ce,Ot.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je+1,ve,ie,ce,Ot.image[Me])}}}S(E)&&E.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),he.__version=te.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function wt(R,E,H,ne,te,he){let be=r.convert(H.format,H.colorSpace),Q=r.convert(H.type),ee=M(H.internalFormat,be,Q,H.normalized,H.colorSpace),fe=a.get(E),Se=a.get(H);if(Se.__renderTarget=E,!fe.__hasExternalTextures){let P=Math.max(1,E.width>>he),Z=Math.max(1,E.height>>he);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,he,ee,P,Z,E.depth,0,be,Q,null):t.texImage2D(te,he,ee,P,Z,0,be,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),ue(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,te,Se.__webglTexture,0,Et(E)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,te,Se.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function hn(R,E,H){if(n.bindRenderbuffer(n.RENDERBUFFER,R),E.depthBuffer){let ne=E.depthTexture,te=ne&&ne.isDepthTexture?ne.type:null,he=v(E.stencilBuffer,te),be=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ue(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et(E),he,E.width,E.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et(E),he,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,he,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,be,n.RENDERBUFFER,R)}else{let ne=E.textures;for(let te=0;te<ne.length;te++){let he=ne[te],be=r.convert(he.format,he.colorSpace),Q=r.convert(he.type),ee=M(he.internalFormat,be,Q,he.normalized,he.colorSpace);ue(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et(E),ee,E.width,E.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et(E),ee,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ee,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Qt(R,E,H){let ne=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=a.get(E.depthTexture);te.__renderTarget=E;let he=ne?E.depthTexture.image[0]:E.depthTexture.image;(!te.__webglTexture||he.width!==E.width||he.height!==E.height)&&(he.width=E.width,he.height=E.height,E.depthTexture.needsUpdate=!0),ne?xe(E.depthTexture,0):se(E.depthTexture,0);let be=te.__webglTexture,Q=Et(E),ee=ne?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,fe=E.depthTexture.format===Ln?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Rn)ue(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,ee,be,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,fe,ee,be,0);else if(E.depthTexture.format===Ln)ue(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,ee,be,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,fe,ee,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Da(R){let E=a.get(R),H=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let ne=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ne){let te=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ne.removeEventListener("dispose",te)};ne.addEventListener("dispose",te),E.__depthDisposeCallback=te}E.__boundDepthTexture=ne}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(H)for(let ne=0;ne<6;ne++)Qt(E.__webglFramebuffer[ne],R,ne);else R.texture.mipmaps.length>0?Qt(E.__webglFramebuffer[0],R,0):Qt(E.__webglFramebuffer,R,0);else if(H){E.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ne]),E.__webglDepthbuffer[ne]===void 0)E.__webglDepthbuffer[ne]=n.createRenderbuffer(),hn(E.__webglDepthbuffer[ne],R,!1);else{let te=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=E.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,he)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),hn(E.__webglDepthbuffer,R,!1);else{let te=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ya(R,E,H){let ne=a.get(R);E!==void 0&&wt(ne.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Da(R)}function $a(R){let E=R.texture,H=a.get(R),ne=a.get(E);R.addEventListener("dispose",D),I(R);let te=R.textures,he=R.isWebGLCubeRenderTarget===!0,be=te.length>1;if(be||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=E.version,s.memory.textures++),he){H.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0){H.__webglFramebuffer[Q]=[];for(let ee=0;ee<E.mipmaps.length;ee++)H.__webglFramebuffer[Q][ee]=n.createFramebuffer()}else H.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(E.mipmaps.length>0){H.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)H.__webglFramebuffer[Q]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(be)for(let Q=0,ee=te.length;Q<ee;Q++){let fe=a.get(te[Q]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),s.memory.textures++)}if(R.samples>0&&ue(R)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Q=0;Q<te.length;Q++){let ee=te[Q];H.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[Q]);let fe=r.convert(ee.format,ee.colorSpace),Se=r.convert(ee.type),P=M(ee.internalFormat,fe,Se,ee.normalized,ee.colorSpace,R.isXRRenderTarget===!0),Z=Et(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,P,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,H.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),hn(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),ht(n.TEXTURE_CUBE_MAP,E);for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)wt(H.__webglFramebuffer[Q][ee],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else wt(H.__webglFramebuffer[Q],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(E)?x(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(be){for(let Q=0,ee=te.length;Q<ee;Q++){let fe=te[Q],Se=a.get(fe),P=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(P,Se.__webglTexture),ht(P,fe),wt(H.__webglFramebuffer,R,fe,n.COLOR_ATTACHMENT0+Q,P,0),S(fe)&&x(P)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,ne.__webglTexture),ht(Q,E),E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)wt(H.__webglFramebuffer[ee],R,E,n.COLOR_ATTACHMENT0,Q,ee);else wt(H.__webglFramebuffer,R,E,n.COLOR_ATTACHMENT0,Q,0);S(E)?x(Q):E.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Da(R)}function z(R){let E=R.textures;for(let H=0,ne=E.length;H<ne;H++){let te=E[H];if(S(te)&&te.mipmapsAutoUpdate===!0){let he=_(R),be=a.get(te).__webglTexture;t.bindTexture(he,be),x(he),t.unbindTexture()}}}let Za=[];function St(R){if(R.samples>0){if(ue(R)===!1){let E=R.textures,H=R.width,ne=R.height,te=n.COLOR_BUFFER_BIT,he=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=a.get(R),Q=E.length>1;if(Q)for(let fe=0;fe<E.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let fe=0;fe<E.length;fe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,be.__webglColorRenderbuffer[fe]);let Se=a.get(E[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Se,0)}n.blitFramebuffer(0,0,H,ne,0,0,H,ne,te,n.NEAREST),c===!0&&(Za.length=0,Za.push(n.COLOR_ATTACHMENT0+fe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Za.push(he),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Za))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let fe=0;fe<E.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,be.__webglColorRenderbuffer[fe]);let Se=a.get(E[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,Se,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let E=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Et(R){return Math.min(i.maxSamples,R.samples)}function ue(R){let E=a.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Vt(R){let E=s.render.frame;d.get(R)!==E&&(d.set(R,E),R.update())}function De(R,E){let H=R.colorSpace,ne=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==us&&H!==ma&&(tt.getTransfer(H)===lt?(ne!==Mn||te!==Sa)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",H)),E}function je(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Ue,this.resetTextureUnits=$,this.getTextureUnits=oe,this.setTextureUnits=de,this.setTexture2D=se,this.setTexture2DArray=_e,this.setTexture3D=Ie,this.setTextureCube=xe,this.rebindTextures=Ya,this.setupRenderTarget=$a,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=Da,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=ue,this.dispose=O}function Sy(n,e){function t(a,i=ma){let r,s=tt.getTransfer(i);if(a===Sa)return n.UNSIGNED_BYTE;if(a===Cc)return n.UNSIGNED_SHORT_4_4_4_4;if(a===Nc)return n.UNSIGNED_SHORT_5_5_5_1;if(a===jd)return n.UNSIGNED_INT_5_9_9_9_REV;if(a===Gd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(a===Od)return n.BYTE;if(a===Bd)return n.SHORT;if(a===Fr)return n.UNSIGNED_SHORT;if(a===Ic)return n.INT;if(a===ja)return n.UNSIGNED_INT;if(a===Ga)return n.FLOAT;if(a===pa)return n.HALF_FLOAT;if(a===Hd)return n.ALPHA;if(a===Vd)return n.RGB;if(a===Mn)return n.RGBA;if(a===Rn)return n.DEPTH_COMPONENT;if(a===Ln)return n.DEPTH_STENCIL;if(a===Pc)return n.RED;if(a===Dc)return n.RED_INTEGER;if(a===Mi)return n.RG;if(a===Lc)return n.RG_INTEGER;if(a===Fc)return n.RGBA_INTEGER;if(a===Ws||a===qs||a===Xs||a===Js)if(s===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(a===Ws)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===Xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===Js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(a===Ws)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===qs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===Xs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===Js)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===Uc||a===zc||a===Oc||a===Bc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(a===Uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===Oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===Bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===jc||a===Gc||a===Hc||a===Vc||a===Wc||a===Ks||a===qc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(a===jc||a===Gc)return s===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(a===Hc)return s===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(a===Vc)return r.COMPRESSED_R11_EAC;if(a===Wc)return r.COMPRESSED_SIGNED_R11_EAC;if(a===Ks)return r.COMPRESSED_RG11_EAC;if(a===qc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(a===Xc||a===Jc||a===Kc||a===Yc||a===$c||a===Zc||a===Qc||a===el||a===tl||a===al||a===nl||a===il||a===rl||a===sl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(a===Xc)return s===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===Jc)return s===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===Kc)return s===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===Yc)return s===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===$c)return s===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===Zc)return s===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===Qc)return s===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===el)return s===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===tl)return s===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===al)return s===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===nl)return s===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===il)return s===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===rl)return s===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===sl)return s===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===ol||a===cl||a===ll)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(a===ol)return s===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===dl||a===hl||a===Ys||a===fl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(a===dl)return r.COMPRESSED_RED_RGTC1_EXT;if(a===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===Ys)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===qi?n.UNSIGNED_INT_24_8:n[a]!==void 0?n[a]:null}return{convert:t}}var Ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ay=`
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

}`,xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let a=new As(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,a=new na({vertexShader:Ey,fragmentShader:Ay,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new an(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yh=class extends In{constructor(e,t){super();let a=this,i=null,r=1,s=null,o="local-floor",c=1,l=null,d=null,u=null,f=null,b=null,m=null,g=typeof XRWebGLBinding<"u",h=new xh,p={},y=t.getContextAttributes(),S=null,x=null,_=[],M=[],v=new Oe,w=null,I=null,T=new ea;T.viewport=new $e;let N=new ea;N.viewport=new $e;let D=[T,N],C=new Tc,L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let se=_[Y];return se===void 0&&(se=new Rr,_[Y]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Y){let se=_[Y];return se===void 0&&(se=new Rr,_[Y]=se),se.getGripSpace()},this.getHand=function(Y){let se=_[Y];return se===void 0&&(se=new Rr,_[Y]=se),se.getHandSpace()};function j(Y){let se=M.indexOf(Y.inputSource);if(se===-1)return;let _e=_[se];_e!==void 0&&(_e.update(Y.inputSource,Y.frame,l||s),_e.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){i.removeEventListener("select",j),i.removeEventListener("selectstart",j),i.removeEventListener("selectend",j),i.removeEventListener("squeeze",j),i.removeEventListener("squeezestart",j),i.removeEventListener("squeezeend",j),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",X);for(let Y=0;Y<_.length;Y++){let se=M[Y];se!==null&&(M[Y]=null,_[Y].disconnect(se))}L=null,O=null,h.reset();for(let Y in p)delete p[Y];if(e.setRenderTarget(S),b=null,f=null,u=null,i=null,x=null,Ue.stop(),a.isPresenting=!1,e.setPixelRatio(w),e.setSize(v.width,v.height,!1),I!==null){let Y=I.camera;Y.fov=I.fov,Y.zoom=I.zoom,Y.updateProjectionMatrix(),I=null}a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,a.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,a.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:b},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",j),i.addEventListener("selectstart",j),i.addEventListener("selectend",j),i.addEventListener("squeeze",j),i.addEventListener("squeezestart",j),i.addEventListener("squeezeend",j),i.addEventListener("end",F),i.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(v),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Ie=null,xe=null;y.depth&&(xe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=y.stencil?Ln:Rn,Ie=y.stencil?qi:ja);let Ve={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ve),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new ta(f.textureWidth,f.textureHeight,{format:Mn,type:Sa,depthTexture:new yn(f.textureWidth,f.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let _e={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};b=new XRWebGLLayer(i,t,_e),i.updateRenderState({baseLayer:b}),e.setPixelRatio(1),e.setSize(b.framebufferWidth,b.framebufferHeight,!1),x=new ta(b.framebufferWidth,b.framebufferHeight,{format:Mn,type:Sa,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:b.ignoreDepthValues===!1,resolveStencilBuffer:b.ignoreDepthValues===!1,storeMultisampledDepthBuffer:b.ignoreDepthValues===!1,storeMultisampledStencilBuffer:b.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await i.requestReferenceSpace(o),Ue.setContext(i),Ue.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function X(Y){for(let se=0;se<Y.removed.length;se++){let _e=Y.removed[se],Ie=M.indexOf(_e);Ie>=0&&(M[Ie]=null,_[Ie].disconnect(_e))}for(let se=0;se<Y.added.length;se++){let _e=Y.added[se],Ie=M.indexOf(_e);if(Ie===-1){for(let Ve=0;Ve<_.length;Ve++)if(Ve>=M.length){M.push(_e),Ie=Ve;break}else if(M[Ve]===null){M[Ve]=_e,Ie=Ve;break}if(Ie===-1)break}let xe=_[Ie];xe&&xe.connect(_e)}}function G(Y,se){se===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(se.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let se=Y.near,_e=Y.far;h.texture!==null&&(h.depthNear>0&&(se=h.depthNear),h.depthFar>0&&(_e=h.depthFar)),C.near=N.near=T.near=se,C.far=N.far=T.far=_e,(L!==C.near||O!==C.far)&&(i.updateRenderState({depthNear:C.near,depthFar:C.far}),L=C.near,O=C.far),C.layers.mask=Y.layers.mask|6,T.layers.mask=C.layers.mask&-5,N.layers.mask=C.layers.mask&-3;let Ie=Y.parent,xe=C.cameras;G(C,Ie);for(let Ve=0;Ve<xe.length;Ve++)G(xe[Ve],Ie);C.projectionMatrix.copy(T.projectionMatrix),C.projectionMatrixInverse.copy(T.projectionMatrixInverse),I===null&&Y.isPerspectiveCamera&&(I={camera:Y,fov:Y.fov,zoom:Y.zoom}),$(Y,C,Ie)};function $(Y,se,_e){_e===null?Y.matrix.copy(se.matrixWorld):(Y.matrix.copy(_e.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(se.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(se.projectionMatrix),Y.projectionMatrixInverse.copy(se.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ar*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&b===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=Y)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(C)},this.getCameraTexture=function(Y){return p[Y]};let oe=null;function de(Y,se){if(d=se.getViewerPose(l||s),m=se,d!==null){let _e=d.views;b!==null&&(e.setRenderTargetFramebuffer(x,b.framebuffer),e.setRenderTarget(x));let Ie=!1;_e.length!==C.cameras.length&&(C.cameras.length=0,Ie=!0);for(let Pe=0;Pe<_e.length;Pe++){let ht=_e[Pe],_t=null;if(b!==null)_t=b.getViewport(ht);else{let Zt=u.getViewSubImage(f,ht);_t=Zt.viewport,Pe===0&&(e.setRenderTargetTextures(x,Zt.colorTexture,Zt.depthStencilTexture),e.setRenderTarget(x))}let Qe=D[Pe];Qe===void 0&&(Qe=new ea,Qe.layers.enable(Pe),Qe.viewport=new $e,D[Pe]=Qe),Qe.matrix.fromArray(ht.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(ht.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(_t.x,_t.y,_t.width,_t.height),Pe===0&&(C.matrix.copy(Qe.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Ie===!0&&C.cameras.push(Qe)}let xe=i.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=a.getBinding();let Pe=u.getDepthInformation(_e[0]);Pe&&Pe.isValid&&Pe.texture&&h.init(Pe,i.renderState)}if(xe&&xe.includes("camera-access")&&g){e.state.unbindTexture(),u=a.getBinding();for(let Pe=0;Pe<_e.length;Pe++){let ht=_e[Pe].camera;if(ht){let _t=p[ht];_t||(_t=new As,p[ht]=_t);let Qe=u.getCameraImage(ht);_t.sourceTexture=Qe}}}}for(let _e=0;_e<_.length;_e++){let Ie=M[_e],xe=_[_e];Ie!==null&&xe!==void 0&&xe.update(Ie,se,l||s)}oe&&oe(Y,se),se.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:se}),m=null}let Ue=new pb;Ue.setAnimationLoop(de),this.setAnimationLoop=function(Y){oe=Y},this.dispose=function(){}}},Ty=new Ke,Eb=new Be;Eb.set(-1,0,0,0,1,0,0,0,1);function ky(n,e){function t(h,p){h.matrixAutoUpdate===!0&&h.updateMatrix(),p.value.copy(h.matrix)}function a(h,p){p.color.getRGB(h.fogColor.value,th(n)),p.isFog?(h.fogNear.value=p.near,h.fogFar.value=p.far):p.isFogExp2&&(h.fogDensity.value=p.density)}function i(h,p,y,S,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(h,p):p.isMeshLambertMaterial?(r(h,p),p.envMap&&(h.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(h,p),u(h,p)):p.isMeshPhongMaterial?(r(h,p),d(h,p),p.envMap&&(h.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(h,p),f(h,p),p.isMeshPhysicalMaterial&&b(h,p,x)):p.isMeshMatcapMaterial?(r(h,p),m(h,p)):p.isMeshDepthMaterial?r(h,p):p.isMeshDistanceMaterial?(r(h,p),g(h,p)):p.isMeshNormalMaterial?r(h,p):p.isLineBasicMaterial?(s(h,p),p.isLineDashedMaterial&&o(h,p)):p.isPointsMaterial?c(h,p,y,S):p.isSpriteMaterial?l(h,p):p.isShadowMaterial?(h.color.value.copy(p.color),h.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(h,p){h.opacity.value=p.opacity,p.color&&h.diffuse.value.copy(p.color),p.emissive&&h.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(h.map.value=p.map,t(p.map,h.mapTransform)),p.alphaMap&&(h.alphaMap.value=p.alphaMap,t(p.alphaMap,h.alphaMapTransform)),p.bumpMap&&(h.bumpMap.value=p.bumpMap,t(p.bumpMap,h.bumpMapTransform),h.bumpScale.value=p.bumpScale,p.side===Gt&&(h.bumpScale.value*=-1)),p.normalMap&&(h.normalMap.value=p.normalMap,t(p.normalMap,h.normalMapTransform),h.normalScale.value.copy(p.normalScale),p.side===Gt&&h.normalScale.value.negate()),p.displacementMap&&(h.displacementMap.value=p.displacementMap,t(p.displacementMap,h.displacementMapTransform),h.displacementScale.value=p.displacementScale,h.displacementBias.value=p.displacementBias),p.emissiveMap&&(h.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,h.emissiveMapTransform)),p.specularMap&&(h.specularMap.value=p.specularMap,t(p.specularMap,h.specularMapTransform)),p.alphaTest>0&&(h.alphaTest.value=p.alphaTest);let y=e.get(p),S=y.envMap,x=y.envMapRotation;S&&(h.envMap.value=S,h.envMapRotation.value.setFromMatrix4(Ty.makeRotationFromEuler(x)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&h.envMapRotation.value.premultiply(Eb),h.reflectivity.value=p.reflectivity,h.ior.value=p.ior,h.refractionRatio.value=p.refractionRatio),p.lightMap&&(h.lightMap.value=p.lightMap,h.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,h.lightMapTransform)),p.aoMap&&(h.aoMap.value=p.aoMap,h.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,h.aoMapTransform))}function s(h,p){h.diffuse.value.copy(p.color),h.opacity.value=p.opacity,p.map&&(h.map.value=p.map,t(p.map,h.mapTransform))}function o(h,p){h.dashSize.value=p.dashSize,h.totalSize.value=p.dashSize+p.gapSize,h.scale.value=p.scale}function c(h,p,y,S){h.diffuse.value.copy(p.color),h.opacity.value=p.opacity,h.size.value=p.size*y,h.scale.value=S*.5,p.map&&(h.map.value=p.map,t(p.map,h.uvTransform)),p.alphaMap&&(h.alphaMap.value=p.alphaMap,t(p.alphaMap,h.alphaMapTransform)),p.alphaTest>0&&(h.alphaTest.value=p.alphaTest)}function l(h,p){h.diffuse.value.copy(p.color),h.opacity.value=p.opacity,h.rotation.value=p.rotation,p.map&&(h.map.value=p.map,t(p.map,h.mapTransform)),p.alphaMap&&(h.alphaMap.value=p.alphaMap,t(p.alphaMap,h.alphaMapTransform)),p.alphaTest>0&&(h.alphaTest.value=p.alphaTest)}function d(h,p){h.specular.value.copy(p.specular),h.shininess.value=Math.max(p.shininess,1e-4)}function u(h,p){p.gradientMap&&(h.gradientMap.value=p.gradientMap)}function f(h,p){h.metalness.value=p.metalness,p.metalnessMap&&(h.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,h.metalnessMapTransform)),h.roughness.value=p.roughness,p.roughnessMap&&(h.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,h.roughnessMapTransform)),p.envMap&&(h.envMapIntensity.value=p.envMapIntensity)}function b(h,p,y){h.ior.value=p.ior,p.diffuseRoughness>0&&(h.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(h.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,h.diffuseRoughnessMapTransform))),p.sheen>0&&(h.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),h.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(h.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,h.sheenColorMapTransform)),p.sheenRoughnessMap&&(h.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,h.sheenRoughnessMapTransform))),p.clearcoat>0&&(h.clearcoat.value=p.clearcoat,h.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(h.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,h.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(h.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Gt&&h.clearcoatNormalScale.value.negate())),p.dispersion>0&&(h.dispersion.value=p.dispersion),p.retroreflectivity>0&&(h.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(h.iridescence.value=p.iridescence,h.iridescenceIOR.value=p.iridescenceIOR,h.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,h.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(h.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,h.iridescenceMapTransform)),p.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),p.transmission>0&&(h.transmission.value=p.transmission,h.transmissionSamplerMap.value=y.texture,h.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(h.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,h.transmissionMapTransform)),h.thickness.value=p.thickness,p.thicknessMap&&(h.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=p.attenuationDistance,h.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(h.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(h.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=p.specularIntensity,h.specularColor.value.copy(p.specularColor),p.specularColorMap&&(h.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,h.specularColorMapTransform)),p.specularIntensityMap&&(h.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,h.specularIntensityMapTransform))}function m(h,p){p.matcap&&(h.matcap.value=p.matcap)}function g(h,p){let y=e.get(p).light;h.referencePosition.value.setFromMatrixPosition(y.matrixWorld),h.nearDistance.value=y.shadow.camera.near,h.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:i}}function Ry(n,e,t,a){let i={},r={};function s(y,S){let x=S.program;a.uniformBlockBinding(y,x,i[y.id])}function o(y,S){let x=i[y.id];x===void 0&&(m(y),x=c(y),i[y.id]=x,y.addEventListener("dispose",h));let _=S.program;a.updateUBOMapping(y,_);let M=e.render.frame;r[y.id]!==M&&(l(y),r[y.id]=M)}function c(y){let S=n.createBuffer(),x=y.__size,_=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,x,_),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function l(y){let S=i[y.id],x=y.uniforms,_=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let M=0,v=x.length;M<v;M++){let w=x[M];if(Array.isArray(w))for(let I=0,T=w.length;I<T;I++)d(w[I],M,I,_);else d(w,M,0,_)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,S,x,_){if(f(y,S,x,_)===!0){let M=y.__offset,v=y.value;if(Array.isArray(v)){let w=0;for(let I=0;I<v.length;I++){let T=v[I],N=g(T,!0);u(T,y.__data,w),w+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,y.__data)}}function u(y,S,x){typeof y=="number"||typeof y=="boolean"?S[x]=y:y.isMatrix3?(S[x]=y.elements[0],S[x+1]=y.elements[1],S[x+2]=y.elements[2],S[x+3]=0,S[x+4]=y.elements[3],S[x+5]=y.elements[4],S[x+6]=y.elements[5],S[x+7]=0,S[x+8]=y.elements[6],S[x+9]=y.elements[7],S[x+10]=y.elements[8],S[x+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-x),x):y.toArray(S,x)}function f(y,S,x,_){let M=y.value,v=S+"_"+x;if(Array.isArray(M)){_[v]===void 0&&(_[v]=[]);let w=_[v],I=!1;for(let T=0;T<M.length;T++)b(M[T],w,T)===!0&&(I=!0);return I}return b(M,_,v)}function b(y,S,x){if(S[x]===void 0)return typeof y=="number"||typeof y=="boolean"?S[x]=y:ArrayBuffer.isView(y)?S[x]=y.slice():S[x]=y.clone(),!0;{let _=S[x];if(typeof y=="number"||typeof y=="boolean"){if(_!==y)return S[x]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(_.equals(y)===!1)return _.copy(y),!0}}return!1}function m(y){let S=y.uniforms,x=0,_=16;for(let v=0,w=S.length;v<w;v++){let I=Array.isArray(S[v])?S[v]:[S[v]];for(let T=0,N=I.length;T<N;T++){let D=I[T],C=Array.isArray(D.value)?D.value:[D.value],L=Array.isArray(S[v])||Array.isArray(D.value),O=x;for(let F=0,X=C.length;F<X;F++){let G=C[F],$=g(G,L),oe=x%_,de=oe%$.boundary,Ue=oe+de;x+=de,Ue!==0&&_-Ue<$.storage&&(x+=_-Ue),F===0&&(O=x),x+=$.storage}let j=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new j((x-O)/Float32Array.BYTES_PER_ELEMENT),D.__offset=O}}let M=x%_;return M>0&&(x+=_-M),y.__size=x,y.__cache={},this}function g(y,S){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=16,x.storage=48):y.isMatrix4?(x.boundary=16,x.storage=64):y.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(x.boundary=16,x.storage=y.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function h(y){let S=y.target;S.removeEventListener("dispose",h),n.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function p(){for(let y in i)n.deleteBuffer(i[y]);i={},r={}}return{bind:s,update:o,dispose:p}}var Iy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fn=null;function Cy(){return Fn===null&&(Fn=new Ms(Iy,16,16,Mi,pa),Fn.name="DFG_LUT",Fn.minFilter=jt,Fn.magFilter=jt,Fn.wrapS=en,Fn.wrapT=en,Fn.generateMipmaps=!1,Fn.needsUpdate=!0),Fn}var xl=class{constructor(e={}){let{canvas:t=Uu(),context:a=null,depth:i=!0,stencil:r=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:b=Sa}=e;this.isWebGLRenderer=!0;let m;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=a.getContextAttributes().alpha}else m=s;let g=b,h=new Set([Fc,Lc,Dc]),p=new Set([Sa,ja,Fr,qi,Cc,Nc]),y=new Uint32Array(4),S=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,M=null,v=[],w=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,N=!1,D=null,C=null,L=null,O=null;this._outputColorSpace=qt;let j=0,F=0,X=null,G=-1,$=null,oe=new $e,de=new $e,Ue=null,Y=new Ze(0),se=0,_e=t.width,Ie=t.height,xe=1,Ve=null,zt=null,Pe=new $e(0,0,_e,Ie),ht=new $e(0,0,_e,Ie),_t=!1,Qe=new ji,Zt=new fc,Ct=!1,Ka=!1,wt=new Ke,hn=new B,Qt=new $e,Da={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ya=!1;function $a(){return X===null?xe:1}let z=a;function Za(A,U){return t.getContext(A,U)}let St,Et,ue,Vt,De,je,R,E,H,ne,te,he,be,Q,ee,fe,Se,P,Z,ie,ce,ve,ye;try{let A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Me,!1),z===null){let U="webgl2";if(z=Za(U,A),z===null)throw Za(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(A){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Ne("WebGLRenderer: "+A.message),A}function Le(){St=new Gv(z),St.init(),ce=new Sy(z,St),Et=new Cv(z,St,e,ce),ue=new _y(z,St),Et.reversedDepthBuffer&&f&&ue.buffers.depth.setReversed(!0),C=z.createFramebuffer(),L=z.createFramebuffer(),O=z.createFramebuffer(),Vt=new Wv(z),De=new cy,je=new wy(z,St,ue,De,Et,ce,Vt),R=new jv(T),E=new Vm(z),ve=new Rv(z,E),H=new Hv(z,E,Vt,ve),ne=new Xv(z,H,E,ve,Vt),P=new qv(z,Et,je),ee=new Nv(De),te=new oy(T,R,St,Et,ve,ee),he=new ky(T,De),be=new dy,Q=new my(St),Se=new kv(T,R,ue,ne,m,c),fe=new My(T,ne,Et),ye=new Ry(z,Vt,Et,ue),Z=new Iv(z,St,Vt),ie=new Vv(z,St,Vt),Vt.programs=te.programs,T.capabilities=Et,T.extensions=St,T.properties=De,T.renderLists=be,T.shadowMap=fe,T.state=ue,T.info=Vt}g!==Sa&&(I=new Kv(g,t.width,t.height,o,i,r));let re=new yh(T,z);this.xr=re,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=St.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=St.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(A){A===void 0||A===xe||(xe=A,this.setSize(_e,Ie,!1))},this.getSize=function(A){return A.set(_e,Ie)},this.setSize=function(A,U,J=!0){if(re.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=A,Ie=U,t.width=Math.floor(A*xe),t.height=Math.floor(U*xe),J===!0&&(t.style.width=A+"px",t.style.height=U+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(_e*xe,Ie*xe).floor()},this.setDrawingBufferSize=function(A,U,J){_e=A,Ie=U,xe=J,t.width=Math.floor(A*J),t.height=Math.floor(U*J),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(g===Sa){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(oe)},this.getViewport=function(A){return A.copy(Pe)},this.setViewport=function(A,U,J,V){A.isVector4?Pe.set(A.x,A.y,A.z,A.w):Pe.set(A,U,J,V),ue.viewport(oe.copy(Pe).multiplyScalar($a()).round())},this.getScissor=function(A){return A.copy(ht)},this.setScissor=function(A,U,J,V){A.isVector4?ht.set(A.x,A.y,A.z,A.w):ht.set(A,U,J,V),ue.scissor(de.copy(ht).multiplyScalar($a()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(A){ue.setScissorTest(_t=A)},this.setOpaqueSort=function(A){Ve=A},this.setTransparentSort=function(A){zt=A},this.getClearColor=function(A){return A.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,J=!0){let V=0;if(A){let q=!1;if(X!==null){let pe=X.texture.format;q=h.has(pe)}if(q){let pe=X.texture.type,Ee=p.has(pe),me=Se.getClearColor(),we=Se.getClearAlpha(),Ce=me.r,ze=me.g,et=me.b;Ee?(y[0]=Ce,y[1]=ze,y[2]=et,y[3]=we,z.clearBufferuiv(z.COLOR,0,y)):(S[0]=Ce,S[1]=ze,S[2]=et,S[3]=we,z.clearBufferiv(z.COLOR,0,S))}else V|=z.COLOR_BUFFER_BIT}U&&(V|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(V|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&z.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),I!==null&&I.dispose(),Se.dispose(),be.dispose(),Q.dispose(),je.dispose(),De.dispose(),R.dispose(),ne.dispose(),H.dispose(),ve.dispose(),ye.dispose(),te.dispose(),re.dispose(),re.removeEventListener("sessionstart",df),re.removeEventListener("sessionend",hf),Ni.stop()};function Xe(A){A.preventDefault(),ms("WebGLRenderer: Context Lost."),N=!0}function ke(){ms("WebGLRenderer: Context Restored."),N=!1;let A=Vt.autoReset,U=fe.enabled,J=fe.autoUpdate,V=fe.needsUpdate,q=fe.type;Le(),Vt.autoReset=A,fe.enabled=U,fe.autoUpdate=J,fe.needsUpdate=V,fe.type=q}function Me(A){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Je(A){let U=A.target;U.removeEventListener("dispose",Je),Ot(U)}function Ot(A){fn(A),De.remove(A)}function fn(A){let U=De.get(A).programs;U!==void 0&&(U.forEach(function(J){te.releaseProgram(J)}),(A.isShaderMaterial||A.isNodeMaterial)&&te.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,J,V,q,pe){U===null&&(U=Da);let Ee=q.isMesh&&q.matrixWorld.determinantAffine()<0,me=_p(A,U,J,V,q);ue.setMaterial(V,Ee);let we=J.index,Ce=1;if(V.wireframe===!0){if(we=H.getWireframeAttribute(J),we===void 0)return;Ce=2}let ze=J.drawRange,et=J.attributes.position,Te=ze.start*Ce,Ye=(ze.start+ze.count)*Ce;pe!==null&&(Te=Math.max(Te,pe.start*Ce),Ye=Math.min(Ye,(pe.start+pe.count)*Ce)),we!==null?(Te=Math.max(Te,0),Ye=Math.min(Ye,we.count)):et!=null&&(Te=Math.max(Te,0),Ye=Math.min(Ye,et.count));let Nt=Ye-Te;if(Nt<0||Nt===1/0)return;ve.setup(q,V,me,J,we);let vt,mt=Z;if(we!==null&&(vt=E.get(we),mt=ie,mt.setIndex(vt)),q.isMesh)V.wireframe===!0?(ue.setLineWidth(V.wireframeLinewidth*$a()),mt.setMode(z.LINES)):mt.setMode(z.TRIANGLES);else if(q.isLine){let la=V.linewidth;la===void 0&&(la=1),ue.setLineWidth(la*$a()),q.isLineSegments?mt.setMode(z.LINES):q.isLineLoop?mt.setMode(z.LINE_LOOP):mt.setMode(z.LINE_STRIP)}else q.isPoints?mt.setMode(z.POINTS):q.isSprite&&mt.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(St.get("WEBGL_multi_draw"))mt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let la=q._multiDrawStarts,Ae=q._multiDrawCounts,Ma=q._multiDrawCount,ct=we?E.get(we).bytesPerElement:1,Pi=De.get(V).currentProgram.getUniforms();for(let da=0;da<Ma;da++)Pi.setValue(z,"_gl_DrawID",da),mt.render(la[da]/ct,Ae[da])}else if(q.isInstancedMesh)mt.renderInstances(Te,Nt,q.count);else if(J.isInstancedBufferGeometry){let la=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ae=Math.min(J.instanceCount,la);mt.renderInstances(Te,Nt,Ae)}else mt.render(Te,Nt)};function lf(A,U,J,V){D!==null&&A.isNodeMaterial&&D.setObject(V,A),Ct===!0&&ee.setState(A,J,!1),A.transparent===!0&&A.side===At&&A.forceSinglePass===!1?(A.side=Gt,A.needsUpdate=!0,as(A,U,V),A.side=Ba,A.needsUpdate=!0,as(A,U,V),A.side=At):as(A,U,V)}this.compile=function(A,U,J=null){J===null&&(J=A),D!==null&&D.renderStart(A,U,J),M=Q.get(J),M.init(U),w.push(M),J.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),A!==J&&A.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),M.setupLights(),D!==null&&D.updateLights(M.state.lightsArray),Ka=this.localClippingEnabled,Ct=ee.init(this.clippingPlanes,Ka),Ct===!0&&ee.setGlobalState(this.clippingPlanes,U),D!==null&&fe.render(M.state.shadowsArray,J,U);let V=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let pe=q.material;if(pe)if(Array.isArray(pe))for(let Ee=0;Ee<pe.length;Ee++){let me=pe[Ee];lf(me,J,U,q),V.add(me)}else lf(pe,J,U,q),V.add(pe)}),M=w.pop(),D!==null&&D.renderEnd(),V},this.compileAsync=function(A,U,J=null){let V=this.compile(A,U,J);return new Promise(q=>{function pe(){if(V.forEach(function(Ee){let we=De.get(Ee).currentProgram;(we===void 0||we.isReady())&&V.delete(Ee)}),V.size===0){q(A);return}setTimeout(pe,10)}St.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Vl=null;function yp(A){Vl&&Vl(A)}function df(){Ni.stop()}function hf(){Ni.start()}let Ni=new pb;Ni.setAnimationLoop(yp),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(A){Vl=A,re.setAnimationLoop(A),A===null?Ni.stop():Ni.start()},re.addEventListener("sessionstart",df),re.addEventListener("sessionend",hf),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;D!==null&&D.renderStart(A,U);let J=re.enabled===!0&&re.isPresenting===!0,V=I!==null&&(X===null||J)&&I.begin(T,X);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(U),U=re.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,U,X),M=Q.get(A,w.length),M.init(U),M.state.textureUnits=je.getTextureUnits(),w.push(M),wt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Zt.setFromArrayCamera(U):Qe.setFromProjectionMatrix(wt,tn,U.reversedDepth),Ka=this.localClippingEnabled,Ct=ee.init(this.clippingPlanes,Ka),_=be.get(A,v.length),_.init(),v.push(_),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Ee=T.xr.getDepthSensingMesh();Ee!==null&&Wl(Ee,U,-1/0,T.sortObjects)}Wl(A,U,0,T.sortObjects),_.finish(),D!==null&&D.updateLights(M.state.lightsArray),T.sortObjects===!0&&_.sort(Ve,zt),Ya=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Ya&&Se.addToRenderList(_,A),this.info.autoReset===!0&&this.info.reset(),Ct===!0&&ee.beginShadows();let q=M.state.shadowsArray;if(fe.render(q,A,U),Ct===!0&&ee.endShadows(),(V&&I.hasRenderPass())===!1){let Ee=_.opaque,me=_.transmissive;if(M.setupLights(),U.isArrayCamera){let we=U.cameras;if(me.length>0)for(let Ce=0,ze=we.length;Ce<ze;Ce++){let et=we[Ce];uf(Ee,me,A,et)}Ya&&Se.render(A);for(let Ce=0,ze=we.length;Ce<ze;Ce++){let et=we[Ce];ff(_,A,et,et.viewport)}}else me.length>0&&uf(Ee,me,A,U),Ya&&Se.render(A),ff(_,A,U)}X!==null&&F===0&&(je.updateMultisampleRenderTarget(X),je.updateRenderTargetMipmap(X)),V&&I.end(T),A.isScene===!0&&A.onAfterRender(T,A,U),ve.resetDefaultState(),G=-1,$=null,w.pop(),w.length>0?(M=w[w.length-1],je.setTextureUnits(M.state.textureUnits),Ct===!0&&ee.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?_=v[v.length-1]:_=null,D!==null&&D.renderEnd()};function Wl(A,U,J,V){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let Ee=U.isArrayCamera?Zt:Qe;if(!A.frustumCulled||A.intersectsFrustum(Ee)){V&&Qt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(wt);let me=ne.update(A),we=A.material;we.visible&&_.push(A,me,we,J,Qt.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){let Ee=U.isArrayCamera?Zt:Qe;if(!A.frustumCulled||A.intersectsFrustum(Ee)){let me=ne.update(A),we=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Qt.copy(A.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Qt.copy(me.boundingSphere.center)),Qt.applyMatrix4(A.matrixWorld).applyMatrix4(wt)),Array.isArray(we)){let Ce=me.groups;for(let ze=0,et=Ce.length;ze<et;ze++){let Te=Ce[ze],Ye=we[Te.materialIndex];Ye&&Ye.visible&&_.push(A,me,Ye,J,Qt.z,Te,U)}}else we.visible&&_.push(A,me,we,J,Qt.z,null,U)}}}let pe=A.children;for(let Ee=0,me=pe.length;Ee<me;Ee++)Wl(pe[Ee],U,J,V)}function ff(A,U,J,V){let{opaque:q,transmissive:pe,transparent:Ee}=A;M.setupLightsView(J),Ct===!0&&ee.setGlobalState(T.clippingPlanes,J),V&&ue.viewport(oe.copy(V)),q.length>0&&go(q,U,J),pe.length>0&&go(pe,U,J),Ee.length>0&&go(Ee,U,J),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function uf(A,U,J,V){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[V.id]===void 0){let Te=St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[V.id]=new ta(1,1,{generateMipmaps:!0,type:Te?pa:Sa,minFilter:Dn,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let pe=M.state.transmissionRenderTarget[V.id],Ee=V.viewport||oe;pe.setSize(Ee.z*T.transmissionResolutionScale,Ee.w*T.transmissionResolutionScale);let me=T.getRenderTarget(),we=T.getActiveCubeFace(),Ce=T.getActiveMipmapLevel();T.setRenderTarget(pe),T.getClearColor(Y),se=T.getClearAlpha(),se<1&&T.setClearColor(16777215,.5),T.clear(),Ya&&Se.render(J);let ze=T.toneMapping;T.toneMapping=nn;let et=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),M.setupLightsView(V),Ct===!0&&ee.setGlobalState(T.clippingPlanes,V),go(A,J,V),je.updateMultisampleRenderTarget(pe),je.updateRenderTargetMipmap(pe),St.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let Ye=0,Nt=U.length;Ye<Nt;Ye++){let vt=U[Ye],{object:mt,geometry:la,material:Ae,group:Ma}=vt;if(Ae.side===At&&mt.layers.test(V.layers)){let ct=Ae.side;Ae.side=Gt,Ae.needsUpdate=!0,bf(mt,J,V,la,Ae,Ma),Ae.side=ct,Ae.needsUpdate=!0,Te=!0}}Te===!0&&(je.updateMultisampleRenderTarget(pe),je.updateRenderTargetMipmap(pe))}T.setRenderTarget(me,we,Ce),T.setClearColor(Y,se),et!==void 0&&(V.viewport=et),T.toneMapping=ze}function go(A,U,J){let V=U.isScene===!0?U.overrideMaterial:null;for(let q=0,pe=A.length;q<pe;q++){let Ee=A[q],{object:me,geometry:we,group:Ce}=Ee,ze=Ee.material;ze.allowOverride===!0&&V!==null&&(ze=V),me.layers.test(J.layers)&&bf(me,U,J,we,ze,Ce)}}function bf(A,U,J,V,q,pe){D!==null&&q.isNodeMaterial&&D.setObject(A,q),A.onBeforeRender(T,U,J,V,q,pe),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(T,U,J,V,A,pe),q.transparent===!0&&q.side===At&&q.forceSinglePass===!1?(q.side=Gt,q.needsUpdate=!0,T.renderBufferDirect(J,U,V,q,A,pe),q.side=Ba,q.needsUpdate=!0,T.renderBufferDirect(J,U,V,q,A,pe),q.side=At):T.renderBufferDirect(J,U,V,q,A,pe),A.onAfterRender(T,U,J,V,q,pe)}function pf(A){let U=0;for(let J of A)J.texture!==null&&U++;return U}function as(A,U,J){U.isScene!==!0&&(U=Da);let V=De.get(A),q=M.state.lights,pe=M.state.shadowsArray,Ee=q.state.version,me=te.getParameters(A,q.state,pe,U,J,M.state.lightProbeGridArray),we=te.getProgramCacheKey(me),Ce=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let ze=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=R.get(A.envMap||V.environment,ze),V.envMapRotation=V.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Ce===void 0&&(A.addEventListener("dispose",Je),Ce=new Map,V.programs=Ce,V.programVariants=new Map);let et=Ce.get(we);if(et!==void 0){if(V.currentProgram===et&&V.lightsStateVersion===Ee)return gf(A,me),et}else me.uniforms=te.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,J,me),A.onBeforeCompile(me,T),et=te.acquireProgram(me,we),Ce.set(we,et),V.uniforms=me.uniforms;let Te=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Te.clippingPlanes=ee.uniform),gf(A,me),V.needsLights=Sp(A),V.lightsStateVersion=Ee,V.needsLights&&(Te.ambientLightColor.value=q.state.ambient,Te.sunLights.value=q.state.sun,Te.sunLightShadows.value=q.state.sunShadow,Te.directionalLights.value=q.state.directional,Te.directionalLightShadows.value=q.state.directionalShadow,Te.spotLights.value=q.state.spot,Te.spotLightShadows.value=q.state.spotShadow,Te.rectAreaLights.value=q.state.rectArea,Te.ltc_1.value=q.state.rectAreaLTC1,Te.ltc_2.value=q.state.rectAreaLTC2,Te.pointLights.value=q.state.point,Te.pointLightShadows.value=q.state.pointShadow,Te.hemisphereLights.value=q.state.hemi,Te.sunShadowMatrix.value=q.state.sunShadowMatrix,Te.sunShadowCascade.value=q.state.sunShadowCascade,Te.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Te.spotLightMatrix.value=q.state.spotLightMatrix,Te.spotLightMap.value=q.state.spotLightMap,Te.pointShadowMatrix.value=q.state.pointShadowMatrix),V.numLightProbeGrids=pf(M.state.lightProbeGridArray),V.currentProgram=et,V.uniformsList=null,et}function Mp(A,U,J,V,q){let pe=De.get(A),Ee=pe.currentProgram.id+","+V+","+q,me=pe.programVariants.get(Ee);return me===void 0?(me=as(A,U,J),pe.programVariants.set(Ee,me)):(pe.currentProgram=me,pe.uniformsList=null,pe.outputColorSpace=V,pe.toneMapping=q),me}function mf(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=Ur.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function gf(A,U){let J=De.get(A);J.outputColorSpace=U.outputColorSpace,J.batching=U.batching,J.batchingColor=U.batchingColor,J.instancing=U.instancing,J.instancingColor=U.instancingColor,J.instancingMorph=U.instancingMorph,J.skinning=U.skinning,J.morphTargets=U.morphTargets,J.morphNormals=U.morphNormals,J.morphColors=U.morphColors,J.morphTargetsCount=U.morphTargetsCount,J.numClippingPlanes=U.numClippingPlanes,J.numIntersection=U.numClipIntersection,J.vertexAlphas=U.vertexAlphas,J.vertexTangents=U.vertexTangents,J.toneMapping=U.toneMapping}function _p(A,U,J,V,q){U.isScene!==!0&&(U=Da),je.resetTextureUnits();let pe=U.fog,Ee=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,me=X===null?T.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:tt.workingColorSpace,we=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ce=R.get(V.envMap||Ee,we),ze=V.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,et=!!J.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Te=!!J.morphAttributes.position,Ye=!!J.morphAttributes.normal,Nt=!!J.morphAttributes.color,vt=nn;V.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(vt=T.toneMapping);let mt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,la=mt!==void 0?mt.length:0,Ae=De.get(V),Ma=M.state.lights;if(Ct===!0&&(Ka===!0||A!==$)){let xt=A===$&&V.id===G;ee.setState(V,A,xt)}let ct=!1,Pi=!1;V.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==Ma.state.version||q.isBatchedMesh&&Ae.batching===!1||!q.isBatchedMesh&&Ae.batching===!0||q.isBatchedMesh&&Ae.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ae.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ae.instancing===!1||!q.isInstancedMesh&&Ae.instancing===!0||q.isSkinnedMesh&&Ae.skinning===!1||!q.isSkinnedMesh&&Ae.skinning===!0||q.isInstancedMesh&&Ae.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ae.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ae.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ae.instancingMorph===!1&&q.morphTexture!==null||Ae.envMap!==Ce||V.fog===!0&&Ae.fog!==pe||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==ee.numPlanes||Ae.numIntersection!==ee.numIntersection)||Ae.vertexAlphas!==ze||Ae.vertexTangents!==et||Ae.morphTargets!==Te||Ae.morphNormals!==Ye||Ae.morphColors!==Nt||Ae.morphTargetsCount!==la||Ae.numLightProbeGrids!==pf(M.state.lightProbeGridArray)?ct=!0:(Ae.outputColorSpace!==me||Ae.toneMapping!==vt)&&(Pi=!0):(ct=!0,Ae.__version=V.version);let da=Ae.currentProgram;(ct===!0||Pi===!0)&&(da=Pi===!0?Mp(V,U,q,me,vt):as(V,U,q),D&&V.isNodeMaterial&&D.onUpdateProgram(V,da,Ae));let vo=!1,li=!1,Di=!1,rt=da.getUniforms(),$t=Ae.uniforms;if(ue.useProgram(da.program)&&(vo=!0,li=!0,Di=!0),V.id!==G&&(G=V.id,li=!0),vo||$!==A){ue.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),rt.setValue(z,"projectionMatrix",A.projectionMatrix),rt.setValue(z,"viewMatrix",A.matrixWorldInverse);let Wt=rt.map.cameraPosition;Wt!==void 0&&Wt.setValue(z,hn.setFromMatrixPosition(A.matrixWorld)),Et.logarithmicDepthBuffer&&rt.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&rt.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),$!==A&&($=A,li=!0,Di=!0)}if(Ae.needsLights&&(Ma.state.sunShadowMap.length>0&&rt.setValue(z,"sunShadowMap",Ma.state.sunShadowMap,je),Ma.state.directionalShadowMap.length>0&&rt.setValue(z,"directionalShadowMap",Ma.state.directionalShadowMap,je),Ma.state.spotShadowMap.length>0&&rt.setValue(z,"spotShadowMap",Ma.state.spotShadowMap,je),Ma.state.pointShadowMap.length>0&&rt.setValue(z,"pointShadowMap",Ma.state.pointShadowMap,je)),q.isSkinnedMesh){rt.setOptional(z,q,"bindMatrix"),rt.setOptional(z,q,"bindMatrixInverse");let xt=q.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),rt.setValue(z,"boneTexture",xt.boneTexture,je))}q.isBatchedMesh&&(rt.setOptional(z,q,"batchingTexture"),rt.setValue(z,"batchingTexture",q._matricesTexture,je),rt.setOptional(z,q,"batchingIdTexture"),rt.setValue(z,"batchingIdTexture",q._indirectTexture,je),rt.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&rt.setValue(z,"batchingColorTexture",q._colorsTexture,je));let un=J.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&P.update(q,J,da),(li||Ae.receiveShadow!==q.receiveShadow)&&(Ae.receiveShadow=q.receiveShadow,rt.setValue(z,"receiveShadow",q.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&($t.envMapIntensity.value=U.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=Cy()),li){if(rt.setValue(z,"toneMappingExposure",T.toneMappingExposure),Ae.needsLights&&wp($t,Di),pe&&V.fog===!0&&he.refreshFogUniforms($t,pe),he.refreshMaterialUniforms($t,V,xe,Ie,M.state.transmissionRenderTarget[A.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let xt=x,Wt=0;for(let En of M.state.lightProbeGridArray)En.texture!==null&&(xt.textures[Wt]=En.texture,xt.min[Wt]=En.boundingBox.min,xt.max[Wt]=En.boundingBox.max,xt.resolution[Wt]=En.resolution,xt.intensity[Wt]=En.intensity,Wt++);for(let En in xt)xt[En].length=Wt;$t.probesSH.value=xt.textures,$t.probesMin.value=xt.min,$t.probesMax.value=xt.max,$t.probesResolution.value=xt.resolution,$t.probesIntensity.value=xt.intensity}Ur.upload(z,mf(Ae),$t,je)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ur.upload(z,mf(Ae),$t,je),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&rt.setValue(z,"center",q.center),rt.setValue(z,"modelViewMatrix",q.modelViewMatrix),rt.setValue(z,"normalMatrix",q.normalMatrix),rt.setValue(z,"modelMatrix",q.matrixWorld),V.uniformsGroups!==void 0){let xt=V.uniformsGroups;for(let Wt=0,En=xt.length;Wt<En;Wt++){let xf=xt[Wt];ye.update(xf,da),ye.bind(xf,da)}}return da}function wp(A,U){A.ambientLightColor.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function Sp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(A,U,J){let V=De.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),De.get(A.texture).__webglTexture=U,De.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:J,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let J=De.get(A);J.__webglFramebuffer=U,J.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,J=0){X=A,j=U,F=J;let V=null,q=!1,pe=!1;if(A){let me=De.get(A);if(me.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(z.FRAMEBUFFER,me.__webglFramebuffer),oe.copy(A.viewport),de.copy(A.scissor),Ue=A.scissorTest,ue.viewport(oe),ue.scissor(de),ue.setScissorTest(Ue),G=-1;return}else if(me.__webglFramebuffer===void 0)je.setupRenderTarget(A);else if(me.__hasExternalTextures)je.rebindTextures(A,De.get(A.texture).__webglTexture,De.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ze=A.depthTexture;if(me.__boundDepthTexture!==ze){if(ze!==null&&De.has(ze)&&(A.width!==ze.image.width||A.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(A)}}let we=A.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(pe=!0);let Ce=De.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ce[U])?V=Ce[U][J]:V=Ce[U],q=!0):A.samples>0&&je.useMultisampledRTT(A)===!1?V=De.get(A).__webglMultisampledFramebuffer:Array.isArray(Ce)?V=Ce[J]:V=Ce,oe.copy(A.viewport),de.copy(A.scissor),Ue=A.scissorTest}else oe.copy(Pe).multiplyScalar(xe).round(),de.copy(ht).multiplyScalar(xe).round(),Ue=_t;if(J!==0&&(V=C),ue.bindFramebuffer(z.FRAMEBUFFER,V)&&ue.drawBuffers(A,V),ue.viewport(oe),ue.scissor(de),ue.setScissorTest(Ue),q){let me=De.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+U,me.__webglTexture,J)}else if(pe){let me=U;for(let we=0;we<A.textures.length;we++){let Ce=De.get(A.textures[we]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+we,Ce.__webglTexture,J,me)}}else if(A!==null&&J!==0){let me=De.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,me.__webglTexture,J)}G=-1};function vf(A){let U=De.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=Et.textureFormatReadable(A.format),U.__typeReadable=Et.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,J,V,q,pe,Ee,me=0){if(!(A&&A.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=De.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ee!==void 0&&(we=we[Ee]),Array.isArray(we)&&(we=we[0]),we){let Ce=ue.getBoundFramebuffer(z.READ_FRAMEBUFFER);ue.bindFramebuffer(z.READ_FRAMEBUFFER,we);try{let ze=A.textures[me],et=ze.format,Te=ze.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+me);let Ye=vf(ze);if(Ye.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-V&&J>=0&&J<=A.height-q&&z.readPixels(U,J,V,q,ce.convert(et),ce.convert(Te),pe)}finally{ue.bindFramebuffer(z.READ_FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(A,U,J,V,q,pe,Ee,me=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=De.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ee!==void 0&&(we=we[Ee]),Array.isArray(we)&&(we=we[0]),we)if(U>=0&&U<=A.width-V&&J>=0&&J<=A.height-q){let Ce=ue.getBoundFramebuffer(z.READ_FRAMEBUFFER);ue.bindFramebuffer(z.READ_FRAMEBUFFER,we);let ze=A.textures[me],et=ze.format,Te=ze.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+me);let Ye=vf(ze);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Nt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Nt),z.bufferData(z.PIXEL_PACK_BUFFER,pe.byteLength,z.STREAM_READ),z.readPixels(U,J,V,q,ce.convert(et),ce.convert(Te),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(z.READ_FRAMEBUFFER,Ce);let vt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Ou(z,vt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Nt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,pe),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Nt),z.deleteSync(vt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,J=0){let V=Math.pow(2,-J),q=Math.floor(A.image.width*V),pe=Math.floor(A.image.height*V),Ee=U!==null?U.x:0,me=U!==null?U.y:0;je.setTexture2D(A,0),ue.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,Ee,me,q,pe),ue.unbindTexture()},this.copyTextureToTexture=function(A,U,J=null,V=null,q=0,pe=0){let Ee,me,we,Ce,ze,et,Te,Ye,Nt,vt=A.isCompressedTexture?A.mipmaps[pe]:A.image;if(J!==null)Ee=J.max.x-J.min.x,me=J.max.y-J.min.y,we=J.isBox3?J.max.z-J.min.z:1,Ce=J.min.x,ze=J.min.y,et=J.isBox3?J.min.z:0;else{let rt=Math.pow(2,-q);Ee=Math.floor(A.width*rt),me=Math.floor(A.height*rt),A.isDataArrayTexture?we=vt.depth:A.isData3DTexture?we=Math.floor(vt.depth*rt):we=1,Ce=0,ze=0,et=0}V!==null?(Te=V.x,Ye=V.y,Nt=V.z):(Te=0,Ye=0,Nt=0);let mt=ce.convert(U.format),la=ce.convert(U.type),Ae;U.isData3DTexture?(je.setTexture3D(U,0),Ae=z.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(je.setTexture2DArray(U,0),Ae=z.TEXTURE_2D_ARRAY):(je.setTexture2D(U,0),Ae=z.TEXTURE_2D),ue.activeTexture(z.TEXTURE0),ue.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,U.flipY),ue.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ue.pixelStorei(z.UNPACK_ALIGNMENT,U.unpackAlignment);let Ma=ue.getParameter(z.UNPACK_ROW_LENGTH),ct=ue.getParameter(z.UNPACK_IMAGE_HEIGHT),Pi=ue.getParameter(z.UNPACK_SKIP_PIXELS),da=ue.getParameter(z.UNPACK_SKIP_ROWS),vo=ue.getParameter(z.UNPACK_SKIP_IMAGES);ue.pixelStorei(z.UNPACK_ROW_LENGTH,vt.width),ue.pixelStorei(z.UNPACK_IMAGE_HEIGHT,vt.height),ue.pixelStorei(z.UNPACK_SKIP_PIXELS,Ce),ue.pixelStorei(z.UNPACK_SKIP_ROWS,ze),ue.pixelStorei(z.UNPACK_SKIP_IMAGES,et);let li=A.isDataArrayTexture||A.isData3DTexture,Di=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let rt=De.get(A),$t=De.get(U),un=De.get(rt.__renderTarget),xt=De.get($t.__renderTarget);ue.bindFramebuffer(z.READ_FRAMEBUFFER,un.__webglFramebuffer),ue.bindFramebuffer(z.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let Wt=0;Wt<we;Wt++)li&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,De.get(A).__webglTexture,q,et+Wt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,De.get(U).__webglTexture,pe,Nt+Wt)),z.blitFramebuffer(Ce,ze,Ce+Ee,ze+me,Te,Ye,Te+Ee,Ye+me,z.DEPTH_BUFFER_BIT,z.NEAREST);ue.bindFramebuffer(z.READ_FRAMEBUFFER,null),ue.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||De.has(A)){let rt=De.get(A),$t=De.get(U);ue.bindFramebuffer(z.READ_FRAMEBUFFER,L),ue.bindFramebuffer(z.DRAW_FRAMEBUFFER,O);for(let un=0;un<we;un++)li?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,rt.__webglTexture,q,et+un):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,rt.__webglTexture,q),Di?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,$t.__webglTexture,pe,Nt+un):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,$t.__webglTexture,pe),q!==0?z.blitFramebuffer(Ce,ze,Ce+Ee,ze+me,Te,Ye,Te+Ee,Ye+me,z.COLOR_BUFFER_BIT,z.NEAREST):Di?z.copyTexSubImage3D(Ae,pe,Te,Ye,Nt+un,Ce,ze,Ee,me):z.copyTexSubImage2D(Ae,pe,Te,Ye,Ce,ze,Ee,me);ue.bindFramebuffer(z.READ_FRAMEBUFFER,null),ue.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Di?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(Ae,pe,Te,Ye,Nt,Ee,me,we,mt,la,vt.data):U.isCompressedArrayTexture?z.compressedTexSubImage3D(Ae,pe,Te,Ye,Nt,vt.width,vt.height,we,mt,vt.data):z.texSubImage3D(Ae,pe,Te,Ye,Nt,Ee,me,we,mt,la,vt):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,pe,Te,Ye,Ee,me,mt,la,vt.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,pe,Te,Ye,vt.width,vt.height,mt,vt.data):z.texSubImage2D(z.TEXTURE_2D,pe,Te,Ye,Ee,me,mt,la,vt);ue.pixelStorei(z.UNPACK_ROW_LENGTH,Ma),ue.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ct),ue.pixelStorei(z.UNPACK_SKIP_PIXELS,Pi),ue.pixelStorei(z.UNPACK_SKIP_ROWS,da),ue.pixelStorei(z.UNPACK_SKIP_IMAGES,vo),pe===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&z.generateMipmap(Ae),ue.unbindTexture()},this.initRenderTarget=function(A){De.get(A).__webglFramebuffer===void 0&&je.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?je.setTextureCube(A,0):A.isData3DTexture?je.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?je.setTexture2DArray(A,0):je.setTexture2D(A,0),ue.unbindTexture()},this.resetState=function(){j=0,F=0,X=null,ue.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var aS=(function(){var n="b9H79Tebbbe9ok9Geueu9Geub9Gbb9Gruuuuuuueu9Gvuuuuueu9Gduueu9Gluuuueu9Gvuuuuub9Gouuuuuub9Gluuuub9GiuuueuiE8AdilveoveovrrwrrrDDoDrbqqbelve9Weiiviebeoweuecj:Gdkr:PlCo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8F9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWV9mW4W2be8A9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWVbd8F9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWV9c9V919U9KbiE9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949wWV79P9V9UblY9TW79O9V9Wt9FW9U9J9V9KW69U9KW949c919M9MWVbv8E9TW79O9V9Wt9FW9U9J9V9KW69U9KW949c919M9MWV9c9V919U9Kbo8A9TW79O9V9Wt9FW9U9J9V9KW69U9KW949wWV79P9V9UbrE9TW79O9V9Wt9FW9U9J9V9KW69U9KW949tWG91W9U9JWbwa9TW79O9V9Wt9FW9U9J9V9KW69U9KW949tWG91W9U9JW9c9V919U9KbDL9TW79O9V9Wt9FW9U9J9V9KWS9P2tWV9p9JtbqK9TW79O9V9Wt9FW9U9J9V9KWS9P2tWV9r919HtbkL9TW79O9V9Wt9FW9U9J9V9KWS9P2tWVT949WbxY9TW79O9V9Wt9FW9U9J9V9KWS9P2tWVJ9V29VVbmE9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94J9H9J9OWbza9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94J9H9J9OW9ttV9P9WbHa9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9WbOK9TW79O9V9Wt9F79W9Ht9P9H29t9VVt9sW9T9H9WbAl79IV9RbXDwebcekdKYq:Nf8Adbk;wadhud9:8Jjjjjbc;qw9Rgr8KjjjjbcbhwdnaeTmbabcbyd;i:I:cjbaoaocb9iEgDc:GeV86bbarc;adfcbcjdz:xjjjb8AdnaiTmbarc;adfadalz:wjjjb8Akarc;abfalfcbcbcjdal9RalcFe0Ez:xjjjb8Aarc;abfarc;adfalz:wjjjb8Aar9cb83iUar9cb83i8War9cb83iyar9cb83iaar9cb83iKar9cb83izar9cb83iwar9cb83ibcj;abal9Uc;WFbGcjdalca0Ehqdnaicd6mbavcd9imbaDTmbadcefhkaqci2gxal2hmarc;alfclfhParc;qlfceVhsarc;qofclVhzcbhHincdhOcbhAdnavci6mbar9cb83i;Ooar9cb83i;Goar9cb83i;yoar9cb83i;qoadaHfgoybbhCcbhXincbhwcbhQdninaoalfhLaoybbgKaC7aQVhQawcP0meaLhoaKhCawcefgwaXfai6mbkkcbhCarc;qofhwincwhYcwh8AdnaQaC93gocFeGgEcs0mbclh8AaEci0mbcdcbaEEh8Akdnaocw4cFeGgEcs0mbclhYaEci0mbcdcbaEEhYkaYa8AfhEawydbh3cwhYcwh8Adnaocz4cFeGg5cs0mbclh8Aa5ci0mbcdcba5Eh8AkaEa3fhEdnaocFFFFb0mbclhYaocFFF8F0mbcbcdaocjjjw6EhYkawaEa8AfaYfBdbawclfhwaCcefgCcw9hmbkaLhoaKhCaXczfgXai6mbkcbhocehwazhQinawaoaQydbarc;qofaocdtfydb6EhoaQclfhQawcefgwcw9hmbkaoclthAcihOkcbhEarc;qlfcbcjdz:xjjjb8AarcbBd;ilar9cb83i;aladh8Eaqh8Fakh3inarc;qlfadaEaEcb9h9Ral2falz:wjjjb8Aaia8Faia8F6EhadnaqaiaE9RaEaqfai6EgKcsfc9WGgoaK9nmbarc;qofaKfcbaoaK9Rz:xjjjb8AkadaEal2fhhcbhginagaAVcl4hXarc;alfagcdtfh8JaHh8Kcbh8Lina8LaHfhwdndndndndndndnagPlbedibkaKTmvahawfhoarc;qlfawfRbbhQarc;qofhwaahCinawaoRbbgYaQ9RgQcetaQcKtc8F91786bbawcefhwaoalfhoaYhQaEaCcufgC9hmbxvkkaKTmla8Kc9:Ghoa8LcitcwGh8Aarc;qlfawceVfRbbcwtarc;qlfawc9:GfRbbVhQarc;qofhwaahCinawa3aofRbbcwta8EaofRbbVgYaQ9RgQcetaQcztc8F917cFFiGa8A486bbaoalfhoawcefhwaYhQaEaCcufgC9hmbxlkkasa8Kc98GgQfhoa3aQfhYarc;qlfawc98GgQfRbbhCcwhwinaoRbbawtaCVhCaocefhoawcwfgwca9hmbxdkkaKTmdxekaKTmea8Lcith5ahaQfh8AcbhLina8ARbbhQcwhoaYhwinawRbbaotaQVhQawcefhwaocwfgoca9hmbkarc;qofaLfaQaC7aX93a5486bbaYalfhYa8Aalfh8AaQhCaLcefgLaK9hmbkka8Jydbh8AcbhLarc;qofhoincdhQcbhwinaQaoawfRbbcb9hfhQawcefgwcz9hmbkclhCcbhwinaCaoawfRbbcd0fhCawcefgwcz9hmbkcwhYcbhwinaYaoawfRbbcP0fhYawcefgwcz9hmbkaQaCaQaC6EgwaYawaY6Egwczawcz6Ea8Afh8AaoczfhoaLczfgLaK6mbka8Ja8ABdbka8Kcefh8Ka8Lcefg8Lcl9hmbkagcefggaO9hmbka8Eamfh8Ea8Faxfh8Fa3amfh3aEaxfgEai6mbkcbhocehwaPhQinawaoaQydbarc;alfaocdtfydb6EhoaQclfhQaOawcefgw9hmbkaraHcd4faAcdVaoaocdSE86bbaHclfgHal6mbkkabaefhgabcefhoalcd4g8McbaDEhkadcefh8Narc;abfceVhecbhmdndninaiam9nmearc;qofcbcjdz:xjjjb8Aagao9Rak6mdadamal2gwfhxcbhHa8Nawfhzaocbakz:xjjjbg8Fakfh3aqaiam9Ramaqfai6Egscsfgocl4cifcd4hOaoc9WGg8JThPindndndndndndndndndndnaDTmbaraHcd4fRbbgQciGPlbedlbkasTmdaxaHfhoarc;abfaHfRbbhQarc;qofhwashCinawaoRbbgYaQ9RgQcetaQcKtc8F91786bbawcefhwaoalfhoaYhQaCcufgCmbxikkasTmiaHcitcwGh8Aarc;abfaHceVfRbbcwtarc;abfaHc9:GgofRbbVhQaxaofhoarc;qofhwashCinawao8VbbgYaQ9RgQcetaQcztc8F917cFFiGa8A486bbawcefhwaoalfhoaYhQaCcufgCmbxikkaeaHc98Gg8Afhoaza8AfhYarc;abfa8AfRbbhCcwhwinaoRbbawtaCVhCaocefhoawcwfgwca9hmbkasTmdaQcl4hKaHcitcKGhEaxa8Afh8AcbhLina8ARbbhQcwhoaYhwinawRbbaotaQVhQawcefhwaocwfgoca9hmbkarc;qofaLfaQaC7aK93aE486bbaYalfhYa8Aalfh8AaQhCaLcefgLas9hmbkkaDmbcbhoxlka8JTmbcbhodninarc;qofaofgwcwf8Pibaw8Pib:e9qTmeaoczfgoa8J9pmdxbkkdnavmbcehoxikcbh8AaOhLaOhKinarc;qofa8Afgocwf8Pibhyao8Pibh8PcdhQcbhwinaQaoawfRbbcb9hfhQawcefgwcz9hmbkclhCcbhwinaCaoawfRbbcd0fhCawcefgwcz9hmbkcwhYcbhwinaYaoawfRbbcP0fhYawcefgwcz9hmbkaQaCaQaC6EgoaYaoaY6Egoczaocz6EaKfhKaocucbaya8P:e9cb9sEgwaoaw6EaLfhLa8Aczfg8Aa8J9pmdxbkka8FaHcd4fgoaoRbbcdaHcetcoGtV86bbxikdnaLas6mbaKas6mba8FaHcd4fgoaoRbbciaHcetcoGtV86bbaga39Ras6mra3arc;qofasz:wjjjbasfh3xikaLaK9phoka8FaHcd4fgwawRbbaoaHcetcoGtV86bbkaga39RaO6mla3cbaOz:xjjjbgaaOfhKdndna8JmbaPhoxekdnagaK9RcK9pmbaPhoxekaocdtc:q:G:cjbfcj:G:cjbaDEg3ydxghcetc;:FFFeGhAcuhEcuahtcu7cFeGh8Ecbh8Karc;qofhQinarc;qofa8KfhXczh8AdndndnahPDbeeeeeeedekcucbaXcwf8PibaX8Pib:e9cb9sEh8AxekcbhoaAh8Aina8Aa8EaQaofRbb9nfh8Aaocefgocz9hmbkkcih5cbhYinczhwdndndna3aYcdtfydbgLPDbeeeeeeedekcucbaXcwf8PibaX8Pib:e9cb9sEhwxekaLcetc;:FFFeGhwcuaLtcu7cFeGhCcbhoinawaCaQaofRbb9nfhwaocefgocz9hmbkkdndnawa8A6mbaLaE9hmeawa8A9hmea3a5cdtfydbcwSmekaYh5awh8AkaYcefgYci9hmbkaaa8Kco4fgoaoRbba5a8Kci4coGtV86bbdndndna3a5cdtfydbgEPDdbbbbbbbebkdncwaE9Tg5TmbcuaEtcu7hwdndnaEceSmbcbh8LaQhXinaXhoa5hYcbhCinaoRbbg8AawcFeGgLa8AaL6EaCaEtVhCaocefhoaYcufgYmbkaKaC86bbaXa5fhXaKcefhKa8La5fg8Lcz6mbxdkkcbh8LaQhXinaXhoa5hYcbhCinaoRbbg8AawcFeGgLa8AaL6EaCcetVhCaocefhoaYcufgYmbkaKaC:T9cFe:d9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:9ca188bbaXa5fhXaKcefhKa8La5fg8Lcz6mbkkcbhoinaKaQaofRbbgC86bbaKaCawcFeG9pfhKaocefgocz9hmbxikkdnaEceSmbinaKcb86bbaKcefhKxbkkinaKcb86bbaKcefhKxbkkaKaX8Pbw83bwaKaX8Pbb83bbaKczfhKka8Kczfg8Ka8J9pgomeaQczfhQagaK9RcK9pmbkkaoTmlaKh3aKTmlkaHcefgHal9hmbkarc;abfaxascufal2falz:wjjjb8Aasamfhma3hoa3mbkcbhwxdkdnagao9RakalfgwcKcaaDEgQawaQ0EgC9pmbcbhwxdkdnawaQ9pmbaocbaCaw9Rgwz:xjjjbawfhokaoarc;adfalz:wjjjbalfhodnaDTmbaoara8Mz:wjjjba8Mfhokaoab9Rhwxekcbhwkarc;qwf8Kjjjjbawk5babaeadaialcdcbyd;i:I:cjbz:bjjjbk9reduaecd4gdaefgicaaica0Ecj;abae9Uc;WFbGcjdaeca0Egicl4cifcd4aifae2adfabaifcufai9U2fcefkmbcbabBd;i:I:cjbk;HPeLu8Jjjjjbc;ae9Rgl8Kjjjjbcbhvdnaeaici9UgocHf6mbabcbyd;m:I:cjbgrc;GeV86bbalc;abfcFecjez:xjjjb8Aal9cu83iUal9cu83i8Wal9cu83iyal9cu83iaal9cu83iKal9cu83izal9cu83iwal9cu83ibabaefc9WfhwabcefgDaofhednaiTmbcmcsarcb9kgqEhkcbhxcbhmcbhPcbhscbhzindnaeaw9nmbcbhvxikazcufhvadaPcdtfgHydbhOaHcwfydbhAaHclfydbhCcbhXdndndninalc;abfavcsGcitfgoydlhQdndndnaoydbgoaO9hmbaQaCSmekdnaoaC9hmbaQaA9hmbaXcefhXxekaoaA9hmeaQaO9hmeaXcdfhXkaXc870mdascufhvaHaXcdtgAcxGgoyd:4:G:cjbcdtfydbhQaHaoyd:0:G:cjbcdtfydbhCaHaoyd:W:G:cjbcdtfydbhOcbhodnindnalavcsGcdtfydbaQ9hmbaohXxdkcuhXavcufhvaocefgocz9hmbkkaxaQaxSgvaXce9iaXak9oVgoGfhxdndndncbcsavEaXaoEgvcs9hmbarce9imbaQaQamaQcefamSgvEgmcefSmecmcsavEhvkaDavaAc;WeGV86bbavcs9hmeaQam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaQhmxvkcPhvaDaAcPV86bbaQhmkavTmiavak9omicdhocehXazhAxlkavcufhvaXclfgXc;ab9hmbkkdnaHcecdcbaAaxSEaCaxSEcdtgvyd:W:G:cjbcdtfydbgOTaHavyd:0:G:cjbcdtfydbgCceSGaHavyd:4:G:cjbcdtfydbgQcdSGaxcb9hGaqGgLce9hmbal9cu83iUal9cu83i8Wal9cu83iyal9cu83iaal9cu83iKal9cu83izal9cu83iwal9cu83ibcbhxkcbhXascufgvhodnindnalaocsGcdtfydbaC9hmbaXhAxdkcuhAaocufhoaXcefgXcz9hmbkkcbhodnindnalavcsGcdtfydbaQ9hmbaohXxdkcuhXavcufhvaocefgocz9hmbkkaxaOaxSgKfhHdndnaAcm0mbaAcefhAxekcbcsaCaHSgvEhAaHavfhHkdndnaXcm0mbaXcefhXxekcbcsaQaHSgvEhXaHavfhHkc9:cuaKEhYcbhvaXaAcltVg8AcFeGhodndndninavc;q:G:cjbfRbbaoSmeavcefgvcz9hmbxdkkaLaOax9havcm0VVmbaDavc;WeV86bbxekaDaY86bbaea8A86bbaecefhekdnaKmbaOam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaOhmkdnaAcs9hmbaCam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaChmkdnaXcs9hmbaQam9Rgvcetavc8F917hvinaecbcjeavcje6EavcFbGV86bbaecefheavcr4gvmbkaQhmkalascdtfaOBdbascefcsGhvdndnaAPzbeeeeeeeeeeeeeebekalavcdtfaCBdbascdfcsGhvkdndnaXPzbeeeeeeeeeeeeeebekalavcdtfaQBdbavcefcsGhvkcihoalc;abfazcitfgXaOBdlaXaCBdbazcefcsGhAcdhXavhsaHhxxekcdhoalascdtfaQBdbcehXascefcsGhsazhAkalc;abfaAcitfgvaCBdlavaQBdbalc;abfazaXfcsGcitfgvaQBdlavaOBdbaDcefhDazaofcsGhzaPcifgPai6mbkkdnaeaw9nmbcbhvxekcbhvinaeavfavc;q:G:cjbfRbb86bbavcefgvcz9hmbkaeab9Ravfhvkalc;aef8KjjjjbavkZeeucbhddninadcefgdc8F0meaeceadt0mbkkadcrfcFeGcr9Uci2cdfabci9U2cHfkmbcbabBd;m:I:cjbk:zderu8Jjjjjbcz9Rhlcbhvdnaeaicvf6mbabcbRb;m:I:cjbc;qeV86bbal9cb83iwabcefhvabaefc98fhodnaiTmbcbhecbhrcbhwindnavao6mbcbskadawcdtfydbgDalcwfaraDae9Rgeaec8F91ge7ae9Rc507grcdtfgqydb9Rgec8E91c9:Gaecdt7arVheinavcbcjeaecje6EaecFbGV86bbavcefhvaecr4gembkaqaDBdbaDheawcefgwai9hmbkkdnavao9nmbcbskavcbBbbavab9RclfhvkavkBeeucbhddninadcefgdc8F0meaeceadt0mbkkabadcwfcFeGcr9U2cvfk:dvli99dui99ludnaeTmbcuadcetcuftcu7:Zhvdndncuaicuftcu7:ZgoJbbbZMgr:lJbbb9p9DTmbar:Ohwxekcjjjj94hwkcbhicbhDinalclfIdbgrJbbbbJbbjZalIdbgq:lar:lMalcwfIdbgk:lMgr:varJbbbb9BEgrNhxaqarNhralcxfIdbhqdndnakJbbbb9GTmbaxhkxekJbbjZar:l:tgkak:maxJbbbb9GEhkJbbjZax:l:tgxax:marJbbbb9GEhrkdndnaqJbbj:;aqJbbj:;9GEgxJbbjZaxJbbjZ9FEavNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohmxekcjjjj94hmkdndnakJbbj:;akJbbj:;9GEgqJbbjZaqJbbjZ9FEaoNJbbbZJbbb:;akJbbbb9GEMgq:lJbbb9p9DTmbaq:OhPxekcjjjj94hPkdndnarJbbj:;arJbbj:;9GEgqJbbjZaqJbbjZ9FEaoNJbbbZJbbb:;arJbbbb9GEMgr:lJbbb9p9DTmbar:Ohsxekcjjjj94hskdndnadcl9hmbabaDfgzas86bbazcifam86bbazcdfaw86bbazcefaP86bbxekabaifgzas87ebazcofam87ebazclfaw87ebazcdfaP87ebkaicwfhiaDclfhDalczfhlaecufgembkkk;hlld99eud99eudnaeTmbdndncuaicuftcu7:ZgvJbbbZMgo:lJbbb9p9DTmbao:Ohixekcjjjj94hikaic;8FiGhrinabcofcicdalclfIdb:lalIdb:l9EgialcwfIdb:lalaicdtfIdb:l9EEgialcxfIdb:lalaicdtfIdb:l9EEgiarV87ebdndnJbbj:;JbbjZalaicdtfIdbJbbbb9DEgoalaicd7cdtfIdbJ;Zl:1ZNNgwJbbj:;awJbbj:;9GEgDJbbjZaDJbbjZ9FEavNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohqxekcjjjj94hqkabcdfaq87ebdndnalaicefciGcdtfIdbJ;Zl:1ZNaoNgwJbbj:;awJbbj:;9GEgDJbbjZaDJbbjZ9FEavNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohqxekcjjjj94hqkabaq87ebdndnaoalaicufciGcdtfIdbJ;Zl:1ZNNgoJbbj:;aoJbbj:;9GEgwJbbjZawJbbjZ9FEavNJbbbZJbbb:;aoJbbbb9GEMgo:lJbbb9p9DTmbao:Ohixekcjjjj94hikabclfai87ebabcwfhbalczfhlaecufgembkkk;uvdDue998Jjjjjbcjd9Rgo8Kjjjjbdndndnadcd4grTmbc:CucbavEhwaohdarhDinadawBdbadclfhdaDcufgDmbkavcd9hmbaeTmbarcdthqcbhkalhxinaohdaxhDarhwinadadydbgmaDydbcL4cFeGc:cufgPamaP9kEBdbaDclfhDadclfhdawcufgwmbkaxaqfhxakcefgkae9hmbxdkkaeTmekarcdthxavce9hhqcbhkindndndnaqmbarTmdc:CuhwalhdarhDinawadydbcL4cFeGc:cufgmawam9kEhwadclfhdaDcufgDmbxdkkdndndndnavPleddbdkarTmlaohdalhDarhwinadcbaDydbcL4cFeGgmc:cufgPaPam0EBdbadclfhdaDclfhDawcufgwmbxikkarTmicbhdarhDindnaladfIdbgsJbbbb9Bmbaoadfas:8cL4cFeGgwc8Aawc8A0Ec:cufBdbkadclfhdaDcufgDmbxdkkarTmdkc:CuhwkcbhdarhminawhDdnavceSmbaoadfydbhDkdndnaladfIdbgscjjj;8iaDai9RcefgPcLt9R::NJbbbZJbbb:;asJbbbb9GEMgs:lJbbb9p9DTmbas:OhDxekcjjjj94hDkabadfaDcFFFiaDcFFFi9iEcFFFrGaPcKtVBdbadclfhdamcufgmmbkkabaxfhbalaxfhlakcefgkae9hmbkkaocjdf8Kjjjjbk:Olveue99iue99iudnaeTmbceaicufthvcuaitcu7:Zhocbhradcl9hhwcbhDindndnalcwfIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohixekcjjjj94hikdndnalIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkadai9Rcd9TgkaifhidndnalclfIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkadai9Rcd9ThddndnalcxfIdbgqJbbbbaqJbbbb9GEgqJbbjZaqJbbjZ9FEaoNJbbbZMgq:lJbbb9p9DTmbaq:Ohxxekcjjjj94hxkadaifhiaxce91avVhxdndnawmbabaDfgmai86bbamcifax86bbamcdfad86bbamcefak86bbxekabarfgmai87ebamcofax87ebamclfad87ebamcdfak87ebkarcwfhraDclfhDalczfhlaecufgembkkk;mqdQui998Jjjjjbc:qd9Rgv8Kjjjjbavc:Sefcbc;Kbz:xjjjb8AdnadTmbaiTmbdndnabaeSmbaehoxekavcuadcdtgradcFFFFi0Ecbyd;q:I:cjbHjjjjbbgoBd:SeavceBd:mdaoaearz:wjjjb8AkavcbBd:Oeav9cb83i:Geavc:Gefaoadaiavc:Sefz:pjjjbavyd:Gehwadci9UgDcbyd;q:I:cjbHjjjjbbheavc:Sefavyd:mdgqcdtfaeBdbavaqcefgrBd:mdaecbaDz:xjjjbhkavc:SefarcdtfcuaicdtaicFFFFi0Ecbyd;q:I:cjbHjjjjbbgxBdbavaqcdfgmBd:mdalc;ebfhPawheaxhrinaralIdbaPaeydbgscwascw6EcdtfIdbMUdbaeclfhearclfhraicufgimbkavc:SefamcdtfcuaDcdtadcFFFF970Ecbyd;q:I:cjbHjjjjbbgmBdbdnadci6mbaoheamhraDhiinaraxaeydbcdtfIdbaxaeclfydbcdtfIdbMaxaecwfydbcdtfIdbMUdbaecxfhearclfhraicufgimbkkaqcifhzalc;ebfhHavc;qbfhOavheavyd:KehAavyd:OehCcbhscbhrcbhXcehQinaehLaoarcx2fgKydbhPaKclfydbhdabaXcx2fgecwfaKcwfydbgYBdbaeclfadBdbaeaPBdbakarfce86bbaOaYBdwaOadBdlaOaPBdbamarcdtfcbBdbcih8AdnasTmbaLhiinaOa8AcdtfaiydbgeBdba8AaeaY9haeaP9haead9hGGfh8AaiclfhiascufgsmbkkaXcefhXcbhsinaCaAaKascdtfydbcdtgifydbcdtfgYheawaifgdydbgPhidnaPTmbdninaeydbarSmeaeclfheaicufgiTmdxbkkaeaYaPcdtfc98fydbBdbadadydbcufBdbkascefgsci9hmbkdndndna8ATmbcuhrJbbbbhEcbhdavyd:KehYavyd:OehKindnawaOadcdtfydbcdtgsfydbgeTmbaxasfgiIdbh3aialcuadadcs0EcdtfclfIdbaHaecwaecw6EcdtfIdbMg5Udba5a3:th5aecdthiaKaYasfydbcdtfheinamaeydbgscdtfgPa5aPIdbMg3Udba3aEaEa39DgPEhEasaraPEhraeclfheaic98fgimbkkadcefgda8A9hmbkarcu9hmekaQaD9pmeindnakaQfRbbmbaQhrxdkaDaQcefgQ9hmbxdkka8Acza8Acz6EhsaOheaLhOarcu9hmekkazTmbaqcdtavc:Seffcwfheinaeydbcbyd;u:I:cjbH:bjjjbbaec98fheazcufgzmbkkavc:qdf8Kjjjjbk:0leoucuaicdtgvaicFFFFi0Egocbyd;q:I:cjbHjjjjbbhralalyd9GgwcdtfarBdbalawcefBd9GabarBdbaocbyd;q:I:cjbHjjjjbbhralalyd9GgocdtfarBdbalaocefBd9GabarBdlcuadcdtadcFFFFi0Ecbyd;q:I:cjbHjjjjbbhralalyd9GgocdtfarBdbalaocefBd9GabarBdwabydbcbavz:xjjjb8AabydbhraehladhvinaralydbcdtfgoaoydbcefBdbalclfhlavcufgvmbkcbhvabydlglhoarhwaihDinaoavBdbaoclfhoawydbavfhvawclfhwaDcufgDmbkadci9Uhqdnadcd9nmbabydwhocbhvinaecwfydbhwaeclfydbhDalaeydbcdtfgbabydbgbcefBdbaoabcdtfavBdbalaDcdtfgDaDydbgDcefBdbaoaDcdtfavBdbalawcdtfgwawydbgwcefBdbaoawcdtfavBdbaecxfheaqavcefgv9hmbkkinalalydbarydb9RBdbarclfhralclfhlaicufgimbkkQbabaeadaic;G:G:cjbz:ojjjbkQbabaeadaic;i:H:cjbz:ojjjbk9DeeuabcFeaicdtz:xjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk:3vioud9:du8Jjjjjbc;Wa9Rgl8Kjjjjbcbhvalcxfcbc;Kbz:xjjjb8AalcuadcitgoadcFFFFe0Ecbyd;q:I:cjbHjjjjbbgrBdxalceBd2araeadaicezNjjjbalcuaoadcjjjjoGEcbyd;q:I:cjbHjjjjbbgwBdzadcdthednadTmbabhiinaiavBdbaiclfhiadavcefgv9hmbkkawaefhDalabBdwalawBdl9cbhqindnadTmbaq9cq9:hkarhvaDhiadheinaiav8Pibak1:NcFrG87ebavcwfhvaicdfhiaecufgembkkalclfaq:NceGcdtfydbhxalclfaq9ce98gq:NceGcdtfydbhmalc;Wbfcbcjaz:xjjjb8AaDhvadhidnadTmbinalc;Wbfav8VebcdtfgeaeydbcefBdbavcdfhvaicufgimbkkcbhvcbhiinalc;WbfavfgeydbhoaeaiBdbaoaifhiavclfgvcja9hmbkadhvdndnadTmbinalc;WbfaDamydbgicetf8VebcdtfgeaeydbgecefBdbaxaecdtfaiBdbamclfhmavcufgvmbkaq9cv9smdcbhvinabawydbcdtfavBdbawclfhwadavcefgv9hmbxdkkaq9cv9smekkcwhvcbhiinalcxfavfc98fydbcbyd;u:I:cjbH:bjjjbbaiceGheclhvcehiaeTmbkalc;Waf8Kjjjjbk:Awliuo99iud9:cbhv8Jjjjjbca9Rgocbyd:4:I:cjbBdKaocb8Pd:W:I:cjb83izaocbyd;e:I:cjbBdwaocb8Pd:8:I:cjb83ibaicd4hrdndnadmbJFFuFhwJFFuuhDJFFuuhqJFFuFhkJFFuuhxJFFuFhmxekarcdthPaehsincbhiinaoczfaifgzasaifIdbgwazIdbgDaDaw9EEUdbaoaifgzawazIdbgDaDaw9DEUdbaiclfgicx9hmbkasaPfhsavcefgvad9hmbkaoIdKhDaoIdwhwaoIdChqaoIdlhkaoIdzhxaoIdbhmkdnadTmbJbbbbJbFu9hJbbbbamax:tgmamJbbbb9DEgmakaq:tgkakam9DEgkawaD:tgwawak9DEgw:vawJbbbb9BEhwdnalmbarcdthoindndnaeclfIdbaq:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:S9cC:ghHdndnaeIdbax:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikaHai:S:ehHdndnaecwfIdbaD:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabaHai:T9cy:g:e83ibaeaofheabcwfhbadcufgdmbxdkkarcdthoindndnaeIdbax:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cv9:9c;j:KM;j:KM;j:Kd:dhOdndnaeclfIdbaq:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cq9:9cM;j:KM;j:KM;jl:daO:ehOdndnaecwfIdbaD:tawNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabaOai:SgH9ca:gaH9cz:g9cjjj;4s:d:eaH9cFe:d:e9cF:bj;4:pj;ar:d9c:bd9:9c:p;G:d;4j:E;ar:d9cH9:9c;d;H:W:y:m:g;d;Hb:d9cC9:9c:KM;j:KM;j:KMD:d:e83ibaeaofheabcwfhbadcufgdmbkkk9teiucbcbyd;y:I:cjbgeabcifc98GfgbBd;y:I:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;y:I:cjbgeabcrfc94GfgbBd;y:I:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd;y:I:cjbge9Rcifc98GaefgbBd;y:I:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akkk;Sddbcj:Gdk;idbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbbbbbbbbbbbbbbbbebbbdbbbbbbbebbbbbbbbbbbbbbbb4:h9w9N94:P:gW:j9O:ye9Pbbbbbb:l29hZ;69:9kZ;N;76Z;rg97Z;z;o9xZ8J;B85Z;:;u9yZ;b;k9HZ:2;Z9DZ9e:l9mZ59A8KZ:r;T3Z:A:zYZ79OHZ;j4::8::Y:D9V8:bbbb9s:49:Z8R:hBZ9M9M;M8:L;z;o8:;8:PG89q;x:J878R:hQ8::M:B;e87bbbbbbjZbbjZbbjZ:E;V;N8::Y:DsZ9i;H;68:xd;R8:;h0838:;W:NoZbbbb:WV9O8:uf888:9i;H;68:9c9G;L89;n;m9m89;D8Ko8:bbbbf:8tZ9m836ZS:2AZL;zPZZ818EZ9e:lxZ;U98F8:819E;68:FFuuFFuuFFuuFFuFFFuFFFuFbc;i:IdkCebbbebbbebbbdbbb9G:rbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,a=WebAssembly.instantiate(i(n),{}).then(function(b){t=b.instance,t.exports.__wasm_call_ctors(),t.exports.meshopt_encodeVertexVersion(1),t.exports.meshopt_encodeIndexVersion(1)});function i(b){for(var m=new Uint8Array(b.length),g=0;g<b.length;++g){var h=b.charCodeAt(g);m[g]=h>96?h-97:h>64?h-39:h+4}for(var p=0,g=0;g<b.length;++g)m[p++]=m[g]<60?e[m[g]]:(m[g]-60)*64+m[++g];return m.buffer.slice(0,p)}function r(b){if(!b)throw new Error("Assertion failed")}function s(b){return new Uint8Array(b.buffer,b.byteOffset,b.byteLength)}function o(b,m,g,h){var p=t.exports.sbrk,y=p(m.length*4),S=p(g*4),x=new Uint8Array(t.exports.memory.buffer),_=s(m);x.set(_,y),h&&h(y,y,m.length,g);var M=b(S,y,m.length,g);x=new Uint8Array(t.exports.memory.buffer);var v=new Uint32Array(g);new Uint8Array(v.buffer).set(x.subarray(S,S+g*4)),_.set(x.subarray(y,y+m.length*4)),p(y-p(0));for(var w=0;w<m.length;++w)m[w]=v[m[w]];return[v,M]}function c(b,m,g,h){var p=t.exports.sbrk,y=p(g*4),S=p(g*h),x=new Uint8Array(t.exports.memory.buffer);x.set(s(m),S),b(y,S,g,h),x=new Uint8Array(t.exports.memory.buffer);var _=new Uint32Array(g);return new Uint8Array(_.buffer).set(x.subarray(y,y+g*4)),p(y-p(0)),_}function l(b,m,g,h,p,y,S){var x=t.exports.sbrk,_=x(m),M=x(h*p),v=new Uint8Array(t.exports.memory.buffer);v.set(s(g),M);var w=b(_,m,M,h,p,y,S),I=new Uint8Array(w);return I.set(v.subarray(_,_+w)),x(_-x(0)),I}function d(b){for(var m=0,g=0;g<b.length;++g){var h=b[g];m=m<h?h:m}return m}function u(b,m){if(r(m==2||m==4),m==4)return new Uint32Array(b.buffer,b.byteOffset,b.byteLength/4);var g=new Uint16Array(b.buffer,b.byteOffset,b.byteLength/2);return new Uint32Array(g)}function f(b,m,g,h,p,y,S){var x=t.exports.sbrk,_=x(g*h),M=x(g*y),v=new Uint8Array(t.exports.memory.buffer);v.set(s(m),M),b(_,g,h,p,M,S);var w=new Uint8Array(g*h);return w.set(v.subarray(_,_+g*h)),x(_-x(0)),w}return{ready:a,supported:!0,reorderMesh:function(b,m,g){r(b instanceof Uint32Array||b instanceof Int32Array),r(!m||b.length%3==0);var h=m?g?t.exports.meshopt_optimizeVertexCacheStrip:t.exports.meshopt_optimizeVertexCache:void 0;return o(t.exports.meshopt_optimizeVertexFetchRemap,b,d(b)+1,h)},reorderPoints:function(b,m){return r(b instanceof Float32Array),r(b.length%m==0),r(m>=3),c(t.exports.meshopt_spatialSortRemap,b,b.length/m,m*4)},encodeVertexBuffer:function(b,m,g){r(g>0&&g<=256),r(g%4==0);var h=t.exports.meshopt_encodeVertexBufferBound(m,g);return l(t.exports.meshopt_encodeVertexBuffer,h,b,m,g)},encodeVertexBufferLevel:function(b,m,g,h,p){r(g>0&&g<=256),r(g%4==0),r(h>=0&&h<=3),r(p===void 0||p==0||p==1);var y=t.exports.meshopt_encodeVertexBufferBound(m,g);return l(t.exports.meshopt_encodeVertexBufferLevel,y,b,m,g,h,p===void 0?-1:p)},encodeIndexBuffer:function(b,m,g){r(g==2||g==4),r(m%3==0);var h=u(b,g),p=t.exports.meshopt_encodeIndexBufferBound(m,d(h)+1);return l(t.exports.meshopt_encodeIndexBuffer,p,h,m,4)},encodeIndexSequence:function(b,m,g){r(g==2||g==4);var h=u(b,g),p=t.exports.meshopt_encodeIndexSequenceBound(m,d(h)+1);return l(t.exports.meshopt_encodeIndexSequence,p,h,m,4)},encodeGltfBuffer:function(b,m,g,h,p){var y={ATTRIBUTES:this.encodeVertexBufferLevel,TRIANGLES:this.encodeIndexBuffer,INDICES:this.encodeIndexSequence};return r(y[h]),y[h](b,m,g,2,p===void 0?0:p)},encodeFilterOct:function(b,m,g,h){return r(g==4||g==8),r(h>=2&&h<=16),f(t.exports.meshopt_encodeFilterOct,b,m,g,h,16)},encodeFilterQuat:function(b,m,g,h){return r(g==8),r(h>=4&&h<=16),f(t.exports.meshopt_encodeFilterQuat,b,m,g,h,16)},encodeFilterExp:function(b,m,g,h,p){r(g>0&&g%4==0),r(h>=1&&h<=24);var y={Separate:0,SharedVector:1,SharedComponent:2,Clamped:3};return r(!p||p in y),f(t.exports.meshopt_encodeFilterExp,b,m,g,h,g,p?y[p]:1)},encodeFilterColor:function(b,m,g,h){return r(g==4||g==8),r(h>=2&&h<=16),f(t.exports.meshopt_encodeFilterColor,b,m,g,h,16)}}})();var wi=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),a=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(n),r,s=WebAssembly.instantiate(i,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var y=new Uint8Array(p.length),S=0;S<p.length;++S){var x=p.charCodeAt(S);y[S]=x>96?x-97:x>64?x-39:x+4}for(var _=0,S=0;S<p.length;++S)y[_++]=y[S]<60?a[y[S]]:(y[S]-60)*64+y[++S];return y.buffer.slice(0,_)}function c(p,y,S,x,_,M,v){var w=p.exports.sbrk,I=x+3&-4,T=w(I*_),N=w(M.length),D=new Uint8Array(p.exports.memory.buffer);D.set(M,N);var C=y(T,x,_,N,M.length);if(C==0&&v&&v(T,I,_),S.set(D.subarray(T,T+x*_)),w(T-w(0)),C!=0)throw new Error("Malformed buffer data: "+C)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},d={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function b(p){var y={object:new Worker(p),pending:0,requests:{}};return y.object.onmessage=function(S){var x=S.data;y.pending-=x.count,y.requests[x.id][x.action](x.value),delete y.requests[x.id]},y}function m(p){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+h.name+";"+c.toString()+h.toString(),S=new Blob([y],{type:"text/javascript"}),x=URL.createObjectURL(S),_=u.length;_<p;++_)u[_]=b(x);for(var _=p;_<u.length;++_)u[_].object.postMessage({});u.length=p,URL.revokeObjectURL(x)}function g(p,y,S,x,_){for(var M=u[0],v=1;v<u.length;++v)u[v].pending<M.pending&&(M=u[v]);return new Promise(function(w,I){var T=new Uint8Array(S),N=++f;M.pending+=p,M.requests[N]={resolve:w,reject:I},M.object.postMessage({id:N,count:p,size:y,source:T,mode:x,filter:_},[T.buffer])})}function h(p){var y=p.data;self.ready.then(function(S){if(!y.id)return self.close();try{var x=new Uint8Array(y.count*y.size);c(S,S.exports[y.mode],x,y.count,y.size,y.source,S.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:x},[x.buffer])}catch(_){self.postMessage({id:y.id,count:y.count,action:"reject",value:_})}})}return{ready:s,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,y,S,x,_){c(r,r.exports.meshopt_decodeVertexBuffer,p,y,S,x,r.exports[l[_]])},decodeIndexBuffer:function(p,y,S,x){c(r,r.exports.meshopt_decodeIndexBuffer,p,y,S,x)},decodeIndexSequence:function(p,y,S,x){c(r,r.exports.meshopt_decodeIndexSequence,p,y,S,x)},decodeGltfBuffer:function(p,y,S,x,_,M){c(r,r.exports[d[_]],p,y,S,x,r.exports[l[M]])},decodeGltfBufferAsync:function(p,y,S,x,_){return u.length>0?g(p,y,S,d[x],l[_]):s.then(function(){var M=new Uint8Array(p*y);return c(r,r.exports[d[x]],M,p,y,S,r.exports[l[_]]),M})}}})();var rS=(function(){var n="b9H79Tebbbe;veC9Geueu9Geub9Gbb9Gsuuuuuuuuuuuu99uueu9Gvuuuuub9Gruuuuuuub9Gouuuuuue999Gvuuuuueu9Gzuuuuuuuuuuu99uuuub9Gquuuuuuu99uueu9GPuuuuuuuuuuu99uueu9Gquuuuuuuu99ueu9Gruuuuuu99eu9Gwuuuuuu99ueu9Giuuue999GDuuuuuuuuueu9Gkuuuuuuuu99uub9Gluuuueu9Gluuuub9Giuuueui3EdilvorlwDiqkrxmPszdHObAAbeAlve9Weiiviebeoweuecj:Gdkr:Sdmo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbz9TW79O9V9Wt9F79P9T9W29P9M95bw8E9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9OcttV9P9I91tW7bD8A9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9O9v9W9K9HtWbqQ9TW79O9V9Wt9F79P9T9W29P9M959t29V9W9W95bkX9TW79O9V9Wt9F79P9T9W29P9M959qV919UWbmQ9TW79O9V9Wt9F79P9T9W29P9M959q9V9P9Ut7bPX9TW79O9V9Wt9F79P9T9W29P9M959t9J9H2WbsP9TW79O9V9Wt9FVW9TW79Obza9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9WbA59TW79O9V9Wt9F9NW9UWV9HtW9q9V79Pt9P9V9U9sW9T9H9WbCl79IV9RbXDwebcekdKYq:p:1dElbzOk:Q:tekYue99iuQ99eui99Due99xue9:w998Jjjjjbcj;sb9Rgs8Kjjjjbcbhzasc:Cefcbc;Kbz:xjjjb8AdnabaeSmbabaeadcdtz:wjjjb8AkdnamcdGTmbalcrfci4cbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egecdtfaHBdbasaecefBd;8ecbhlcbhednadTmbabheadhOinaHaeydbci4fcb86bbaeclfheaOcufgOmbkcbhlabheadhOinaHaeydbgAci4fgCaCRbbgCceaAcrGgAtV86bbaCcu7aA4ceGalfhlaeclfheaOcufgOmbkcualcdtalcFFFFi0Ehekaecbyd;y:L:cjbHjjjjbbhzasc:Cefasyd;8egecdtfazBdbasaecefBd;8ealcd4alfhOcehHinaHgecethHaeaO6mbkcbhXcuaecdtgOaecFFFFi0Ecbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8eaHcFeaOz:xjjjbhQdnadTmbaecufhLcbhKindndnaQabaKcdtfgYydbgAc:v;t;h;Ev2aLGgOcdtfgCydbgHcuSmbceheinazaHcdtfydbaASmdaOaefhHaecefheaQaHaLGgOcdtfgCydbgHcu9hmbkkazaXcdtfaABdbaCaXBdbaXhHaXcefhXkaYaHBdbaKcefgKad9hmbkkaQcbyd;C:L:cjbH:bjjjbbasasyd;8ecufBd;8ekcbh8AcualcefgecdtaecFFFFi0Ecbyd;y:L:cjbHjjjjbbhKasc:Cefasyd;8egecdtfaKBdbasaKBdNeasaecefBd;8ecuadcitadcFFFFe0Ecbyd;y:L:cjbHjjjjbbhEasc:Cefasyd;8egecdtfaEBdbasaEBd:yeasaecefBd;8eascNefabadalcbz:cjjjbcualcdtgealcFFFFi0Eg3cbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egOcdtfaHBdbasaOcefBd;8ea3cbyd;y:L:cjbHjjjjbbhXasc:Cefasyd;8egOcdtfaXBdbasaOcefBd;8eaHaXaialavazasc:Cefz:djjjbalcbyd;y:L:cjbHjjjjbbh5asc:Cefasyd;8egOcdtfa5BdbasaOcefBd;8ea3cbyd;y:L:cjbHjjjjbbhOasc:Cefasyd;8egAcdtfaOBdbasaAcefBd;8ea3cbyd;y:L:cjbHjjjjbbhAasc:Cefasyd;8egCcdtfaABdbasaCcefBd;8eaOcFeaez:xjjjbh8EaAcFeaez:xjjjbh8FdnalTmbindnaKa8AgAcefg8AcdtfydbgCaKaAcdtgefydbgOSmbaCaO9RhYaEaOcitfhaa8Faefhha8EaefhLcbhCindndnaaaCcitfydbgQaA9hmbaLaABdbahaABdbxekdnaKaQcdtggfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheinaeydbaASmdaecwfheaOcufgOmbkka8FagfgeaAaQaeydbcuSEBdbaLaQaAaLydbcuSEBdbkaCcefgCaY9hmbkka8Aal9hmbkaHhOaXhAa8EhQa8FhCcbheindndnaeaOydbgL9hmbdnaeaAydbgL9hmbaQydbhLdnaCydbgYcu9hmbaLcu9hmba5aefcb86bbxikdnaYcuSmbaLcuSmbaeaYSmbaHaYcdtfydbaHaLcdtfydb9hmba5aefcd86bbxika5aefhadnaeaYSmbaeaLSmbaace86bbxikaacv86bbxdkdnaeaXaLcdtgYfydb9hmbdnaCydbgacuSmbaeaaSmbaQydbggcuSmbaeagSmba8FaYfydbghcuSmbahaLSmba8EaYfydbgYcuSmbaYaLSmbaHaacdtfydbgLaHaYcdtfydb9hmbaLaHagcdtfydbgYSmbaYaHahcdtfydb9hmba5aefcd86bbxika5aefcv86bbxdka5aefcv86bbxeka5aefa5aLfRbb86bbkaOclfhOaAclfhAaQclfhQaCclfhCalaecefge9hmbkdnamcaGTmbcbh8Jindndna5a8Jfg8KRbbg8Lc9:fPlbeebekdndndnaHa8Jcdtfydbgea8J9hmbcbhYcbh8MaqTmednazTmbcbh8Ma8JheinaqazaecdtgefydbfRbbce4a8MVceGh8MaXaefydbgea8J9hmbxikkcbh8Ma8JheinaqaefRbbce4a8MVceGh8MaXaecdtfydbgea8J9hmbxdkka5aefRbbhexeka8JheindnaKaecdtg8AfgeclfydbgOaeydbgeSmbaOae9RhgaEaecitfhhaHa8AfhacbhLinahaLcitfydbgQhednindnaKaecdtgCfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheaaydbhAdninaHaeydbcdtfydbaASmeaecwfheaOcufgOTmdxbkkcbhexdkaXaCfydbgeaQ9hmbkcehekaYaeVhYaLcefgLag9hmbkkaXa8Afydbgea8J9hmbka8LclciaYceGEa8MEheka8Kae86bbka8Jcefg8Jal9hmbkkdnaqTmbdndnazTmbazheaHhOalhAindnaqaeydbfRbbceGTmba5aOydbfcv86bbkaeclfheaOclfhOaAcufgAmbxdkkaqheaHhOalhAindnaeRbbceGTmba5aOydbfcv86bbkaecefheaOclfhOaAcufgAmbkkaHhealhAa5hOindna5aeydbfRbbcv9hmbaOcv86bbkaeclfheaOcefhOaAcufgAmbkkamceGTmba5healhOindndnaeRbbcufPlbeebekaecv86bbkaecefheaOcufgOmbkkcbh8Ncualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbh8Kasc:Cefasyd;8egecdtfa8KBdbasaecefBd;8eascbBd:qeas9cb83i1ea8Kaialavazasc1efz:ejjjbhydndnaDmbcbh8PcbhaxekcbhaawhecbhOindnaeIdbJbbbb9ETmbasaacdtfaOBdbaacefhakaeclfheaDaOcefgO9hmbkcuaaal2gecdtaecFFFFi0Ecbyd;y:L:cjbHjjjjbbh8Pasc:Cefasyd;8egecdtfa8PBdbasaecefBd;8ealTmbdnaambcbhaxekarcd4hgdnazTmbaacdthhcbhLa8PhYinaoazaLcdtfydbag2cdtfhQasheaYhOaahAinaOaQaeydbcdtgCfIdbawaCfIdbNUdbaeclfheaOclfhOaAcufgAmbkaYahfhYaLcefgLal9hmbxdkkaacdthhcbhLa8PhYinaoaLag2cdtfhQasheaYhOaahAinaOaQaeydbcdtgCfIdbawaCfIdbNUdbaeclfheaOclfhOaAcufgAmbkaYahfhYaLcefgLal9hmbkkcualc8S2gOalc;D;O;f8U0EgCcbyd;y:L:cjbHjjjjbbheasc:Cefasyd;8egAcdtfaeBdbasaAcefBd;8eaecbaOz:xjjjbhIcbh8RcbhgdnaaTmbcbh8NaCcbyd;y:L:cjbHjjjjbbhgasc:Cefasyd;8egecdtfagBdbasaecefBd;8eagcbaOz:xjjjb8Acuaaal2gecltgOaecFFFFb0Ecbyd;y:L:cjbHjjjjbbh8Rasc:Cefasyd;8egecdtfa8RBdbasaecefBd;8ea8RcbaOz:xjjjb8AamcjjjjdGTmbcualcltgealcFFFFb0Ecbyd;y:L:cjbHjjjjbbh8Nasc:Cefasyd;8egOcdtfa8NBdbasaOcefBd;8ea8Ncbaez:xjjjb8AkdnadTmbcbhQabhOina8KaOclfydbgLcx2fgeIdba8KaOydbgYcx2fgAIdbg8S:tgRa8KaOcwfydbghcx2fgCIdlaAIdlg8U:tg8VNaeIdla8U:tg8WaCIdba8S:tg8XN:tg8Ya8YNa8WaCIdwaAIdwg8Z:tg80NaeIdwa8Z:tg8Wa8VN:tg81a81Na8Wa8XNaRa80N:tg80a80NMMg8V:rhBa8Yh8Xa80h8Wa81hRdna8VJbbbb9EgATmba8YaB:vh8Xa80aB:vh8Wa81aB:vhRkaIaHaYcdtfydbgCc8S2fgeaRaB:rg8VaRNNg83aeIdbMUdbaea8Wa8Va8WNgUNg85aeIdlMUdlaea8Xa8Va8XNg86Ng87aeIdwMUdwaeaRaUNgUaeIdxMUdxaea86aRNg88aeIdzMUdzaea8Wa86Ng89aeIdCMUdCaeaRa8Va8Xa8ZNaRa8SNa8Ua8WNMM:mg8:Ng86NgRaeIdKMUdKaea8Wa86Ng8WaeId3MUd3aea8Xa86Ng8XaeIdaMUdaaea86a8:Ng86aeId8KMUd8Kaea8VaeIdyMUdyaIaHaLcdtfydbgLc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdyaIaHahcdtfydbgYc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdydna8NTmbdnaATmba8YaB:vh8Ya80aB:vh80a81aB:vh81ka8NaCcltfgeaBJbbbZNgRa80Ng8VaeIdlMUdlaeaRa8YNg8WaeIdwMUdwaeaRa81Ng8XaeIdbMUdbaeaRa8S:ma81Na8Ua80N:ta8Za8YN:tNgRaeIdxMUdxa8NaLcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxa8NaYcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxkaOcxfhOaQcifgQad6mbkkdnalTmbJq;x8J88J;n;m;m89J:v:;;w8ZamczGEamc;abGEh80cbhOaHhCazhQaIhea8KhAindnaOaCydb9hmbaOhLdnazTmbaQydbhLka80hRdnaqTmbJbbjZa80aqaLfRbbclGEhRkaecxfgLaLIdbJbbbbMUdbaeczfgLaLIdbJbbbbMUdbaecCfgLaLIdbJbbbbMUdbaeaRaecyfgLIdbg8YNgRaeIdbMUdbaeclfgYaRaYIdbMUdbaecwfgYaRaYIdbMUdbaecKfgYaYIdbaAIdbg8WaRN:tUdbaAcwfIdbh8Vaec3fgYaYIdbaRaAclfIdbg8XN:tUdbaecafgYaYIdbaRa8VN:tUdbaec8KfgYIdbh81aLa8YaRMUdbaYa81aRa8Va8VNa8Wa8WNa8Xa8XNMMNMUdbkaCclfhCaQclfhQaec8SfheaAcxfhAalaOcefgO9hmbkkdnadTmbcbh8AabhLinaba8AcdtfhYcbheindna5aLaefydbgCfRbbgOTmba5aYaec:G:G:cjbfydbcdtfydbgQfRbbcFeGgATmbdnaOclSghmbaOci6mbaAclSmbaAcd0mekdnaOcd0mba8EaCcdtfydbaQ9hmekdnaAcd0mba8FaQcdtfydbaC9hmekdndnahmbaAcl9hmekaOciSmeaAciSmekJbbbZJbbbZJbbacaAcdSEaOcdSEhUdna8KaYaec:K:G:cjbfydbcdtfydbcx2fgOIdwa8KaCcx2fgAIdwg86:tg8Sa8KaQcx2fghIdwa86:tg8Xa8XNahIdbaAIdbg8U:tg80a80NahIdlaAIdlg8Z:tg8Va8VNMMg81Na8Xa8Sa8XNaOIdba8U:tg83a80Na8VaOIdla8Z:tg85NMMg8WN:tg8Ya8YNa83a81Na80a8WN:tgRaRNa85a81Na8Va8WN:tg8Wa8WNMMgBJbbbb9ETmba8YaB:rgB:vh8Ya8WaB:vh8WaRaB:vhRkaUa81:rNgBa8Ya86NaRa8UNa8Za8WNMM:mg81Ng87a81Nh88a80a85Na8Va83N:tg81a81Na8Va8SNa8Xa85N:tg8Va8VNa8Xa83Na80a8SN:tg8Xa8XNMMg83:rh80a8Ya87Nh85a8Wa87Nh89aRa87Nh87a8WaBa8YNg8SNh8:a8SaRNhZaRaBa8WNgnNhca8Ya8SNh8Ya8WanNh8WaRaBaRNNh8Sdna83Jbbbb9ETmba81a80:vh81a8Xa80:vh8Xa8Va80:vh8VkaIaHaCcdtfydbc8S2fgOaOIdba8Sa8VaUa80:rNgRa8VNNMg80MUdbaOa8Wa8XaRa8XNg8SNMg83aOIdlMUdlaOa8Ya81aRa81Ng8WNMg8YaOIdwMUdwaOaca8Va8SNMg8SaOIdxMUdxaOaZa8Wa8VNMgUaOIdzMUdzaOa8:a8Xa8WNMg8WaOIdCMUdCaOa87a8VaRa81a86Na8Va8UNa8Za8XNMMg86:mNgRNMg8VaOIdKMUdKaOa89a8XaRNMg8XaOId3MUd3aOa85a81aRNMg81aOIdaMUdaaOa88a86aRN:tgRaOId8KMUd8KaOaBaOIdyMUdyaIaHaQcdtfydbc8S2fgOa80aOIdbMUdbaOa83aOIdlMUdlaOa8YaOIdwMUdwaOa8SaOIdxMUdxaOaUaOIdzMUdzaOa8WaOIdCMUdCaOa8VaOIdKMUdKaOa8XaOId3MUd3aOa81aOIdaMUdaaOaRaOId8KMUd8KaOaBaOIdyMUdykaeclfgecx9hmbkaLcxfhLa8Acifg8Aad6mbkkdnamcjeGTmbalTmbcbh9cindnaKa9cgecdtgOfydbghaKaecefg9ccdtfydbg8M9pmba8Kaecx2fhDaIaHaOfydbgCc8S2fh8AindnaHaEahcitfgeydbgLcdtfydbg8JaC0mbaeydlh8LcuhAaLheindnaKaecdtgYfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheindnaHaeydbcdtfydbaC9hmbaAcu9hhQaLhAaQmbaeclfydbhAkaecwfheaOcufgOmbkkaXaYfydbgeaL9hmbkaAaLSmbaAcuSmba8KaLcx2fgeIdbaDIdbg81:tgRa8Ka8Lcx2fgOIdlaDIdlg80:tg8XNaeIdla80:tg8VaOIdba81:tg8YN:tg86a8KaAcx2fgAIdba81:tg8Za8VNaAIdla80:tg83aRN:tg8SNa8VaOIdwaDIdwgB:tg8UNaeIdwaB:tg8Wa8XN:tg85a83a8WNaAIdwaB:tg87a8VN:tgUNa8Wa8YNaRa8UN:tg88a87aRNa8Za8WN:tg89NMMa86a86Na85a85Na88a88NMM:rJ:A:z9z:;Na8Sa8SNaUaUNa89a89NMM:rN9Gmbdna8Ua8Wa8WNaRaRNa8Va8VNMMg8SNa8Wa8Ua8WNa8YaRNa8Va8XNMMg86N:tg8Ua8UNa8Ya8SNaRa86N:tg8Ya8YNa8Xa8SNa8Va86N:tg86a86NMMg8XJbbbb9ETmba8Ua8X:rg8X:vh8Ua86a8X:vh86a8Ya8X:vh8Yka8S:rg8Xa8UaBNa8Ya81Na80a86NMM:mgUNg85aUNhUa8Ua85Nh88a86a85Nh89a8Ya85Nh8:a86a8Xa8UNg85NhZa85a8YNhna8Ya8Xa86NgcNhJa8Ua85Nh8Ua86acNh86a8Ya8Xa8YNNh85dna87a8SNa8Wa87a8WNa8ZaRNa8Va83NMMg8YN:tg8Wa8WNa8Za8SNaRa8YN:tgRaRNa83a8SNa8Va8YN:tg8Va8VNMMg8YJbbbb9ETmba8Wa8Y:rg8Y:vh8Wa8Va8Y:vh8VaRa8Y:vhRka8Aa8AIdba85aRa8XaRNNMg8SMUdba8Aa86a8Va8Xa8VNg8ZNMg86a8AIdlMUdla8Aa8Ua8Wa8Xa8WNg8YNMg8Ua8AIdwMUdwa8AaJaRa8ZNMg8Za8AIdxMUdxa8Aana8YaRNMg83a8AIdzMUdza8AaZa8Va8YNMg85a8AIdCMUdCa8Aa8:aRa8Xa8WaBNaRa81Na80a8VNMMg81:mNg8YNMgRa8AIdKMUdKa8Aa89a8Va8YNMg8Va8AId3MUd3a8Aa88a8Wa8YNMg8Wa8AIdaMUdaa8AaUa81a8YN:tg8Ya8AId8KMUd8Ka8Aa8Xa8XMg8Xa8AIdyMUdyaIa8Jc8S2fgea8SaeIdbMUdbaea86aeIdlMUdlaea8UaeIdwMUdwaea8ZaeIdxMUdxaea83aeIdzMUdzaea85aeIdCMUdCaeaRaeIdKMUdKaea8VaeId3MUd3aea8WaeIdaMUdaaea8YaeId8KMUd8Kaea8XaeIdyMUdykahcefgha8M9hmbkka9cal9hmbkkdnadTmbaaTmbcbhYinJbbbbh80a8KabaYcdtfgeclfydbgLcx2fgOIdwa8Kaeydbghcx2fgAIdwg8Z:tg8Va8VNaOIdbaAIdbg83:tg8Wa8WNaOIdlaAIdlg85:tg8Xa8XNMMg8Sa8Kaecwfydbg8Acx2fgeIdwa8Z:tg8YNa8Va8YNa8WaeIdba83:tg81Na8XaeIdla85:tgBNMMgRa8VN:tJbbbbJbbjZa8Sa8Ya8YNa81a81NaBaBNMMg8UNaRaRN:tg86:va86Jbbbb9BEg86Nh88a8Ua8VNaRa8YN:ta86Nh89a8SaBNaRa8XN:ta86Nh8:a8Ua8XNaRaBN:ta86NhZa8Sa81NaRa8WN:ta86Nhna8Ua8WNaRa81N:ta86Nhca8WaBNa8Xa81N:tgRaRNa8Xa8YNa8VaBN:tgRaRNa8Va81Na8Wa8YN:tgRaRNMM:rJbbbZNhRa8Pahaa2g8JcdtfhOa8Pa8Aaa2g8McdtfhAa8PaLaa2gDcdtfhCa8Z:mhJa85:mh9ea83:mhTascjdfheaahQJbbbbhBJbbbbh86Jbbbbh8SJbbbbh8UJbbbbh8ZJbbbbh83Jbbbbh85Jbbbbh87JbbbbhUinaecwfaRa89aCIdbaOIdbg8Y:tg8XNa88aAIdba8Y:tg81NMg8VNUdbaeclfaRaZa8XNa8:a81NMg8WNUdbaeaRaca8XNana81NMg8XNUdbaecxfaRaJa8VNa9ea8WNa8YaTa8XNMMMg8YNUdbaRa8Va8WNNa8ZMh8ZaRa8Va8XNNa8UMh8UaRa8Wa8XNNa8SMh8SaRa8Ya8YNNaUMhUaRa8Va8YNNa87Mh87aRa8Wa8YNNa85Mh85aRa8Xa8YNNa83Mh83aRa8Va8VNNa86Mh86aRa8Wa8WNNaBMhBaRa8Xa8XNNa80Mh80aOclfhOaCclfhCaAclfhAaeczfheaQcufgQmbkagahc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyagaLc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Ac8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdya8Ra8JcltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8RaDcltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8Ra8McltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbkaYcifgYad6mbkkcbhAdndnamcwGgSmbJbbbbh86cbh9hcbh9icbh6xekcbh9ha3cbyd;y:L:cjbHjjjjbbh6asc:Cefasyd;8egecdtfa6BdbasaecefBd;8ecua6alabadaHz:fjjjbgCcltaCcjjjjiGEcbyd;y:L:cjbHjjjjbbh9iasc:Cefasyd;8egecdtfa9iBdbasaecefBd;8ea9iaCa6a8Kalz:gjjjbJFFuuh86aCTmba9iheaChOinaeIdbgRa86a86aR9EEh86aeclfheaOcufgOmbkaCh9hkdnalTmbaKclfheaKydbhCa5hOalhQcbhAincbaeydbgLaC9RaORbbcpeGEaAfhAaOcefhOaeclfheaLhCaQcufgQmbkaAce4hAkcuadaA9Rcifg9kcx2a9kc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbh0asc:Cefasyd;8egecdtfa0BdbasaecefBd;8ecua9kcdta9kcFFFFi0Ecbyd;y:L:cjbHjjjjbbh9masc:Cefasyd;8egecdtfa9mBdbasaecefBd;8ea3cbyd;y:L:cjbHjjjjbbh9nasc:Cefasyd;8egecdtfa9nBdbasaecefBd;8ealcbyd;y:L:cjbHjjjjbbh9oasc:Cefasyd;8egecdtfa9oBdbasaecefBd;8eaxaxNayJbbjZamclGEg9pa9pN:vh87JbbbbhUdnadak9nmbdna9kci6mbamcjdGh9qaaclth9ra0cwfh9sJbbbbh85JbbbbhUinascNefabadalaHz:cjjjbabh8Acbh3cbh9tinaba9tcdtfh8McbheindnaHa8AaefydbgAcdtghfydbgCaHa8Maec:W:G:cjbfydbcdtfydbgOcdtg8JfydbgQSmba5aOfRbbgYco2a5aAfRbbgLfRb;a:G:cjbg8LaLco2aYfgDRb;a:G:cjbg9cVcFeGTmbdnaQaC9nmbaDRb;W:G:cjbcFeGmekdnaLcufcFeGce0mbaYTmba8EahfydbaO9hmekdnaLTmbaYcufcFeGce0mba8Fa8JfydbaA9hmeka0a3cx2fgCaOaAa9ccFeGgQEBdlaCaAaOaQEBdbaCaQa8LGcb9hBdwa3cefh3kaeclfgecx9hmbkdna9tcifg9tad9pmba8Acxfh8Aa3cifa9k9nmekka3TmdcbhDinaIaHa0aDcx2fghydbgLcdtgCfydbg8Jc8S2fgeIdwa8KahydlgYcx2fgOIdwg8WNaeIdzaOIdbg8XNaeIdaMgRaRMMa8WNaeIdlaOIdlg8YNaeIdCa8WNaeId3MgRaRMMa8YNaeIdba8XNaeIdxa8YNaeIdKMgRaRMMa8XNaeId8KMMM:lhRJbbbbJbbjZaeIdyg8V:va8VJbbbb9BEh8Vdndnahydwg8MmbJFFuuhBxekJbbbbJbbjZaIaHaYcdtfydbc8S2fgeIdyg81:va81Jbbbb9BEaeIdwa8KaLcx2fgOIdwg81NaeIdzaOIdbg80NaeIdaMgBaBMMa81NaeIdlaOIdlgBNaeIdCa81NaeId3Mg81a81MMaBNaeIdba80NaeIdxaBNaeIdKMg81a81MMa80NaeId8KMMM:lNhBka8VaRNh80dnaaTmbagaLc8S2fgAIdwa8WNaAIdza8XNaAIdaMgRaRMMa8WNaAIdla8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaYaa2gQcdtfhOa8RaLaa2g8AcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEh8Sdndna8MmbJbbbbhRxekagaYc8S2fgAIdwa8KaLcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8AcdtfhOa8RaQcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEhRka80a8SMh80aBaRMhBdndndna5aLfRbbc9:fPibeedkdna8Fa8Ea8EaCfydbaYSEaXaCfydbgQcdtfydbgCcu9hmbaXaYcdtfydbhCkagaQc8S2fgAIdwa8KaCcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaCaa2g8AcdtfhOa8RaQaa2g8JcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEh8Sdndna8MmbJbbbbhRxekagaCc8S2fgAIdwa8KaQcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8JcdtfhOa8Ra8AcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEhRka80a8SMh80aBaRMhBxdkaXaCfydbgCaLSmbaHaYcdtfydbh8Aindndna8EaCcdtgQfydbgecuSmbaHaecdtfydba8ASmekdna8FaQfydbgecuSmbaHaecdtfydba8ASmekaYhekagaCc8S2fgAIdwa8Kaecx2fgOIdwg8WNaAIdzaOIdbg8XNaAIdaMgRaRMMa8WNaAIdlaOIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Paeaa2cdtfhOa8RaCaa2cltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbka80aR:lgRa81aRa819DEaRa9qEMh80aXaQfydbgCaL9hmbkkdna5aYfRbbgeciSmbaecl9hmeka8MTmbaXaYcdtfydbgCaYSmbindndna8EaCcdtgQfydbgecuSmbaHaecdtfydba8JSmekdna8FaQfydbgecuSmbaHaecdtfydba8JSmekaLhekagaCc8S2fgAIdwa8Kaecx2fgOIdwg8WNaAIdzaOIdbg8XNaAIdaMgRaRMMa8WNaAIdlaOIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Paeaa2cdtfhOa8RaCaa2cltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaBaR:lgRa81aRa819DEaRa9qEMhBaXaQfydbgCaY9hmbkkahaBa80aBa809DgeEUdwahaLaYaea8Mcb9hGgeEBdlahaYaLaeEBdbaDcefgDa39hmbkascjdfcbcj;qbz:xjjjb8Aa9shea3hOinascjdfaeydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbcefBdbaecxfheaOcufgOmbkcbhecbhOinascjdfaefgAydbhCaAaOBdbaCaOfhOaeclfgecj;qb9hmbkcbhea9shOinascjdfaOydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbgAcefBdba9maAcdtfaeBdbaOcxfhOa3aecefge9hmbkadak9RgAci9Uh9udnalTmbcbhea9nhOinaOaeBdbaOclfhOalaecefge9hmbkkcbh9va9ocbalz:xjjjbh9caAcO9Uh9wa9uce4h9tcbh8Lcbh8Mdnina0a9ma8Mcdtfydbcx2fg8JIdwgRa879Emea8La9u9pmeJFFuuh8Vdna9ta39pmba0a9ma9tcdtfydbcx2fIdwJbb;aZNh8VkdnaRa8V9ETmbaRaU9ETmba8La9w0mdkdna9caHa8JydlgDcdtg9xfg8AydbgAfg9yRbba9caHa8Jydbghcdtg9zfydbgefg9ARbbVmba5ahfRbbh9BdndnaKaecdtfgOclfydbgCaOydbgOSmbaCaO9RhCa8KaAcx2fhLa8Kaecx2fhYaEaOcitfheindna9naeydbcdtfydbgOaASmba9naeclfydbcdtfydbgQaASmbaOaQSmba8KaQcx2fgQIdba8KaOcx2fgOIdbg8W:tgRaYIdlaOIdlg8X:tg80NaQIdla8X:tg8VaYIdba8W:tgBN:tg8YaRaLIdla8X:tg8SNa8VaLIdba8W:tg8UN:tg8XNa8VaYIdwaOIdwg81:tg8ZNaQIdwa81:tg8Wa80N:tg80a8VaLIdwa81:tg83Na8Wa8SN:tg8VNa8WaBNaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmikaecwfheaCcufgCmbkkdndna9Bc99fcFeGce0mba9na9zfaDBdbaXa9zfydbgeahSmeina8AydbhAdndna8EaecdtgOfydbgecuSmbaHaecdtfydbaASmekdna8FaOfydbgecuSmbaHaecdtfydbaASmekaDheka9naOfaeBdbaXaOfydbgeah9hmbxdkkdndna9BcFeGcdSmbaDhexekdna8Fa8Ea8Ea9zfydbaDSEaXa9zfydbghcdtfydbgecu9hmbaXa9xfydbheka9na9zfaDBdbka9nahcdtfaeBdbka9Ace86bba9yce86bba8JIdwgRaUaUaR9DEhUa9vcefh9vcecda9BcFeGceSEa8Lfh8Lxeka9tcefh9tka8Mcefg8Ma39hmbkka9vTmddnalTmbcbhLcbhhindna9nahcdtgefydbgAahSmbaHaAcdtfydbh8AdnahaHaefydb9hg8JmbaIa8Ac8S2fgeaIahc8S2fgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxaeaOIdzaeIdzMUdzaeaOIdCaeIdCMUdCaeaOIdKaeIdKMUdKaeaOId3aeId3MUd3aeaOIdaaeIdaMUdaaeaOId8KaeId8KMUd8KaeaOIdyaeIdyMUdya8NTmba8Na8Acltfgea8NahcltfgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxkaaTmbagaAc8S2fgeagahc8S2g8MfgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxaeaOIdzaeIdzMUdzaeaOIdCaeIdCMUdCaeaOIdKaeIdKMUdKaeaOId3aeId3MUd3aeaOIdaaeIdaMUdaaeaOId8KaeId8KMUd8KaeaOIdyaeIdyMUdya9raA2hYa8RhOaahCinaOaYfgeaOaLfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8JmbJbbbbJbbjZaIa8MfgeIdygR:vaRJbbbb9BEaeIdwa8Ka8Acx2fgOIdwgRNaeIdzaOIdbg8VNaeIdaMg8Wa8WMMaRNaeIdlaOIdlg8WNaeIdCaRNaeId3MgRaRMMa8WNaeIdba8VNaeIdxa8WNaeIdKMgRaRMMa8VNaeId8KMMM:lNgRa85a85aR9DEh85kaLa9rfhLahcefghal9hmbkcbhOa8EheindnaeydbgAcuSmbdnaOa9naAcdtgCfydbgA9hmbcuhAa8EaCfydbgCcuSmba9naCcdtfydbhAkaeaABdbkaeclfhealaOcefgO9hmbkcbhOa8FheindnaeydbgAcuSmbdnaOa9naAcdtgCfydbgA9hmbcuhAa8FaCfydbgCcuSmba9naCcdtfydbhAkaeaABdbkaeclfhealaOcefgO9hmbkka85aUaaEh85cbhOabhecbhAindnaHa9naeydbcdtfydbgLcdtfydbgCaHa9naeclfydbcdtfydbgYcdtfydbgQSmbaCaHa9naecwfydbcdtfydbg8AcdtfydbghSmbaQahSmbabaOcdtfgCaLBdbaCcwfa8ABdbaCclfaYBdbaOcifhOkaecxfheaAcifgAad6mbkdndnaSmbaOhdxekdnaOak0mbaOhdxekdna86a859FmbaOhdxekJFFuuh86cbhdabhecbhAindna9ia6aeydbgCcdtfydbcdtfIdbgRa859ETmbaeclf8Pdbh9CabadcdtfgQaCBdbaQclfa9C83dbaRa86a86aR9EEh86adcifhdkaecxfheaAcifgAaO6mbkkadak0mbxdkkascNefabadalaHz:cjjjbkdndnadak0mbadhYxekdnaSmbadhYxekdna86a879FmbadhYxekcehQina86Jbb;aZNgRa87aRa879DEh8WJbbbbhRdna9hTmba9ihea9hhOinaeIdbg8VaRa8Va8W9FEaRa8VaR9EEhRaeclfheaOcufgOmbkkJFFuuh86cbhYabhecbhOindna9ia6aeydbgAcdtfydbcdtfIdbg8Va8W9ETmbaeclf8Pdbh9CabaYcdtfgCaABdbaCclfa9C83dba8Va86a86a8V9EEh86aYcifhYkaecxfheaOcifgOad6mbkdnaQaYad9hVceGmbadhYxdkaRaUaUaR9DEhUaYak9nmecbhQaYhda86a879FmbkkdnamcjjjjdGTmba9ocbalz:xjjjbh8AdnaYTmbabheaYhOina8AaeydbgAfce86bba8AaHaAcdtfydbfce86bbaeclfheaOcufgOmbkkascNefabaYalaHz:cjjjbdndnalTmbcbhCindna8AaCfRbbTmbdna5aCfRbbPlbeebekdnaHaCcdtgLfydbgeaCSmba8KaCcx2fgOa8Kaecx2fgeydwBdwaOae8Pdb83dbxekaIaCc8S2fgQIdygnanJL:3;rUNgRMh87aQIdwgxaRMh8SaQIdlg9DaRMh8UaQIdbg9EaRMh81aQIdag9FaRa8KaCcx2fg8JIdwg88N:th8ZaQId3g9GaRa8JIdlg89N:th83aQIdKg9Ha8JIdbg8:aRN:th80JbbbbhZaQIdCg9IJbbbbMh85aQIdzg9JJbbbbMhBaQIdxg9KJbbbbMh86dndnaaTmbaChAinJbbbba87agaAc8S2fgOIdygR:vaRJbbbb9BEhRa8RaAaa2cltfheaOIdaa87Na8ZMh8ZaOId3a87Na83Mh83aOIdKa87Na80Mh80aOIdCa87Na85Mh85aOIdza87NaBMhBaOIdxa87Na86Mh86aOIdwa87Na8SMh8SaOIdla87Na8UMh8UaOIdba87Na81Mh81aahOina8ZaecwfIdbg8VaecxfIdbg8YNaRN:th8Za83aeclfIdbg8Wa8YNaRN:th83a85a8Wa8VNaRN:th85a81aeIdbg8Xa8XNaRN:th81a80a8Xa8YNaRN:th80aBa8Xa8VNaRN:thBa86a8Xa8WNaRN:th86a8Sa8Va8VNaRN:th8Sa8Ua8Wa8WNaRN:th8UaeczfheaOcufgOmbkaXaAcdtfydbgAaC9hmbka8NTmba8NaCcltfgeIdxhTaeIdwhcaeIdlhJaeIdbhRxekJbbbbhTJbbbbhcJbbbbhJJbbbbhRkaBa81:vg8Wa80Na8Z:ta85aBa86a81:vg8VN:tg8Za8Ua86a8VN:tg8Y:vg8Xa8Va80Na83:tg8UN:th83acaRa8WN:taJaRa8VN:tg86a8XN:tg85a8SaBa8WN:ta8Za8XN:tgB:vg8S:mh8Za86a8Y:vgc:mhJdnJbbbbaRaRa81:vg9eN:ta86acN:ta85a8SN:tg86:la87J:983:g81NgR9ETmba8Za83NaJa8UNa9ea80NaT:tMMa86:vhZka81:laR9ETmba8Y:laR9ETmbaB:laR9ETmba9e:maZNa8W:ma8ZaZNa83aB:vMgBNa8V:maJaZNa8X:maBNa8Ua8Y:vMMg85Na80:ma81:vMMMh87aKaLfgeclfydbgOaeydbge9RhhaEaecitfhLJbbbbhRdnaOaeSg8MmbJbbbbhRaLheahhAina8Kaeclfydbcx2fgOIdwa88:tg8Va8VNaOIdba8::tg8Va8VNaOIdla89:tg8Va8VNMMg8Va8Kaeydbcx2fgOIdwa88:tg8Wa8WNaOIdba8::tg8Wa8WNaOIdla89:tg8Wa8WNMMg8WaRaRa8W9DEgRaRa8V9DEhRaecwfheaAcufgAmbkaR:rgRaRNhRkaBa88:tg8Va8VNa87a8::tg8Va8VNa85a89:tg8Va8VNMMaR9EmbaQId8KhZdna8Mmbina8KaLclfydbcx2fgeIdba8KaLydbcx2fgOIdbg8W:tgRa89aOIdlg8X:tg80NaeIdla8X:tg8Va8:a8W:tg86N:tg8YaRa85a8X:tg8SNa8Va87a8W:tg8UN:tg8XNa8Va88aOIdwg81:tg8ZNaeIdwa81:tg8Wa80N:tg80a8VaBa81:tg83Na8Wa8SN:tg8VNa8Wa86NaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmdaLcwfhLahcufghmbkkJbbbbJbbjZan:vanJbbbb9BEgRaxaBNa9Ja87Na9FMg8Va8VMMaBNa9Da85Na9IaBNa9GMg8Va8VMMa85Na9Ea87Na9Ka85Na9HMg8Va8VMMa87NaZMMM:lNaRaxa88Na9Ja8:Na9FMg8Va8VMMa88Na9Da89Na9Ia88Na9GMg8Va8VMMa89Na9Ea8:Na9Ka89Na9HMg8Va8VMMa8:NaZMMM:lNJbb;aZNJ:983:g81M9Emba8JaBUdwa8Ja85Udla8Ja87UdbkaCcefgCal9hmbkdnaambcbhaxdkcbhQindna8AaQfRbbTmbaHaQcdtgefydbaQ9hmba5aQfhhaXaefh8Ja8KaQcx2fhAa8PaQaa2cdtfh8McbhEincuhCdnahRbbc99fcFeGce0mbaQhCa8JydbgeaQSmba8PaEcdtgOfhLa8MaOfIdbhRaQhCinaChOcuhCdnaLaeaa2cdtfIdbaR9CmbaOcuSmbaOhCagaec8S2fIdyagaOc8S2fIdy9ETmbaehCkaXaecdtfydbgeaQ9hmbkka8PaEcdtfhLa8RaEcltfhKaQheinaLaeaa2cdtfJbbbbJbbjZagaeaCaCcuSEgOc8S2fIdygR:vaRJbbbb9BEaKaOaa2cltfgOIdwaAIdwNaOIdbaAIdbNaOIdlaAIdlNMMaOIdxMNUdbaXaecdtfydbgeaQ9hmbkaEcefgEaa9hmbkkaQcefgQal9hmbxdkkaambcbhakaiavaoarawaaala8Ka8Pazasayasc1efa5a8Aaqz:hjjjbkdnamcjjjjlGTmbazmbaYTmbabhecbhLina5aeydbgAfRbbc3thQaecwfgXydbhHcjjjj94hCdna8EaAcdtgEfydbaeclfgKydbgOSmbcjjjj94cba8FaOcdtfydbaASEhCkaeaQaCVaAVBdba5aOfRbbc3thacjjjj94hCcjjjj94hQdna8EaOcdtfydbaHSmbcjjjj94cba8FaHcdtfydbaOSEhQkaKaaaQVaOVBdba5aHfRbbc3thOdna8EaHcdtfydbaASmbcjjjj94cba8FaEfydbaHSEhCkaXaOaCVaHVBdbaecxfheaLcifgLaY6mbkkdnazTmbaYTmbaYheinabazabydbcdtfydbBdbabclfhbaecufgembkkdnaPTmbaPa9paU:rNUdbkdnasyd;8egHTmbaHcdtasc:Ceffc98fheinaeydbcbyd;C:L:cjbH:bjjjbbaec98fheaHcufgHmbkkascj;sbf8KjjjjbaYk;Yieouabydlhvabydbclfcbaicdtz:xjjjbhoadci9UhrdnadTmbdnalTmbaehwadhDinaoalawydbcdtfydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbxdkkaehwadhDinaoawydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbkkdnaiTmbcbhDaohwinawydbhqawaDBdbawclfhwaqaDfhDaicufgimbkkdnadci6mbinaecwfydbhwaeclfydbhDaeydbhidnalTmbalawcdtfydbhwalaDcdtfydbhDalaicdtfydbhikavaoaicdtfgqydbcitfaDBdbavaqydbcitfawBdlaqaqydbcefBdbavaoaDcdtfgqydbcitfawBdbavaqydbcitfaiBdlaqaqydbcefBdbavaoawcdtfgwydbcitfaiBdbavawydbcitfaDBdlawawydbcefBdbaecxfhearcufgrmbkkabydbcbBdbk:todDue99aicd4aifhrcehwinawgDcethwaDar6mbkcuaDcdtgraDcFFFFi0Ecbyd;y:L:cjbHjjjjbbhwaoaoyd9GgqcefBd9GaoaqcdtfawBdbawcFearz:xjjjbhkdnaiTmbalcd4hlaDcufhxcbhminamhDdnavTmbavamcdtfydbhDkcbadaDal2cdtfgDydlgwawcjjjj94SEgwcH4aw7c:F:b:DD2cbaDydbgwawcjjjj94SEgwcH4aw7c;D;O:B8J27cbaDydwgDaDcjjjj94SEgDcH4aD7c:3F;N8N27axGhwamcdthPdndndnavTmbakawcdtfgrydbgDcuSmeadavaPfydbal2cdtfgsIdbhzcehqinaqhrdnadavaDcdtfydbal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmlkarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbxdkkakawcdtfgrydbgDcuSmbadamal2cdtfgsIdbhzcehqinaqhrdnadaDal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmikarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbkkaramBdbamhDkabaPfaDBdbamcefgmai9hmbkkakcbyd;C:L:cjbH:bjjjbbaoaoyd9GcufBd9GdnaeTmbaiTmbcbhDaehwinawaDBdbawclfhwaiaDcefgD9hmbkcbhDaehwindnaDabydbgrSmbawaearcdtfgrydbBdbaraDBdbkabclfhbawclfhwaiaDcefgD9hmbkkk;:odvuv998Jjjjjbca9Rgocbyd1:G:cjbBdKaocb8Pdj:G:cjb83izaocbydN:G:cjbBdwaocb8Pd:m:G:cjb83ibdnadTmbaicd4hrdnabmbdnalTmbcbhwinaealawcdtfydbar2cdtfhDcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxikkarcdthwcbhDincbhiinaoczfaifgqaeaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaeawfheaDcefgDad9hmbxdkkdnalTmbcbhwinabawcx2fgiaealawcdtfydbar2cdtfgDIdbUdbaiaDIdlUdlaiaDIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxdkkarcdthlcbhwaehDinabawcx2fgiaeawar2cdtfgqIdbUdbaiaqIdlUdlaiaqIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaDalfhDawcefgwad9hmbkkJbbbbaoIdbaoIdzgx:tgkakJbbbb9DEgkaoIdlaoIdCgm:tgPaPak9DEgkaoIdwaoIdKgP:tgsasak9DEhsdnabTmbadTmbJbbbbJbbjZas:vasJbbbb9BEhkinabakabIdbax:tNUdbabclfgoakaoIdbam:tNUdbabcwfgoakaoIdbaP:tNUdbabcxfhbadcufgdmbkkdnavTmbavaPUdwavamUdlavaxUdbkask:WlewudnaeTmbcbhvabhoinaoavBdbaoclfhoaeavcefgv9hmbkkdnaiTmbcbhrinadarcdtfhwcbhDinalawaDcdtgvyd:G:G:cjbcdtfydbcdtfydbhodnalawavfydbcdtfydbgqabaqcdtfgkydbgvSmbinakabavgqcdtfgxydbgvBdbaxhkaqav9hmbkkdnaoabaocdtfgkydbgvSmbinakabavgocdtfgxydbgvBdbaxhkaoav9hmbkkdnaqaoSmbabaqaoaqao0Ecdtfaqaoaqao6EBdbkaDcefgDci9hmbkarcifgrai6mbkkdnaembcbskcbhxindnalaxcdtgvfydbax9hmbaxhodnaxabavfgDydbgvSmbaDhqinaqabavgocdtfgkydbgvBdbakhqaoav9hmbkkaDaoBdbkaxcefgxae9hmbkcbhkabhvcbhoindndnaoalydbgq9hmbdnaoavydbgq9hmbavakBdbakcefhkxdkavabaqcdtfydbBdbxekavabaqcdtfydbBdbkalclfhlavclfhvaeaocefgo9hmbkakk;jiilud99euabcbaecltz:xjjjbhvdnalTmbadhoaihralhwinarcwfIdbhDarclfIdbhqavaoydbcltfgkarIdbakIdbMUdbakaqakIdlMUdlakaDakIdwMUdwakakIdxJbbjZMUdxaoclfhoarcxfhrawcufgwmbkkdnaeTmbavhkaehrinakcxfgoIdbhDaocbBdbakakIdbJbbbbJbbjZaD:vaDJbbbb9BEgDNUdbakclfgoaDaoIdbNUdbakcwfgoaDaoIdbNUdbakczfhkarcufgrmbkkdnalTmbinavadydbcltfgkaicwfIdbakIdw:tgDaDNaiIdbakIdb:tgDaDNaiclfIdbakIdl:tgDaDNMMgDakIdxgqaqaD9DEUdxadclfhdaicxfhialcufglmbkkdnaeTmbavcxfhkinabakIdbUdbakczfhkabclfhbaecufgembkkk:moerudnaoTmbaecd4hzdnavTmbaicd4hHavcdthOcbhAindnaPaAfRbbTmbaAhednaDTmbaDaAcdtfydbhekdnasTmbasaefRbbceGmekdnamaAfRbbcvSmbabaeaz2cdtfgiaraAcx2fgCIdbakNaxIdbMUdbaiaCIdlakNaxIdlMUdlaiaCIdwakNaxIdwMUdwkadaeaH2cdtfhXaqheawhiavhCinaXaeydbcdtgQfaiIdbalaQfIdb:vUdbaeclfheaiclfhiaCcufgCmbkkawaOfhwaAcefgAao9hmbxdkkdnasmbcbheaDhiindnaPaefRbbTmbaehCdnaDTmbaiydbhCkamaefRbbcvSmbabaCaz2cdtfgCarIdbakNaxIdbMUdbaCarclfIdbakNaxIdlMUdlaCarcwfIdbakNaxIdwMUdwkaiclfhiarcxfhraoaecefge9hmbxdkkdnaDTmbindnaPRbbTmbasaDydbgefRbbceGmbamRbbcvSmbabaeaz2cdtfgearIdbakNaxIdbMUdbaearclfIdbakNaxIdlMUdlaearcwfIdbakNaxIdwMUdwkaPcefhPaDclfhDamcefhmarcxfhraocufgombxdkkazcdthicbheindnaPaefRbbTmbasaefRbbceGmbamaefRbbcvSmbabarIdbakNaxIdbMUdbabclfarclfIdbakNaxIdlMUdbabcwfarcwfIdbakNaxIdwMUdbkarcxfhrabaifhbaoaecefge9hmbkkk8MbabaeadaialavcbcbcbcbcbaoarawaDz:bjjjbk8MbabaeadaialavaoarawaDaqakaxamaPz:bjjjbkRbababaeadaialavaoarawaDaqakaxcjjjjdVamz:bjjjbk:vgoque99due99duq998Jjjjjbc;Wb9Rgq8Kjjjjbcbhkaqcxfcbc;Kbz:xjjjb8Aaqcualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbgxBdxaqceBd2axaialavcbcbz:ejjjb8AaqcualcdtalcFFFFi0Egmcbyd;y:L:cjbHjjjjbbgiBdzaqcdBd2dndnJFF959eJbbjZawJbbjZawJbbjZ9DE:vawJ9VO:d869DEgw:lJbbb9p9DTmbaw:OhPxekcjjjj94hPkadci9Uhsarco9UhzdndnaombaPcd9imekdnalTmbaPcuf:YhwdnaoTmbcbhvaihHaxhOindndnaoavfRbbceGTmbavcjjjjlVhAxekdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHaOcxfhOalavcefgv9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkadTmbcbhkaehvcbhOinakaiavclfydbcdtfydbgHaiavcwfydbcdtfydbgA9haiavydbcdtfydbgXaH9haXaA9hGGfhkavcxfhvaOcifgOad6mbkkarci9UhQdndnaz:Z:rJbbbZMgw:lJbbb9p9DTmbaw:Ohvxekcjjjj94hvkaQ:ZhLcbhKc:bwhzdninakaQ9pmeazaP9Rcd9imeavazcufgOavaO9iEaPcefavaP9kEhYdnalTmbaYcuf:YhwdnaoTmbcbhOaihHaxhvindndnaoaOfRbbceGTmbaOcjjjjlVhAxekdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHavcxfhvalaOcefgO9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkcbhOdnadTmbaehvcbhHinaOaiavclfydbcdtfydbgAaiavcwfydbcdtfydbgX9haiavydbcdtfydbgraA9haraX9hGGfhOavcxfhvaHcifgHad6mbkkdnas:ZgCaL:taY:Ygwaz:Y:tg8ANak:ZgEaO:Zg3:tNaEaL:tawaP:Y:tg5Na3aC:tNMg8EJbbbb9BmbaCaE:ta5a8Aa3aL:tNNNa8E:vawMhwkdndnaOaQ0mbaOhkaYhPxekaOhsaYhzkdndnaKcl0mbdnawJbbbZMgw:lJbbb9p9DTmbaw:Ohvxdkcjjjj94hvxekaPazfcd9ThvkaKcefgKcs9hmbkkdndndnakmbJbbjZhwcbhOcdhvaDmexdkalcd4alfhHcehOinaOgvcethOavaH6mbkaqcuavcdtavcFFFFi0Ecbyd;y:L:cjbHjjjjbbgYBdCaqciBd2aqamcbyd;y:L:cjbHjjjjbbgzBdKaqclBd2dnalTmbaPcuf:YhwdnaoTmbcbhOaihAaxhHindndnaoaOfRbbceGTmbaOcjjjjlVhXxekdndnaHclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqthXdndnaHcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarVhXdndnaHIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarcCtVhXkaAaXBdbaAclfhAaHcxfhHalaOcefgO9hmbxdkkaxhOaihHalhAindndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcCthXdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkarcqtaXVhXdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaHaXarVBdbaOcxfhOaHclfhHaAcufgAmbkkaqcuaYavazaialz:mjjjbgXc8S2gvaXc;D;O;f8U0Ecbyd;y:L:cjbHjjjjbbgiBd3aqcvBd2aicbavz:xjjjbhOdnadTmbcbhraehiinaxaiclfydbgocx2fgvIdbaxaiydbgPcx2fgHIdbg3:tgCaxaicwfydbgYcx2fgAIdlaHIdlg8A:tgwNavIdla8A:tgEaAIdba3:tg8EN:tgLaLNaEaAIdwaHIdwg5:tg8FNavIdwa5:tgEawN:tgwawNaEa8ENaCa8FN:tgCaCNMMg8E:rhEJbbnnJbbjZazaPcdtfydbgvazaocdtfydbgASavazaYcdtfydbgoSGgHEh8Fdna8EJbbbb9ETmbaLaE:vhLaCaE:vhCawaE:vhwkaOavc8S2fgvavIdbawa8FaE:rNgEawNNg8FMUdbavaCaEaCNgaNghavIdlMUdlavaLaEaLNg8ENggavIdwMUdwavawaaNgaavIdxMUdxava8EawNg8JavIdzMUdzavaCa8ENg8EavIdCMUdCavawaEaLa5Nawa3Na8AaCNMM:mg8ANg3NgwavIdKMUdKavaCa3NgCavId3MUd3avaLa3NgLavIdaMUdaava3a8ANg3avId8KMUd8KavaEavIdyMUdydnaHmbaOaAc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdyaOaoc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdykaicxfhiarcifgrad6mbkkcbhAaqcuaXcdtgvaXcFFFFi0Egicbyd;y:L:cjbHjjjjbbgHBdaaqcoBd2aqaicbyd;y:L:cjbHjjjjbbgiBd8KaqcrBd2aHcFeavz:xjjjbhPdnalTmbazhHinJbbbbJbbjZaOaHydbgrc8S2fgvIdygw:vawJbbbb9BEavIdwaxcwfIdbgwNavIdzaxIdbgCNavIdaMgLaLMMawNavIdlaxclfIdbgLNavIdCawNavId3MgwawMMaLNavIdbaCNavIdxaLNavIdKMgwawMMaCNavId8KMMM:lNhwdndnaParcdtgvfgrydbcuSmbaiavfIdbaw9ETmekaraABdbaiavfawUdbkaHclfhHaxcxfhxalaAcefgA9hmbkkdndnaXmbJbbbbhwxekJbbbbhwinaiIdbgCawawaC9DEhwaiclfhiaXcufgXmbkaw:rhwkakcd4akfhOcehiinaigvcethiavaO6mbkcbhOaqcuavcdtgiavcFFFFi0Ecbyd;y:L:cjbHjjjjbbgHBdyaHcFeaiz:xjjjbhXdnadTmbavcufhrcbhkcbhxindnazaeaxcdtfgvydbcdtfydbgiazavclfydbcdtfydbgOSmbaiazavcwfydbcdtfydbgvSmbaOavSmbaPavcdtfydbhAdndnaPaOcdtfydbgvaPaicdtfydbgi9pmbavaA9pmbaAhlaihoavhAxekdnaAai9pmbaAav9pmbaihlavhoxekavhlaAhoaihAkabakcx2fgvaABdbavcwfaoBdbavclfalBdbdnaXaoc:3F;N8N2alc:F:b:DD27aAc;D;O:B8J27arGgOcdtfgvydbgicuSmbcehHinaHhvdnabaicx2fgiydbaA9hmbaiydlal9hmbaiydwaoSmikavcefhHaXaOavfarGgOcdtfgvydbgicu9hmbkkavakBdbakcefhkkaxcifgxad6mbkakci2hOkcwhvaDTmekaDawUdbkavcdthvaqcxfc98fhiinaiavfydbcbyd;C:L:cjbH:bjjjbbavc98fgvmbkaqc;Wbf8KjjjjbaOk:0iewuabcFeaecdtz:xjjjbhbdnalmbcbskaecufhvdndnaiTmbcbhocbhrindndndnabaiarcdtgwfydbgDcm4aD7c:v;t;h;Ev2gecs4ae7avGgqcdtfgkydbgxcuSmbceheinaiaxcdtgxfydbaDSmdaqaefhxaecefheabaxavGgqcdtfgkydbgxcu9hmbkkakarBdbaoheaocefhoxekadaxfydbhekadawfaeBdbarcefgral9hmbxdkkcbhocbhDindnabaDcm4aD7c:v;t;h;Ev2gecs4ae7avGgqcdtfgkydbgxcuSmbaxaDSmbceheinabaqaefavGgqcdtfgkydbgxcuSmeaecefheaxaD9hmbkkdndnaxcu9hmbakaDBdbaoheaocefhoxekadaxcdtfydbhekadaDcdtfaeBdbaDcefgDal9hmbkkaok:3ldrue9:8Jjjjjbc;Wb9Rgr8Kjjjjbcbhwarcxfcbc;Kbz:xjjjb8AdnabaeSmbabaeadcdtz:wjjjb8AkarcualcdtalcFFFFi0EgDcbyd;y:L:cjbHjjjjbbgqBdxarceBd2aqcbaialavcbarcxfz:djjjbcualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbhkarcxfaryd2gxcdtfakBdbaraxcefgmBd2akaialavcbcbz:ejjjb8AarcxfamcdtfaDcbyd;y:L:cjbHjjjjbbgiBdbaraxcdfgvBd2arcxfavcdtfcuaialaeadaqz:fjjjbgecltaecjjjjiGEcbyd;y:L:cjbHjjjjbbgqBdbaqaeaiakalz:gjjjbaxcifhkdnadTmbaoaoNhocbhwabhlcbheindnaqaialydbgvcdtfydbcdtfIdbao9ETmbalclf8PdbhPabawcdtfgDavBdbaDclfaP83dbawcifhwkalcxfhlaecifgead6mbkkdnakTmbaxcdtarcxffcwfhlinalydbcbyd;C:L:cjbH:bjjjbbalc98fhlakcufgkmbkkarc;Wbf8Kjjjjbawk;lOoDud99oue99vuv998Jjjjjbc;Wb9Rgw8KjjjjbdndnarmbcbhDxekawcxfcbc;Kbz:xjjjb8Aawcuadcx2adc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbgqBdxawceBd2aqaeadaicbcbz:ejjjb8AawcuadcdtadcFFFFi0Egkcbyd;y:L:cjbHjjjjbbgxBdzawcdBd2adcd4adfhecehiinaigmcethiamae6mbkcbhPawcuamcdtgsamcFFFFi0Ecbyd;y:L:cjbHjjjjbbgzBdCawciBd2dndnar:ZgH:rJbbbZMgO:lJbbb9p9DTmbaO:Ohixekcjjjj94hikamcufhAc:bwhCcbhXadhQcbhLinaiaCcufgeaiae9iEaPcefaiaP9kEhDdndnadTmbaDcuf:YhOaqhiaxheadhKindndnaiIdbaONJbbbZMgY:lJbbb9p9DTmbaY:Oh8Axekcjjjj94h8Aka8AcCth8AdndnaiclfIdbaONJbbbZMgY:lJbbb9p9DTmbaY:OhExekcjjjj94hEkaEcqta8AVh8AdndnaicwfIdbaONJbbbZMgY:lJbbb9p9DTmbaY:OhExekcjjjj94hEkaea8AaEVBdbaicxfhiaeclfheaKcufgKmbkazcFeasz:xjjjbh3cbh5cbh8Eindna3axa8Ecdtfydbg8Acm4a8A7c:v;t;h;Ev2gics4ai7aAGgKcdtfgEydbgecuSmbaea8ASmbcehiina3aKaifaAGgKcdtfgEydbgecuSmeaicefhiaea8A9hmbkkaEa8ABdba5aecuSfh5a8Ecefg8Ead9hmbxdkkazcFeasz:xjjjb8Acbh5kdnaQ:ZgYaH:taD:YgOaC:Y:tg8FNaX:Zgaa5:Zgh:tNaaaH:taOaP:Y:tggNahaY:tNMg8JJbbbb9BmbaYaa:taga8FahaH:tNNNa8J:vaOMhOkaPaDa5ar0geEhPaXa5aeEhXdna5arSmbaDaCaeEgCaP9Rcd9imbdndnaLcl0mbdnaOJbbbZMgO:lJbbb9p9DTmbaO:Ohixdkcjjjj94hixekaPaCfcd9Thika5aQaeEhQaLcefgLcs9hmekkdndnaXmbcihicbhDxekawakcbyd;y:L:cjbHjjjjbbg8ABdKawclBd2aPcuf:YhYdnadTmbaqhiaxheadhKindndnaiIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:OhExekcjjjj94hEkaEcCthEdndnaiclfIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:Oh3xekcjjjj94h3ka3cqtaEVhEdndnaicwfIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:Oh3xekcjjjj94h3kaeaEa3VBdbaicxfhiaeclfheaKcufgKmbkkawcuazama8Aaxadz:mjjjbgDc32giaDc;j:KM;jb0Ecbyd;y:L:cjbHjjjjbbgeBd3awcvBd2aecbaiz:xjjjbh3avcd4hxdnadTmbdnalTmbaxcdth8Ea8AhEaqhealhKadhAina3aEydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaKIdbaiIdxMUdxaiaKclfIdbaiIdzMUdzaiaKcwfIdbaiIdCMUdCaiaiIdKJbbjZMUdKaEclfhEaecxfheaKa8EfhKaAcufgAmbxdkka8AhKaqheadhEina3aKydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaiIdxJbbbbMUdxaiaiIdzJbbbbMUdzaiaiIdCJbbbbMUdCaiaiIdKJbbjZMUdKaKclfhKaecxfheaEcufgEmbkkdnaDTmba3hiaDheinaiaiIdbJbbbbJbbjZaicKfIdbgO:vaOJbbbb9BEgONUdbaiclfgKaOaKIdbNUdbaicwfgKaOaKIdbNUdbaicxfgKaOaKIdbNUdbaiczfgKaOaKIdbNUdbaicCfgKaOaKIdbNUdbaic3fhiaecufgembkkcbhEawcuaDcdtgCaDcFFFFi0Egicbyd;y:L:cjbHjjjjbbgeBdaawcoBd2awaicbyd;y:L:cjbHjjjjbbg8EBd8KaecFeaCz:xjjjbh5dnadTmbaoJbbjZJbbjZaY:vaPceSENgOaONhYaxcdthxalheinaYaecN:H:cjbalEgKIdwa3a8AydbgAc32fgiIdC:tgOaONaKIdbaiIdx:tgOaONaKIdlaiIdz:tgOaONMMNaqcwfIdbaiIdw:tgOaONaqIdbaiIdb:tgOaONaqclfIdbaiIdl:tgOaONMMMhOdndna5aAcdtgifgKydbcuSmba8EaifIdbaO9ETmekaKaEBdba8EaifaOUdbka8Aclfh8AaqcxfhqaeaxfheadaEcefgE9hmbkkaba5aCz:wjjjb8Acrhikaicdthiawcxfc98fheinaeaifydbcbyd;C:L:cjbH:bjjjbbaic98fgimbkkawc;Wbf8KjjjjbaDk:Pdidui99ducbhi8Jjjjjbca9Rglcbyd1:G:cjbBdKalcb8Pdj:G:cjb83izalcbydN:G:cjbBdwalcb8Pd:m:G:cjb83ibdndnaembJbbjFhvJbbjFhoJbbjFhrxekadcd4cdthwincbhdinalczfadfgDabadfIdbgvaDIdbgoaoav9EEUdbaladfgDavaDIdbgoaoav9DEUdbadclfgdcx9hmbkabawfhbaicefgiae9hmbkalIdwalIdK:thralIdlalIdC:thoalIdbalIdz:thvkJbbbbavavJbbbb9DEgvaoaoav9DEgvararav9DEk:H8Modui99lud99Aus998Jjjjjbcji9RgD8KjjjjbcbhqaDcxfcbc;Kbz:xjjjb8AaDcbBdwaD9cb83ibaDcbyd;i:L:cjbBd1eaDcb8Pd;a:L:cjb83ijeaDcbyd;u:L:cjbBd94aDcb8Pd;m:L:cjb83i9WdndnavmbJbbjFhkJbbjFhxJbbjFhmxekaocd4cdthPalhsincbhzinaDcjefazfgHasazfIdbgkaHIdbgxaxak9EEUdbaDc;WbfazfgHakaHIdbgxaxak9DEUdbazclfgzcx9hmbkasaPfhsaqcefgqav9hmbkaDId94aDId1e:thmaDIdtaDId:ee:thxaDId9WaDIdje:thkkJbbbbhOdnar:YgAJq;x8J88MaA:vJbbbbakakJbbbb9DEgkaxaxak9DEgkamamak9DENgxJbbbb9Bmbarc9:f:Yax:vhOkaDcCfhCaDcxfcxfhXcbhzinaDazfaDcjefazfIdbgkaxaDc;WbfazfIdbak:t:tJbbb:;NMUdbazclfgzcx9hmbkcbhQaDarar2gLar2gzcbyd;y:L:cjbHjjjjbbgHBdxaDceBd2aHcbazz:xjjjbgKcbcbadaialaoaraOaDawz:rjjjbcdhYaDcuaLcdtaLcFFFFi0Eg8Acbyd;y:L:cjbHjjjjbbgEBdzaDcdBd2aDcjefcbarz:xjjjb8Acbh3dnaLTmbdnarcb9kmbaKhzaEhHaLhsincbh3aHcbcuazaDcjefarz:AjjjbEBdbazarfhzaHclfhHascufgsmbxdkkaKhPcbh3cbhvindndnaKavar2faDcjefarz:AjjjbTmbcbhHaPhzarhsinazaHazRbbgqfgHcbaqE86bbazcefhzascufgsmbkaEavcdtfa3BdbaHa3fh3xekaEavcdtfcuBdbkaParfhPavcefgvaL9hmbkkdnabTmbaDcua3cotgza3cFFF8F0Ecbyd;y:L:cjbHjjjjbbgQBdCcihYaDciBd2aQcbazz:xjjjb8AaXhCkdnawceGmbaCa8Acbyd;y:L:cjbHjjjjbbg5BdbaDaYcefgzBd2aDcxfazcdtfaLcbyd;y:L:cjbHjjjjbbgzBdbaDaYcdfgYBd2azcbaLz:xjjjbh8EarcufhXdnarci9imbarc9:fhCararcef2aKfcefh8Aceh8Fina8Far2hPa8AhvcehqindnaEaqaPfcdtfydbcuSmbavhzaChHinazazRbbgscuasE86bbazcefhzaHcufgHmbkkavarfhvaqcefgqaX9hmbka8AaLfh8Aa8Fcefg8FaX9hmbkkarce9imbcbh8Acbhqcbhvina8EaqfhscbhzindnasazfgHRbbmbaHce86bba5a8AcdtfaqazfBdba8Acefh8Akarazcefgz9hmbkaqarfhqavcefgvar9hmbka8ATmbaKcefhaaKc9:fhharc9:fhgarci9ih8Jina8Ea5a8Acufg8Acdtfydbgvfcb86bbavar2hPdna8JmbaEavcdtfydbcuSmbaKaPfhHaghqindnaHcefgzRbbgscFe9hmbaHRbbmbcbhskazas86bbazhHaqcufgqmbkaharavcef2fhzaXhsindnazRbbgHcFe9hmbazcefRbbmbcbhHkazaH86bbazcufhzascufgsce9kmbkkaaaPfh8Kavavar9Ug8Lar29Rh8FcbhCindnaCceScuaCEa8Ffgzce9imbazaX9ombcuaCciSaCcdSEa8LfgHce9imbaHaX9ombaEaHar2azfg8McdtfydbcuSmba8Jmbaaa8Mar2fhzcbhqa8KhsaghvinazazRbbgHcbaHaHcFeSEasRbbEgP86bbascefhsazcefhzaPaH7aqVhqavcufgvmbkaqcFeGTmba8Ea8MfgzRbbmbazce86bba5a8Acdtfa8MBdba8Acefh8AkaCcefgCcl9hmbka8AmbkkdnaQTmbaKaEaQadaialaoaraOaDawz:rjjjba3TmbJbbjZaO:vhkawcjjjjlGhPdnawcdGTmbJbbnnaOaON:vh8NakJbbbZNhyaQhzinazczfgsIdbg8PazcCfIdbgx:vhmazcxfgqIdbgIax:vhAazcwfgvIdbg8Rax:vh8SakazydbgHcFrG:ZNhRakaHcq4cFrG:ZNh8UakaHcC4cFrG:ZNh8VdnaxJ:p;c;188Ng8WazcKfIdbMg8X:laxJ:983:g81Ngx9ETmba8Wazc3fIdbMazc8KfIdbg8Ya8Ya8X:vg8YN:tg8Z:lax9ETmba8WazcafIdbMazcyfIdbg8Wa8Wa8X:vg80N:tazc8SfIdba8Wa8YN:tg8Wa8Wa8Z:vg8WN:tg81:lax9ETmba8PJ:p;c;188NazcUfIdb:ta80a8RJ:p;c;188Nazc8WfIdb:tg8PN:ta8WaIJ:p;c;188Nazc80fIdb:ta8Ya8PN:tgIN:ta81:vgxam:tg8Ra8RNa8Pa8X:va8YaIa8Z:va8WaxN:tg8XN:ta80axN:tg8Wa8S:tg8Ya8YNa8XaA:tg8Ya8YNMMa8N9DTmbaxaRaxaR9EEgxakaRMgmaxam9DEhma8Xa8Ua8Xa8U9EEgxaka8UMgAaxaA9DEhAa8Wa8Va8Wa8V9EEgxaka8VMg8Saxa8S9DEh8SkdnaPTmbayaRMhmaya8UMhAaya8VMh8SkasamUdbaqaAUdbava8SUdbazc;abfhza3cufg3mbxdkkdnaPTmbakJbbbZNhxaQhzinazczfaxakazydbgHcFrG:ZNMUdbazcxfaxakaHcq4cFrG:ZNMUdbazcwfaxakaHcC4cFrG:ZNMUdbazc;abfhza3cufg3mbxdkkaQcCfhzinazc98fgHaHIdbazIdbgk:vUdbazc94fgHaHIdbak:vUdbazctfgHaHIdbak:vUdbazc;abfhza3cufg3mbkkcbhsdndnarcd9imbarcufh3aEarcdtfhadnabmbaKcefg8Mararcefgz2fh8JaKazfhba8MaLfh8Ecbhscbh8Kina8Kar2h8La8Mheabh8Aa8Eh8Fa8Jh5cbhXindnaEaXa8LfgqcdtgzfgHclfydbaHydbGaaazfgzydbGazclfydbGcuSmbclcbaKaqar2fgzarfRbbEazRbbcb9hVczcbazaLfgzRbbEVc;abcbazarfRbbEVhPaehza8AhHa8Fhqa5hva3hQindnaPclcbaHRbbEazRbbcb9hVczcbaqRbbEVc;abcbavRbbEVgPcetVgCTmbaCcFeSmbasaCRb;W;p:cjbfhskazcefhzaHcefhHaqcefhqavcefhvaQcufgQmbkkaearfhea8Aarfh8Aa8Farfh8Fa5arfh5aXcefgXa39hmbka8MaLfh8MabaLfhba8EaLfh8Ea8JaLfh8Ja8Kcefg8Ka39hmbxdkkJbbjZaO:vgkakJk;x8J88NNh8RawcdGh8EaDIdwhkaDIdlhxaDIdbhmcbhscbhPinaPar2h8KcbhvindnaEava8KfgqcdtgzfgHclfydbaHydbGaaazfgzydbGazclfydbGcuSmbcbh8AclcbaKaqar2fgYarfRbbEaYRbbcb9hVczcbaYaLfg8JRbbEVc;abcba8JarfRbbEVh8Lindna8LclcbaYa8Ag8Mcefg8AfgzarfRbbEazRbbcb9hVczcba8Ja8AfgzRbbEVc;abcbazarfRbbEVg8LcetVgCTmbaCcFeSmbcbhqdndndnaCRb;W;n:cjbcufPdebdka8ETmeaCcC2gz8Ve;W:L:cjbcltaz8Ve;Y:L:cjbcsGVh8FaKa8Mfh5cxhzaDcjefhHinaHaQaEa8Faz4gqce4ceGavfaqcd4ceGaPfar2fgXcdtfydbcotfa5aqceGfaXar2fRbbcotfcnfBdbaHclfhHazc98fgzc989hmbkaDydjegzIdyaDyd:megHIdyMaDyd:eegqIdyaDyd1egXIdyMMg8XaqIdwaXIdwMJbbbZNgANazIdUaHIdUMaqIdUaXIdUMMg8WMg8Sa8SMazIdaaHIdaMaqIdaaXIdaMMg8YaqIdzaXIdzMJbbbZNg8SNMa8SNazId8SaHId8SMaqId8SaXId8SMMgRa8SNazId80aHId80MaqId80aXId80MMg8UMg8Sa8SMazId3aHId3MaqId3aXId3MMg8VaqIdxaXIdxMJbbbZNg8SNMa8SNazId8KaHId8KMaqId8KaXId8KMMg8Za8SNazId8WaHId8WMaqId8WaXId8WMMg80Mg8Sa8SMazIdKaHIdKMaqIdKaXIdKMMgyaANMaANazId88aHId88MaqId88aXId88MMg8PMMM:lgIa8RazIdCaHIdCMaqIdCaXIdCMMN9Ea8XazIdwaHIdwMJbbbZNgANa8WMg8Sa8SMa8YazIdzaHIdzMJbbbZNg8SNMa8SNaRa8SNa8UMg8Sa8SMa8VazIdxaHIdxMJbbbZNg8SNMa8SNa8Za8SNa80Mg8Sa8SMayaANMaANa8PMMM:laIJ;d;1UZN9DGhqxekaKa8Mfh8FcbhzcrhHindnaCaz4ceGTmba8FazceGfazce4ceGavfazcd4aPfar2fgqar2fRbbgXcFeSmbaQaEaqcdtfydbcotfaXcotfc9efRbbaH4ceGTmbcbhqxdkaHcufhHcehqazcefgzcw9hmbkkaCcC2aqcq2fgH8Ve;W:L:cjbgzTmbaHc;Y:L:cjbfhqaKa8MfhCabasc8K2fhHindnasae9pmbaHaQaEazcD4ceGavfazcq4ceGaPfar2fgXcdtfydbcotfaCazcw4ceGfaXar2fRbbcotfgXc9ifIdbamMUdbaHclfaXc9mfIdbaxMUdbaHcwfaXc9qfIdbakMUdbaHcxfamaQaEazcv4ceGavfazco4ceGaPfar2fgXcdtfydbcotfaCazcl4ceGfaXar2fRbbcotfgXc9ifIdbMUdbaHczfaxaXc9mfIdbMUdbaHcCfakaXc9qfIdbMUdbaHcKfamaQaEazce4ceGavfazcd4ceGaPfar2fgXcdtfydbcotfaCazceGfaXar2fRbbcotfgzc9ifIdbMUdbaHc3faxazc9mfIdbMUdbaHcafakazc9qfIdbMUdbkaHc8KfhHascefhsaq8Vebhzaqcdfhqazmbkka8Aa39hmbkkavcefgva39hmbkaPcefgPa39hmbkaDyd2gYTmekaYcdtaDcxffc98fhzinazydbcbyd;C:L:cjbH:bjjjbbazc98fhzaYcufgYmbkkaDcjif8Kjjjjbask;Kxmiue99due99euz99eui99eud99dud99oudnalTmbaocd4hkaqcdGhxarc99fhqarcethmawawMhPcbhsindndnawavaiascdtfgoclfydbak2cdtfgzIdwgHavaoydbak2cdtfgOIdwgA:tgCaCNazIdbgXaOIdbgQ:tgLaLNazIdlgKaOIdlgY:tg8Aa8ANMMgEavaocwfydbak2cdtfgoIdwg3aA:tg5a5NaoIdbg8EaQ:tg8Fa8FNaoIdlgaaY:tghahNMMggaEag9EEgEa3aH:tgHaHNa8EaX:tgHaHNaaaK:tgHaHNMMgHaEaH9EE:rNgHaHMgH:lJbbb9p9DTmbaH:Ohoxekcjjjj94hokdnaLahNa8Aa8FN:tgHaHNa8Aa5NaCahN:tgXaXNaCa8FNaLa5N:tgKaKNMMg3Jbbbb9BmbJbbjZhEdnaoceaoce9kEgoamaoam9iEg8Jcd9imbJbbjZa8J:Z:vhEkarcb9imbaAaDIdw:th8KaYaDIdl:th8LaQaDIdb:th8Ma8Jcba8Jcb9kEh8NdnadTmbaHJbbjZa3:rgA:vgQNg3aAa8Jcefa8Jcdf2:Y:vgANh8EaKaQNgKaANhyaXaQNgXaXaANNh8PcbhIina8Jcba8Jcb9kEcefh8RaEaI:ZNgQaCNa8KMhgaQa8ANa8LMh8SaQaLNa8MMhRcbhzindndnaPaEaz:ZNgQahNa8SMgYNgH:lJbbb9p9DTmbaH:OhOxekcjjjj94hOkaOce91goaqaoaq6Eh8UdndnaPaQa5NagMgHNga:lJbbb9p9DTmbaa:Oh8Vxekcjjjj94h8Vka8Ua8Vce91goaqaoaq6Eg8Wcefar2fcefgoar2h8XdndnaPaQa8FNaRMgQNga:lJbbb9p9DTmbaa:Oh8Yxekcjjjj94h8Ykadaeaocdtfydbcotfaba8Yce91goaqaoaq6Eg8Zfa8XfcefRbbcotfgocnfa8Ucqta8ZcCtVa8WVBdbaoc9efg8Ua8URbbcea8YceGaOcetcdGVa8VcdtclGVtV86bbaoc9ifgOaQaANaOIdbMUdbaoc9mfgOaYaANaOIdbMUdbaoc9qfgOaHaANaOIdbMUdbaoc9ufgOaAaOIdbMUdbdnaxTmbaoc9yfgOa8PaOIdbMUdbaoc9CfgOaKayNaOIdbMUdbaoc9GfgOa3a8ENaOIdbMUdbaoc9KfgOaXayNaOIdbMUdbaoc9OfgOaXa8ENaOIdbMUdbaoc2fgOaKa8ENaOIdbMUdbaoc9WfgOaXaAa3aHNaXaQNaKaYNMMgY:mNgQNaOIdbMUdbaoctfgOaKaQNaOIdbMUdbaoc94fgOa3aQNaOIdbMUdbaoc98fgoaoIdbaYaQN:tUdbka8Razcefgz9hmbka8Jcufh8JaIa8NShoaIcefhIaoTmbxdkkcbh8Vina8Jcba8Jcb9kEcefh8UaEa8V:ZNgAaCNa8KMhYaAa8ANa8LMhHaAaLNa8MMhXcbhoindndnaPaEao:ZNgAahNaHMNgQ:lJbbb9p9DTmbaQ:Ohzxekcjjjj94hzkazce91gzaqazaq6EhzdndnaPaAa5NaYMNgQ:lJbbb9p9DTmbaQ:OhOxekcjjjj94hOkazaOce91gOaqaOaq6Ecefar2fcefar2hzdndnaPaAa8FNaXMNgA:lJbbb9p9DTmbaA:OhOxekcjjjj94hOkabaOce91gOaqaOaq6Efazfcefce86bba8Uaocefgo9hmbka8Jcufh8Ja8Va8NShoa8Vcefh8VaoTmbkkascifgsal6mbkkk:Nvezu8Jjjjjbcjd9Rgb8Kjjjjbcbheabcbcjdz:xjjjbhdc:W:H:cjbhbinabRbbgicC2glabcqf8Veb87e;4:L:cjbalabcdfgv8Peb83e;W:L:cjbaiabcefRbb86b;W;n:cjbadaifce86bbalavabcxfceaetc:F:d;avGEgi8Peb83e;6:L:cjbalai8Vew87e:c:M:cjbabcQfhbaecefgecK9hmbkcbhoinc;Y:L:cjbhrcbhvindnadavfgwRbbce9hmbavcC2c;W:L:cjbfhDcbhbcehqavc;W;n:cjbfhkinabcitc:G:H:cjbfhlcbhbcbheinaeavab4ceGalabfRbbtVheabcefgbcw9hmbkdnadaecFeGgxfgmRbbmbaxcC2c;W:L:cjbfhPcbhbcehsindnaDabcq2gif8VebgbTmbaraifheaPaifhiinaialabcl4csGfRbbcltalabcw4csGfRbbcwtValabcsGfRbbV87ebaicdfhiae8VebhbaecdfheabmbkkcehbasceGhecbhsaembkamce86bbaxakRbb86b;W;n:cjbkcehbaqceGhlcbhqalmbkawcd86bbkarcCfhravcefgvcjd9hmbkaocefgoci9hmbkcbhic;W:L:cjbhvincuhlavhbinalcefhlab8Vebheabcdfhbaembkaial86b;W;p:cjbavcCfhvaicefgicjd9hmbkadcjdf8Kjjjjbk9DeeuabcFeaicdtz:xjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk;Bidqui998Jjjjjbc;Wb9Rgl8Kjjjjbalcxfcbc;Kbz:xjjjb8Aadcd4adfhvcehoinaogrcethoarav6mbkalcuarcdtgoarcFFFFi0Ecbyd;y:L:cjbHjjjjbbgvBdxavcFeaoz:xjjjbhwdnadTmbaicd4hDarcufhqcbhkindndnawcbaeakaD2cdtfgrydlgiaicjjjj94SEgocH4ao7c:F:b:DD2cbarydbgxaxcjjjj94SEgocH4ao7c;D;O:B8J27cbarydwgmamcjjjj94SEgrcH4ar7c:3F;N8N27aqGgvcdtfgrydbgocuSmbam::hPai::hsax::hzcehiinaihrdnaeaoaD2cdtfgiIdbaz9CmbaiIdlas9CmbaiIdwaP9BmikarcefhiawavarfaqGgvcdtfgrydbgocu9hmbkkarakBdbakhokabakcdtfaoBdbakcefgkad9hmbkkalydxcbyd;C:L:cjbH:bjjjbbalc;Wbf8Kjjjjbk9teiucbcbyd;G:L:cjbgeabcifc98GfgbBd;G:L:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;G:L:cjbgeabcrfc94GfgbBd;G:L:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd;G:L:cjbge9Rcifc98GaefgbBd;G:L:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akk6eiucbhidnadTmbdninabRbbglaeRbbgv9hmeaecefheabcefhbadcufgdmbxdkkalav9Rhikaikk;0vdbcj:Gdk;yvFFuuFFuuFFuuFFuFFFuFFFuFbbbbbbbbebbbdbbbbbbbebbbebbbdbbbbbbbbbbbeeeeeebebbeebbebbebbbeeebbbbebbbbbbbbbbbbbbbbbbbeeeeeeebebbbeeebbeebbbbbebbbbbebebbbbbbbbbbbbbbbdiorbelvlbodveribbbbbbbbbbbbbbbbbbbbbbebbbbbbbbbbbbbbbbbbbbbibbbbbbbbbbbbbbbbbbbbbobbbbbbbbbbbbbbbbbbbbbrbaebbbbbbbbbbbbbbbbbbsd8We8YbbbbbbbhiaebbbbbbQe8Ke9cebbbbbbbbbbbbbbbbLb8KebbbbbbbbbbbbbbbbbbKbbbbbbbbbbbbbbbbbbbbbYeJbilbbbbbbbbbbbbbbbbEe80e8WlbbbbbbzlAbbbbbbb5eJdnibbbbbbai8Kbbbbbbb8Ee9ce8Ylcibbbb8Yebbbbbbbb8FdOlAdbbbbbb80e8Ylbbbbbb88eTi8KiJv8Jlbbbbbbbbbbbb89e9td8Kv9qibbbbndlvaibbbbZd8Li8KvbbbbbbJdTibbbbbb9Pe81b9GvoiBvbbbbbbbbbbbb9Re9JbvoWibbbbvibbbbbbbb9VeWi9Gvbbbbbb8WvBbbbbbbb9:b9ceBvbbbbbbbbbbbbbbbbubWibbbbbbbbbbbbbbbbbb;Wd9hvSrbbbbbbWl9NvbbbbbbFbbbbbbbbbbbbbbbbbbbbbFFuuFFuuFFuuFFuFFFuFFFuFbc;y:Ldkxebbbdbbb;W:Obb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,a=WebAssembly.instantiate(i(n),{}).then(function(x){t=x.instance,t.exports.__wasm_call_ctors()});function i(x){for(var _=new Uint8Array(x.length),M=0;M<x.length;++M){var v=x.charCodeAt(M);_[M]=v>96?v-97:v>64?v-39:v+4}for(var w=0,M=0;M<x.length;++M)_[w++]=_[M]<60?e[_[M]]:(_[M]-60)*64+_[++M];return _.buffer.slice(0,w)}function r(x){if(!x)throw new Error("Assertion failed")}function s(x){return new Uint8Array(x.buffer,x.byteOffset,x.byteLength)}function o(x,_,M,v){var w=t.exports.sbrk,I=w(M*4),T=w(M*v*4),N=new Uint8Array(t.exports.memory.buffer);N.set(s(_),T),x(I,T,M,v*4),N=new Uint8Array(t.exports.memory.buffer);var D=new Uint32Array(M);return new Uint8Array(D.buffer).set(N.subarray(I,I+M*4)),w(I-w(0)),D}function c(x,_,M){var v=t.exports.sbrk,w=v(_.length*4),I=v(M*4),T=new Uint8Array(t.exports.memory.buffer),N=s(_);T.set(N,w);var D=x(I,w,_.length,M);T=new Uint8Array(t.exports.memory.buffer);var C=new Uint32Array(M);new Uint8Array(C.buffer).set(T.subarray(I,I+M*4)),v(w-v(0));for(var L=0;L<_.length;++L)_[L]=C[_[L]];return[C,D]}function l(x){for(var _=0,M=0;M<x.length;++M){var v=x[M];_=_<v?v:_}return _}function d(x,_,M,v,w,I,T,N,D){var C=t.exports.sbrk,L=C(4),O=C(M*4),j=C(w*I),F=C(M*4),X=new Uint8Array(t.exports.memory.buffer);X.set(s(v),j),X.set(s(_),F);var G=x(O,F,M,j,w,I,T,N,D,L);X=new Uint8Array(t.exports.memory.buffer);var $=new Uint32Array(G);s($).set(X.subarray(O,O+G*4));var oe=new Float32Array(1);return s(oe).set(X.subarray(L,L+4)),C(L-C(0)),[$,oe[0]]}function u(x,_,M,v,w,I,T,N,D,C,L,O,j){var F=t.exports.sbrk,X=F(4),G=F(M*4),$=F(w*I),oe=F(w*N),de=F(D.length*4),Ue=F(M*4),Y=C?F(w):0,se=new Uint8Array(t.exports.memory.buffer);se.set(s(v),$),se.set(s(T),oe),se.set(s(D),de),se.set(s(_),Ue),C&&se.set(s(C),Y);var _e=x(G,Ue,M,$,w,I,oe,N,de,D.length,Y,L,O,j,X);se=new Uint8Array(t.exports.memory.buffer);var Ie=new Uint32Array(_e);s(Ie).set(se.subarray(G,G+_e*4));var xe=new Float32Array(1);return s(xe).set(se.subarray(X,X+4)),F(X-F(0)),[Ie,xe[0]]}function f(x,_,M,v,w,I,T,N,D,C,L,O,j){var F=t.exports.sbrk,X=F(4),G=F(w*I),$=F(w*N),oe=F(D.length*4),de=F(M*4),Ue=C?F(w):0,Y=new Uint8Array(t.exports.memory.buffer);Y.set(s(v),G),Y.set(s(T),$),Y.set(s(D),oe),Y.set(s(_),de),C&&Y.set(s(C),Ue);var se=x(de,M,G,w,I,$,N,oe,D.length,Ue,L,O,j,X);Y=new Uint8Array(t.exports.memory.buffer),s(_).set(Y.subarray(de,de+se*4)),s(v).set(Y.subarray(G,G+w*I)),s(T).set(Y.subarray($,$+w*N));var _e=new Float32Array(1);return s(_e).set(Y.subarray(X,X+4)),F(X-F(0)),[se,_e[0]]}function b(x,_,M,v){var w=t.exports.sbrk,I=w(M*v),T=new Uint8Array(t.exports.memory.buffer);T.set(s(_),I);var N=x(I,M,v);return w(I-w(0)),N}function m(x,_,M,v,w,I,T,N){var D=t.exports.sbrk,C=D(N*4),L=D(M*v),O=w?D(M*I):0,j=new Uint8Array(t.exports.memory.buffer);j.set(s(_),L),w&&j.set(s(w),O);var F=x(C,L,M,v,O,I,T,N);j=new Uint8Array(t.exports.memory.buffer);var X=new Uint32Array(F);return s(X).set(j.subarray(C,C+F*4)),D(C-D(0)),X}function g(x,_,M,v,w,I,T,N,D){var C=t.exports.sbrk,L=C(4),O=C(M*4),j=C(w*I),F=C(M*4),X=T?C(w):0,G=new Uint8Array(t.exports.memory.buffer);G.set(s(v),j),G.set(s(_),F),T&&G.set(s(T),X);var $=x(O,F,M,j,w,I,X,N,D,L);G=new Uint8Array(t.exports.memory.buffer);var oe=new Uint32Array($);s(oe).set(G.subarray(O,O+$*4));var de=new Float32Array(1);return s(de).set(G.subarray(L,L+4)),C(L-C(0)),[oe,de[0]]}function h(x,_,M,v,w,I,T){var N=t.exports.sbrk,D=N(M*4),C=N(w*I),L=N(M*4),O=new Uint8Array(t.exports.memory.buffer);O.set(s(v),C),O.set(s(_),L);var j=x(D,L,M,C,w,I,T);O=new Uint8Array(t.exports.memory.buffer);var F=new Uint32Array(j);return s(F).set(O.subarray(D,D+j*4)),N(D-N(0)),F}function p(x,_,M,v,w,I){var T=t.exports.sbrk,N=T(M.byteLength),D=T(_.byteLength),C=new Uint8Array(t.exports.memory.buffer);C.set(s(M),N),C.set(s(_),D);var L=M.byteLength/v,O=x(0,0,D,_.length,N,L,v,w,I),j=T(O*9*4),F=x(j,O,D,_.length,N,L,v,w,I);r(F<=O),C=new Uint8Array(t.exports.memory.buffer);var X=new Float32Array(F*9);return s(X).set(C.subarray(j,j+X.byteLength)),T(N-T(0)),X}var y={LockBorder:1,Sparse:2,ErrorAbsolute:4,Prune:8,Regularize:16,Permissive:32,RegularizeLight:64,PreserveFolds:128,ErrorClamped:256,_InternalDebug:1<<30},S={Shell:1,Solve:2,Thicken:0,_InternalDebug:1<<30};return{ready:a,supported:!0,compactMesh:function(x){r(x instanceof Uint32Array||x instanceof Int32Array||x instanceof Uint16Array||x instanceof Int16Array),r(x.length%3==0);var _=x.BYTES_PER_ELEMENT==4?x:new Uint32Array(x),M=c(t.exports.meshopt_optimizeVertexFetchRemap,_,l(x)+1);if(x!==_)for(var v=0;v<_.length;++v)x[v]=_[v];return M},generatePositionRemap:function(x,_){return r(x instanceof Float32Array),r(x.length%_==0),r(_>=3),o(t.exports.meshopt_generatePositionRemap,x,x.length/_,_)},simplify:function(x,_,M,v,w,I){r(x instanceof Uint32Array||x instanceof Int32Array||x instanceof Uint16Array||x instanceof Int16Array),r(x.length%3==0),r(_ instanceof Float32Array),r(_.length%M==0),r(M>=3),r(v>=0&&v<=x.length),r(v%3==0),r(w>=0);for(var T=0,N=0;N<(I?I.length:0);++N)r(I[N]in y),T|=y[I[N]];var D=x.BYTES_PER_ELEMENT==4?x:new Uint32Array(x),C=d(t.exports.meshopt_simplify,D,x.length,_,_.length/M,M*4,v,w,T);return C[0]=x instanceof Uint32Array?C[0]:new x.constructor(C[0]),C},simplifyWithAttributes:function(x,_,M,v,w,I,T,N,D,C){r(x instanceof Uint32Array||x instanceof Int32Array||x instanceof Uint16Array||x instanceof Int16Array),r(x.length%3==0),r(_ instanceof Float32Array),r(_.length%M==0),r(M>=3),r(v instanceof Float32Array),r(v.length==w*(_.length/M)),r(w>=0),r(T==null||T instanceof Uint8Array),r(T==null||T.length==_.length/M),r(N>=0&&N<=x.length),r(N%3==0),r(D>=0),r(Array.isArray(I)),r(w>=I.length),r(I.length<=32);for(var L=0;L<I.length;++L)r(I[L]>=0);for(var O=0,L=0;L<(C?C.length:0);++L)r(C[L]in y),O|=y[C[L]];var j=x.BYTES_PER_ELEMENT==4?x:new Uint32Array(x),F=u(t.exports.meshopt_simplifyWithAttributes,j,x.length,_,_.length/M,M*4,v,w*4,new Float32Array(I),T,N,D,O);return F[0]=x instanceof Uint32Array?F[0]:new x.constructor(F[0]),F},simplifyWithUpdate:function(x,_,M,v,w,I,T,N,D,C){r(x instanceof Uint32Array||x instanceof Int32Array||x instanceof Uint16Array||x instanceof Int16Array),r(x.length%3==0),r(_ instanceof Float32Array),r(_.length%M==0),r(M>=3),r(v instanceof Float32Array),r(v.length==w*(_.length/M)),r(w>=0),r(T==null||T instanceof Uint8Array),r(T==null||T.length==_.length/M),r(N>=0&&N<=x.length),r(N%3==0),r(D>=0),r(Array.isArray(I)),r(w>=I.length),r(I.length<=32);for(var L=0;L<I.length;++L)r(I[L]>=0);for(var O=0,L=0;L<(C?C.length:0);++L)r(C[L]in y),O|=y[C[L]];var j=x.BYTES_PER_ELEMENT==4?x:new Uint32Array(x),F=f(t.exports.meshopt_simplifyWithUpdate,j,x.length,_,_.length/M,M*4,v,w*4,new Float32Array(I),T,N,D,O);if(x!==j)for(var L=0;L<F[0];++L)x[L]=j[L];return F},getScale:function(x,_){return r(x instanceof Float32Array),r(x.length%_==0),r(_>=3),b(t.exports.meshopt_simplifyScale,x,x.length/_,_*4)},simplifyPoints:function(x,_,M,v,w,I){return r(x instanceof Float32Array),r(x.length%_==0),r(_>=3),r(M>=0&&M<=x.length/_),v?(r(v instanceof Float32Array),r(v.length%w==0),r(w>=3),r(x.length/_==v.length/w),m(t.exports.meshopt_simplifyPoints,x,x.length/_,_*4,v,w*4,I||0,M)):m(t.exports.meshopt_simplifyPoints,x,x.length/_,_*4,void 0,0,0,M)},simplifySloppy:function(x,_,M,v,w,I){r(x instanceof Uint32Array||x instanceof Int32Array||x instanceof Uint16Array||x instanceof Int16Array),r(x.length%3==0),r(_ instanceof Float32Array),r(_.length%M==0),r(M>=3),r(v==null||v instanceof Uint8Array),r(v==null||v.length==_.length/M),r(w>=0&&w<=x.length),r(w%3==0),r(I>=0);var T=x.BYTES_PER_ELEMENT==4?x:new Uint32Array(x),N=g(t.exports.meshopt_simplifySloppy,T,x.length,_,_.length/M,M*4,v,w,I);return N[0]=x instanceof Uint32Array?N[0]:new x.constructor(N[0]),N},simplifyPrune:function(x,_,M,v){r(x instanceof Uint32Array||x instanceof Int32Array||x instanceof Uint16Array||x instanceof Int16Array),r(x.length%3==0),r(_ instanceof Float32Array),r(_.length%M==0),r(M>=3),r(v>=0);var w=x.BYTES_PER_ELEMENT==4?x:new Uint32Array(x),I=h(t.exports.meshopt_simplifyPrune,w,x.length,_,_.length/M,M*4,v);return I=x instanceof Uint32Array?I:new x.constructor(I),I},remesh:function(x,_,M,v,w){r(x instanceof Uint32Array||x instanceof Int32Array||x instanceof Uint16Array||x instanceof Int16Array),r(x.length%3==0),r(_ instanceof Float32Array),r(_.length%M==0),r(M>=3),r(v>=4&&v<=256);for(var I=0,T=0;T<(w?w.length:0);++T)r(w[T]in S),I|=S[w[T]];var N=x.BYTES_PER_ELEMENT==4?x:new Uint32Array(x);return p(t.exports.meshopt_remesh,N,_,M*4,v,I)}}})();var oS=(function(){var n="b9H79Tebbbe:neP9Geueu9Geub9Gbb9Giuuueu9Gmuuuuuuuuuuu9999eu9Gouuuuuueu9Gruuuuuuub9Gxuuuuuuuuuuuueu9Gxuuuuuuuuuuu99eu9GPuuuuuuuuuuuuu99b9Gouuuuuub9Gwuuuuuuuub9Gvuuuuub9GluuuubiQXdilvorwDqokoqxmbiibeilve9Weiiviebeoweuecj:Gdkr;Zeqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9I919P29K9nW79O2Wt79c9V919U9KbeY9TW79O9V9Wt9F9I919P29K9nW79O2Wt7S2W94bd39TW79O9V9Wt9F9I919P29K9nW79O2Wt79t9W9Ht9P9H2bo39TW79O9V9Wt9F9J9V9T9W91tWJ2917tWV9c9V919U9K7bw39TW79O9V9Wt9F9J9V9T9W91tW9nW79O2Wt9c9V919U9K7bkE9TW79O9V9Wt9F9J9V9T9W91tW9t9W9OWVW9c9V919U9K7bxL9TW79O9V9Wt9F9V9Wt9P9T9P96W9nW79O2WtbPl79IV9RbsDwebcekdOAq;W:leXdbkIbabaec9:fgefcufae9Ugeabci9Uadfcufad9Ugbaeab0Ek:88JDPue99eux99due99euo99iu8Jjjjjbc:WD9Rgm8KjjjjbdndnalmbcbhPxekamc:Cwfcbc;Kbz:rjjjb8AcuaocdtgsaocFFFFi0Ehzcbyd;0:G:cjbhHdndnalcb9imbaoal9nmbamazaHHjjjjbbgHBd:CwamceBd;8wamazcbyd;0:G:cjbHjjjjbbgOBd:GwamcdBd;8wamcualcdtalcFFFFi0Ecbyd;0:G:cjbHjjjjbbgABd:KwamciBd;8waihzalhsinaHazydbcdtfcbBdbazclfhzascufgsmbkaihzalhsinaHazydbcdtfgCaCydbcefBdbazclfhzascufgsmbkaihzalhCcbhXindnaHazydbcdtgQfgsydbcb9imbaOaQfaXBdbasasydbgQcjjjj94VBdbaQaXfhXkazclfhzaCcufgCmbkalci9UhLdnalci6mbcbhzaihsinascwfydbhCasclfydbhXaOasydbcdtfgQaQydbgQcefBdbaAaQcdtfazBdbaOaXcdtfgXaXydbgXcefBdbaAaXcdtfazBdbaOaCcdtfgCaCydbgCcefBdbaAaCcdtfazBdbascxfhsaLazcefgz9hmbkkaihzalhsindnaHazydbcdtgCfgXydbgQcu9kmbaXaQcFFFFrGgQBdbaOaCfgCaCydbaQ9RBdbkazclfhzascufgsmbxdkkamazaHHjjjjbbgHBd:CwamceBd;8wamazcbyd;0:G:cjbHjjjjbbgOBd:GwamcdBd;8wamcualcdtalcFFFFi0Ecbyd;0:G:cjbHjjjjbbgABd:KwamciBd;8waHcbasz:rjjjbhXaihzalhsinaXazydbcdtfgCaCydbcefBdbazclfhzascufgsmbkalci9UhLdnaoTmbcbhzaOhsaXhCaohQinasazBdbasclfhsaCydbazfhzaCclfhCaQcufgQmbkkdnalci6mbcbhzaihsinascwfydbhCasclfydbhQaOasydbcdtfgKaKydbgKcefBdbaAaKcdtfazBdbaOaQcdtfgQaQydbgQcefBdbaAaQcdtfazBdbaOaCcdtfgCaCydbgCcefBdbaAaCcdtfazBdbascxfhsaLazcefgz9hmbkkaoTmbcbhzaohsinaOazfgCaCydbaXazfydb9RBdbazclfhzascufgsmbkkamaLcbyd;0:G:cjbHjjjjbbgzBd:OwamclBd;8wazcbaLz:rjjjbhYamcuaLcK2alcjjjjd0Ecbyd;0:G:cjbHjjjjbbg8ABd:SwamcvBd;8wJbbbbhEdnalci6g3mbarcd4hKaihsa8AhzaLhrJbbbbh5inavasclfydbaK2cdtfgCIdlh8EavasydbaK2cdtfgXIdlhEavascwfydbaK2cdtfgQIdlh8FaCIdwhaaXIdwhhaQIdwhgazaCIdbg8JaXIdbg8KMaQIdbg8LMJbbnn:vUdbazclfaXIdlaCIdlMaQIdlMJbbnn:vUdbaQIdwh8MaCIdwh8NaXIdwhyazcxfa8EaE:tg8Eagah:tggNaaah:tgaa8FaE:tghN:tgEJbbbbJbbjZa8Ja8K:tg8FahNa8Ea8La8K:tg8KN:tghahNaEaENaaa8KNa8FagN:tgEaENMMg8K:rg8E:va8KJbbbb9BEg8KNUdbazczfaEa8KNUdbazcCfaha8KNUdbazcwfa8Maya8NMMJbbnn:vUdba5a8EMh5ascxfhsazcKfhzarcufgrmbka5aL:Z:vJbbbZNhEkamcuaLcdtalcFFFF970Ecbyd;0:G:cjbHjjjjbbgCBd:WwamcoBd;8waq:Zhhdna3mbcbhzaChsinasazBdbasclfhsaLazcefgz9hmbkkaEahNhhamcuaLcltalcFFFFd0Ecbyd;0:G:cjbHjjjjbbg8PBd:0wamcrBd;8wcba8Pa8AaCaLcbz:djjjb8AJFFuuh8MJFFuuh8NJFFuuhydnalci6mbJFFuuhya8AhzaLhsJFFuuh8NJFFuuh8MinazcwfIdbgEa8Ma8MaE9EEh8MazclfIdbgEa8Na8NaE9EEh8NazIdbgEayayaE9EEhyazcKfhzascufgsmbkkah:rhEamaocetgzcuaocu9kEcbyd;0:G:cjbHjjjjbbgCBd:4wdndnaoal9nmbaihzalhsinaCazydbcetfcFFi87ebazclfhzascufgsmbxdkkaCcFeazz:rjjjb8AkaEJbbbZNh8JcuhIdnalci6mbcbhsJFFuuhEa8AhzcuhIinazcwfIdba8M:tghahNazIdbay:tghahNazclfIdba8N:tghahNMM:rghaEaIcuSahaE9DVgXEhEasaIaXEhIazcKfhzaLascefgs9hmbkkamczfcbcjwz:rjjjb8Aam9cb83iwam9cb83ibaxa8JNh8RJbbjZak:th8Lcbh8SJbbbbhRJbbbbh8UJbbbbh8VJbbbbh8WJbbbbh8XJbbbbh8Ycbh8ZcbhPinJbbbbhEdna8STmbJbbjZa8S:Z:vhEkJbbbbhhdna8Ya8YNa8Wa8WNa8Xa8XNMMg8KJbbbb9BmbJbbjZa8K:r:vhhka8VaENh8Ka8UaENh5aRaENh8EaIhLdndndndndna8SaPVTmbamydwg80Tmea8YahNh8Fa8XahNhaa8WahNhgaeamydbcdtfh81cbh3JFFuuhEcvhQcuhLindnaHa81a3cdtfydbcdtgzfydbgvTmbaAaOazfydbcdtfhsindndnaCaiasydbgKcx2fgzclfydbgrcetf8Vebcs4aCazydbgXcetf8Vebcs4faCazcwfydbglcetf8Vebcs4fgombcbhzxekcehzaHaXcdtfydbgXceSmbcehzaHarcdtfydbgrceSmbcehzaHalcdtfydbglceSmbdnarcdSaXcdSfalcdSfcd6mbaocefhzxekaocdfhzkdnazaQ9kmba8AaKcK2fgXIdwa8K:tghahNaXIdba8E:tghahNaXIdla5:tghahNMM:ra8J:va8LNJbbjZMJ9VO:d86JbbjZaXIdCa8FNaXIdxagNaaaXIdzNMMakN:tghahJ9VO:d869DENghaEazaQ6ahaE9DVgXEhEaKaLaXEhLazaQaXEhQkasclfhsavcufgvmbkka3cefg3a809hmbkkaLcu9hmekama8KUd:ODama5Ud:KDama8EUd:GDamcuBd:qDamcFFF;7rBdjDa8Pcba8AaYamc:GDfamc:qDfamcjDfz:ejjjbamyd:qDhLdndnaxJbbbb9ETmba8SaD6mbaLcuSmeceh3amIdjDa8R9EmixdkaLcu9hmekdna8STmbabaPcltfgHam8Piw83dwaHam8Pib83dbaPcefhPkc3hHinamc:CwfaHfydbcbyd;4:G:cjbH:bjjjbbaHc98fgHc989hmbxvkkcbh3a8Saq9pmbamydwaCaiaLcx2fgzydbcetf8Vebcs4aCazcwfydbcetf8Vebcs4faCazclfydbcetf8Vebcs4ffaw9nmekcbhzcbhsdna8ZTmbcbhsamczfhXinamczfascdtfaXydbgQBdbaXclfhXasaYaQfRbbTfhsa8Zcufg8ZmbkkamydwhlamydbhXam9cu83i:GDam9cu83i:ODam9cu83i:qDam9cu83i:yDinamcjDfazfcFFF;7rBdbazclfgzcz9hmbkasc;8easclfc:bd6Eg8Zcdth80dnalTmbaeaXcdtfhocbhrindnaHaoarcdtfydbcdtgzfydbgvTmbaAaOazfydbcdtfhscuhQcuhzinaHaiasydbgKcx2fgXclfydbcdtfydbaHaXydbcdtfydbfaHaXcwfydbcdtfydbfgXazaXaz6gXEhzaKaQaXEhQasclfhsavcufgvmbkaQcuSmba8AaQcK2fgsIdwa8M:tgEaENasIdbay:tgEaENasIdla8N:tgEaENMM:rhEcbhsindndnazamc:qDfasfgvydbgX6mbazaX9hmeaEamcjDfasfIdb9FTmekavazBdbamc:GDfasfaQBdbamcjDfasfaEUdbxdkasclfgscz9hmbkkarcefgral9hmbkkamczfa80fhQcbhzcbhsindnamc:GDfazfydbgXcuSmbaQascdtfaXBdbascefhskazclfgzcz9hmbkasa8Zfg8ZTmbJFFuuhhcuhKamczfhza8ZhvcuhQina8AazydbgXcK2fgsIdwa8M:tgEaENasIdbay:tgEaENasIdla8N:tgEaENMM:rhEdndnaHaiaXcx2fgsclfydbcdtfydbaHasydbcdtfydbfaHascwfydbcdtfydbfgsaQ6mbasaQ9hmeaEah9DTmekaEhhashQaXhKkazclfhzavcufgvmbkaKcuSmbaKhLkdnamaiaLcx2fgrydbarclfydbarcwfydbaCabaeadaPawaqa3z:fjjjbTmbaPcefhPJbbbbhRJbbbbh8UJbbbbh8VJbbbbh8WJbbbbh8XJbbbbh8YkcbhXinaAaOaraXcdtfydbcdtgsfydbcdtfgKhzaHasfgvydbgQhsdnaQTmbdninazydbaLSmeazclfhzascufgsTmdxbkkazaKaQcdtfc98fydbBdbavavydbcufBdbkaXcefgXci9hmbka8AaLcK2fgzIdbhEazIdlhhazIdwh8KazIdxh5azIdzh8EazIdCh8FaYaLfce86bba8Ya8FMh8Ya8Xa8EMh8Xa8Wa5Mh8Wa8Va8KMh8Va8UahMh8UaRaEMhRamydxh8Sxbkkamc:WDf8KjjjjbaPkjoivuv99lu8Jjjjjbca9Rgo8Kjjjjbdndnalcw0mbaiydbhraeabcitfgwalcdtciVBdlawarBdbdnalcd6mbaiclfhralcufhDawcxfhwinarydbhqawcuBdbawc98faqBdbawcwfhwarclfhraDcufgDmbkkalabfhwxekcbhqaocbBdKao9cb83izaocbBdwao9cb83ibJbbjZhkJbbjZhxinadaiaqcdtfydbcK2fhDcbhwinaoczfawfgraDawfIdbgmarIdbgP:tgsaxNaPMgPUdbaoawfgrasamaP:tNarIdbMUdbawclfgwcx9hmbkJbbjZakJbbjZMgk:vhxaqcefgqal9hmbkcbhradcbcecdaoIdlgmaoIdwgP9GEgwaoIdbgsaP9GEawasam9GEgzcdtgwfhHaoczfawfIdbhmaihwalhDinaiarcdtfgqydbhOaqawydbgABdbawaOBdbawclfhwaraHaAcK2fIdbam9DfhraDcufgDmbkdndnarcv6mbavc8X9kmbaralc98f6mekaiydbhraeabcitfgwalcdtciVBdlawarBdbaiclfhralcufhDawcxfhwinarydbhqawcuBdbawc98faqBdbawcwfhwarclfhraDcufgDmbkalabfhwxekaeabcitfgwamUdbawawydlc98GazVBdlabcefaeadaiaravcefgqz:djjjbhDawawydlciGaDabcu7fcdtVBdlaDaeadaiarcdtfalar9Raqz:djjjbhwkaocaf8Kjjjjbawk;Oddvue99dninabaecitfgrydlgwcd4gDTmednawciGgqci9hmbcihqdnawcl6mbabaecitfhbcbheawhqcehkindnaiabydbgDfRbbmbcbhkadaDcK2fgwIdwalIdw:tgxaxNawIdbalIdb:tgxaxNawIdlalIdl:tgxaxNMM:rgxaoIdb9DTmbaoaxUdbavaDBdbarydlhqkabcwfhbaecefgeaqcd46mbkakceGTmikaraqciGBdlskdnabcbaDalaqcdtfIdbarIdb:tgxJbbbb9FEgwaD7aecefgDfgecitfydlabawaDfgDcitfydlVci0mbaraqBdlkabaDadaialavaoz:ejjjbax:laoIdb9Fmbkkkjlevudndnabydwgxaladcetfgm8Vebcs4alaecetfgP8Vebgscs4falaicetfgz8Vebcs4ffaD0mbakmbcbhDabydxaq6mekavawcltfgxab8Pdw83dwaxab8Pdb83dbabydbhDdnabydwgwTmbaoaDcdtfhxawhsinalaxydbcetfcFFi87ebaxclfhxascufgsmbkkabaDawfBdbabydxhxab9cb83dwababydlaxci2fBdlaP8VebhscehDcbhxkdnascztcz91cu9kmbabaxcefBdwaPax87ebaoabydbcdtfaxcdtfaeBdbkdnam8Uebcu9kmbababydwgxcefBdwamax87ebaoabydbcdtfaxcdtfadBdbkdnaz8Uebcu9kmbababydwgxcefBdwazax87ebaoabydbcdtfaxcdtfaiBdbkarabydlfabydxci2faPRbb86bbarabydlfabydxci2fcefamRbb86bbarabydlfabydxci2fcdfazRbb86bbababydxcefBdxaDk:mPrHue99eue99eue99iu8Jjjjjbc;W;Gb9Rgx8KjjjjbdndnalmbcbhmxekcbhPaxc:m;Gbfcbc;Kbz:rjjjb8Aaxcualci9UgscltascjjjjiGEcbyd;0:G:cjbHjjjjbbgzBd:m9GaxceBd;S9GaxcuascK2gHcKfalcpFFFe0Ecbyd;0:G:cjbHjjjjbbgOBd:q9GaxcdBd;S9Gdnalci6gAmbarcd4hCascdthXaOhQazhLinavaiaPcx2fgrydwaC2cdtfhKavarydlaC2cdtfhYavarydbaC2cdtfh8AcbhraLhEinaQarfgma8Aarfg3Idbg5aYarfg8EIdbg8Fa5a8F9DEg5UdbamaKarfgaIdbg8Fa5a8Fa59DEg8FUdbamcxfgma3Idbg5a8EIdbgha5ah9EEg5UdbamaaIdbgha5aha59EEg5UdbaEa8Fa5MJbbbZNUdbaEaXfhEarclfgrcx9hmbkaQcKfhQaLclfhLaPcefgPas9hmbkkaOaHfgr9cb83dbar9cb83dzar9cb83dwaxcuascx2gralc:bjjjl0Ecbyd;0:G:cjbHjjjjbbgHBdN9GaxciBd;S9GascdthgazarfhvaxcwVhPaxclVhCaHh8Jazh8KcbhLinaxcbcj;Gbz:rjjjbhEaLas2cdthadnaAmba8Khrash3inaEarydbgmc8F91cjjjj94Vam7gmcQ4cx2fg8Ea8EydwcefBdwaEamcd4cFrGcx2fg8Ea8EydbcefBdbaEamcx4cFrGcx2fgmamydlcefBdlarclfhra3cufg3mbkkazaafh8AaHaafhXcbhmcbh3cbh8EcbhainaEamfgrydbhQara3BdbarcwfgKydbhYaKaaBdbarclfgrydbhKara8EBdbaQa3fh3aYaafhaaKa8Efh8Eamcxfgmcj;Gb9hmbkdnaAmbcbhravhminamarBdbamclfhmasarcefgr9hmbkavhrashminaEa8Aarydbg3cdtfydbg8Ec8F91a8E7cd4cFrGcx2fg8Ea8Eydbg8EcefBdbaXa8Ecdtfa3Bdbarclfhramcufgmmbka8JhrashminaCa8Aarydbg3cdtfydbg8Ec8F91a8E7cx4cFrGcx2fg8Ea8Eydbg8EcefBdbava8Ecdtfa3BdbarclfhramcufgmmbkavhrashminaPa8Aarydbg3cdtfydbg8Ec8F91cjjjj94Va8E7cQ4cx2fg8Ea8Eydbg8EcefBdbaXa8Ecdtfa3Bdbarclfhramcufgmmbkka8Jagfh8Ja8Kagfh8KaLcefgLci9hmbkaEaocetgrcuaocu9kEcbyd;0:G:cjbHjjjjbbgKBd:y9GaEclBd;S9Gdndnaoal9nmbaihralhminaKarydbcetfcFFi87ebarclfhramcufgmmbxdkkaKcFearz:rjjjb8Akcbh8EaEascbyd;0:G:cjbHjjjjbbg8ABd:C9GaOaHaHascdtfaHascitfa8AascbazaKaiawaDaqakz:hjjjbdndnalci6mba8Ahrashmina8EarRbbfh8EarcefhramcufgmmbkaE9cb83iwaE9cb83ibalawc9:fgrfcufar9UgrasaDfcufaD9Ugmaram0EhYcbhmcbhra8Ehaincbh3dnarTmba8AarfRbbceSh3kamaEaiaHydbcx2fgQydbaQclfydbaQcwfydbaKabaeadamawaqa3a3ce7a8EaY9nVaaamfaY6VGz:fjjjbfhmaHclfhHaaa8AarfRbb9Rhaasarcefgr9hmbkaEydxTmeabamcltfgraE8Piw83dwaraE8Pib83dbamcefhmxekaE9cb83iwaE9cb83ibcbhmkczhrinaEc:m;Gbfarfydbcbyd;4:G:cjbH:bjjjbbarc98fgrc989hmbkkaxc;W;Gbf8Kjjjjbamk:wKDQue99iue99iul9:euw99iu8Jjjjjbc;qb9RgP8Kjjjjbaxhsaxhzdndnavax0gHmbdnavTmbcbhOaehzavhAinawaDazydbcx2fgCcwfydbcetfgX8VebhQawaCclfydbcetfgL8VebhKawaCydbcetfgC8VebhYaXce87ebaLce87ebaCce87ebaOaKcs4aYcs4faQcs4ffhOazclfhzaAcufgAmbkaehzavhAinawaDazydbcx2fgCcwfydbcetfcFFi87ebawaCclfydbcetfcFFi87ebawaCydbcetfcFFi87ebazclfhzaAcufgAmbkcehzaqhsaOaq0mekalce86bbalcefcbavcufz:rjjjb8AxekaPaiBdxaPadBdwaPaeBdlavakaqci9Ug8Aaka8Aak6EaHEgK9RhEaxaK9Rh3aKcufh5aKceth8EaKcdtgCc98fh8FavcitgOaC9Rarfc98fhaascufhhavcufhgaraOfh8JJbbjZas:Y:vh8KcbazceakaxSEg8Lcdtg8M9Rh8NJFFuuhycuh8PcbhIcbh8RinaPclfa8RcdtfydbhQaPcb8Pd:y:G:cjbg8S83i9iaPcb8Pd:q:G:cjbgR83inaPcb8Pd1:G:cjbg8U83iUaPcb8Pdj:G:cjbg8V83i8WaPa8S83iyaPaR83iaaPa8U83iKaPa8V83izaQavcdtgYfh8WcbhXinabaQaXcdtgLfydbcK2fhAcbhzinaPc8WfazfgCaAazfgOIdbg8XaCIdbg8Ya8Xa8Y9DEUdbaCczfgCaOcxfIdbg8XaCIdbg8Ya8Xa8Y9EEUdbazclfgzcx9hmbkaba8WaXcu7cdtfydbcK2fhAcbhzaPIdUh8ZaPId9ih80aPId80h81aPId9ehBaPId8Wh83aPIdnhUinaPczfazfgCaAazfgOIdbg8XaCIdbg8Ya8Xa8Y9DEUdbaCczfgCaOcxfIdbg8XaCIdbg8Ya8Xa8Y9EEUdbazclfgzcx9hmbkaraLfgza80a8Z:tg8XaUa83:tg8YNa8YaBa81:tg8ZNa8Za8XNMMUdbazaYfaPIdyaPIdK:tg8XaPIdaaPIdz:tg8YNa8YaPId8KaPIdC:tg8ZNa8Za8XNMMUdbaXcefgXav9hmbkcbh85dnaHmbcbhAaQhza8JhCavhXinawaDazydbcx2fgOcwfydbcetfgL8Vebh8WawaOclfydbcetfg858Vebh86awaOydbcetfgO8Vebh87aLce87eba85ce87ebaOce87ebaCaAa86cs4a87cs4fa8Wcs4ffgABdbazclfhzaCclfhCaXcufgXmbkavhCinawaDaQydbcx2fgzcwfydbcetfcFFi87ebawazclfydbcetfcFFi87ebawazydbcetfcFFi87ebaQclfhQaCcufgCmbka8Jh85kdndndndndndndndndndndnava8E6mba8Eax9nmeavavaK9UgzaK29Raza320mda5aE9pmqa85Th87ceh8WaEhQxwka5ag9pmDa8Eax9nmixokavaK6mea5aE9pmwcehQaEhXa85Tmixlka5ag6mlxrka5ag9pmokcbhQaghXa85mekJFFuuh8XcbhLa5hzindnazcefgCaK6mbaQavaC9RgOaK6GmbarazcdtfIdbg8YaC:YNaravaz9RcdtfaYfc94fIdbg8ZaO:YNMg80a8X9Embdndna8KaOahf:YNg81:lJbbb9p9DTmba81:OhAxekcjjjj94hAka8ZasaA2aO9R:YNh8Zdndna8Kazasf:YNg81:lJbbb9p9DTmba81:OhOxekcjjjj94hOkamasaO2aC9R:Ya8YNa8ZMNa80Mg8Ya8Xa8Ya8X9DgOEh8XaCaLaOEhLkaza8LfgzaX6mbxlkkJFFuuh8XcbhLaEhCaahAa8FhOaKhzindnazaK6mbaQaCaK6GmbaraOfIdbg8Yaz:YNaAIdbg8ZaC:YNMg80a8X9Embdndna8Ka85aOfydbgYahf:YNg81:lJbbb9p9DTmba81:Oh8Wxekcjjjj94h8Wkamasa8W2aY9R:Yg81a8YNa8Za81NMNa80Mg8Ya8Xa8Ya8X9DgYEh8XazaLaYEhLkaCa8L9RhCaAa8NfhAaOa8MfhOaza8LfgzcufaX6mbxikka85Th87cbh8WaghQkJFFuuh8XcbhLaEhCaahAa8FhOaKhzindnazazaK9UgXaK29RaXa320mbdna8WTmbaCaCaK9UgXaK29RaXa320mekaraOfIdbg8Yaz:YNaAIdbg8ZaC:YNMg80a8X9EmbazhXaChYdna87mba85aOfydbgXhYkdndna8KaYahf:YNg81:lJbbb9p9DTmba81:Oh86xekcjjjj94h86ka8Zasa862aY9R:YNh8Zdndna8KaXahf:YNg81:lJbbb9p9DTmba81:OhYxekcjjjj94hYkamasaY2aX9R:Ya8YNa8ZMNa80Mg8Ya8Xa8Ya8X9DgXEh8XazaLaXEhLkaCa8L9RhCaAa8NfhAaOa8MfhOaza8LfgzcufaQ6mbkkaLTmba8Xay9DTmba8XhyaLhIa8Rh8Pka8Rcefg8Rci9hmbkdndnaoc8X9kmba8Pcb9omeka8Acufh85cbhYindndndnavaY9RaxaYaxfav0Eg8WTmbcbhAaeaYcdtfgzhCa8WhXinawaDaCydbcx2fgOcwfydbcetfgQ8VebhbawaOclfydbcetfgL8VebhrawaOydbcetfgO8VebhKaQce87ebaLce87ebaOce87ebaAarcs4aKcs4fabcs4ffhAaCclfhCaXcufgXmbka8WhOinawaDazydbcx2fgCcwfydbcetfcFFi87ebawaCclfydbcetfcFFi87ebawaCydbcetfcFFi87ebazclfhzaOcufgOmbkaAaq0mekalaYfgzce86bbazcefcba8Wcufz:rjjjb8AxekalaYfgzce86bbazcefcba85z:rjjjb8Aa8Ah8Wka8WaYfgYav9pmdxbkkaravcdtg8WfhLdnaITmbaPclfa8PcdtfydbhzaIhCinaLazydbfcb86bbazclfhzaCcufgCmbkkdnavaI9nmbaPclfa8PcdtfydbaIcdtfhzavaI9RhCinaLazydbfce86bbazclfhzaCcufgCmbkkcbhYindnaYa8PSmbcbhzaraPclfaYcdtfydbgKa8Wz:qjjjbhCavhXaIhOinaKaOazaLaCydbgQfRbbgAEcdtfaQBdbaCclfhCaOaAfhOazaA9RcefhzaXcufgXmbkkaYcefgYci9hmbkabaeadaialaIaocefgCarawaDaqakaxamz:hjjjbabaeaIcdtgzfadazfaiazfalaIfavaI9RaCarawaDaqakaxamz:hjjjbkaPc;qbf8Kjjjjbk:Seeru8Jjjjjbc:q;ab9Rgo8Kjjjjbaoc:q8WfcFecjzz:rjjjb8AcbhrdnadTmbaehwadhDinaoarcdtfawydbgqBdbaoc:q8WfaqcFiGcdtfgkydbhxakaqBdbawclfhwaraxaq9hfhraDcufgDmbkkabaeadaoaraiavz:jjjjbaoc:q;abf8Kjjjjbk;Sqloud99euD998Jjjjjbc:W;ab9Rgr8KjjjjbdndnadTmbaocd4hwcbhDcbhqindnavaeclfydbaw2cdtfgkIdbavaeydbaw2cdtfgxIdbgm:tgPavaecwfydbaw2cdtfgsIdlaxIdlgz:tgHNakIdlaz:tgOasIdbam:tgAN:tgCaCNaOasIdwaxIdwgX:tgQNakIdwaX:tgOaHN:tgHaHNaOaANaPaQN:tgPaPNMMgOJbbbb9Bmbarc8WfaDcltfgkaCaO:rgO:vgCUdwakaPaO:vgPUdlakaHaO:vgHUdbakaCaXNaHamNazaPNMM:mUdxaDcefhDkaecxfheaqcifgqad6mbkab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbaDTmearcbBd8Sar9cb83iKar9cb83izarczfavalaoarc8Sfcbcraiz:kjjjbarIdKhQarIdChLarIdzhKar9cb83iwar9cb83ibararc8WfaDczarc8Sfcbcicbz:kjjjbJbbbbhmdnarIdwgzazNarIdbgHaHNarIdlgXaXNMMgCJbbbb9BmbJbbjZaC:r:vhmkazamNhCaXamNhXaHamNhHJbbjZhmarc8WfheaDhvinaecwfIdbaCNaeIdbaHNaXaeclfIdbNMMgzamazam9DEhmaeczfheavcufgvmbkabaQUdwabaLUdlabaKUdbabarId3UdxdndnamJ;n;m;m899FmbJbbbbhzarc8WfheinaecxfIdbaQaecwfIdbgPNaKaeIdbgONaLaeclfIdbgANMMMaCaPNaHaONaXaANMM:vgPazaPaz9EEhzaeczfheaDcufgDmbkabaCUd8KabaXUdaabaHUd3abaQaCazN:tUdKabaLaXazN:tUdCabaKaHazN:tUdzabJbbjZamamN:t:rgmUdydndnaCJbbj:;aCJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aCJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohexekcjjjj94hekabae86b8UdndnaXJbbj:;aXJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aXJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohvxekcjjjj94hvkabav86bRdndnaHJbbj:;aHJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aHJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohwxekcjjjj94hwkabaw86b8SdndnaecKtcK91:YJbb;:9c:vaC:t:lavcKtcK91:YJbb;:9c:vaX:t:lawcKtcK91:YJbb;:9c:vaH:t:lamMMMJbb;:9cNJbbjZMgm:lJbbb9p9DTmbam:Ohexekcjjjj94hekaecFbaecFb9iEhexekabcjjj;8iBdycFbhekabae86b8Vxekab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbkarc:W;abf8Kjjjjbk;7woDuo99eue99euv998Jjjjjbcje9Rgw8Kjjjjbawc;abfcbaocdtgDz:rjjjb8Aawc;GbfcbaDz:rjjjb8AawcafhDawhqaohkinaqcFFF97BdbaDcFFF;7rBdbaqclfhqaDclfhDakcufgkmbkavcd4hxaicd4hmdnadTmbaocx2hPcbhsinashzdnarTmbarascdtfydbhzkaeazam2cdtfgDIdwhHaDIdlhOaDIdbhAalazax2cdtfIdbhCcbhDawcafhqawc;Gbfhvawhkawc;abfhiinaCaDc:O:G:cjbfIdbaHNaDc:G:G:cjbfIdbaANaDc:K:G:cjbfIdbaONMMgXMhQazhLdnaXaC:tgXaqIdbgK9DgYmbavydbhLkavaLBdbazhLdnaQakIdbg8A9EmbaiydbhLa8AhQkaiaLBdbakaQUdbaqaXaKaYEUdbaiclfhiakclfhkavclfhvaqclfhqaPaDcxfgD9hmbkascefgsad9hmbkkJbbbbhQcbhLawc;GbfhDawc;abfhqcbhkinalaqydbgvax2cdtfIdbalaDydbgiax2cdtfIdbaeavam2cdtfgvIdwaeaiam2cdtfgiIdw:tgCaCNavIdbaiIdb:tgCaCNavIdlaiIdl:tgCaCNMM:rMMgCaQaCaQ9EgvEhQakaLavEhLaqclfhqaDclfhDaoakcefgk9hmbkJbbbbhCdnaeawc;abfaLcdtgqfydbgkam2cdtfgDIdwaeawc;Gbfaqfydbgvam2cdtfgqIdwgH:tgXaXNaDIdbaqIdbgA:tg8Aa8ANaDIdlaqIdlgE:tgOaONMMgKJbbbb9ETmbaK:rgCalakax2cdtfIdbMalavax2cdtfIdb:taCaCM:vhCkaQJbbbZNhKaXaCNaHMhHaOaCNaEMhOa8AaCNaAMhAdnadTmbcbhqarhkinaqhDdnarTmbakydbhDkdnalaDax2cdtfIdbg3aeaDam2cdtfgDIdwaH:tgQaQNaDIdbaA:tgCaCNaDIdlaO:tgXaXNMMg5:rgEMg8EaK9ETmbJbbbbh8Adna5Jbbbb9ETmba8EaK:taEaEM:vh8Aka8AaQNaHMhHa8AaXNaOMhOa8AaCNaAMhAa3aKaEMMJbbbZNhKkakclfhkadaqcefgq9hmbkkabaKUdxabaHUdwabaOUdlabaAUdbawcjef8Kjjjjbk:reevu8Jjjjjbcj8W9Rgr8Kjjjjbaici2hwcbhDdnaiTmbarhiawhqinaiaeadRbbgkcdtfydbBdbaDakcefgkaDak0EhDaiclfhiadcefhdaqcufgqmbkkabarawaeaDalaoz:jjjjbarcj8Wf8Kjjjjbk:Eeeeu8Jjjjjbca9Rgo8Kjjjjbab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbdnadTmbaocbBd3ao9cb83iwao9cb83ibaoaeadaialaoc3falEavcbalEcrcbz:kjjjbabao8Pib83dbabao8Piw83dwkaocaf8Kjjjjbk::meQu8Jjjjjbcjz9Rgv8KjjjjbcbhoavcjPfcbaez:rjjjb8Aavcjxfcbaez:rjjjb8AdnaiTmbadhoaihrinavcjxfaoRbbfgwawRbbcef86bbavcjxfaocefRbbfgwawRbbcef86bbavcjxfaocdfRbbfgwawRbbcef86bbaocifhoarcufgrmbkcbhDcjehoadhqcehkindndnalTmbcbhxcuhmaqhrakhwcuhPinawcufamaoavcjPfarcefRbbgsfRbb9RcFeGgzci6aoavcjPfarRbbgHfRbb9RcFeGgOci6faoavcjPfarcdfRbbgAfRbb9RcFeGgCci6fgXcOtaOcFr7azaCf9RcwtVavcjxfaAfRbbgzavcjxfaHfRbbgHavcjxfasfRbbgsaHas6Egsazas6EcFe7VgsaP9kgzEhmaXcd6gHaxcefgOal9iVce9hmdasaPazEhPaxaOaHEhxarcifhrawai6hsawcefhwasmbxdkkcuhmaqhrakhwcuhxinawcufamaoavcjPfarcefRbbfRbb9RcFeGci6aoavcjPfarRbbfRbb9RcFeGci6faoavcjPfarcdfRbbfRbb9RcFeGci6fgPax9kgsEhmaPce0meaPaxasEhxarcifhrawai6hPawcefhwaPmbkkadamci2fgrcdfRbbhwarcefRbbhxarRbbhPadaDci2fgrcifaramaD9Rci2zNjjjb8AaPavcjPffaocefgo86bbaPavcjxffgmamRbbcuf86bbaxavcjPffao86bbaxavcjxffgmamRbbcuf86bbarcdfaw86bbarcefax86bbaraP86bbawavcjPffao86bbawavcjxffgrarRbbcuf86bbaqcifhqakcefhkaDcefgDai9hmbkcbhzdnalcb9mmbcbhsavcjPfcbaez:rjjjb8Aadcvfhlinadasci2fgxcefgDRbbhoaxcdfgqRbbhrdndnavcjPfaxRbbgmfRbbmbavcjPfarfRbbhwdndndnavcjPfaofRbbTmbawcFeGTmexikawcFeGmdascefgAai9pmdasc980mdascifhQcbhLarcFeGhCamcFeGhXalhwcbhKcbhYinawcufRbbhPawRbbhOcehkdndnawc9:fRbbgHao9hmbaPcFeGamSmekdnaPcFeGao9hmbaOcFeGamSmekaHamSaOcFeGaoSGhkkceh8AaYceGhYdndnaHar9hmbaPcFeGaoSmekdnaPcFeGar9hmbaOcFeGaoSmekaHaoSaOcFeGarSGh8AkakaYVhYaLaHcFeGgHaXSaPcFeGgPaCSGaPaXSaOcFeGgPaCSGVaHaCSaPaXSGVVhLa8AaKceGVhKdnaAcefgPai9pmbawcifhwaAaQ6hHaPhAaHmekkaYTmeaKmekarhwaohPaohHarhOamhrxdkdnaYTaLVceGTmbaYaKTVaLVceGmekamhwarhParhHamhOaohrxekaohwamhPamhHaohOkavcjPfarfce86bbavcjPfawfce86bbaxaH86bbaqar86bbaDaO86bbavcjPfaPfce86bbalcifhlascefgsai9hmbkkavcFeaecetz:rjjjbhwaici2hrindnawadRbbgmcetfgx8Uebgocu9kmbaxaz87ebawcjlfazcdtfabamcdtfydbBdbazhoazcefhzkadao86bbadcefhdarcufgrmbkazcdthokabavcjlfaoz:qjjjb8Aavcjzf8KjjjjbkObabaiaeadcbz:njjjbk9teiucbcbyd;8:G:cjbgeabcifc98GfgbBd;8:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;8:G:cjbgeabcrfc94GfgbBd;8:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd;8:G:cjbge9Rcifc98GaefgbBd;8:G:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akk:3qeludndnadch6mbadTmeabaead;8qbbabskabaeSmbdnaeadabfgi9Rcbadcet9R0mbadTmeabaead;8qbbabskaeab7ciGhldndndnabae9pmbdnalTmbadhvabhixikdnabciGmbadhvabhixdkadTmiabaeRbb86bbadcufhvdnabcefgiciGmbaecefhexdkavTmiabaeRbe86beadc9:fhvdnabcdfgiciGmbaecdfhexdkavTmiabaeRbd86bdadc99fhvdnabcifgiciGmbaecifhexdkavTmiabaeRbi86biabclfhiaeclfheadc98fhvxekdnalmbdnaiciGTmbadTmlabadcufgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc9:fgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc99fgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc98fgdfaeadfRbb86bbkadcl6mbdnadc98fgocxGcxSmbaocd4cefciGhiaec98fhlabc98fhvinavadfaladfydbBdbadc98fhdaicufgimbkkaocx6mbaec9Wfhvabc9WfhoinaoadfgicxfavadfglcxfydbBdbaicwfalcwfydbBdbaiclfalclfydbBdbaialydbBdbadc9Wfgdci0mbkkadTmdadhidnadciGglTmbaecufhvabcufhoadhiinaoaifavaifRbb86bbaicufhialcufglmbkkadcl6mdaec98fhlabc98fhvinavaifgecifalaifgdcifRbb86bbaecdfadcdfRbb86bbaecefadcefRbb86bbaeadRbb86bbaic98fgimbxikkavcl6mbdnavc98fglc3Gc3Smbavalcd4cefcrGgdcdt9RhvinaiaeydbBdbaeclfheaiclfhiadcufgdmbkkalc36mbinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfaeczfydbBdbaicCfaecCfydbBdbaicKfaecKfydbBdbaic3faec3fydbBdbaecafheaicafhiavc9Gfgvci0mbkkavTmbdndnavcrGgdmbavhlxekavc94GhlinaiaeRbb86bbaicefhiaecefheadcufgdmbkkavcw6mbinaiaeRbb86bbaicefaecefRbb86bbaicdfaecdfRbb86bbaicifaecifRbb86bbaiclfaeclfRbb86bbaicvfaecvfRbb86bbaicofaecofRbb86bbaicrfaecrfRbb86bbaicwfhiaecwfhealc94fglmbkkabkk:pedbcj:GdktFFuuFFuuFFuubbbbFFuFFFuFFFuFbbbbbbjZbbbbbbbbbbbbbbjZbbbbbbbbbbbbbbjZ86;nAZ86;nAZ86;nAZ86;nA:;86;nAZ86;nAZ86;nAZ86;nA:;86;nAZ86;nAZ86;nAZ86;nA:;bc;0:Gdkxebbbdbbbj:qbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,a=WebAssembly.instantiate(i(n),{}).then(function(g){t=g.instance,t.exports.__wasm_call_ctors()});function i(g){for(var h=new Uint8Array(g.length),p=0;p<g.length;++p){var y=g.charCodeAt(p);h[p]=y>96?y-97:y>64?y-39:y+4}for(var S=0,p=0;p<g.length;++p)h[S++]=h[p]<60?e[h[p]]:(h[p]-60)*64+h[++p];return h.buffer.slice(0,S)}function r(g){if(!g)throw new Error("Assertion failed")}function s(g){return new Uint8Array(g.buffer,g.byteOffset,g.byteLength)}var o=48,c=16;function l(g,h){var p=g.meshlets[h*4+0],y=g.meshlets[h*4+1],S=g.meshlets[h*4+2],x=g.meshlets[h*4+3];return{vertices:g.vertices.subarray(p,p+S),triangles:g.triangles.subarray(y,y+x*3)}}function d(g,h,p,y,S,x,_,M,v,w){var I=t.exports.sbrk,T=t.exports.meshopt_buildMeshletsBound(h.length,x,_),N=I(T*c),D=I(h.length*4),C=I(h.length),L=I(h.byteLength),O=I(p.byteLength),j=new Uint8Array(t.exports.memory.buffer);j.set(s(h),L),j.set(s(p),O);var F=g(N,D,C,L,h.length,O,y,S,x,_,M,v,w);j=new Uint8Array(t.exports.memory.buffer);for(var X=j.subarray(N,N+F*c),G=new Uint32Array(X.buffer,X.byteOffset,X.byteLength/4).slice(),$=0;$<F;++$){var oe=G[$*4+0],de=G[$*4+1],y=G[$*4+2],Ue=G[$*4+3];t.exports.meshopt_optimizeMeshlet(D+oe*4,C+de,Ue,y)}var Y=F?G[(F-1)*4+0]+G[(F-1)*4+2]:0,se=F?G[(F-1)*4+1]+G[(F-1)*4+3]*3:0,_e={meshlets:G,vertices:new Uint32Array(j.buffer,D,Y).slice(),triangles:new Uint8Array(j.buffer,C,se).slice(),meshletCount:F};return I(N-I(0)),_e}function u(g){var h=new Float32Array(t.exports.memory.buffer,g,o/4);return{centerX:h[0],centerY:h[1],centerZ:h[2],radius:h[3],coneApexX:h[4],coneApexY:h[5],coneApexZ:h[6],coneAxisX:h[7],coneAxisY:h[8],coneAxisZ:h[9],coneCutoff:h[10]}}function f(g,h,p,y){var S=t.exports.sbrk,x=[],_=S(h.byteLength),M=S(g.vertices.byteLength),v=S(g.triangles.byteLength),w=S(o),I=new Uint8Array(t.exports.memory.buffer);I.set(s(h),_),I.set(s(g.vertices),M),I.set(s(g.triangles),v);for(var T=0;T<g.meshletCount;++T){var N=g.meshlets[T*4+0],D=g.meshlets[T*4+1],C=g.meshlets[T*4+3];t.exports.meshopt_computeMeshletBounds(w,M+N*4,v+D,C,_,p,y),x.push(u(w))}return S(_-S(0)),x}function b(g,h,p,y){var S=t.exports.sbrk,x=S(o),_=S(g.byteLength),M=S(h.byteLength),v=new Uint8Array(t.exports.memory.buffer);v.set(s(g),_),v.set(s(h),M),t.exports.meshopt_computeClusterBounds(x,_,g.length,M,p,y);var w=u(x);return S(x-S(0)),w}function m(g,h,p,y,S){var x=t.exports.sbrk,_=x(o),M=x(g.byteLength),v=y?x(y.byteLength):0,w=new Uint8Array(t.exports.memory.buffer);w.set(s(g),M),y&&w.set(s(y),v),t.exports.meshopt_computeSphereBounds(_,M,h,p,v,y?S:0);var I=u(_);return x(_-x(0)),I}return{ready:a,supported:!0,buildMeshlets:function(g,h,p,y,S,x){r(g.length%3==0),r(h instanceof Float32Array),r(h.length%p==0),r(p>=3),r(y>=3&&y<=256),r(S>=1&&S<=512),x=x||0;var _=g.BYTES_PER_ELEMENT==4?g:new Uint32Array(g);return d(t.exports.meshopt_buildMeshletsFlex,_,h,h.length/p,p*4,y,S,S,x,0)},buildMeshletsFlex:function(g,h,p,y,S,x,_,M){r(g.length%3==0),r(h instanceof Float32Array),r(h.length%p==0),r(p>=3),r(y>=3&&y<=256),r(S>=1&&x<=512),r(S<=x),_=_||0,M=M||0;var v=g.BYTES_PER_ELEMENT==4?g:new Uint32Array(g);return d(t.exports.meshopt_buildMeshletsFlex,v,h,h.length/p,p*4,y,S,x,_,M)},buildMeshletsSpatial:function(g,h,p,y,S,x,_){r(g.length%3==0),r(h instanceof Float32Array),r(h.length%p==0),r(p>=3),r(y>=3&&y<=256),r(S>=1&&x<=512),r(S<=x),_=_||0;var M=g.BYTES_PER_ELEMENT==4?g:new Uint32Array(g);return d(t.exports.meshopt_buildMeshletsSpatial,M,h,h.length/p,p*4,y,S,x,_)},extractMeshlet:function(g,h){return r(h>=0&&h<g.meshletCount),l(g,h)},computeClusterBounds:function(g,h,p){r(g.length%3==0),r(g.length/3<=512),r(h instanceof Float32Array),r(h.length%p==0),r(p>=3);var y=g.BYTES_PER_ELEMENT==4?g:new Uint32Array(g);return b(y,h,h.length/p,p*4)},computeMeshletBounds:function(g,h,p){return r(h instanceof Float32Array),r(h.length%p==0),r(p>=3),f(g,h,h.length/p,p*4)},computeSphereBounds:function(g,h,p,y){return r(g instanceof Float32Array),r(g.length%h==0),r(h>=3),r(!p||p instanceof Float32Array),r(!p||p.length%y==0),r(!p||y>=1),r(!p||g.length/h==p.length/y),y=y||0,m(g,g.length/h,h*4,p,y*4)}}})();var lS=(function(){var n="b9H79Tebbbe9vx9Geueu9Geub9Gbb9Gkuuuuuuuuuuub9Gouuuuuub9Gwuuuuuu9999b9Giuuueu9Ge98e999Gvuuuuueu9Gd99ueu9Ge99e999Gd98ue98isPdilvboberrwDqklve9Weiiviebeoweuecj:Gdkr9Avo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbK9TW79O9V9Wt9F9NW9UWV9HtW9u9H9U9NW9Ut7beL9TW79O9V9Wt9F9NW9UWV9HtW9o9VV9T9H27bil79IV9RblDwebcekdorq;X9PPdbk;e8EvHuw99euv99wu8Jjjjjbc;Wb9Rgk8Kjjjjbakcxfcbc;Kbz:fjjjb8AakcualcdtalcFFFFi0Ecbyd:W:2:cjbHjjjjbbgxBdxakceBd2adci9Uhmalcd4alfhPcehsinasgzcethsazaP6mbkakcuazcdtgsazcFFFFi0Ecbyd:W:2:cjbHjjjjbbgPBdzakcdBd2aPcFeasz:fjjjbhHaDcd4hOarcd4hAavcd4hCdnalTmbazcufhrcbhvindndnaHcbaiavaC2cdtfgzydlgDaDcjjjj94SEgPcH4cbaoavaA2cdtfgsydlgXcs4aXcjjjj94SE7aP7c:F:b:DD2cbazydbgQaQcjjjj94SEgPcH4cbasydbgLcs4aLcjjjj94SE7aP7c;D;O:B8J27cbazydwgKaKcjjjj94SEgzcH4cbasydwgYcs4aYcjjjj94SE7az7c:3F;N8N27awavaO2cdtfgzydlg8AazydbgE7cFFFFrGgzcm4az7c:fjjK27arGgPcdtfgzydbgscuSmba8A::h3aE::h5aY::h8EaX::h8FaL::haaK::hhaD::hgaQ::h8JcehDinaDhzdnaiasaC2cdtfgDIdba8J9CmbaDIdlag9CmbaDIdwah9CmbaoasaA2cdtfgDIdbaa9CmbaDIdla8F9CmbaDIdwa8E9CmbawasaO2cdtfgDIdba59CmbaDIdla39BmikazcefhDaHaPazfarGgPcdtfgzydbgscu9hmbkkazavBdbavhskaxavcdtfasBdbavcefgval9hmbkkcbhPaHcbyd:0:2:cjbH:bjjjbbakceBd2ak9cb83ibakaeadaxalakcxfz:cjjjbcuamcltadcFFFFd0Ecbyd:W:2:cjbHjjjjbbh8Kakcxfakyd2gKcdtfa8KBdbakaKcefgYBd2dnadci6mbaehsa8KhzamhvindndnaeTmbascwfydbhDasclfydbhHasydbhrxekaPcdfhDaPcefhHaPhrkJbbbbh8JJbbbbJbbbbJbbbbJbbbbJbbjZJbbj:;awaHaO2cdtfgXIdbawaraO2cdtfgQIdbga:tawaDaO2cdtfgLIdlaQIdlgh:tggNaXIdlah:tghaLIdbaa:tN:tgaJbbbb9EEaaJbbbb9BEg5aiaraC2cdtfgrIdwgaaiaHaC2cdtfgHIdwg39BEa5arIdlg8FaHIdlg8L9BEa5arIdbg8EaHIdbg8M9BEg5aaaiaDaC2cdtfgDIdwg8N9BEa5a8FaDIdlgy9BEa5a8EaDIdbg8P9BEg5a3a8N9BEa5a8Lay9BEa5a8Ma8P9BEh5dnaga3aa:tNaha8Naa:tN:tgaaaNaga8Ma8E:tNaha8Pa8E:tN:tg8Ea8ENaga8La8F:tNahaya8F:tN:tggagNMMghJbbbb9Bmba5ah:r:vh8Jkazcxfa5Udbazcwfaaa8JNUdbazclfaga8JNUdbaza8Ea8JNUdbascxfhsazczfhzaPcifhPavcufgvmbkkcbhzakcxfaYcdtfcuadcdtadcFFFFi0Ecbyd:W:2:cjbHjjjjbbgDBdbakaKcdfgPBd2dnadTmbaDhsinasazBdbasclfhsadazcefgz9hmbkkakcxfaPcdtfcuamcdtadcFFFF970Ecbyd:W:2:cjbHjjjjbbgvBdbakaKcifgzBd2akcxfazcdtfamcbyd:W:2:cjbHjjjjbbgYBdbakaKclfBd2dnadci6mba8KcxfhsavhPcbhzinaPazBdbaYazfcdcbasIdbg8JJbbbb9DEa8JJbbbb9EV86bbaPclfhPasczfhsamazcefgz9hmbkkdnalTmbcbhIakydlh8Rakydbh8SinaIcdthzdna8SaIcefgIcdtfydbgsa8SazfydbgzSmbasaz9RhQa8RazcdtfhLcbhRinaLaRcdtfg8Uydbgzcd4g8Vci2g8WazciGcdtgsyd:e:G:cjbfhza8Wasydj:G:cjbfhsdnaeTmbaeazcdtfydbhzaeascdtfydbhskdnaRcefgRaQ9pmbaxazcdtfydbhKaxascdtfydbhEaYa8Vfh8Aava8Vcdtfh8XaRhwinaLawcdtfgXydbgzcd4gsci2gOazciGcdtgzyd:e:G:cjbfhPaOazydj:G:cjbfhzdnaeTmbaeaPcdtfydbhPaeazcdtfydbhzkdndnaxazcdtfydbaKSmbaxaPcdtfydbaE9hmekaYasfRbbgza8ARbbgPVciSmbdnazaPGmba8VhPdna8Va8XydbgzSmba8XhHinaHavazgPcdtfgrydbgzBdbarhHaPaz9hmbkkdnasavascdtfgHydbgzSmbinaHavazgscdtfgrydbgzBdbarhHasaz9hmbkkaPasSmbaYasfgHRbbaYaPfgzRbbVciSmeavascdtfaPBdbazazRbbaHRbbV86bbkdna8UydbciGa8WfgsaDascdtfgPydbgzSmbinaPaDazgscdtfgHydbgzBdbaHhPasaz9hmbkkdnaXydbciGaOfgPaDaPcdtfgHydbgzSmbinaHaDazgPcdtfgrydbgzBdbarhHaPaz9hmbkkasaPSmbaDaPcdtfasBdbkawcefgwaQ9hmbkkaRaQ9hmbkkaIal9hmbkkdnadTmbcbhrinarhsdnaraDarcdtfgwydbgzSmbawhPinaPaDazgscdtfgHydbgzBdbaHhPasaz9hmbkkawasBdbarcefgrad9hmbkcbh8Vabcbadcltz:fjjjbhQdnadci6mbaqceGhKaDhLaeh8Acbh8Windna8Ka8WcltfgPIdxJbbbb9Bmbaea8Wci2gEcdtfhXcbhsa8VhwinaQaLasfydbcltfhzdndnaeTmba8AasfydbhHaXasc:e:G:cjbfydbcdtfydbhOaXascj:G:cjbfydbcdtfydbhxxekasc:e:G:cjbfydbaEfhOascj:G:cjbfydbaEfhxawhHkazaPIdbghaoaHaA2cdtfgrIdbg8JaPIdwg8EarIdwggNaha8JNaPIdlg5arIdlghNMMgaN:tg8FJbbbbJbbjZa8EagaaN:tg8Ea8ENa8Fa8FNa5ahaaN:tgaaaNMMg8F:r:va8FJbbbb9BEJ;As6nJbbjZaiaxaC2cdtfgrIdwaiaHaC2cdtfgHIdwg3:tg8Faga8FagNarIdbaHIdbg8L:tg8Ma8JNaharIdlaHIdlg8N:tgyNMMg8FN:tg5aiaOaC2cdtfgHIdwa3:tg3aga3agNaHIdba8L:tg8Pa8JNahaHIdla8N:tg8NNMMg3N:tggNa8Ma8Ja8FN:tg8La8Pa8Ja3N:tg8JNayaha8FN:tg8Fa8Naha3N:tghNMMJbbbbJbbjZa5a5Na8La8LNa8Fa8FNMMagagNa8Ja8JNahahNMMNg8J:rgg:va8JJbbbb9BENgh:lg8Ja8JJbbjZ9EEg8Ja8JJ7;A9s89NJ:L9t9s::MNJ;ob;jZMJbbjZa8J:t:rNg8J:ta8JahJbbbb9DENg8Jaga8JNaKEg8JNazIdbMUdbazaaa8JNazIdlMUdlaza8Ea8JNazIdwMUdwawcefhwasclfgscx9hmbkkaLcxfhLa8Acxfh8Aa8Vcifh8Va8Wcefg8Wam9hmbkcbhrinarhsdnaravarcdtfgPydbgzSmbinaPavazgscdtfgHydbgzBdbaHhPasaz9hmbkkaQarc8W2fgzc3fJbbjZJbbj:;aYasfRbbceGEg8JUdbazc8Sfa8JUdbaza8JUdxarcefgram9hmbkkaqcdGhvcbhsaDhPaQhzindnasaPydb9hmbdndnazcwfgHIdbg8Ja8JNazIdbggagNazclfgrIdbghahNMMgaJbbbb9BmbaHa8JJbbjZaa:r:vgaNUdbarahaaNUdbazagaaNg8JUdbxekaHa8JJbbbbNUdbarahJbbbbNUdbazagJbbbbNg8JUdba8JJbbjZavEh8Jkaza8JUdbkaPclfhPazczfhzadascefgs9hmbkcbhzaQhsindnazaDydbgPSmbasaQaPcltfgPydwBdwasaP8Pdb83dbkaDclfhDasczfhsadazcefgz9hmbkkdnakyd2gsTmbascdtakcxffc98fhzinazydbcbyd:0:2:cjbH:bjjjbbazc98fhzascufgsmbkkakc;Wbf8Kjjjjbk;:levucualcefgocdtaocFFFFi0Ecbyd:W:2:cjbHjjjjbbhoavavyd9GgrcdtfaoBdbavarcefBd9GabaoBdbcuadcdtadcFFFFi0Ecbyd:W:2:cjbHjjjjbbhoavavyd9GgrcdtfaoBdbavarcefBd9GabaoBdlabydbclfcbalcdtz:fjjjbhoadci9UhwdnadTmbdnaeTmbaehvadhrinaoaiavydbcdtfydbcdtfgDaDydbcefBdbavclfhvarcufgrmbxdkkadhraihvinaoavydbcdtfgDaDydbcefBdbavclfhvarcufgrmbkkdnalTmbcbhraohvinavydbhDavarBdbavclfhvaDarfhralcufglmbkkdnadci6mbabydlhrcbhlcdhvindndnaeTmbaiaealfgqydbcdtfhDaiaqcwfydbcdtfhdaiaqclfydbcdtfhqxekaialfgDcwfhdaDclfhqkadydbhdaqydbhqaoaDydbcdtfgDaDydbgDcefBdbaraDcdtfavc9:fBdbaoaqcdtfgDaDydbgDcefBdbaraDcdtfavcufBdbaoadcdtfgDaDydbgDcefBdbaraDcdtfavBdbalcxfhlavclfhvawcufgwmbkkabydbcbBdbk:SEvxui99duv99xu8Jjjjjbc;Wb9Rgw8Kjjjjbawcxfcbc;Kbz:fjjjb8AawcualcdtalcFFFFi0Ecbyd:W:2:cjbHjjjjbbgDBdxawceBd2adci9Uhqalcd4alfhkaoz:mjjjbhocehxinaxgmcethxamak6mbkawcuamcdtgxamcFFFFi0Ecbyd:W:2:cjbHjjjjbbgkBdzawcdBd2akcFeaxz:fjjjbhPavcd4hsdnalTmbamcufhzcbhHindndnaPcbaiaHas2cdtfgmydlgvavcjjjj94SEgxcH4ax7c:F:b:DD2cbamydbgOaOcjjjj94SEgxcH4ax7c;D;O:B8J27cbamydwgAaAcjjjj94SEgmcH4am7c:3F;N8N27azGgkcdtfgmydbgxcuSmbaA::hCav::hXaO::hQcehvinavhmdnaiaxas2cdtfgvIdbaQ9CmbavIdlaX9CmbavIdwaC9BmikamcefhvaPakamfazGgkcdtfgmydbgxcu9hmbkkamaHBdbaHhxkaDaHcdtfaxBdbaHcefgHal9hmbkkcbhkaPcbyd:0:2:cjbH:bjjjbbawceBd2aw9cb83ibawaeadaDalawcxfz:cjjjbcuaqcltadcFFFFd0Ecbyd:W:2:cjbHjjjjbbhLawcxfawyd2gKcdtfaLBdbawaKcefgOBd2dnadci6mbaehxaLhmaqhHindndnaeTmbaxcwfydbhzaxclfydbhvaxydbhPxekakcdfhzakcefhvakhPkJbbbbhQdnaiavas2cdtfgvIdbaiaPas2cdtfgPIdbgX:tgYaiazas2cdtfgzIdlaPIdlgC:tg8ANavIdlaC:tgCazIdbaX:tgEN:tgXaXNaCazIdwaPIdwg3:tg5NavIdwa3:tg3a8AN:tgCaCNa3aENaYa5N:tgYaYNMMg8AJbbbb9BmbJbbjZa8A:r:vhQkamcxfa8AJbbbb9CBdbamcwfaXaQNUdbamclfaYaQNUdbamaCaQNUdbaxcxfhxamczfhmakcifhkaHcufgHmbkkcbhmawcxfaOcdtfcuadcdtg8EadcFFFFi0Ecbyd:W:2:cjbHjjjjbbgvBdbawaKcdfg8FBd2dnadTmbavhxinaxamBdbaxclfhxadamcefgm9hmbkkdnalTmbcbhaawydlhhawydbhginaacdthmdnagaacefgacdtfydbgxagamfydbgmSmbaxam9RhAahamcdtfh8Jcbh8Kina8Ja8Kcdtfg8Lydbgmcd4gkci2g8MamciGcdtgxyd:e:G:cjbfhma8Maxydj:G:cjbfhxdnaeTmbaeamcdtfydbhmaeaxcdtfydbhxkdna8Kcefg8KaA9pmbaLakcltfhOaDamcdtfydbh8NaDaxcdtfydbhya8KhHina8JaHcdtfg8Pydbgmcd4gkci2gzamciGgPcdtgmyd:e:G:cjbfhxazamydj:G:cjbfhmdnaeTmbaeaxcdtfydbhxaeamcdtfydbhmkdndnaDamcdtfydba8NSmbaDaxcdtfydbay9hmekaOIdwaLakcltfgmIdwNaOIdbamIdbNaOIdlamIdlNMMao9ETmbaOydxamydx9hmbdna8LydbciGa8MfgxavaxcdtfgkydbgmSmbinakavamgxcdtfgPydbgmBdbaPhkaxam9hmbka8PydbciGhPkdnaPazfgkavakcdtfgPydbgmSmbinaPavamgkcdtfgzydbgmBdbazhPakam9hmbkkaxakSmbavakcdtfaxBdbkaHcefgHaA9hmbkka8KaA9hmbkkaaal9hmbkkdndndnadTmbcbhzinazhxdnazavazcdtfgHydbgmSmbaHhkinakavamgxcdtfgPydbgmBdbaPhkaxam9hmbkkaHaxBdbazcefgzad9hmbkcbh8Mabcbadcx2z:fjjjbh8Padcd9nmeavhAaeh8NcbhyinaLaycltfhkaeayci2g8JcdtfhDcbhxa8MhHina8PaAaxfydbcx2fhmdndnaeTmba8NaxfydbhzaDaxc:e:G:cjbfydbcdtfydbhOaDaxcj:G:cjbfydbcdtfydbhPxekaxc:e:G:cjbfydba8JfhOaxcj:G:cjbfydba8JfhPaHhzkamakIdbaiaPas2cdtfgPIdwaiazas2cdtfgzIdwgC:tgoaoNaPIdbazIdbgY:tgQaQNaPIdlazIdlg8A:tgXaXNMMaiaOas2cdtfgPIdwaC:tgCaCNaPIdbaY:tgYaYNaPIdla8A:tg8Aa8ANMMNgE:rg3J;As6nJbbjZaoaCNaQaYNaXa8ANMMJbbbbJbbjZa3:vaEJbbbb9BENgQ:lgoaoJbbjZ9EEgoaoJ7;A9s89NJ:L9t9s::MNJ;ob;jZMJbbjZao:t:rNgo:taoaQJbbbb9DENgoNamIdbMUdbamakIdlaoNamIdlMUdlamakIdwaoNamIdwMUdwaHcefhHaxclfgxcx9hmbkaAcxfhAa8Ncxfh8Na8Mcifh8MaycefgyaqSmdxbkkabcbadcx2z:fjjjb8Axekcbhxavhka8Phmindnaxakydb9hmbJbbbbhodnamcwfgPIdbgQaQNamIdbgXaXNamclfgzIdbgCaCNMMgYJbbbb9BmbJbbjZaY:r:vhokaPaQaoNUdbazaCaoNUdbamaXaoNUdbkakclfhkamcxfhmadaxcefgx9hmbkkdnarJbbbb9ETmbawcxfa8Fcdtfcuadcltg8Pa8EcFFFFi0Ecbyd:W:2:cjbHjjjjbbg8JBdbdndnar:ngo:lJbbb9p9DTmbao:Ohmxekcjjjj94hmkaKcifh8Famce9imbamcqamcq9iEh8Nadci6hLcbhAina8Jcba8Pz:fjjjbhPdnaLmbcbhDavhOinavaDcx2fhecbhxinabaOaxfydbgzcx2fgmIdwhoabaeaxcj:G:cjbfydbcdtfydbgHcx2fgkIdwhQamIdbhXakIdbhCamIdlhYakIdlh8AaPazcltfgmamIdxJbbjZMUdxamamIdbaCaX:taoaQNaXaCNaYa8ANMMgXaXNJbbbbaXJbbbb9EEgXNgCMUdbamamIdla8AaY:taXNgYMUdlamaQao:taXNgoamIdwMUdwaPaHcltfgmamIdxJbbjZMUdxamamIdbaC:tUdbamamIdlaY:tUdlamamIdwao:tUdwaxclfgxcx9hmbkaOcxfhOaDcefgDaq9hmbkkdnadTmbaraA:Z:tgoJbbjZaoJbbjZ9DEJbbbZNh8AcbhxavhkabhzaPhmindnaxakydb9hmbamcxfIdbgQJbbbb9ETmbJbbbbhodnamcwfIdba8AaQ:vgQNazcwfgPIdbMgXaXNamIdbaQNazIdbMgCaCNamclfIdbaQNazclfgHIdbMgQaQNMMgYJbbbb9BmbJbbjZaY:r:vhokaPaXaoNUdbaHaQaoNUdbazaCaoNUdbkakclfhkazcxfhzamczfhmadaxcefgx9hmbkkaAcefgAa8N9hmbkkdnadTmbcbhmabhxindnamavydbgkSmbaxabakcx2fgkydwBdwaxak8Pdb83dbkavclfhvaxcxfhxadamcefgm9hmbkkdna8FTmba8Fcdtawcxffc98fhminamydbcbyd:0:2:cjbH:bjjjbbamc98fhma8Fcufg8Fmbkkawc;Wbf8Kjjjjbk9teiucbcbyd:4:2:cjbgeabcifc98GfgbBd:4:2:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd:4:2:cjbgeabcrfc94GfgbBd:4:2:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd:4:2:cjbge9Rcifc98GaefgbBd:4:2:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akk9pee98abab:Igbabab:Ige:Iab9e9P9q;U;G9c:t;58::I9e8N8Es;O:h;a9w:;:G:Iae9e9c86v;H9t9v:LZ:Iab9e:b9ExpFF;F:;:I9ebbbbbb;WZ:G:G:G:2k0ed98ababab:Ige:Igdaeae:I:Iae9e:NS87:m:h;n;g8::I9et;N;k;I;5bI:;:G:Iadae9e:Y;79U:jzH:bZ:I9e93:S;l9u9v9v;f:;:G:Iab:G:G:2k:K8Flqud98zul988Jjjjjbc:Wl9Rgv8Kjjjjbcbhoadc99fcK9Tgrcbarcb9kEgwc9O2adfhDdnalcdtc:q:G:cjbfydbgqaicufgkfgdcb9imbawak9RhxdnadTmbaqaifgdceGhmawcdtaicdt9Rc:O:G:cjbfhradc9:GhPavc;adfhdcbhoin9ebbbbbbbbhs9ebbbbbbbbhzdnaxaofgHcb9imbarc98fydb:3hzkadaz85ibdnaHcu9imbarydb:3hskadcwfas85ibadczfhdarcwfhraPaocdfgo9hmbkamTmeaxaofhxkdndnaxcb9omb9ebbbbbbbbhzxekaxcdtyd:G:G:cjb:3hzkavc;adfaocitfaz85ibkaDc9OfhOcbhdaqcbaqcb9kEhmaic;:FFFrGhHaiceGhAaicitavc;adffc9WfhPinadhxdndnaice9omb9ebbbbbbbbhzxekcbhr9ebbbbbbbbhzdnakTmbaPhdabhoinaocwf8Ribad8Rib:Iao8Ribadcwf8Rib:Iaz:G:Ghzadc9WfhdaoczfhoaHarcdfgr9hmbkaATmekabarcitf8Ribavc;adfaxakfar9Rcitf8Rib:Iaz:Ghzkavaxcitfaz85ibaPcwfhPaxcefhdaxam9hmbkaic;:FFFrGhHaiceGhCc8VaD9RhXc8WaD9RhQavc;Gifc98fgLaqcdtfhKawcdtc:G:G:cjbfhwavc;adfc94fhYavc;Gifc9Wfh8Aavc9WfhEaDc9Nfh3aqhxdninavaxcitgdf8Ribhzdnaxce9imbcbhrdndnaxce9hmbaxhdxekaxceGhmaxc;:FFFrGhPaEadfhdcbhravc;Gifhoinaoaz9ebbbbbb9W8::I;8d:3gs9ebbbbbb9W;b:Iaz:G;8dBdbaoclfadcwf8Ribas:Ggz9ebbbbbb9W8::I;8d:3gs9ebbbbbb9W;b:Iaz:G;8dBdbad8Ribas:Ghzaocwfhoadc9WfhdaParcdfgr9hmbkamTmeaxar9Rhdkavc;Gifarcdtfaz9ebbbbbb9W8::I;8d:3gs9ebbbbbb9W;b:Iaz:G;8dBdbavadcitfc94f8Ribas:GhzkazaOz:njjjbgz9ebbbbbb;aZ:I:C9ebbbbbba;a:Iaz:Ggzaz;8dg5:3:HhzdndndndndnaOce9ig8Embavc;Gifaxcdtfc98fgdadydbgdadaQ91gdaQt9RgoBdbaoaX91h8Fada5fh5xekaOmeavc;Gifaxcdtfc98fydbcL91h8Fka8Fce9imdxekcdh8Faz9ebbbbbb;GZ9Mmbcbh8Fxekcehodnaxce9imbcbhrcbhPdnaxceSmbaxceGhaaxc;:FFFrGhAcbhravc;GifhdcbhPinadydbhodndndndnaPTmbcFFFrhPxekaoTmecjjjwhPkadaPao9RBdbcbhPxekcehPkadclfgmydbhodndndndnaPmbcFFFrhPxekaoTmecjjjwhPkamaPao9RBdbcehPcbhoxekcbhPcehokadcwfhdaAarcdfgr9hmbkaaTmekavc;GifarcdtfgrydbhddndnaPTmbcFFFrhoxekcehoadTmecjjjwhokaraoad9RBdbcbhokdna8EmbcFFFihddndna3PdebdkcFFFehdkavc;Gifaxcdtfc98fgrarydbadGBdbka5cefh5a8Fcd9hmb9ebbbbbb;WZaz:Hhzcdh8Faombaz9ebbbbbb;WZaOz:njjjb:Hhzkdnaz9ebbbbbbbb9Imbdnaxaq9mmbaxaq9RgdciGhrcbhoaxhPdndnaqax9Rc980mbadc98Ghma8AaxcdtfhdcbhoaxhPinadydbadclfydbadcwfydbadcxfydbaoVVVVhoadc9WfhdaPc98fhPamc98fgmmbkarTmekaLaPcdtfhdinadydbaoVhoadc98fhdarcufgrmbkkaoTmbavc;Gifaxcdtfc98fhdinaxcufhxaOc9OfhOadydbhoadc98fhdaoTmbxlkkaKhdaxhPinaPcefhPadydbhoadc98fhdaoTmbkaYaiaxfcitfhminavc;adfaxaifgAcitfawaxcefgxcdtfydb:385ibdndnaice9omb9ebbbbbbbbhzxekcbhr9ebbbbbbbbhzdnakTmbamhdabhoinaocwf8Ribad8Rib:Iao8Ribadcwf8Rib:Iaz:G:Ghzadc9WfhdaoczfhoaHarcdfgr9hmbkaCTmekabarcitf8Ribavc;adfaAar9Rcitf8Rib:Iaz:Ghzkavaxcitfaz85ibamcwfhmaxaP9imbkaPhxxekkdndnazcKaD9Rz:njjjbgz9ebbbbbb9Wc9MTmbavc;Gifaxcdtfaz9ebbbbbb9W8::I;8dgd:39ebbbbbb9W;b:Iaz:G;8dBdbaxcefhxaDhOxekaz;8dhdkavc;GifaxcdtfadBdbkdnaxcb9imb9ebbbbbb;WZaOz:njjjbhzdndnaxceGTmbaxhoxekavaxcitfazavc;Gifaxcdtfydb:3:I85ibaxcufhoaz9ebbbbbb9W8::IhzkdnaxTmbaocefhraocdtavc;Giffc98fhdaocitavfc94fhoinaoaz9ebbbbbb9W8::Igsadydb:3:I85ibaocwfazadclfydb:3:I85ibadc94fhdaoc9Wfhoas9ebbbbbb9W8::Ihzarc9:fgrmbkkavaxcitfhHaxhdindndnaqaxadgi9RgAaqaA9iEgdcb9omb9ebbbbbbbbhzxekadcefgociGhrdndnadci9pmbcbhd9ebbbbbbbbhzxekcbhPcbaoc98G9Rhm9ebbbbbbbbhzcbhdinadc1:2:cjbf8RibaHadfgocKf8Rib:Iadcj:2:cjbf8Ribaoczf8Rib:Iadc;4:1:cjbf8Ribaocwf8Rib:Iadc;W:1:cjbf8Ribao8Rib:Iaz:G:G:G:GhzadcafhdamaPc98fgP9hmbkarTmecbaP9Rhdkadcithdinadc;W:1:cjbf8RibaHadf8Rib:Iaz:Ghzadcwfhdarcufgrmbkkavc:GefaAcitfaz85ibaHc94fhHaicufhdaicb9kmbkkdndndndndnalPleddblk9ebbbbbbbbhhdnaxce9imbaxhddnaxceGTmbavc:Gefaxcitfgdc94fgoao8Ribgzad8Ribgs:Ggg85ibadasazag:H:G85ibaxcufhdkaxceSmbadcdfhoadcitavc:Geffc9Wfhdinadad8Ribgsadcwfgr8RibggadczfgH8Ribg8J:Ggz:Gg8K85ibaHa8Jagaz:H:G85ibarazasa8K:H:G85ibadc9Wfhdaoc9:fgocd9kmbkaxceSmbaxcefhoaxcitavc:Geffc94fhdinadad8Ribgzadcwfgr8Ribgs:Ggg85ibarasazag:H:G85ibadc94fhdaocufgocd0mbkaxcefhoavc:Gefaxcitfhd9ebbbbbbbbhhinahad8Rib:Ghhadc94fhdaocufgocd0mbkkav8Ri:Gehza8Fmdaeaz85ibaeah85izaeav8Ri:Oe85iwxikdndnaxcb9omb9ebbbbbbbbhzxekdndnaxciGci9hmb9ebbbbbbbbhzaxhoxekaxcefciGhravc:Gefaxcitfhd9ebbbbbbbbhzaxhoinaocufhoazad8Rib:Ghzadc94fhdarcufgrmbkkaxci6mbaocefhraocitavc:Geffc9OfhdinazadcKf8Rib:Gadczf8Rib:Gadcwf8Rib:Gad8Rib:Ghzadc9Gfhdarc98fgrmbkkaeaz:Aaza8FE85ibxdkdndnaxcb9omb9ebbbbbbbbhzxekdndnaxciGci9hmb9ebbbbbbbbhzaxhoxekaxcefciGhravc:Gefaxcitfhd9ebbbbbbbbhzaxhoinaocufhoazad8Rib:Ghzadc94fhdarcufgrmbkkaxci6mbaocefhraocitavc:Geffc9OfhdinazadcKf8Rib:Gadczf8Rib:Gadcwf8Rib:Gad8Rib:Ghzadc9Gfhdarc98fgrmbkkaeaz:Aaza8FE85ibav8Ri:Geaz:Hhzcehddnaxce9imbaxciGhodnaxcufci6mbaxc;8FFFrGhHavc:Gefcafhdcbhrinazadc9Of8Rib:Gadc9Wf8Rib:Gadc94f8Rib:Gad8Rib:GhzadcafhdaHarclfgr9hmbkaoTmearcefhdkavc:Gefadcitfhdinazad8Rib:Ghzadcwfhdaocufgombkkaeaz:Aaza8FE85iwxekaeaz:A85ibaeah:A85izaeav8Ri:Oe:A85iwkavc:Wlf8Kjjjjba5crGk:ediiue98eu8Jjjjjbcz9Rgd8Kjjjjbdndnab:8gicFFFFrGglc;A:F:K;Ul0mbaeab:7gvav9e:d;i;j9T8W9F;KZ:I9ebbbbbbUJ:G9ebbbbbbU;d:Ggv9ebbb9q;7h;5:;:I:Gav9e9J9I8A9H:0z9r:::I:G85ibav;8dhlxekdnalcjjj;8r6mbaeabab:t:785ibcbhlxekadalalcL4c;Q9:fgocLt9R:::785iwadcwfadaocecbz:kjjjbhlad8Ribhvdnaicu9kmbaeav:A85ibcbal9Rhlxekaeav85ibkadczf8Kjjjjbalk;piiiue99e988Jjjjjbcz9Rge8Kjjjjbdndnab:8gdcFFFFrGgic;A:F:K;6i0mbJbbjZhlaicjjj;mi6meab:7z1jjjbhlxekdnaic;r:N;T:dl0mbdnaic;K:x;Bjl6mb9eKR9e9u;7hDn9eKR9e9u;7hD;aadcb9iEab:7:Gz1jjjb:mhlxdkab:7hvdnadcu9kmbav9eKR9e9u;7h;5Z:Gz:jjjjbhlxdk9eKR9e9u;7h;5Zav:Hz:jjjjbhlxekdnaic;v;J1:hl0mbdnaic;G;B:;:fl6mb9eKR9e9u;7hYn9eKR9e9u;7hY;aadcb9iEab:7:Gz1jjjbhlxdkdnadcu9kmb9e;sh8Zu98;zO;aab:7:Hz:jjjjbhlxdkab:79e;sh8Zu98;zO;a:Gz:jjjjbhlxekdnaicjjj;8r6mbabab:thlxekabaecwfz:ljjjbhiae8RiwhvdndndndnaiciGPlbedibkavz1jjjbhlxikav:Az:jjjjbhlxdkavz1jjjb:mhlxekavz:jjjjbhlkaeczf8Kjjjjbalk:Uebdndnaecjw9imbab9ebbbbbb;Gu:IhbdnaecFs9pmbaec:b94fhexdkab9ebbbbbb;Gu:IhbaecpLaecpL6Ec:c9Wfhexekaec:b949kmbab9ebbbbbb9Gi:Ihbdnaec:49W9nmbaec;jrfhexekab9ebbbbbb9Gi:Ihbaec;W9Oaec;W9O0EcMsfhekabaecFrf:T9c80:g:;:Ikk;mQdbcj:Gdk:WQebbbdbbbbbbbebbbibbblbbblbbbobbb:d;5:Ib9e9o9Ub;88PXb;r9x8Nb;D80;1b9I;B;ab88:z:vbc:qJb9J9r;:b:7;E:Rb:39H;fb869U8Kb;s9n9cb6o;GbD;Q8Ub3M;rb;R5;:b8P:X3b;O8::Nb;181:cb9e:78Ub:C;P:eb:08M9Wbc9:9Fb;w:r85b9t:d85b:C;085b:l9F:eby;5:9b;48F87b;EF:xbs:yvbH8V;Vbq9A:lb9T8F9Tb;p9:BbD;l8NbS9p:3b:E9MZbR;Q9Fb:68N91b;L;R;hb8997;Xb;385rbM9s:kb;79R;Qb8F:X9Fbw9D:nb8Wi9wb97;8Sb;W:R9Rba:8;pbB;0:Ab;J:P5b9E9H:rbwE;Mb:f:zWb:GC9Fb:nn9Obj;yFb8N79nboo8Xb;k9wXb;j:O7b97;I9Gb9R:m;abY;e9hb;n9N;dbD;O;Cb9z:dIb:l4;eb:M3:wb9e:V;DbY9x;rb:L8:vbvrFb8Z9:Zb;c8Y;Ob:y9p;Eb:7998Yb8M89;db8E9R;Vb:F;49Eb818F86bu;Y;kb;X:h5b98:qhbf8K98b;v9U;6b8WR93bX87Jb:1C;gb;dY:Db:T;e;cb8S9ncbxb9Db:g99Sb;JGRb:B;g:Ab8Z9Ibb:0;s98b:0:N:xb839v;vb;x8:;2b:JzKb9n4;8b9K:DIb9W;x:Rb9J98;4b96:W9xbLX;Nb;a69wb87;w;zb:N:eUb8K8J;lb;w:k93b9A9u8Jbb8F:5b;XqEbY;o;Fb:F8XFb9M8Efb:z9x9Hb:S;79hb9:u;ybgW:3b8Y;O:jb;M:;9Gb;V;e;nb2BDb9DZ;ubQ;E;xb9y87;Eb;E:BMb;sgyby:g;Ob;I9y9nb;g;k8Ybw;JQb;G99;lbL;a9qb;Z5:NbK;G9Bb8UA80b:dO9Ib:d9ieb;1:o9Bb:T:Wub8E;P;Yb9i9kJbz9N;tb:Q;D;yb:U9F9cbf9H;obqy:Kb;t:z:0bo:M;Yb9C93ub:J;c:db9H881b:k794b:V:m9Ab9V;x:9bR:M9Jb;0:;;lb:n:b;Vb8M;b9Nb9v;kTb;k;zBby:O;sb;c9H:nbO;j93bl8MCbOS:Bb;e9z;eb;i;f9eb9n:Y:rbbL;Zb;uJ:Tb8P6;Lbp;vzbb::;8b8EN;mb9W;o;UbA8:;1b;S;Xjb:Z;N;db;h;4yb:tvNb;bG8:b8UD:ZbkT;Zb1O:Cb:Ra97b8U:1:Fb9hM;cb978Y8Vbx9v9TbV:N:qb9R;N8Fb8X;l:wb95Q9kbc95;Ib;0;F:jb;ON:xb;I;M:eb:z8X:xb1;T9Rb9F9FBb:7pPb9i:A:0b9N:K2bGV9cb:n9D8Yb:FX:4b:8;LDb:n8X8Lb;3t85b8Wv3bmxeb0w9Ob8S;U9yb9h:Q:qbt;Ndb:9;w8Kb;399:Mb9U9iVb:FQ;Vb:oN:Mb:0:r;2b;r9t9rb;pq;Yba:y8Zb;109:b:Y9J9Ob;D8:9Fbn9Dib:f:jub9v9s8Pb839K;ab9T;yzb8Y9i8Yb9B9m91b9oG;ubT9u9UbkD;bbI;19PbC9M;vb8Nr:Db9Dl9qb:087;Bb;Q4;fb:h;5Lb69R99b58N:6b:w9P8Pb;g;m:Sb:TC9ub:q;Ifb1;z:jb8SV9qbl:K::b93rNb;Z8W9Wbb;88Nb;QG:Ob9M;c6b9K;G89b:x;D:db:JZ:xbJNpbm:g:mb8Xc;EbM85:Db;D9W:mbL:3;Nbw;F87bX838Rb9Cj:Gb9Aj:tbzHMbs;O;yb2j:Vb;BF0bU:qsb9zK4b9I:LXb9H;l:7b;h:j:5bzn:9b;s;Ylb6918Nb;R:2;2b;Bg:7bqC:Qb:j8M8Vb9K:d4bD878ZbPN8Ab9r86:Qb5:J;cb:V;T:Ub9C8MOb9T;c9nbR96:Cb;a9w:xbiZ:dbD;W;2b8Rn:mb9T8X:zb85:0rbxaXb;y;d9Bb;1M;eb;g:T0b9o;k:Lb:N83;nb;M:PBb:RMNb;D9c9ObY9J;Eb4:m;Vb9O:l9sb;8;B83b:U:H:Rb;FX8Xbb:U:Hbx;7;Ab9K9n9Mb;Tv:3b8PW8Wb9x9w:;b9hF86bf;5:5b91::;Zby:t;Fb:Rj8Wb9M:m;2bl;lXb;6gob;z;K5b89:Z:Kb9xE:pbB;nDb9o9c;PbA:::Kb8Z8J:1b;W:Q8Ab9pW:Ob;s;b:LbkZsb9B94;nb8J;54b97:llb:jLVb;g:M9tb9V9U;Ib;V;Rbb:B9k9yb;e;A:3b:Q9M:6b4;p;pb;rd5b:X;XRb:m:z;bb;d:T93b:g9i;Ab;39D:Gb;gj;0b:S;W8Vb;D;S:AbZ9C:8b;q;E9Tb:q;h8FbI;B:2b:J8L86bb:V:Ab:T9t:tb:29xlb8PR:0b0j9:b;Ar:Nb4:QPb979z:HbQOIb;C:3Rb;6;Lpb:j;B;:b:j::pb;K42bo:P;8b8:j9Wb:f9UXbp:hFby8:rb9H9N8ZbIK:gb9n:9;Qb:Z;N:Vb:p9T9Ub:v9N85b8X:;9Bb:e;x9ib8W;FQb;hRJb8L9H81b;j9W;ob8W;l:4b:;2pb:Kb:Ibv2;Kb9A;D:Gbh9V9hb9IO;sb:59C:eb9W9H6b9R9w;Gb:z9seb9q9v83b8E;v:3b8Z;X;ebA9U9Fb9D8W;Kb:f8U:Pb5:Y;db:H8YBbw:3:Kb;Q:X;ubQ;3hb:p9P;Kb8NF93bxijb:nnRb9p;n:Gba:L:zb:Z:I;tb8V9Dqb:0;59cbH;A;lb99::;qb:B;B;bb:RL:9b;k:I:bbwf9Cb8U9vLb8Nb9vbuC;Wb;Hr:gbCk9Kb:wc:nb:h::;Eb;ApIb9R8L:2b97:j80bv;Z;:b:5:;:Eb9Of9pb9kI:Ob9p;e9AbR;4:8b;x9A:yb;0;h:vbm9n:nba86:Mb:K9x9FbCZ:XbjU:vb;maebG;D:gb;j;E:2b:;9G;1b9nWHber9Rb:m:W:Sb:Y;a;qb9r9v9ib8E;7Pb:vV;db:Jo87b;an81bo;C97b;GT;mb9o8P;6b;w;k;ib;O;Zcb989K;Eb:B9K;yb;z::8Xb:K:x;db939y;ub9P;J;fb;W;AAb:68688bSKSb9v919Fb;s:9;1b9UM;gb:S8U9DbP9e;Tb38:9cb9H;e:hb8Pp;Pb;N;w;Zbg98;kb9V:r81bw;G;fbF;x:nb9Uf;Ib:Wp;gb:tw;bb989Dtb9R:T:Yb;n9U:Db8:V97b;gHfb;3;p:Pb8P7;Fb:1;j:6b:3b9rb;I:Ymbt:68Kb;L999Gbt;y:kbmX8Sb:bKxb9:9MNbe8PQb:F964bpp::b9wT;Vb;z9:Bb;S;zAb:l:6:5b;e:x;8b8X:O8Nb;X9U;dbN;fBb;y:O9wb:0:O:1b;p;mPbO:jRb9V9x80b8S9w:jb:z;o;Jb;wa:5b9R9E:Qb8:I:CbH9F;mbpk9kb;H;0;7b:o879Tb;I:g8Sb;P;u:eb;8:0:Pb;V;U;rb8U81;jb8V859HbUh9ebE;z;ib:b;8qb;79kfb8V3;yb9t:0:eb9o:z:mb9ug;mbI9v;Cb;a;g;wbkY:wb8A9W:4b9P:v9Kb8M9A9GbZ9s;UbuHsb;0:1Hb;8;l;1b80:8Rb80:8;Ub;O9D;mb;D9E9Gb9N:o:BbM8Z;Vb;jL:4b9H9y:Bb;H9x:8b9r:d;gb;y8:zb;DG9ibR3;Db:VK:Hbh8SSb9z;Z;xb;z96:yb:E9u;ab9p:g;6b9wo;8b;L95:Ub:jgBbU:Tgb9N:t;Cb9v;O:Qb:c8MUb;k;N:Bb9rm:Kb:z8Z:Xb:P;xPb9Pv9ibW:Y;Wbu1:Nb19m:xb;5;rBbhM:Zb97:c9kb:y;phbn:F;Cb;C9h9vb;Ht86b9N;R9cb;::D;Fb9E;u9Fb979N:Kb:6:S96b9v;2:Ib8R18Jbc:69vb9z9UwbhI:gb859h:db:j;J;Mb;L:E;ub6;7nbF9w;Pb3s;kb;f9z:kbN;68Rb;t;b;fbs;f;pb;B9A:Ub9h;f:gb:fJ9Ibh:g87b8S95Nbz9H:hbI9m97bj8S8AbJ:;Ob18M:qb9488:jb:O;e;Kb;L;B97b;e86;cb8M;0;Qb;39N:kbmM:;bW:J8Rb89:t:Xb:998kb:K9r;Cb8N;D9Jb9P;H;Db:ANYb:O8P:vb9O;oybD;T:0b9e:Fab9o:y;kb9W:c9Jb9:988Jbs:58Yb:N;1:obC9w;Nbh;Xwb:1:DIb9V9:9nb:LY9rb:1;5:Rb:c;F;wb:w;D9HbQBdb;e86:Fb:d:I:HbV;T9Tb85:n96b:c:4:Pb9R8Y9CbS8N9Bbb80;Tb;sb93b;8;09vbe9z9nb;GGjbbbbbbbbbbbbn;7h;5ZbbbbR9et8:bbbj:yS;488bbb9G9r;m9487bbbj:dE;W85bbbna8L96Ubbbjg:c;JBbbbb5;Z9P81bc:W:2dkxebbbdbbbn:Bbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,a=WebAssembly.instantiate(i(n),{}).then(function(d){t=d.instance,t.exports.__wasm_call_ctors()});function i(d){for(var u=new Uint8Array(d.length),f=0;f<d.length;++f){var b=d.charCodeAt(f);u[f]=b>96?b-97:b>64?b-39:b+4}for(var m=0,f=0;f<d.length;++f)u[m++]=u[f]<60?e[u[f]]:(u[f]-60)*64+u[++f];return u.buffer.slice(0,m)}function r(d){if(!d)throw new Error("Assertion failed")}function s(d){return new Uint8Array(d.buffer,d.byteOffset,d.byteLength)}function o(d,u,f,b,m,g,h,p,y,S){var x=t.exports.sbrk,_=x(u*16),M=d?x(d.byteLength):0,v=x(f.byteLength),w=x(g.byteLength),I=x(p.byteLength),T=new Uint8Array(t.exports.memory.buffer);d&&T.set(s(d),M),T.set(s(f),v),T.set(s(g),w),T.set(s(p),I),t.exports.meshopt_generateTangents(_,M,u,v,b,m*4,w,h*4,I,y*4,S),T=new Uint8Array(t.exports.memory.buffer);var N=new Float32Array(T.buffer,_,u*4).slice();return x(_-x(0)),N}function c(d,u,f,b,m,g,h){var p=t.exports.sbrk,y=p(u*12),S=d?p(d.byteLength):0,x=p(f.byteLength),_=new Uint8Array(t.exports.memory.buffer);d&&_.set(s(d),S),_.set(s(f),x),t.exports.meshopt_generateNormals(y,S,u,x,b,m*4,g,h),_=new Uint8Array(t.exports.memory.buffer);var M=new Float32Array(_.buffer,y,u*3).slice();return p(y-p(0)),M}var l={Compatible:1,ZeroFallback:2};return{ready:a,supported:!0,generateTangents:function(d,u,f,b,m,g,h,p){r(d===null||d instanceof Uint32Array||d instanceof Int32Array||d instanceof Uint16Array||d instanceof Int16Array),r(d===null||d.length%3==0),r(u instanceof Float32Array),r(u.length%f==0),r(f>=3),r(b instanceof Float32Array),r(b.length%m==0),r(m>=3),r(g instanceof Float32Array),r(g.length%h==0),r(h>=2),r(u.length/f==b.length/m),r(u.length/f==g.length/h),r(d!==null||u.length/f%3==0);for(var y=0,S=0;S<(p?p.length:0);++S)r(p[S]in l),y|=l[p[S]];var x=u.length/f,_=d?d.length:x,M=d===null||d.BYTES_PER_ELEMENT==4?d:new Uint32Array(d);return o(M,_,u,x,f,b,m,g,h,y)},generateNormals:function(d,u,f,b,m){r(d===null||d instanceof Uint32Array||d instanceof Int32Array||d instanceof Uint16Array||d instanceof Int16Array),r(d===null||d.length%3==0),r(u instanceof Float32Array),r(u.length%f==0),r(f>=3),r(d!==null||u.length/f%3==0),r(b>=0&&b<=Math.PI),m=m||0;var g=u.length/f,h=d?d.length:g,p=d===null||d.BYTES_PER_ELEMENT==4?d:new Uint32Array(d);return c(p,h,u,g,f,b,m)}}})();var Ji={duvar:{c:[236,232,224],r:.92,m:0},duvar_kum:{c:[202,186,166],r:.92,m:0},duvar_yesil:{c:[134,144,128],r:.92,m:0},duvar_mavi:{c:[168,184,194],r:.92,m:0},duvar_pembe:{c:[222,196,186],r:.92,m:0},tavan:{c:[243,241,237],r:.95,m:0},supurgelik:{c:[240,238,233],r:.45,m:0},kesit:{c:[52,46,42],r:.9,m:0},parke:{c:[255,255,255],r:.44,m:0,tex:"parke",s:2.4,n:"parke_n",ns:.7,rt:"parke_r"},karo_zemin:{c:[255,255,255],r:.34,m:0,tex:"karo_zemin",s:2.4,n:"karo_zemin_n",ns:.8,rt:"karo_zemin_r"},karo_duvar:{c:[255,255,255],r:.13,m:0,tex:"karo_duvar",s:2.4,n:"karo_duvar_n",ns:.8,rt:"karo_duvar_r"},traverten:{c:[255,255,255],r:.45,m:0,tex:"traverten",s:1.6},mermer:{c:[255,255,255],r:.13,m:0,tex:"mermer",s:1.6},mermer_koyu:{c:[255,255,255],r:.12,m:0,tex:"mermer_koyu",s:1.3},ceviz:{c:[255,255,255],r:.46,m:0,tex:"ceviz",s:1.6,n:"ceviz_n",ns:.6,rt:"ceviz_r"},mese:{c:[255,255,255],r:.5,m:0,tex:"mese",s:1.6,n:"mese_n",ns:.6,rt:"mese_r"},lake_beyaz:{c:[236,233,227],r:.38,m:0},kapi:{c:[226,221,212],r:.42,m:0},mutfak_alt:{c:[92,100,90],r:.42,m:0},mutfak_ust:{c:[224,219,209],r:.42,m:0},mutfak_boy:{c:[255,255,255],r:.46,m:0,tex:"ceviz",s:1.6,n:"ceviz_n",ns:.6,rt:"ceviz_r"},siyah:{c:[28,28,29],r:.42,m:.6},mat_siyah:{c:[20,20,21],r:.55,m:0},pirinc:{c:[198,158,98],r:.3,m:1},krom:{c:[214,215,217],r:.12,m:1},celik:{c:[178,179,181],r:.32,m:1},metal_gri:{c:[120,121,124],r:.38,m:.8},seramik:{c:[243,242,239],r:.08,m:0},seramik_beyaz:{c:[232,228,220],r:.35,m:0},seramik_koyu:{c:[58,56,54],r:.42,m:0},seramik_kum:{c:[192,172,146],r:.62,m:0},saksi:{c:[214,208,198],r:.75,m:0},saksi_koyu:{c:[74,72,70],r:.7,m:0},toprak:{c:[58,44,34],r:1,m:0},deri_taba:{c:[158,106,68],r:.48,m:0},deri_siyah:{c:[38,37,37],r:.46,m:0},havlu:{c:[238,234,226],r:1,m:0,tex:"bukle",s:.16,n:"bukle_n"},orgu:{c:[226,214,194],r:1,m:0,tex:"orgu",s:.42,n:"orgu_n"},orgu_terra:{c:[184,112,82],r:1,m:0,tex:"orgu",s:.42,n:"orgu_n"},keten_beyaz:{c:[240,237,230],r:.95,m:0,tex:"keten",s:.3,n:"keten_n",ns:.35},yorgan_tas:{c:[184,172,156],r:.95,m:0,tex:"keten",s:.3,n:"keten_n",ns:.4},yorgan_yesil:{c:[132,144,122],r:.95,m:0,tex:"keten",s:.3,n:"keten_n",ns:.4},yorgan_mavi:{c:[118,138,156],r:.95,m:0,tex:"keten",s:.3,n:"keten_n",ns:.4},yorgan_pembe:{c:[218,182,170],r:.95,m:0,tex:"keten",s:.3,n:"keten_n",ns:.4},perde:{c:[206,195,178],r:.95,m:0,tex:"keten",s:.34,n:"keten_n",ns:.4,kind:"perde",double:!0},tul:{c:[246,244,238],r:.95,m:0,kind:"tul",a:.42,double:!0},rug0:{c:[255,255,255],r:1,m:0,tex:"rug0",n:"pile_n",ns:.6},rug1:{c:[255,255,255],r:1,m:0,tex:"rug1",n:"pile_n",ns:.6},rug2:{c:[255,255,255],r:1,m:0,tex:"rug2",n:"pile_n",ns:.6},hali_cocuk:{c:[255,255,255],r:1,m:0,tex:"hali_cocuk",s:.62},sanat:{c:[255,255,255],r:.55,m:0,tex:"sanat"},kitap:{c:[255,255,255],r:.6,m:0,tex:"kitap"},yaprak:{c:[255,255,255],r:.42,m:0,tex:"yaprak",kind:"yaprak",double:!0},yaprak_gri:{c:[136,152,134],r:.6,m:0,kind:"yaprak",double:!0},cim:{c:[112,136,82],r:.7,m:0,kind:"yaprak",double:!0},kuru:{c:[206,182,146],r:.9,m:0,double:!0},dal:{c:[108,86,66],r:.8,m:0},govde:{c:[112,92,72],r:.85,m:0},limon:{c:[226,190,58],r:.45,m:0},elma:{c:[150,52,42],r:.35,m:0},mum:{c:[240,232,214],r:.6,m:0},plastik_beyaz:{c:[238,238,237],r:.35,m:0},plastik_gri:{c:[196,198,200],r:.35,m:0},cam:{c:[250,253,252],r:.02,m:0,kind:"cam",a:.06},cam_buzlu:{c:[240,246,246],r:.5,m:0,kind:"buzlu",a:.55},dus_cam:{c:[244,250,249],r:.02,m:0,kind:"cam",a:.07},korkuluk_cam:{c:[222,238,238],r:.03,m:0,kind:"cam",a:.14,double:!0},cam_amber:{c:[128,66,24],r:.1,m:0},cam_yesil:{c:[86,112,96],r:.08,m:0},ayna:{c:[246,248,248],r:0,m:1,kind:"ayna"},tv:{c:[8,8,10],r:.06,m:0},ekran:{c:[40,70,92],r:.2,m:0,kind:"isik",e:[.35,.62,.85],es:1.2},led:{c:[255,226,184],r:.5,m:0,kind:"isik",e:[1,.8,.55],es:9},spot:{c:[255,236,206],r:.5,m:0,kind:"isik",e:[1,.86,.66],es:26},opal:{c:[250,240,222],r:.3,m:0,kind:"isik",e:[1,.84,.62],es:5.5},abajur:{c:[236,222,196],r:.8,m:0,kind:"isik",e:[1,.78,.52],es:3.2,double:!0},spot_cerceve:{c:[245,245,243],r:.4,m:0},alev:{c:[255,170,80],r:1,m:0,kind:"alev",e:[1,.45,.12],es:7,double:!0},dograma:{c:[58,53,49],r:.42,m:.55},cephe:{c:[226,220,210],r:.8,m:0},dis_zemin:{c:[255,255,255],r:.6,m:0,tex:"mese",s:1.6,n:"mese_n",ns:.5},dis_tavan:{c:[255,255,255],r:.6,m:0,tex:"ceviz",s:1.6},dis_kenar:{c:[238,235,229],r:.6,m:0},dis_ahsap:{c:[255,255,255],r:.6,m:0,tex:"ceviz",s:1.6},tik:{c:[226,196,160],r:.6,m:0,tex:"mese",s:1.2},dis_kumas:{c:[232,227,217],r:.95,m:0,tex:"keten",s:.4,n:"keten_n",ns:.6},beton:{c:[186,182,175],r:.85,m:0},kumas_krem:{c:[224,214,197],r:.95,m:0,tex:"keten",s:.26,n:"keten_n",ns:.8},bukle_krem:{c:[224,214,197],r:1,m:0,tex:"bukle",s:.2,n:"bukle_n"},kumas_gri:{c:[148,146,142],r:.95,m:0,tex:"keten",s:.26,n:"keten_n",ns:.8},bukle_gri:{c:[148,146,142],r:1,m:0,tex:"bukle",s:.2,n:"bukle_n"},kumas_tas:{c:[178,167,152],r:.95,m:0,tex:"keten",s:.26,n:"keten_n",ns:.8},bukle_tas:{c:[178,167,152],r:1,m:0,tex:"bukle",s:.2,n:"bukle_n"},kumas_hardal:{c:[190,138,62],r:.95,m:0,tex:"keten",s:.26,n:"keten_n",ns:.8},bukle_hardal:{c:[190,138,62],r:1,m:0,tex:"bukle",s:.2,n:"bukle_n"},kumas_terra:{c:[172,96,68],r:.95,m:0,tex:"keten",s:.26,n:"keten_n",ns:.8},bukle_terra:{c:[172,96,68],r:1,m:0,tex:"bukle",s:.2,n:"bukle_n"},kumas_mavi:{c:[92,112,132],r:.95,m:0,tex:"keten",s:.26,n:"keten_n",ns:.8},bukle_mavi:{c:[92,112,132],r:1,m:0,tex:"bukle",s:.2,n:"bukle_n"},kumas_yesil:{c:[104,118,98],r:.95,m:0,tex:"keten",s:.26,n:"keten_n",ns:.8},bukle_yesil:{c:[104,118,98],r:1,m:0,tex:"bukle",s:.2,n:"bukle_n"},kumas_pembe:{c:[208,168,156],r:.95,m:0,tex:"keten",s:.26,n:"keten_n",ns:.8},bukle_pembe:{c:[208,168,156],r:1,m:0,tex:"bukle",s:.2,n:"bukle_n"},kumas_beyaz:{c:[236,232,224],r:.95,m:0,tex:"keten",s:.26,n:"keten_n",ns:.8},bukle_beyaz:{c:[236,232,224],r:1,m:0,tex:"bukle",s:.2,n:"bukle_n"},kumas_antrasit:{c:[64,64,67],r:.95,m:0,tex:"keten",s:.26,n:"keten_n",ns:.8},bukle_antrasit:{c:[64,64,67],r:1,m:0,tex:"bukle",s:.2,n:"bukle_n"},kumas_kahve:{c:[112,84,64],r:.95,m:0,tex:"keten",s:.26,n:"keten_n",ns:.8},bukle_kahve:{c:[112,84,64],r:1,m:0,tex:"bukle",s:.2,n:"bukle_n"},kumas_siyah:{c:[40,40,42],r:.95,m:0,tex:"keten",s:.26,n:"keten_n",ns:.8},bukle_siyah:{c:[40,40,42],r:1,m:0,tex:"bukle",s:.2,n:"bukle_n"},kumas_taba:{c:[158,106,68],r:.95,m:0,tex:"keten",s:.26,n:"keten_n",ns:.8},bukle_taba:{c:[158,106,68],r:1,m:0,tex:"bukle",s:.2,n:"bukle_n"},t_serit:{c:[238,235,229],r:.55,m:0},t_zemin:{c:[235,220,200],r:.7,m:0,tex:"mese",s:1.6},t_tavan:{c:[255,236,214],r:.55,m:0,tex:"ceviz",s:1.6},t_cam_korkuluk:{c:[214,232,234],r:.04,m:0,kind:"cam",a:.16,double:!0},t_dograma:{c:[58,53,49],r:.42,m:.55},t_ahsap:{c:[255,255,255],r:.6,m:0,tex:"ceviz",s:1.6},t_cephe:{c:[222,214,201],r:.75,m:0},t_pencere:{c:[40,52,60],r:.05,m:0,kind:"pencere"},t_cam_buz:{c:[170,190,196],r:.4,m:0},t_bronz:{c:[138,104,70],r:.38,m:.75},t_bronz_koyu:{c:[74,58,44],r:.45,m:.6},t_cam_koyu:{c:[34,44,50],r:.06,m:0,kind:"kcam"},t_cam_hol:{c:[60,74,80],r:.06,m:0,kind:"kcam"},t_saksi:{c:[196,190,180],r:.8,m:0},t_bitki:{c:[255,255,255],r:.8,m:0,tex:"bitki",kind:"kes",double:!0},t_minder:{c:[236,232,224],r:.9,m:0},t_cakil:{c:[176,170,160],r:1,m:0},t_tas:{c:[236,226,212],r:.7,m:0,tex:"traverten",s:1.6},t_granit:{c:[170,164,156],r:.6,m:0},t_lobi:{c:[70,60,48],r:.06,m:0,kind:"lobi"},s_cim:{c:[104,128,72],r:1,m:0,tex:"cim",s:3.2},s_tas:{c:[206,198,184],r:.85,m:0},s_deck:{c:[214,186,154],r:.7,m:0,tex:"mese",s:2},s_havuz:{c:[60,170,190],r:.5,m:0},s_su:{c:[20,90,110],r:.03,m:0,kind:"su"},s_su_jet:{c:[230,240,244],r:.5,m:0},s_asfalt:{c:[74,76,80],r:.95,m:0},s_cizgi:{c:[236,234,226],r:.8,m:0},s_kort:{c:[52,104,132],r:.9,m:0},s_kort_dis:{c:[82,122,92],r:.9,m:0},s_ag:{c:[230,230,230],r:.9,m:0},s_oyun:{c:[206,150,110],r:.95,m:0},s_oyun2:{c:[196,84,62],r:.7,m:0},s_oyun3:{c:[226,180,74],r:.5,m:0},s_kum:{c:[222,204,166],r:1,m:0},s_cit:{c:[66,88,48],r:1,m:0,tex:"cim",s:1.4},s_minder:{c:[240,236,228],r:.9,m:0},s_isik:{c:[255,240,214],r:.4,m:0,kind:"isik",e:[1,.82,.58],es:8},s_oto_beyaz:{c:[226,228,230],r:.25,m:.1},s_oto_siyah:{c:[24,25,28],r:.22,m:.3},s_oto_gri:{c:[128,132,138],r:.25,m:.5},s_oto_mavi:{c:[38,62,104],r:.25,m:.4},s_oto_bordo:{c:[104,26,30],r:.25,m:.4},s_oto_cam:{c:[16,20,24],r:.06,m:0},s_agac:{c:[255,255,255],r:.8,m:0,tex:"agac",kind:"kes",double:!0},s_govde:{c:[104,86,68],r:.95,m:0}};var Ab=(n,e,t)=>n+(e-n)*t,Py=(n,e,t)=>n.map((a,i)=>Ab(a,e[i],t)),Dy=[[0,[.0055,.0085,.017],[0,0,0],1,1,1],[4.8,[.0065,.01,.02],[0,0,0],1,1,1],[6,[.11,.12,.19],[.02,.008,.003],.34,.45,.75],[7,[.42,.4,.44],[.95,.5,.22],.12,.1,.25],[9,[.84,.88,.98],[2.4,1.9,1.35],.062,0,0],[12.5,[1,1.04,1.12],[3.2,2.85,2.4],.055,0,0],[16,[.9,.92,.97],[2.9,2.3,1.65],.062,0,0],[18,[.56,.5,.5],[2,1.1,.5],.11,.06,.22],[19.2,[.25,.215,.27],[.42,.15,.045],.3,.3,.68],[20.2,[.05,.062,.125],[0,0,0],.78,.8,.94],[21.5,[.007,.011,.0225],[0,0,0],1,1,1],[24,[.0055,.0085,.017],[0,0,0],1,1,1]],Ly=[[0,[.0022,.004,.011],[.0085,.0115,.0215],[0,0,0],3.4],[5,[.006,.01,.026],[.04,.04,.06],[.01,.006,.004],3],[6.2,[.055,.085,.19],[.52,.34,.29],[.9,.4,.15],1.35],[7.6,[.15,.27,.5],[.76,.65,.55],[.9,.55,.3],.98],[10,[.13,.29,.64],[.6,.72,.85],[.45,.42,.34],.86],[13,[.12,.28,.66],[.56,.7,.87],[.4,.38,.34],.84],[16.5,[.14,.28,.59],[.68,.71,.76],[.75,.58,.4],.88],[18.2,[.12,.19,.4],[.93,.62,.39],[1.25,.6,.24],1],[19.3,[.062,.095,.225],[.72,.33,.2],[1,.32,.1],1.45],[20.2,[.016,.026,.07],[.15,.095,.115],[.14,.05,.03],2.5],[21.4,[.0035,.0062,.016],[.015,.017,.029],[0,0,0],3.3],[24,[.0022,.004,.011],[.0085,.0115,.0215],[0,0,0],3.4]],Tb=(n,e)=>{e=(e%24+24)%24;let t=0;for(;t<n.length-2&&e>=n[t+1][0];)t++;let a=n[t],i=n[t+1],r=(e-a[0])/(i[0]-a[0]);return r=r*r*(3-2*r),a.map((s,o)=>o==0?e:Array.isArray(s)?Py(s,i[o],r):Ab(s,i[o],r))};function Ha(n){let[,e,t,a,i,r]=Tb(Dy,n);return{h:n,sky:e,sun:t,lamp:a,night:i,ext:r}}function Fy(n){let e=(n-6)/13.6,t=52*Math.sin(Math.PI*Math.max(-.12,Math.min(1.12,e)))*Math.PI/180,a=(75+e*213)*Math.PI/180,i=Math.PI/180,r=Math.cos(t);return[Math.cos(a-135*i)*r,Math.cos(a-45*i)*r,Math.sin(t)]}function kb(n){let[,e,t,a,i]=Tb(Ly,n);return{zen:e,hor:t,glow:a,expo:i,dir:Fy(n)}}var Mh=(n,e=0)=>(.815-.1*e)/Math.pow(Math.max(n,.004),.88-.1*e);function _l(){let n=qe;n.__dr||(n.__dr=1,n.tonemapping_pars_fragment=n.tonemapping_pars_fragment.replace(/vec3 CustomToneMapping\(\s*vec3 color\s*\)\s*\{\s*return color;\s*\}/,`
vec3 drContrast( vec3 x ) { vec3 x2=x*x, x4=x2*x2; return 15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232; }
vec3 CustomToneMapping( vec3 color ) {
 const mat3 I=mat3(vec3(.856627153315983,.137318972929847,.11189821299995),vec3(.0951212405381588,.761241990602591,.0767994186031903),vec3(.0482516061458583,.101439036467562,.811302368396859));
 const mat3 O=mat3(vec3(1.1271005818144368,-.1413297634984383,-.14132976349843826),vec3(-.11060664309660323,1.157823702216272,-.11060664309660294),vec3(-.016493938717834573,-.016493938717834257,1.2519364065950405));
 const mat3 A=mat3(vec3(.6274,.0691,.0164),vec3(.3293,.9195,.0880),vec3(.0433,.0113,.8956)); const mat3 B=mat3(vec3(1.6605,-.1246,-.0182),vec3(-.5876,1.1329,-.1006),vec3(-.0728,-.0083,1.1187));
 color*=toneMappingExposure; color=A*color; color=I*color; color=max(color,1e-10); color=log2(color); color=(color+12.47393)/16.5; color=clamp(color,0.,1.); color=drContrast(color);
 float l=dot(color,vec3(.2126,.7152,.0722)); color=pow(max(color,vec3(0.)),vec3(1.30))*1.045; l=dot(color,vec3(.2126,.7152,.0722)); color=max(vec3(0.),l+(color-l)*1.24);
 color=O*color; color=pow(max(vec3(0.),color),vec3(2.2)); color=B*color; return clamp(color,0.,1.); }`))}_l();var It=B,Uy=`
attribute vec2 uv1; varying vec2 vU; varying vec3 vW; varying vec3 vN;
#ifdef LM
varying vec2 vL;
#endif
uniform vec4 uvT;
void main(){ vU=uv*uvT.zw+uvT.xy;
#ifdef LM
 vL=uv1;
#endif
 vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`,zy=`
precision highp float; precision highp samplerCube;
varying vec2 vU; varying vec3 vW; varying vec3 vN;
#ifdef LM
varying vec2 vL; uniform sampler2D lmL,lmG,lmB; uniform vec3 lmMax;
#endif
uniform vec3 wSky,wSun; uniform float wLamp,fill,eMin; uniform vec3 kLamp; uniform vec3 col; uniform float rough,metal,alpha,nScale,spec,expo; uniform vec3 wb; uniform vec3 emis; uniform vec3 flat3;
#ifdef MIRROR
uniform sampler2D mT; uniform mat4 mM; uniform vec3 mN; uniform float mOn;
#endif
#ifdef MAP
uniform sampler2D map;
#endif
#ifdef NMAP
uniform sampler2D nmap; uniform float nRep;
#endif
#ifdef RMAP
uniform sampler2D rmap;
#endif
#ifdef ENV
uniform samplerCube env; uniform vec3 bMin,bMax,bPos; uniform float envK;
#endif
#include <common>
#include <dithering_pars_fragment>
vec3 boxp(vec3 p,vec3 d){
#ifdef ENV
 vec3 a=(bMax-p)/d,b=(bMin-p)/d; vec3 m=max(a,b); float t=min(min(m.x,m.y),m.z); return p+d*max(t,.0)-bPos;
#else
 return d;
#endif
}
void main(){
 vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N; vec3 Ng=N; vec3 Vd=normalize(cameraPosition-vW);
 vec3 base=col; float a=alpha;
#ifdef MAP
 vec4 tx=texture2D(map,vU); base*=tx.rgb;
 #ifdef LEAF
 base=pow(base,vec3(.86))*1.25;
 #endif
#endif
 float r=rough;
#ifdef RMAP
 r=clamp(texture2D(rmap,vU).g*ROUGHK,.04,1.);
#endif
#ifdef NMAP
 vec2 nu=vU*nRep; vec3 q0=dFdx(vW),q1=dFdy(vW); vec2 s0=dFdx(nu),s1=dFdy(nu); vec3 q1p=cross(q1,N),q0p=cross(N,q0); vec3 T=q1p*s0.x+q0p*s1.x,B=q1p*s0.y+q0p*s1.y; float dt=max(dot(T,T),dot(B,B)); float sc=dt==0.?0.:inversesqrt(dt); vec3 mn=texture2D(nmap,nu).xyz*2.-1.; mn.xy*=nScale; N=normalize(T*sc*mn.x+B*sc*mn.y+N*mn.z);
#endif
 vec3 E;
#ifdef LM
 vec3 k=texture2D(lmL,vL).rgb; k*=k*k; vec3 cd=texture2D(lmG,vL).rgb*2.,cl=texture2D(lmB,vL).rgb*2.; E=cd*(k.r*lmMax.x*wSky+k.g*lmMax.y*wSun)+cl*kLamp*(k.b*lmMax.z*wLamp);
#else
 E=flat3;
#endif
 #ifdef FLOORE
 E+=eMin*exp(-dot(E,vec3(.2126,.7152,.0722))/max(eMin,1e-4)*1.2)*vec3(1.06,1.,.93);
 #endif
 E+=fill*(.62+.38*N.y);
 float NV=clamp(dot(N,Vd),.001,1.);
#ifdef SHEER
 float g=clamp(abs(dot(Ng,Vd)),.12,1.); a=1.-pow(1.-alpha,1./g); a=min(a,.93); a*=.90+.10*step(.5,fract(vU.x*160.))*1.;
#endif
#ifdef FLAME
 {}
#endif
 vec3 o=base*(1.-metal)*E; float Elum=dot(E,vec3(.2126,.7152,.0722));
#ifdef ENV
 vec3 R=reflect(-Vd,N); R=normalize(mix(R,N,r*r*r*r)); vec3 L0=textureLod(env,boxp(vW,R),7.*r*(2.-r)*.86).rgb;
 #ifdef NMAP
 vec3 i0=textureLod(env,Ng,6.).rgb,i1=textureLod(env,N,6.).rgb; o*=clamp((dot(i1,vec3(1.))+.002)/(dot(i0,vec3(1.))+.002),.55,1.6);
 #endif
 vec3 f0=mix(vec3(.08*spec),base,metal); vec3 F=f0+(max(vec3(1.-r),f0)-f0)*pow(1.-NV,5.);
 vec4 c0=vec4(-1.,-.0275,-.572,.022)*r+vec4(1.,.0425,1.04,-.04); float a4=min(c0.x*c0.x,exp2(-9.28*NV))*c0.x+c0.y; vec2 AB=vec2(-1.04,1.04)*a4+c0.zw; vec3 S=F*AB.x+AB.y*clamp(50.*F.g,0.,1.);
 float occ=1.;
 #ifdef LM
 float ea=dot(textureLod(env,Ng,6.).rgb,vec3(.2126,.7152,.0722)); occ=mix(clamp(Elum/(ea*.55+1e-4),0.,1.),1.,.12+.38*(1.-r)*(1.-r)); 
 #endif
 o+=L0*S*occ*envK;
 #ifdef GLASS
 float Fg=.04+.96*pow(1.-clamp(abs(dot(Ng,Vd)),0.,1.),5.); o=L0*Fg*1.0*envK+base*E*.0; a=clamp(alpha+Fg*.6,0.,.9); o/=max(a,.02); o=mix(o,base*.0+o,1.);
 #endif
#endif
 #ifdef MIRROR
 if(mOn>.5&&dot(Ng,mN)>.98){ vec4 q=mM*vec4(vW,1.); o=texture2D(mT,q.xy/q.w).rgb*vec3(.93,.95,.94); }
 #endif
#ifndef FLAME
 o+=emis;
#else
 {float x=(vU.x-.5)*2.+.28*sin(vU.y*5.+vW.x*31.+vW.z*17.)*vU.y; float w=(1.-vU.y)*(.50+.50*smoothstep(0.,.25,vU.y)); float s=1.-smoothstep(.12,1.,abs(x)/max(w,.02)); s*=smoothstep(0.,.12,vU.y)*.6+.4; if(s<.02) discard; vec3 fc=mix(vec3(1.,.17,.02),vec3(1.,.62,.20),smoothstep(.15,.9,s*(1.15-vU.y))); o=fc*s*.95/max(expo,.4)*1.25; a=s*.9;}
#endif
 gl_FragColor=vec4(o*expo*wb,a);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 #include <dithering_fragment>
}`,Rb=n=>n.map(e=>(e/=255,e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4))),wl=class{constructor(e,t){this.base=e,this.r=t,this.tx={},this.aniso=Math.min(8,t.capabilities.getMaxAnisotropy()),this.ld=new Fs,this.n=0,this.done=0,this.onp=null}url(e){return this.base+e+"?v=mxz6ovqt"}track(e){return this.n++,e.finally(()=>{this.done++,this.onp&&this.onp(this.done/this.n)})}tex(e,t=!0,a=!0){let i=e+t;if(!this.tx[i]){let r=this.ld.load(this.url("t/"+e+".webp"),s=>{let o=s.image,c=/^(parke|sanat|rug|agac|bitki|mermer)/.test(e)&&!/_[nr]$/.test(e)?1024:512;if(this.lite&&o&&o.width>c){let l=document.createElement("canvas");l.width=c,l.height=Math.round(o.height*c/o.width);let d=l.getContext("2d");d.imageSmoothingQuality="high",d.drawImage(o,0,0,l.width,l.height),s.image=l,s.needsUpdate=!0}this.onTex&&this.onTex()});r.colorSpace=t?qt:ma,r.wrapS=r.wrapT=a?wr:en,r.anisotropy=this.aniso,this.tx[i]=r}return this.tx[i]}img(e){return this.track(new Promise((t,a)=>this.ld.load(this.url(e),i=>{i.colorSpace=ma,i.flipY=!0,i.generateMipmaps=!0,i.minFilter=Dn,i.anisotropy=2,t(i)},void 0,a)))}};var Sl=class{constructor(e,t){this.as=e,this.t=t,this.scene=new Bi,this.root=new ua,this.root.rotation.x=-Math.PI/2,this.inner=new ua,this.root.add(this.inner),this.scene.add(this.root),this.mats=[],this.byName={},this.U={lmL:{value:null},lmG:{value:null},lmB:{value:null},lmMax:{value:new It(1,1,1)},wSky:{value:new It},wSun:{value:new It},wLamp:{value:1},kLamp:{value:new It(.93,1,1.17)},wb:{value:new It(1,1,1)},expo:{value:1},fill:{value:0},eMin:{value:0}},this.sx=1,this.sy=1,this.sunK=1,this.meshes=[],this.over={}}async load(){let e=this.as,[t,a]=await Promise.all([e.track(fetch(e.url(`d/${this.t}.json`)).then(d=>d.json())),e.track(fetch(e.url(`d/${this.t}.bin`)).then(d=>d.arrayBuffer())),wi.ready]);this.J=t;let i=Promise.all(["l","g","b"].map(d=>e.img(`d/${this.t}_${d}.${d=="l"?"webp":"jpg"}`)));this.rooms=t.rooms,this.nav=this.mkNav(t.nav),this.probes={},this.mkProbes();let r=new Uint8Array(a),s=(d,u,f)=>{let b=new Uint8Array(u*f);return wi.decodeVertexBuffer(b,u,f,r.subarray(d[0],d[0]+d[1])),b};for(let d of t.meshes){let u=new Rt,f=d.nv,b=new Uint16Array(s(d.a.p,f,8).buffer),m=new Int8Array(s(d.a.n,f,4).buffer),g=new Uint16Array(s(d.a.u,f,4).buffer);u.setAttribute("position",new at(b,4,!0)),u.setAttribute("normal",new at(m,4,!0)),u.setAttribute("uv",new at(g,2,!0)),d.a.l&&u.setAttribute("uv1",new at(new Uint16Array(s(d.a.l,f,4).buffer),2,!0));let h=new Uint8Array(d.ni*d.is);wi.decodeIndexBuffer(h,d.ni,d.is,r.subarray(d.a.i[0],d.a.i[0]+d.a.i[1])),u.setIndex(new at(d.is==2?new Uint16Array(h.buffer):new Uint32Array(h.buffer),1)),u.boundingSphere=new wa(new It(.5,.5,.5),.9),u.boundingBox=new aa(new It(0,0,0),new It(1,1,1));let p=this.material(d,!!d.a.l),y=new nt(u,p);y.position.set(...d.pm),y.scale.setScalar(d.ps),y.matrixAutoUpdate=!1,y.updateMatrix(),y.userData=d,y.renderOrder=p.transparent?d.m=="tul"?2:3:0,this.inner.add(y),this.meshes.push(y)}let[o,c,l]=await i;return this.U.lmL.value=o,this.U.lmG.value=c,this.U.lmB.value=l,this.U.lmMax.value.set(...t.lm),this}dispose(){for(let e of this.meshes)e.geometry.dispose();for(let e of this.mats)e.dispose();for(let e of["lmL","lmG","lmB"])this.U[e].value&&this.U[e].value.dispose();for(let e in this.probes)this.probes[e].rt.dispose();this.mrt&&this.mrt.dispose(),this.bg&&(this.bg.geometry.dispose(),this.bg.material.dispose())}mkProbes(){let e={};for(let t of this.rooms){let a=t.id=="balkon"?2.93:t.h,i=t.id;i=="mutfak"&&(i="salon");let r=e[i]||(e[i]=[1e9,1e9,-1e9,-1e9,a]);r[0]=Math.min(r[0],t.b[0]),r[1]=Math.min(r[1],t.b[1]),r[2]=Math.max(r[2],t.b[2]),r[3]=Math.max(r[3],t.b[3]),r[4]=Math.max(r[4],a)}for(let t in e){let a=this.J.nav.rooms.find(i=>i.id==t)||{cx:(e[t][0]+e[t][2])/2,cy:(e[t][1]+e[t][3])/2};this.probes[t]={b:e[t],c:[a.cx,a.cy,1.45],rt:new ai(t=="salon"?256:128,{type:pa,generateMipmaps:!0,minFilter:Dn,magFilter:jt}),u:{env:{value:null},bMin:{value:new It},bMax:{value:new It},bPos:{value:new It}},dirty:!0}}this.probes["*"]=this.probes.salon,this.probes.mutfak=this.probes.salon}probeOf(e){return this.probes[e]||this.probes.salon}material(e,t){let a=e.m,i=Ji[a],r=e.r=="kesit"?"salon":e.r,s=a=="tv"&&(r=="banyo"||r=="camasir")?.42:i.r,o=i.r>=.85&&!i.m||i.kind=="perde"||i.kind=="yaprak"||i.kind=="tul",c={ROUGHK:"1.0"},l={uvT:{value:new $e(...e.um,...e.us)},col:{value:new It(...Rb(i.c))},rough:{value:Math.max(s,.02)},metal:{value:i.m||0},alpha:{value:i.a??1},nScale:{value:i.ns??1},spec:{value:i.sp??.5},emis:{value:new It},flat3:{value:new It(.2,.2,.2)},envK:{value:1},nRep:{value:a.startsWith("rug")?9:1},...this.U};t&&(c.LM=""),i.tex&&(c.MAP="",l.map={value:this.as.tex(i.tex,!0)}),i.n&&(c.NMAP="",l.nmap={value:this.as.tex(i.n,!1)}),i.rt&&(c.RMAP="",l.rmap={value:this.as.tex(i.rt,!1)});let d=!1,u=Ba;(i.double||/^(keten_|yorgan_|orgu|kumas_|deri_|havlu)/.test(a))&&(u=At);let f=this.probeOf(r);(!o||i.n&&!1)&&(c.ENV="",Object.assign(l,f.u)),i.kind=="tul"&&(c.SHEER="",d=!0),i.kind=="yaprak"&&(c.LEAF=""),/^(keten_|yorgan_|orgu|kumas_|deri_|havlu)/.test(a)&&(c.FLOORE=""),i.kind=="alev"&&(c.FLAME="",d=!0,u=At),a=="ayna"&&(c.MIRROR="",Object.assign(l,{mT:{value:null},mM:{value:new Ke},mN:{value:new It},mOn:{value:0}})),i.kind=="cam"&&(c.GLASS="",d=!0,u=At),i.kind=="buzlu"&&(d=!0,l.alpha.value=.8);let m=new na({vertexShader:Uy,fragmentShader:zy,uniforms:l,defines:c,transparent:d,depthWrite:!d,side:u,dithering:!0,toneMapped:!0});return m.name=a,m.userData={d:i,room:r,pr:f,ust:e.u},(i.kind=="isik"||i.kind=="alev")&&(m.userData.glow=1),this.mats.push(m),(this.byName[a]=this.byName[a]||[]).push(m),m}setBg(e){if(!this.bg){let t=new na({uniforms:{cube:{value:e},k:{value:1}},vertexShader:"varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:`precision highp float; varying vec3 vD; uniform samplerCube cube; uniform float k; void main(){ gl_FragColor=vec4(textureCube(cube,vD).rgb*k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,side:Gt,depthWrite:!1});this.bg=new nt(new Nn(50,50,50),t),this.bg.frustumCulled=!1,this.bg.renderOrder=-10,this.scene.add(this.bg)}this.bg.material.uniforms.cube.value=e}ceil(e){if(this.ceilOn!==e){this.ceilOn=e;for(let t of this.meshes)t.userData.u&&(t.visible=e)}}floorTex(e){for(let t of this.byName.parke||[])t.uniforms.map.value=this.as.tex(e,!0)}color(e,t){for(let a of e)for(let i of this.byName[a]||[])i.uniforms.col.value.set(...Rb(t))}place(e,t,a){this.sx=e,this.sy=t,this.sunK=a,this.inner.scale.set(e,t,1),this.inner.updateMatrix(),this.root.updateMatrixWorld(!0);for(let i in this.probes){let r=this.probes[i],s=r.b,o=[s[0]*e,s[2]*e].sort((l,d)=>l-d),c=[s[1]*t,s[3]*t].sort((l,d)=>l-d);r.u.bMin.value.set(o[0],0,-c[1]),r.u.bMax.value.set(o[1],s[4],-c[0]),r.u.bPos.value.set(r.c[0]*e,r.c[2],-r.c[1]*t),r.dirty=!0}}toWorld(e,t,a,i=new It){return i.set(e*this.sx,a,-t*this.sy)}toLocal(e){return[e.x*this.sx,-e.z*this.sy]}setHour(e){let t=Ha(e);this.L=t;{let s=1e9;for(let o of["yatak","cocuk","misafir","salon"])this.J.avg&&this.J.avg[o]&&(s=Math.min(s,this.avg(o)));this.U.eMin.value=s<1e9?s*.42:0}let a=this.sunK;this.U.wSky.value.set(...t.sky),this.U.wSun.value.set(t.sun[0]*a,t.sun[1]*a,t.sun[2]*a),this.U.wLamp.value=t.lamp;let i=t.lamp;for(let s of this.mats){let o=s.userData.d;if(s.userData.glow){let c={led:1.5,spot:5,opal:1.25,abajur:.8,ekran:.5,alev:1.6}[s.name]||1,l=s.name=="ekran"||s.name=="alev"?1:i;s.uniforms.emis.value.set(o.e[0]*c*l,o.e[1]*c*l,o.e[2]*c*l)}}let r=this.avg("salon");for(let s of this.mats)if(!s.defines.LM!==void 0&&!("LM"in s.defines)){let o=this.avg(s.userData.room);s.uniforms.flat3.value.set(o*.8,o*.78,o*.74)}for(let s in this.probes)this.probes[s].dirty=!0}wbOf(e){let t=this.J.avg||{},a=t[e]||t.salon||[.05,.05,.3],i=this.L,r=this.U.kLamp.value.toArray(),s=[1.04,.996,.93],o=[1.315,.948,.585],c=[0,1,2].map(u=>s[u]*(a[0]*i.sky[u]+a[1]*i.sun[u]*this.sunK)+o[u]*r[u]*a[2]*i.lamp),l=c[0]*.2126+c[1]*.7152+c[2]*.0722,d=.6-.17*i.night;return c.map(u=>Math.pow(l/u,d))}wbTo(e,t=1){let a=this.wbOf(e),i=this.U.wb.value,r=i.x+i.z;return i.set(i.x+(a[0]-i.x)*t,i.y+(a[1]-i.y)*t,i.z+(a[2]-i.z)*t),Math.abs(i.x+i.z-r)>.0012}avg(e){let t=this.J.avg||{},a=t[e]||t.salon||[.05,.05,.3],i=this.L,r=s=>s[0]*.2126+s[1]*.7152+s[2]*.0722;return a[0]*r(i.sky)+a[1]*r(i.sun)*this.sunK+a[2]*i.lamp}refresh(e,t,a=1){let i=Object.keys(this.probes).filter(r=>r!="*"&&r!="mutfak"&&this.probes[r].dirty);if(!i.length)return!1;i.sort((r,s)=>(r==t?-1:0)-(s==t?-1:0));for(let r of i.slice(0,a)){let s=this.probes[r];s.cam||(s.cam=new Pn(.05,400,s.rt)),s.cam.position.copy(s.u.bPos.value);let o=e.toneMapping,c=this.U.expo.value,l=e.outputColorSpace;e.toneMapping=nn,this.U.expo.value=1;let d=[];for(let h of this.meshes){let p=h.userData.m;p=="ayna"&&(h.material.uniforms.mOn.value=0,h.material.uniforms.emis.value.setScalar(this.avg(h.userData.r)*.45)),["cam","dus_cam","korkuluk_cam","tul"].includes(p)&&h.visible&&(h.visible=!1,d.push(h))}let u=this.bg?this.bg.material.uniforms.k.value:1,f=this.bg&&this.bg.visible,b=this.ceilOn;this.bg&&(this.bg.material.uniforms.k.value=Math.min(1,u/Math.max(this.expoNow||1,.5)*1.25),this.bg.visible=!0);let m=this.U.wb.value.clone();this.U.wb.value.set(1,1,1),b===!1&&this.ceil(!0);let g=this.scene.background;this.scene.background=null;for(let h of this.mats)h.uniforms.env&&(h.uniforms.envK.value=0);s.u.env.value=null,s.cam.update(e,this.scene);for(let h of this.mats)h.uniforms.env&&(h.uniforms.envK.value=1);for(let h of d)h.visible=!0;for(let h of this.byName.ayna||[])h.uniforms.emis.value.setScalar(0);e.toneMapping=o,this.U.expo.value=c,this.U.wb.value.copy(m),s.u.env.value=s.rt.texture,this.bg&&(this.bg.material.uniforms.k.value=u,this.bg.visible=f),b===!1&&this.ceil(!1),this.scene.background=g,s.dirty=!1}return!0}mkMirrors(){this.mir=[];for(let e of this.meshes)if(e.userData.m=="ayna"){let t=e.geometry,a=t.attributes.position,i=t.attributes.normal,r=t.index.array,s={},o=l=>[a.getX(l)*e.userData.ps+e.userData.pm[0],a.getY(l)*e.userData.ps+e.userData.pm[1],a.getZ(l)*e.userData.ps+e.userData.pm[2]];for(let l=0;l<r.length;l+=3){let d=o(r[l]),u=o(r[l+1]),f=o(r[l+2]),b=u.map((_,M)=>_-d[M]),m=f.map((_,M)=>_-d[M]),g=[b[1]*m[2]-b[2]*m[1],b[2]*m[0]-b[0]*m[2],b[0]*m[1]-b[1]*m[0]],h=Math.hypot(...g);if(h<1e-6)continue;let p=g.map(_=>_/h),y=p[0]*d[0]+p[1]*d[1]+p[2]*d[2],S=p.map(_=>Math.round(_*20)).join()+"|"+Math.round(y*50),x=s[S]||(s[S]={A:0,n:p,d:0,c:[0,0,0],r:0});x.A+=h/2,x.d+=y*h/2;for(let _=0;_<3;_++)x.c[_]+=(d[_]+u[_]+f[_])/3*h/2}let c=Object.values(s).sort((l,d)=>d.A-l.A)[0];c&&c.A>.12&&this.mir.push({o:e,n:c.n,c:c.c.map(l=>l/c.A),A:c.A})}this.mcam=new ea,this.mrt=null}mirror(e,t,a){this.mir||this.mkMirrors();let i=null,r=1e9,s=new It,o=new It,c=new It,l=new It;t.getWorldDirection(l);for(let T of this.mir){this.toWorld(...T.c,s),o.set(T.n[0]*this.sx,T.n[2],-T.n[1]*this.sy),c.copy(s).sub(t.position);let N=c.length();T.o.material.uniforms.mOn.value=0,!(c.dot(o)>-.02||N>7||c.dot(l)<-.5)&&N<r&&(r=N,i=T)}if(!i)return!1;this.toWorld(...i.c,s),o.set(i.n[0]*this.sx,i.n[2],-i.n[1]*this.sy).normalize();let d=a.x,u=a.y;(!this.mrt||this.mrt.width!=d||this.mrt.height!=u)&&(this.mrt&&this.mrt.dispose(),this.mrt=new ta(d,u,{type:pa,samples:2}));let f=this.mcam,b=new It().copy(s).sub(t.position).reflect(o).negate().add(s),m=new It(0,0,-1).applyQuaternion(t.quaternion).add(t.position),g=new It().copy(s).sub(m).reflect(o).negate().add(s);f.position.copy(b),f.up.set(0,1,0).applyQuaternion(t.quaternion).reflect(o),f.lookAt(g),f.near=t.near,f.far=t.far,f.updateMatrixWorld(),f.projectionMatrix.copy(t.projectionMatrix),i.o.material.uniforms.mM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(f.projectionMatrix).multiply(f.matrixWorldInverse);let p=new Ua().setFromNormalAndCoplanarPoint(o,s).applyMatrix4(f.matrixWorldInverse),y=new $e(p.normal.x,p.normal.y,p.normal.z,p.constant),S=f.projectionMatrix.elements,x=new $e((Math.sign(y.x)+S[8])/S[0],(Math.sign(y.y)+S[9])/S[5],-1,(1+S[10])/S[14]);y.multiplyScalar(2/y.dot(x)),S[2]=y.x,S[6]=y.y,S[10]=y.z+1-.003,S[14]=y.w,f.projectionMatrixInverse.copy(f.projectionMatrix).invert();let _=this.U.expo.value,M=this.bg?this.bg.material.uniforms.k.value:1,v=e.getRenderTarget(),w=this.U.wb.value.clone();this.U.expo.value=1,this.U.wb.value.set(1,1,1),this.bg&&(this.bg.material.uniforms.k.value=M/_),i.o.visible=!1,e.setRenderTarget(this.mrt),e.clear(),e.render(this.scene,f),e.setRenderTarget(v),i.o.visible=!0,this.U.expo.value=_,this.U.wb.value.copy(w),this.bg&&(this.bg.material.uniforms.k.value=M);let I=i.o.material.uniforms;return I.mT.value=this.mrt.texture,I.mN.value.copy(o),I.mOn.value=1,!0}mkNav(e){let t=atob(e.bits),a=new Uint8Array(t.length);for(let r=0;r<t.length;r++)a[r]=t.charCodeAt(r);let i=(r,s)=>r>=0&&s>=0&&r<e.nx&&s<e.ny&&(a[s*e.row+(r>>3)]>>7-(r&7)&1)===1;return{...e,ok:i,at:(r,s)=>i(Math.floor((r-e.x0)/e.cell),Math.floor((s-e.y0)/e.cell))}}roomAt(e,t){for(let s of this.rooms)if(s.id!="balkon"&&Ib(s.poly,e,t))return s;let a=this.rooms.find(s=>s.id=="balkon");if(Ib(a.poly,e,t))return a;let i=null,r=1e9;for(let s of this.rooms){let o=Math.hypot(Math.max(s.b[0]-e,0,e-s.b[2]),Math.max(s.b[1]-t,0,t-s.b[3]));o<r&&(r=o,i=s)}return i}};function Ib(n,e,t){let a=!1;for(let i=0,r=n.length-1;i<n.length;r=i++){let s=n[i],o=n[r];s[1]>t!=o[1]>t&&e<(o[0]-s[0])*(t-s[1])/(o[1]-s[1])+s[0]&&(a=!a)}return a}_l();var Ia=B,Cb=n=>n.map(e=>(e/=255,e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4))),Br={L:62.8,D:21.1,GR:6,FH:3.2,NF:30,cx:31.4,cy:10.55},rn=`
uniform vec3 uSun,uSunC,uZen,uHor,uGlow; uniform float uNight,uT; uniform sampler2D uNz;
float cloudN(vec2 p){ vec3 a=texture2D(uNz,p*.055).rgb,b=texture2D(uNz,p*.19+.31).rgb; return a.r*.62+b.g*.26+texture2D(uNz,p*.61).b*.12; }
vec3 skyBase(vec3 d){ float h=max(d.y,0.); vec3 c=mix(uZen,uHor,exp(-h*5.2)); float s=max(dot(d,uSun),0.); c+=uGlow*(.22*pow(s,5.)+.55*pow(s,36.))*exp(-h*1.6); return c; }
vec3 skyCol(vec3 d){ vec3 c=skyBase(d); if(d.y>.012){ vec2 p=d.xz/(d.y+.10)*1.05+vec2(uT*.0016,.3); float n=cloudN(p); float m=smoothstep(.50,.78,n)*smoothstep(.012,.16,d.y)*.62; float s=max(dot(d,uSun),0.); vec3 cc=mix(uHor*1.02+uZen*.25,uSunC*.30+uHor*.55,.45+.4*smoothstep(.55,.9,n)*0.+.35*pow(s,3.)); c=mix(c,cc,m*(1.-.55*uNight)); } return c; }
vec3 envCol(vec3 d){ vec3 g=uHor*.30+uZen*.10; vec3 k=skyBase(vec3(d.x,abs(d.y)*.0+max(d.y,0.),d.z)); return mix(g,k,smoothstep(-.06,.05,d.y)); }
`,ni="uniform float uHz; vec3 haze(vec3 c,vec3 p){ vec3 v=p-cameraPosition; float d=length(v); float f=1.-exp(-d*uHz); vec3 dr=v/d; vec3 h=skyBase(normalize(vec3(dr.x,.015,dr.z))); return mix(c,h,f*f*.35+f*.65); }",Si=`uniform sampler2D uSh; uniform mat4 uShM; uniform float uShOn,uShT;
float shadow(vec3 p,vec3 n){ if(uShOn<.5) return 1.; vec4 q=uShM*vec4(p+n*.16,1.); vec3 s=q.xyz/q.w*.5+.5; if(s.x<=0.||s.x>=1.||s.y<=0.||s.y>=1.||s.z>=1.) return 1.; float b=.00045,r=0.; float e=uShT; 
 float a=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)*6.283; vec2 k=vec2(cos(a),sin(a)); 
 for(int i=0;i<9;i++){ float t=(float(i)+.5)/9.; float th=float(i)*2.4; vec2 o=sqrt(t)*vec2(cos(th),sin(th)); o=vec2(o.x*k.x-o.y*k.y,o.x*k.y+o.y*k.x)*2.1*e; r+=step(s.z-b,texture2D(uSh,s.xy+o).r); } return r/9.; }`,sn=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <dithering_fragment>
`,no="uniform float uCut,uLift,uFadeK;",_h=`attribute vec2 uv1; varying vec2 vU,vL; varying vec3 vW,vN,vP; varying float vF; uniform vec4 uvT; ${no}
void main(){ vU=uv*uvT.zw+uvT.xy; vL=uv1; vec4 p=vec4(position,1.); vec3 n=normal; vF=0.;
#ifdef USE_INSTANCING
 vF=float(gl_InstanceID)+1.; p=instanceMatrix*(ROOT*p); 
 if(vF>uCut+.5) p.z+=uLift*(1.+.02*(vF-uCut));
#else
 p=ROOT*p; 
 #ifdef CROWN
 vF=p.z>95.?99.:0.; if(vF>uCut+.5) p.z+=uLift*1.6;
 #endif
#endif
 vP=p.xyz; vec4 w=vec4(p.x-31.4,p.z,-(p.y-10.55),1.); vW=w.xyz; vN=normalize(vec3(n.x,n.z,-n.y)); gl_Position=projectionMatrix*viewMatrix*w; }`,Sh="if(vF>uCut+.5&&uFadeK>0.){ float q=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); if(q<uFadeK) discard; }",Oy=`precision highp float; varying vec2 vU,vL; varying vec3 vW,vN,vP; varying float vF; ${no} uniform vec3 col,uAmb,uLampC; uniform float rough,metal,uLamp,expo,alpha; uniform sampler2D lm; uniform vec2 lmMax;
#ifdef MAP
uniform sampler2D map;
#endif
#include <common>
#include <dithering_pars_fragment>
${rn}${ni}${Si}
void main(){ ${Sh}
 vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N; vec3 V=normalize(cameraPosition-vW); vec3 b=col; float a=alpha;
#ifdef MAP
 vec4 t=texture2D(map,vU);
 #ifdef KES
 a=t.a; if(a<.42) discard; a=1.;
 #endif
 b*=t.rgb;
#endif
#ifdef CIM
 b*=.78+.44*texture2D(uNz,vP.xy*.021).g; b=mix(b,b*vec3(1.12,1.04,.82),texture2D(uNz,vP.xy*.006).r*.6);
#endif
 vec3 k=vec3(.55,0.,.0);
#ifdef LM
 k=texture2D(lm,vL).rgb; k*=k; k.r*=lmMax.x; k.b*=lmMax.y;
#endif
#ifdef KES
 N=normalize(vec3(N.x*.3,1.,N.z*.3)); k=vec3(.62,0.,.05);
#endif
 float sh=shadow(vW,N); float nl=max(dot(N,uSun),0.);
#ifdef KES
 nl=mix(nl,.55,.5);
#endif
 vec3 o=b*(1.-metal)*(uAmb*k.r+uSunC*nl*sh+uLampC*(k.b*uLamp));
 vec3 R=reflect(-V,N); float nv=clamp(dot(N,V),0.,1.); vec3 f0=mix(vec3(.04),b,metal); vec3 F=f0+(max(vec3(1.-rough),f0)-f0)*pow(1.-nv,5.); float g=(1.-rough); vec3 e=mix(uHor*.5+uZen*.5,envCol(R),g); o+=e*F*mix(.35,1.,g)*clamp(k.r*1.6,0.,1.)+b*metal*uLampC*k.b*uLamp*1.2;
 vec3 H=normalize(uSun+V); float nh=max(dot(N,H),0.),al=rough*rough+.002; float D=al*al/pow(nh*nh*(al*al-1.)+1.,2.); o+=F*uSunC*nl*sh*min(D*.25,12.)*.5;
#ifdef GLASS
 float f=.05+.95*pow(1.-nv,5.); o=envCol(R)*f+uSunC*sh*pow(nh,900.)*6.+col*uAmb*.05; a=clamp(alpha+f,0.,.92); o/=max(a,.05); o=mix(o,col*(uAmb*.6+uLampC*uLamp*.03),alpha*.8);
#endif
#ifdef EMIS
 o+=col*uLamp*uNight*9.;
#endif
 o=haze(o,vW); gl_FragColor=vec4(o*expo,a); ${sn} }`,By=`precision highp float; varying vec2 vU; varying vec3 vW,vN,vP; varying float vF; varying vec4 vBox,vInf; ${no} uniform float expo,uLamp; uniform vec3 uAmb,uLampC; uniform sampler2D cD,cN; 
#include <common>
#include <dithering_pars_fragment>
${rn}${ni}${Si}
float h1(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
void main(){ ${Sh}
 vec3 N=normalize(vN),V=normalize(cameraPosition-vW); float fl=floor(vF+.5); float un=floor(vInf.y+.5),ci=floor(vInf.x+.5); float rnd=h1(vec2(fl,un)),r2=h1(vec2(fl*1.7+3.,ci*5.1+un));
 vec3 d=-V; vec3 dp=vec3(d.x,-d.z,d.y); dp=normalize(dp); vec3 p=vec3(vP.xy,vP.z-(6.+3.2*(fl-1.)-(vF>uCut+.5?-uLift*(1.+.02*(vF-uCut)):0.)));
 vec3 mn=vec3(vBox.xy,0.),mx=vec3(vBox.zw,2.8); vec3 iv=1./(dp+sign(dp)*1e-5); vec3 tm=max((mn-p)*iv,(mx-p)*iv); float t=min(min(tm.x,tm.y),tm.z); vec3 hit=p+dp*max(t,0.); vec3 ct=vec3((vBox.xy+vBox.zw)*.5,1.45); vec3 q=normalize(hit-ct); q.x*=vInf.z; q.y*=vInf.w;
 vec2 e=vec2(.5+atan(q.x,q.y)*.15915494,.5+asin(clamp(q.z,-1.,1.))*.31830989); e=clamp(e,vec2(.004,.008),vec2(.996,.992)); float ce=floor(vInf.x+.5); vec2 au=(vec2(mod(ce,4.),floor(ce*.25))+vec2(e.x,1.-e.y))*.25; float dist=length(cameraPosition-vW); float lod=clamp(log2(dist/34.),0.,3.2);
 vec3 day=textureLod(cD,vec2(au.x,1.-au.y),lod).rgb,ngt=textureLod(cN,vec2(au.x,1.-au.y),lod).rgb;
 float on=step(r2,mix(.30,.70,smoothstep(.0,.6,uNight)))*step(h1(vec2(fl*3.1,un*7.7)),.86); vec3 tint=mix(vec3(1.05,.93,.76),vec3(.93,.98,1.06),step(.84,h1(vec2(un,fl*9.))));
 vec3 inr=day*(uAmb*.42)+ngt*tint*uLampC*uLamp*(on*1.05+.012);
 // perde
 float x=vU.x,w=vU.y; float cw=.10+.24*h1(vec2(un*2.3,fl*.7+ci)); float cl=step(.86,h1(vec2(fl*5.,un+ci*3.))); float c=max(1.-smoothstep(cw,cw+.01,x),smoothstep(1.-cw,1.-cw+.01,x)); c=max(c,cl*.8); float pl=.72+.28*sin(x*w*46.); vec3 cu=vec3(.80,.76,.69)*pl; vec3 cc=cu*(uAmb*.34+uSunC*.10+tint*uLampC*uLamp*on*.34); inr=mix(inr,cc,c*.90);
 // cam yans\u0131mas\u0131: panel ba\u015F\u0131na k\xFC\xE7\xFCk e\u011Fim
 float pn=floor(x*vBox.w*0.+x*3.); vec3 Ng=normalize(N+vec3(h1(vec2(fl,pn+un*3.))-.5,h1(vec2(fl+9.,pn+un))-.5,h1(vec2(fl+4.,pn-un))-.5)*.020); vec3 R=reflect(-V,Ng); float nv=clamp(dot(Ng,V),0.,1.); float F=.055+.945*pow(1.-nv,5.); float sh=1.; vec3 rf=R.y>.0?skyCol(R):envCol(R); 
 vec3 H=normalize(uSun+V); float gl=pow(max(dot(Ng,H),0.),1400.)*40.; sh=shadow(vW,N); vec3 o=inr*(1.-F)*.92+rf*F*1.15+uSunC*gl*sh*F*4.; o=haze(o,vW); gl_FragColor=vec4(o*expo,1.); ${sn} }`,jy=`attribute vec4 aBox,aInf; attribute vec2 aU; varying vec2 vU; varying vec3 vW,vN,vP; varying float vF; varying vec4 vBox,vInf; ${no}
void main(){ vU=aU; vBox=aBox; vInf=aInf; vF=float(gl_InstanceID)+1.; vec4 p=instanceMatrix*vec4(position,1.); if(vF>uCut+.5) p.z+=uLift*(1.+.02*(vF-uCut)); vP=p.xyz; vec4 w=vec4(p.x-31.4,p.z,-(p.y-10.55),1.); vW=w.xyz; vN=vec3(normal.x,normal.z,-normal.y); gl_Position=projectionMatrix*viewMatrix*w; }`,Gy=`precision highp float; varying vec2 vU,vL; varying vec3 vW,vN,vP; varying float vF; ${no} uniform float expo,uLamp,lobi; uniform vec3 uAmb,uLampC,col;
#include <common>
#include <dithering_pars_fragment>
${rn}${ni}${Si}
void main(){ ${Sh} vec3 N=normalize(vN),V=normalize(cameraPosition-vW); vec3 d=-V; vec3 o=col*uAmb*.35; 
 if(lobi>.5){ float dn=max(-dot(d,N),.05); float t=9./dn; vec3 h=vW+d*t; vec3 wl=vec3(.62,.50,.36); float yy=h.y; vec3 tn=normalize(cross(vec3(0.,1.,0.),N)); float xx=dot(h,tn); if(yy>4.6){ float tt=(4.6-vW.y)/max(d.y,.02); vec3 c=vW+d*tt; float s=dot(c,tn),z=-dot(c-vW,N); wl=vec3(.55,.50,.44)+2.2*vec3(1.,.82,.58)*smoothstep(.12,.04,abs(fract(z*.42)-.5))*.8; } else if(yy<0.){ float tt=(0.-vW.y)/min(d.y,-.02); vec3 c=vW+d*tt; wl=vec3(.42,.37,.31)*(.8+.2*step(.5,fract(c.x*.4)*1.)); } else { wl*=.72+.28*smoothstep(.45,.5,abs(fract(xx*.16)-.5)); wl*=.55+.6*yy/4.6; } o=wl*(uAmb*.30+uLampC*uLamp*.62); }
 else { float r=fract(sin(floor(vF)*17.3+floor(vP.x*.2)*3.1)*4375.5); o+=vec3(.62,.50,.34)*uLampC*uLamp*uNight*.30*(lobi<-.5?1.:step(.35,r)); }
 vec3 R=reflect(-V,N); float nv=clamp(dot(N,V),0.,1.); float F=.06+.94*pow(1.-nv,5.); o=o*(1.-F)+skyCol(vec3(R.x,max(R.y,.02),R.z))*F; o=haze(o,vW); gl_FragColor=vec4(o*expo,1.); ${sn} }`,Hy=`precision highp float; varying vec2 vU,vL; varying vec3 vW,vN,vP; varying float vF; uniform float expo,uLamp; uniform vec3 uAmb,uLampC; uniform sampler2D nm;
#include <common>
#include <dithering_pars_fragment>
${rn}${ni}${Si}
void main(){ vec3 V=normalize(cameraPosition-vW); vec2 p=vW.xz; vec3 a=texture2D(nm,p*.11+vec2(uT*.012,uT*.009)).xyz*2.-1.,b=texture2D(nm,p*.27-vec2(uT*.017,-uT*.011)).xyz*2.-1.; vec3 N=normalize(vec3((a.x+b.x)*.10,1.,(a.y+b.y)*.10)); float nv=clamp(dot(N,V),0.,1.); float F=.03+.97*pow(1.-nv,5.); float sh=shadow(vW,vec3(0.,1.,0.)); 
 vec2 tl=abs(fract((p+N.xz*1.4)*.8)-.5); float gr=smoothstep(.47,.5,max(tl.x,tl.y)); vec3 bt=mix(vec3(.10,.50,.58),vec3(.07,.40,.50),gr*.35); float ca=pow(1.-abs(texture2D(nm,p*.20+vec2(uT*.02,0.)).x+texture2D(nm,p*.23-vec2(0.,uT*.021)).y-1.),10.); vec3 o=bt*(uAmb*.75+uSunC*(.42+.55*ca)*max(uSun.y,0.)*sh+vec3(.30,.90,1.02)*uNight*uLamp*(.27+.62*ca+.10*(a.x+b.y))); vec3 R=reflect(-V,N); R.y=abs(R.y); o=mix(o,skyCol(R),F); vec3 H=normalize(uSun+V); o+=uSunC*pow(max(dot(N,H),0.),700.)*9.*sh; gl_FragColor=vec4(o*expo,1.); ${sn} }`,Vy=`attribute vec4 iA,iB; varying vec3 vW,vN; varying vec2 vU; varying vec4 vI; varying float vH;
void main(){ vec3 p=position*vec3(iB.xy,iB.z); float c=cos(iA.w),s=sin(iA.w); vec2 q=vec2(p.x*c-p.y*s,p.x*s+p.y*c)+iA.xy; float z=p.z+iA.z-1.5; vec4 w=vec4(q.x-31.4,z,-(q.y-10.55),1.); vW=w.xyz; vec3 n=normal; vec2 m=vec2(n.x*c-n.y*s,n.x*s+n.y*c); vN=vec3(m.x,n.z,-m.y); float l=abs(n.x)>.5?iB.y:iB.x; float a=abs(n.x)>.5?position.y+.5:position.x+.5; vU=vec2(a*max(1.,floor(l/4.+.5)),position.z*max(1.,floor(iB.z/3.1+.5))); vI=vec4(floor(iB.w/256.),mod(iB.w,256.),n.z,iB.z); vH=p.z; gl_Position=projectionMatrix*viewMatrix*w; }`,Wy=`precision highp float; varying vec3 vW,vN; varying vec2 vU; varying vec4 vI; varying float vH; uniform float expo,uLamp; uniform vec3 uAmb,uLampC; uniform sampler2D fac;
#include <common>
#include <dithering_pars_fragment>
${rn}${ni}${Si}
float h1(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
void main(){ vec3 N=normalize(vN),V=normalize(cameraPosition-vW); vec3 b; vec3 em=vec3(0.); float gl=0.; float ao=.45+.55*smoothstep(0.,14.,vH);
 if(vI.z>.5){ float st=vI.x; b=(st<1.5||abs(st-4.)<.5||st>6.5)?vec3(.36,.17,.105):vec3(.34,.34,.33); b*=.8+.4*h1(vec2(vI.y,3.)); ao=.95; }
 else { vec2 g=vU*.25; vec2 f=fract(g); vec2 dx=dFdx(g),dy=dFdy(g); float sx=(vI.x+.004+f.x*.992)*.125; vec2 u=vec2(sx,.5+.002+f.y*.496); vec2 gx=vec2(dx.x*.125,dx.y*.5),gy=vec2(dy.x*.125,dy.y*.5); b=textureGrad(fac,u,gx,gy).rgb; b*=b; b*=.78+.5*h1(vec2(vI.y,1.)); vec3 m=textureGrad(fac,u-vec2(0.,.5),gx,gy).rgb; gl=m.r; vec2 id=floor(vU*vec2(2.,1.)); float r=h1(id+vI.y*7.3); float on=step(r,.27); vec3 wc=mix(vec3(1.,.70,.40),vec3(.85,.90,1.),step(.86,h1(id*1.3+vI.y)))*(.30+.85*h1(id+3.)); float fw=max(length(dx),length(dy))*8.; em=m.g*mix(on*wc,vec3(1.,.72,.44)*.17,smoothstep(.35,1.1,fw)); if(vI.w>50.) em+=vec3(1.,.15,.08)*0.; }
 float d=length(cameraPosition-vW); float sh=d<420.?shadow(vW,N):1.; float nl=max(dot(N,uSun),0.); vec3 o=b*(uAmb*ao*(.55+.45*max(N.y,0.))+uSunC*nl*sh); vec3 R=reflect(-V,N); float F=.05+.95*pow(1.-clamp(dot(N,V),0.,1.),5.); o=mix(o,envCol(R),gl*F*.9+gl*(vI.x>1.5&&vI.x<2.5?.22:.04)); o+=em*uLampC*uLamp*uNight*.62; o+=b*vec3(1.,.62,.32)*uNight*.050*exp(-vH*.16); o=haze(o,vW); gl_FragColor=vec4(o*expo,1.); ${sn} }`,qy="float cst(float x){ float q=x-31.4; float a=-101.+7.*sin(q/95.)+4.*sin(q/41.+1.); float s1=smoothstep(620.,2100.,-q),s2=smoothstep(760.,2400.,q); return a-1150.*s1-760.*s2+26.*sin(q/330.+.6)*smoothstep(200.,600.,abs(q)); }",wh=`precision highp float; varying vec3 vW,vN; varying vec2 vPl; uniform float expo,uLamp; uniform vec3 uAmb,uLampC; uniform sampler2D gm,gn;
#include <common>
#include <dithering_pars_fragment>
${rn}${ni}${Si}${qy}
void main(){ float c=cst(vPl.x); if(vPl.y<c-1.) discard; 
#ifdef NEAR
 if(vPl.x>-58.&&vPl.x<121.&&vPl.y>-72.&&vPl.y<60.) discard; vec2 u=(vPl-vec2(31.4,10.55))/2600.+.5; vec3 b=texture2D(gm,u).rgb; b*=b; vec3 em=texture2D(gn,u).rgb; em*=em; b*=.82+.36*texture2D(uNz,vPl*.043).b;
#else
 vec2 k=abs(vPl-vec2(31.4,10.55)); if(max(k.x,k.y)<1299.) discard; float n=texture2D(uNz,vPl*.0011).r,n2=texture2D(uNz,vPl*.0043).g; vec3 b=mix(vec3(.085,.105,.050),vec3(.20,.185,.13),smoothstep(.35,.7,n2)); b=mix(b,vec3(.05,.075,.035),smoothstep(.45,.6,n)*smoothstep(20.,120.,vW.y)); vec3 em=vec3(.0);
#endif
 vec3 N=normalize(vN); float sh=length(cameraPosition-vW)<500.?shadow(vW,vec3(0.,1.,0.)):1.; vec3 o=b*(uAmb*.92+uSunC*max(dot(N,uSun),0.)*sh)+vec3(1.,.72,.44)*(sqrt(dot(em,vec3(.4,.45,.15)))*.20+dot(em,vec3(.4,.45,.15))*.16)*uNight*uLamp+b*vec3(1.,.66,.36)*uNight*.035; o=haze(o,vW); gl_FragColor=vec4(o*expo,1.); ${sn} }`,El="varying vec3 vW,vN; varying vec2 vPl; void main(){ vPl=position.xy; vec4 w=vec4(position.x-31.4,position.z,-(position.y-10.55),1.); vW=w.xyz; vN=vec3(normal.x,normal.z,-normal.y); gl_Position=projectionMatrix*viewMatrix*w; }",Xy=`precision highp float; varying vec3 vW,vN; varying vec2 vPl; uniform float expo,uLamp; uniform vec3 uAmb,uLampC; uniform sampler2D nm;
#include <common>
#include <dithering_pars_fragment>
${rn}${ni}
void main(){ vec3 V=cameraPosition-vW; float d=length(V); V/=d; vec2 p=vW.xz; float a1=1./(1.+d*.0035); vec2 a=(texture2D(nm,p*.021+vec2(uT*.0045,uT*.003)).xy*2.-1.)+(texture2D(nm,p*.0063-vec2(uT*.0021,uT*.0012)).xy*2.-1.)*1.1+(texture2D(nm,p*.0017).xy*2.-1.)*.7; vec3 N=normalize(vec3(a.x*(.05+.10*a1),1.,a.y*(.05+.10*a1))); vec3 R=reflect(-V,N); R.y=abs(R.y)+.004; float F=.02+.98*pow(1.-clamp(dot(N,V),0.,1.),5.); vec3 dp=vec3(.012,.060,.082)*(uAmb*.9+uSunC*.22*max(uSun.y,0.)); vec3 o=mix(dp,skyBase(R),F); vec3 H=normalize(uSun+V); float g=pow(max(dot(N,H),0.),420.)*7.+pow(max(dot(N,H),0.),60.)*.18; o+=uSunC*g*smoothstep(-.02,.05,uSun.y);
 // gece: k\u0131y\u0131 \u0131\u015F\u0131klar\u0131n\u0131n suda uzamas\u0131
 float n=texture2D(uNz,vec2(p.x*.006,p.y*.0004)).b; o+=vec3(1.,.58,.26)*uNight*uLamp*.10*pow(n,3.)*exp(-max(p.y-105.,0.)*.0032)*step(105.,p.y+9.);
 o=haze(o,vW); gl_FragColor=vec4(o*expo,1.); ${sn} }`,Jy=`precision highp float; varying vec3 vD; uniform float expo;
#include <common>
#include <dithering_pars_fragment>
${rn}
float h3(vec3 p){ return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453); }
void main(){ vec3 d=normalize(vD); vec3 c=skyCol(normalize(vec3(d.x,max(d.y,.0),d.z))); float s=dot(d,uSun); c+=uSunC*(smoothstep(.99985,.99994,s)*18.+pow(max(s,0.),900.)*1.2)*smoothstep(-.03,.02,d.y);
 if(uNight>.02&&d.y>0.){ vec3 g=floor(d*210.); float r=h3(g); vec3 f=fract(d*210.)-.5; c+=vec3(.9,.95,1.1)*step(.9975,r)*smoothstep(.28,.0,length(f))*uNight*.09*smoothstep(.02,.25,d.y); vec3 m=normalize(vec3(-.55,.42,.62)); float q=dot(d,m); c+=vec3(.85,.88,.95)*uNight*(smoothstep(.99972,.99980,q)*.42+pow(max(q,0.),420.)*.018); }
 gl_FragColor=vec4(c*expo,1.); ${sn} }`,Nb={wall:`precision highp float; varying vec3 vW,vN; varying vec2 vU; varying float vZ; uniform vec3 c0,c1,uAmb,uLampC; uniform float lit,uLamp,expo;
#include <common>
#include <dithering_pars_fragment>
${rn}${ni}${Si}
void main(){ vec3 N=normalize(vN); bool cap=vN.y>.9; vec3 b=cap?c1:c0; float ao=cap?1.:.34+.66*smoothstep(0.,2.7,vZ); float sh=shadow(vW,N); vec3 o=b*(uAmb*ao*.85+uSunC*max(dot(N,uSun),0.)*sh*.9+uLampC*uLamp*lit*(cap?.35:(.55+.6*exp(-vZ*.5)))); gl_FragColor=vec4(o*expo,1.); ${sn} }`,top:`precision highp float; varying vec3 vW,vN; varying vec2 vU; varying float vZ; uniform vec3 uAmb,uLampC; uniform float uLamp,expo; uniform sampler2D mD,mN;
#include <common>
#include <dithering_pars_fragment>
${rn}
void main(){ vec4 d=texture2D(mD,vU); if(d.a<.5) discard; vec3 n=texture2D(mN,vU).rgb; vec3 o=d.rgb*(uAmb*.66+uSunC*.17)+n*vec3(1.,.93,.84)*uLamp*1.15; gl_FragColor=vec4(o*expo,1.); ${sn} }`},Al=class{constructor(e,t,a){this.as=e,this.r=t,this.lite=a,this.scene=new Bi,this.mats=[];let i=e.tex("gurultu",!1);this.U={uSun:{value:new Ia(0,1,0)},uSunC:{value:new Ia},uZen:{value:new Ia},uHor:{value:new Ia},uGlow:{value:new Ia},uNight:{value:0},uT:{value:0},uNz:{value:i},uHz:{value:3e-4},uSh:{value:null},uShM:{value:new Ke},uShOn:{value:0},uShT:{value:1/2048},uAmb:{value:new Ia},uLampC:{value:new Ia(1,.8,.56)},uLamp:{value:0},expo:{value:1},uCut:{value:99},uLift:{value:0},uFadeK:{value:0}}}sm(e,t,a={},i={}){let r=new na({vertexShader:e,fragmentShader:t,uniforms:{...this.U,...a},dithering:!0,...i});return this.mats.push(r),r}async pack(e){let t=this.as,[a,i]=await Promise.all([t.track(fetch(t.url(`d/${e}.json`)).then(o=>o.json())),t.track(fetch(t.url(`d/${e}.bin`)).then(o=>o.arrayBuffer())),wi.ready]),r=new Uint8Array(i),s=(o,c,l)=>{let d=new Uint8Array(c*l);return wi.decodeVertexBuffer(d,c,l,r.subarray(o[0],o[0]+o[1])),d};return a.geo=a.meshes.map(o=>{let c=new Rt,l=o.nv;c.setAttribute("position",new at(new Uint16Array(s(o.a.p,l,8).buffer),4,!0)),c.setAttribute("normal",new at(new Int8Array(s(o.a.n,l,4).buffer),4,!0)),c.setAttribute("uv",new at(new Uint16Array(s(o.a.u,l,4).buffer),2,!0)),o.a.l&&c.setAttribute("uv1",new at(new Uint16Array(s(o.a.l,l,4).buffer),2,!0));let d=new Uint8Array(o.ni*o.is);return wi.decodeIndexBuffer(d,o.ni,o.is,r.subarray(o.a.i[0],o.a.i[0]+o.a.i[1])),c.setIndex(new at(o.is==2?new Uint16Array(d.buffer):new Uint32Array(d.buffer),1)),c}),a}mat(e,t,a,i){let r=Ji[e.m],s=r.kind,o={ROOT:`mat4(${e.ps.toFixed(6)},0.,0.,0.,0.,${e.ps.toFixed(6)},0.,0.,0.,0.,${e.ps.toFixed(6)},0.,${e.pm.map(d=>d.toFixed(5)).join(",")},1.)`},c={uvT:{value:new $e(...e.um,...e.us)},col:{value:new Ia(...Cb(r.c))},rough:{value:r.r},metal:{value:r.m||0},alpha:{value:r.a??1},lm:{value:t},lmMax:{value:new Oe(...a||[1,1])},lobi:{value:0}};i||(o.CROWN="");let l={defines:o};return e.a.l&&(o.LM=""),r.tex&&(o.MAP="",c.map={value:this.as.tex(r.tex,!0,s!="kes")}),r.double&&(l.side=At),s=="kes"&&(o.KES="",l.side=At),e.m=="s_cim"&&(o.CIM=""),s=="cam"&&(o.GLASS="",l.transparent=!0,l.depthWrite=!1,l.side=At),s=="isik"&&(o.EMIS=""),s=="kcam"||s=="lobi"||e.m=="t_cam_buz"||e.m=="s_oto_cam"?(c.lobi.value=s=="lobi"?1:e.m=="t_cam_hol"?-1:0,this.sm(_h,Gy,c,l)):s=="su"?(c.nm={value:this.as.tex("su_n",!1)},this.sm(_h,Hy,c,l)):this.sm(_h,Oy,c,l)}async load(){let e=this.as,t=async f=>await e.img(`d/${f}_l.webp`),[a,i,r,s,o,c,l]=await Promise.all([this.pack("K"),this.pack("S"),this.pack("T"),t("K"),t("S"),e.track(fetch(e.url("d/sehir.bin")).then(f=>f.arrayBuffer())),e.track(fetch(e.url("d/agac.bin")).then(f=>f.arrayBuffer()))]);this.K=a,this.S=i;let d=Br.NF,u=new Ke;this.katMeshes=[],a.meshes.forEach((f,b)=>{let m=new Cn(a.geo[b],this.mat(f,s,a.lm,!0),d);for(let g=0;g<d;g++)m.setMatrixAt(g,u.makeTranslation(0,0,Br.GR+g*Br.FH));m.frustumCulled=!1,m.userData=f,m.material.transparent&&(m.renderOrder=5),this.scene.add(m),this.katMeshes.push(m)});{let f=a.wins,b=f.length,m=new Float32Array(b*12),g=new Float32Array(b*12),h=new Float32Array(b*16),p=new Float32Array(b*16),y=new Float32Array(b*8),S=[];f.forEach((w,I)=>{let{L:N,D}=Br,C={S:[[w.a,.12],[w.b,.12],[0,-1]],N:[[w.b,D-.12],[w.a,D-.12],[0,1]],W:[[.12,w.b],[.12,w.a],[-1,0]],E:[[N-.12,w.a],[N-.12,w.b],[1,0]]}[w.f];[[C[0],w.z[0]],[C[1],w.z[0]],[C[1],w.z[1]],[C[0],w.z[1]]].forEach((O,j)=>{m.set([O[0][0],O[0][1],O[1]],I*12+j*3),g.set([C[2][0],C[2][1],0],I*12+j*3),h.set(w.box,I*16+j*4),p.set([w.c,w.no,w.sx,w.sy],I*16+j*4),y.set([j==0||j==3?0:1,w.b-w.a],I*8+j*2)}),S.push(I*4,I*4+1,I*4+2,I*4,I*4+2,I*4+3)});let x=new Rt;x.setAttribute("position",new at(m,3)),x.setAttribute("normal",new at(g,3)),x.setAttribute("aBox",new at(h,4)),x.setAttribute("aInf",new at(p,4)),x.setAttribute("aU",new at(y,2)),x.setIndex(S);let _=e.ld.load(e.url("d/oda_g.jpg")),M=e.ld.load(e.url("d/oda_b.jpg"));for(let w of[_,M])w.colorSpace=qt,w.generateMipmaps=!0;let v=new Cn(x,this.sm(jy,By,{cD:{value:_},cN:{value:M}}),d);for(let w=0;w<d;w++)v.setMatrixAt(w,u.makeTranslation(0,0,Br.GR+w*Br.FH));v.frustumCulled=!1,this.scene.add(v),this.winMesh=v}return i.meshes.forEach((f,b)=>{let m=new nt(i.geo[b],this.mat(f,o,i.lm,!1));m.frustumCulled=!1,m.userData=f,this.scene.add(m)}),this.trees(r,i,l),this.city(c),this.land(),this.sky(),this.sign("DEEP TOWER"),this.lights(),this.mkShadow(),this}trees(e,t,a){let i=new Ke,r=new Ra,s=new za;for(let b=0;b<4;b++){let m=t.trees.filter(g=>g[2]==b);if(m.length)for(let g=0;g<2;g++){let h=e.meshes[b*2+g],p=new Cn(e.geo[b*2+g],this.treeMat(h),m.length);m.forEach((y,S)=>{r.setFromEuler(s.set(0,0,S*2.4%6.28)),i.compose(new Ia(y[0],y[1],.1),r,new Ia(y[3],y[3],y[3])),p.setMatrixAt(S,i)}),p.frustumCulled=!1,p.userData={tree:1,leaf:g==1},this.scene.add(p)}}let o=new Int16Array(a),c=o.length/4,l=[];for(let b=0;b<c;b++){let m=o[b*4]/8,g=o[b*4+1]/8;Math.hypot(m-31,g-10)<(this.lite?420:760)&&l.push([m,g,o[b*4+2]/100])}let d=e.meshes[3],u=e.geo[3],f=new Cn(this.thin(u,this.lite?14:22),this.treeMat(d),l.length);l.forEach((b,m)=>{r.setFromEuler(s.set(0,0,m*1.7)),i.compose(new Ia(b[0],b[1],0),r,new Ia(b[2]*1.15,b[2]*1.15,b[2])),f.setMatrixAt(m,i)}),f.frustumCulled=!1,f.userData={tree:1,leaf:!0,far:1},this.scene.add(f)}thin(e,t){let a=e.clone(),i=e.index.array,r=i.length/6,s=Math.max(1,Math.floor(r/t)),o=[],c=e.attributes.position.clone();for(let f=0;f<r;f+=s)for(let b=0;b<6;b++)o.push(i[f*6+b]);let l=c.array,d=2.05,u=new Set;for(let f=0;f<r;f+=s){let b=[...new Set([0,1,2,3,4,5].map(g=>i[f*6+g]))],m=[0,0,0];b.forEach(g=>{for(let h=0;h<3;h++)m[h]+=l[g*4+h]/b.length}),b.forEach(g=>{for(let h=0;h<3;h++)l[g*4+h]=Math.max(0,Math.min(65535,m[h]+(l[g*4+h]-m[h])*d))})}return a.setAttribute("position",c),a.setIndex(o),a}treeMat(e){let t=Ji[e.m],a=e.m=="s_agac",i=`mat4(${e.ps.toFixed(6)},0.,0.,0.,0.,${e.ps.toFixed(6)},0.,0.,0.,0.,${e.ps.toFixed(6)},0.,${e.pm.map(r=>r.toFixed(5)).join(",")},1.)`;return this.sm(`varying vec2 vU; varying vec3 vW,vN; varying float vS; uniform vec4 uvT; void main(){ vU=uv*uvT.zw+uvT.xy; vec4 p=instanceMatrix*(${i}*vec4(position,1.)); vec3 n=normalize(mat3(instanceMatrix)*normal); vS=fract(instanceMatrix[3].x*.37+instanceMatrix[3].y*.73); vec4 w=vec4(p.x-31.4,p.z,-(p.y-10.55),1.); vW=w.xyz; vN=vec3(n.x,n.z,-n.y); gl_Position=projectionMatrix*viewMatrix*w; }`,`precision highp float; varying vec2 vU; varying vec3 vW,vN; varying float vS; uniform vec3 col,uAmb,uLampC; uniform float expo,uLamp; ${a?"uniform sampler2D map;":""}
#include <common>
#include <dithering_pars_fragment>
${rn}${ni}${Si}
void main(){ vec3 b=col; ${a?"vec4 t=texture2D(map,vU); if(t.a<.40) discard; b*=t.rgb*mix(vec3(.80,.92,.72),vec3(1.22,1.10,.80),vS);":""} vec3 N=normalize(vN); vec3 V=normalize(cameraPosition-vW); float nl=max(dot(N,uSun),0.); float bk=max(dot(-V,uSun),0.); float sh=shadow(vW,N); vec3 o=b*(uAmb*(.42+.50*max(N.y,0.))+uSunC*((nl*.85+.12)*sh+${a?"pow(bk,3.)*.35*sh":"0."})+vec3(1.,.72,.42)*uNight*uLamp*.05*exp(-max(vW.y-2.,0.)*.12)); o=haze(o,vW); gl_FragColor=vec4(o*expo,1.); ${sn} }`,{uvT:{value:new $e(...e.um,...e.us)},col:{value:new Ia(...Cb(t.c))},...a?{map:{value:this.as.tex("agac",!0,!1)}}:{}},{side:a?At:Ba})}city(e){let t=new Int16Array(e),a=t.length/8,i=[],r=[];for(let d=0;d<a;d++){let u=t[d*8]/8,f=t[d*8+1]/8,b=Math.hypot(u-31,f-10),m=t[d*8+4]/100;if(this.lite&&b>1500&&m<40&&d%3)continue;i.push(u,f,t[d*8+7]/20,t[d*8+5]/50*Math.PI/180);let g=t[d*8+6];r.push(t[d*8+2]/100,t[d*8+3]/100,m,g)}let s=new Hi,o=new Nn(1,1,1);o.translate(0,0,.5);let c=[...o.index.array].filter((d,u)=>!(u>=30&&u<36));s.setAttribute("position",o.attributes.position),s.setAttribute("normal",o.attributes.normal),s.setIndex(c),s.setAttribute("iA",new pi(new Float32Array(i),4)),s.setAttribute("iB",new pi(new Float32Array(r),4)),s.instanceCount=i.length/4;let l=new nt(s,this.sm(Vy,Wy,{fac:{value:this.facTex()}}));l.frustumCulled=!1,l.userData={city:1},this.scene.add(l),this.cityMesh=l}facTex(){let e=this.as.ld.load(this.as.url("t/cephe.webp"));return e.colorSpace=ma,e.anisotropy=this.as.aniso,e}land(){let i=new an(2600,2600);i.translate(31.4,10.55,-.05),this.scene.add(this.nf(new nt(i,this.sm(El,wh,{gm:{value:this.gt("zemin")},gn:{value:this.gt("zemin_gece")}},{defines:{NEAR:""}}))));let r=96,s=new an(15e3,15e3,r,r);s.translate(31.4,10.55,0);let o=s.attributes.position;for(let u=0;u<o.count;u++){let f=o.getX(u),b=o.getY(u);o.setZ(u,b>ao(f)-160?Ky(f,b)-.7:-30)}s.computeVertexNormals(),this.scene.add(this.nf(new nt(s,this.sm(El,wh,{gm:{value:null},gn:{value:null}}))));let c=[[-1500,-3300,700,300,95],[-300,-4300,900,330,130],[1900,-3600,620,280,85]];for(let[u,f,b,m,g]of c){let h=new Ts(1,40,0,Math.PI*2),p=new Ns(0,1,36,10),y=p.attributes.position;for(let x=0;x<y.count;x++){let _=y.getX(x),M=y.getY(x),v=Math.hypot(_,M),w=1+.35*Math.sin(_*5+u)+.25*Math.cos(M*6+f);y.setXYZ(x,u+_*b,f+M*m,Math.pow(Math.max(0,1-v*v),.8)*g*w*.8-1.5)}p.computeVertexNormals();let S=this.sm(El,wh.replace("if(vPl.y<c-1.) discard;",""),{gm:{value:null},gn:{value:null}});this.scene.add(this.nf(new nt(p,S)))}let l=new an(6e4,6e4);l.translate(31.4,10.55,-1.6);let d=this.nf(new nt(l,this.sm(El,Xy,{nm:{value:this.as.tex("su_n",!1)}})));d.renderOrder=-1,this.scene.add(d),this.sea=d}gt(e){let t=this.as.ld.load(this.as.url("t/"+e+".webp"));return t.colorSpace=ma,t.anisotropy=this.as.aniso,t}nf(e){return e.frustumCulled=!1,e}sky(){let e=new Ps(2e4,32,24),t=this.nf(new nt(e,this.sm("varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",Jy,{},{side:Gt,depthWrite:!1})));t.renderOrder=-10,this.scene.add(t)}sign(e){this.signs&&this.signs.forEach(d=>{this.scene.remove(d),d.material.uniforms.map.value.dispose()});let t=document.createElement("canvas");t.width=2048,t.height=256;let a=t.getContext("2d"),i=190,r=()=>a.font=`700 ${i}px "Archivo Variable",Archivo,sans-serif`;for(a.fontStretch="expanded",r();a.measureText(e).width>1980&&i>40;)i-=6,r();a.fillStyle="#fff",a.textAlign="center",a.textBaseline="middle",a.fillText(e,1024,136);let s=new Ss(t);s.colorSpace=ma,s.anisotropy=8;let o=this.S.sign,c=Math.min(38,o.x1-o.x0-2),l=c/8;this.signs=[0,1].map(d=>{let u=new an(c,l),f=this.sm("varying vec2 vU; varying vec3 vW; uniform float uCut,uLift; void main(){ vU=uv; vec4 w=modelMatrix*vec4(position,1.); if(uCut<98.) w.y+=uLift*1.6; vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",`precision highp float; varying vec2 vU; varying vec3 vW; uniform sampler2D map; uniform float expo,uLamp,uFadeK,uCut; uniform vec3 uAmb;
#include <common>
#include <dithering_pars_fragment>
${rn}
void main(){ if(uCut<98.&&uFadeK>.5) discard; float a=texture2D(map,vU).r; if(a<.35) discard; vec3 o=vec3(.95,.92,.86)*(uAmb*.8+uSunC*.35*max(uSun.y,0.))+vec3(1.,.86,.66)*uNight*2.2; gl_FragColor=vec4(o*expo,1.); ${sn} }`,{map:{value:s}},{side:Ba}),b=new nt(u,f);return b.position.set((o.x0+o.x1)/2-31.4,o.z+o.h*.52,d?-(o.yn+.4-10.55):-(o.ys-.4-10.55)),d&&(b.rotation.y=Math.PI),b.frustumCulled=!1,this.scene.add(b),b})}lights(){let e=[],i=6*Math.PI/180,r=Math.cos(i),s=Math.sin(i);for(let u=-14;u<15;u++)for(let f=-10;f<26;f++)for(let b=0;b<3;b++){let m=u*92,g=f*70+b*70/3,h=31.4+m*r-g*s,p=10.55+m*s+g*r;p>ao(h)+30&&!(h>-60&&h<123&&p>-74&&p<62)&&e.push(h-31.4,8,-(p-10.55))}for(let u=-1200;u<1260;u+=26)e.push(u-31.4,7,-(ao(u)+22-10.55));let o=u=>(u=Math.sin(u*91.7+13.1)*4375.5,u-Math.floor(u));[[-1500,-3300,700,300],[-300,-4300,900,330],[1900,-3600,620,280]].forEach(([u,f,b,m],g)=>{for(let h=0;h<64;h++){let p=o(h+g*70)*Math.PI,y=.8+.16*o(h*3+g);e.push(u+Math.cos(p)*b*y-31.4,6+o(h*7)*16,-(f+Math.sin(p)*m*y-10.55))}}),[[-420,-900],[380,-1250],[900,-2100],[-900,-1800],[120,-2600]].forEach(([u,f])=>{for(let b=0;b<5;b++)e.push(u+b*7-31.4,4+(b==2?9:b%2*3),-(f-10.55))});for(let u of this.S.lamps)e.push(u[0]-31.4,u[2]-.05,-(u[1]-10.55));let c=new Rt;c.setAttribute("position",new at(new Float32Array(e),3));let l=this.sm("uniform float uPx; varying float vA; void main(){ vec4 v=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*v; float s=uPx*2.4/max(-v.z,1.); gl_PointSize=clamp(s,1.4,46.); vA=min(1.,s/1.4); }",`precision highp float; varying float vA; uniform float uNight,expo; void main(){ if(uNight<.05) discard; vec2 p=gl_PointCoord-.5; float d=length(p)*2.; float a=exp(-d*d*7.)*.8+smoothstep(.32,.0,d); if(d>1.) discard; vec3 c=vec3(1.,.72,.40)*a*uNight*vA*.55; gl_FragColor=vec4(c,1.); 
#include <colorspace_fragment>
}`,{uPx:{value:900}},{blending:js,transparent:!0,depthWrite:!1}),d=this.nf(new _s(c,l));d.renderOrder=9,this.scene.add(d),this.pts=d}mkShadow(){let e=this.lite?2048:4096;this.shN=e;let t=new ta(e,e,{depthTexture:new yn(e,e,ja),type:Sa});t.depthTexture.minFilter=t.depthTexture.magFilter=Mt,this.shRT=t,this.shCam=new Pr(-150,150,150,-150,10,900),this.U.uSh.value=t.depthTexture,this.U.uShT.value=1/e}updateShadow(){let e=this.U.uSun.value;if(e.y<.03){this.U.uShOn.value=0;return}let t=this.shCam,a=128;t.left=-a,t.right=a,t.top=a*1,t.bottom=-a,t.position.copy(e).multiplyScalar(420).add(new Ia(0,40,0)),t.lookAt(0,40,0),t.updateMatrixWorld(),t.updateProjectionMatrix();let i=this.r,r=this.U.uShOn;r.value=0;let s=[];this.scene.traverse(c=>{if(!c.isMesh&&!c.isPoints)return;let l=c.userData||{},d=Ji[l.m]&&Ji[l.m].kind;(c.isPoints||d=="cam"||c===this.sea||c.material.side===Gt||l.m&&["s_su","s_cim"].includes(l.m))&&c.visible&&(c.visible=!1,s.push(c))});let o=i.getRenderTarget();this.U.uSh.value=null,i.setRenderTarget(this.shRT),i.clear(),i.render(this.scene,t),i.setRenderTarget(o),this.U.uSh.value=this.shRT.depthTexture,s.forEach(c=>c.visible=!0),this.U.uShM.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),r.value=1}mkView(e){this.vn=e;let t=this.vrt=new ai(e,{type:pa,generateMipmaps:!1,minFilter:jt,magFilter:jt}),a=this.vc=new Pn(.6,4e4,t);return a.coordinateSystem=this.r.coordinateSystem,a.updateCoordinateSystem(),this.vq=[],t.texture}viewAt(e,t,a){this.vc.position.set(e-31.4,a,-(t-10.55)),this.vc.updateMatrixWorld(!0),this.vq=[0,1,2,3,4,5]}viewStep(e=1){if(!this.vq.length)return!1;let t=this.U,a=[],i=d=>{d&&d.visible&&(d.visible=!1,a.push(d))};this.katMeshes.forEach(i),i(this.winMesh),this.scene.traverse(d=>{d.userData&&(d.userData.r=="kule"||d.userData.sec||d.userData.ov)&&i(d)}),(this.signs||[]).forEach(i);let r=t.expo.value,s=this.pts.material.uniforms.uPx.value,o=this.r,c=o.getRenderTarget(),l=t.uShOn.value;t.expo.value=1,t.uShOn.value=0,this.pts.material.uniforms.uPx.value=this.vn;for(let d=0;d<e&&this.vq.length;d++){let u=this.vq.shift();o.setRenderTarget(this.vrt,u),o.clear(),o.render(this.scene,this.vc.children[u])}return o.setRenderTarget(c),t.expo.value=r,t.uShOn.value=l,this.pts.material.uniforms.uPx.value=s,a.forEach(d=>d.visible=!0),!0}setHour(e){let t=Ha(e),a=kb(e),i=this.U;i.uSun.value.set(a.dir[0],a.dir[2],-a.dir[1]).normalize();let r=1.3;i.uSunC.value.set(t.sun[0]*r,t.sun[1]*r,t.sun[2]*r),i.uAmb.value.set(...t.sky),i.uZen.value.set(...a.zen),i.uHor.value.set(...a.hor),i.uGlow.value.set(...a.glow),i.uNight.value=t.night,i.uLamp.value=t.ext,i.expo.value=a.expo,this.h=e}};function ao(n){let e=n-31.4,t=(a,i,r)=>(r=Math.max(0,Math.min(1,(r-a)/(i-a))),r*r*(3-2*r));return-101+7*Math.sin(e/95)+4*Math.sin(e/41+1)-1150*t(620,2100,-e)-760*t(760,2400,e)+26*Math.sin(e/330+.6)*t(200,600,Math.abs(e))}function Ky(n,e){let t=(r,s,o)=>(o=Math.max(0,Math.min(1,(o-r)/(s-r))),o*o*(3-2*o)),a=Math.hypot(n-31.4,e-10.55),i=70*t(900,2600,e)+120*t(2200,4200,e);return i+=(26*Math.sin(n/410+.5)+18*Math.sin(e/330+n/700))*t(700,1700,a)*t(100,900,e-ao(n)),i+=85*t(900,2300,Math.abs(n-31.4))*t(60,900,e-ao(n)),Math.max(i,0)}var Pb=new aa,Tl=new B,jr=class extends Hi{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],a=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(a),this.setAttribute("position",new ft(e,3)),this.setAttribute("uv",new ft(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,a=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),a.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let a=this.attributes.instanceStart;if(a!==void 0&&a.count===t.length/6)a.data.array=t,a.data.needsUpdate=!0;else{let i=new xi(t,6,1);this.setAttribute("instanceStart",new xn(i,3,0)),this.setAttribute("instanceEnd",new xn(i,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let a=this.attributes.instanceColorStart;if(a!==void 0&&a.count===t.length/6)a.data.array=t,a.data.needsUpdate=!0;else{let i=new xi(t,6,1);this.setAttribute("instanceColorStart",new xn(i,3,0)),this.setAttribute("instanceColorEnd",new xn(i,3,3))}return this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Ds(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new aa);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Pb.setFromBufferAttribute(t),this.boundingBox.union(Pb))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wa),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let a=this.boundingSphere.center;this.boundingBox.getCenter(a);let i=0;for(let r=0,s=e.count;r<s;r++)Tl.fromBufferAttribute(e,r),i=Math.max(i,a.distanceToSquared(Tl)),Tl.fromBufferAttribute(t,r),i=Math.max(i,a.distanceToSquared(Tl));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};ge.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Oe},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Ea.line={uniforms:Zs.merge([ge.common,ge.fog,ge.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var Gr=class extends na{constructor(e){super({type:"LineMaterial",uniforms:Zs.clone(Ea.line.uniforms),vertexShader:Ea.line.vertexShader,fragmentShader:Ea.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Eh=new $e,Db=new B,Lb=new B,ia=new $e,ra=new $e,Un=new $e,Ah=new B,Th=new Ke,sa=new Os,Fb=new B,kl=new aa,Rl=new wa,zn=new $e,On,Ki;function Ub(n,e,t){return zn.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),zn.multiplyScalar(1/zn.w),zn.x=Ki/t.width,zn.y=Ki/t.height,zn.applyMatrix4(n.projectionMatrixInverse),zn.multiplyScalar(1/zn.w),Math.abs(Math.max(zn.x,zn.y))}function Yy(n,e){let t=n.matrixWorld,a=n.geometry,i=a.attributes.instanceStart,r=a.attributes.instanceEnd,s=Math.min(a.instanceCount,i.count);for(let o=0,c=s;o<c;o++){sa.start.fromBufferAttribute(i,o),sa.end.fromBufferAttribute(r,o),sa.applyMatrix4(t);let l=new B,d=new B;On.distanceSqToSegment(sa.start,sa.end,d,l),d.distanceTo(l)<Ki*.5&&e.push({point:d,pointOnLine:l,distance:On.origin.distanceTo(d),object:n,face:null,faceIndex:o,uv:null,uv1:null})}}function $y(n,e,t){let a=e.projectionMatrix,r=n.material.resolution,s=n.matrixWorld,o=n.geometry,c=o.attributes.instanceStart,l=o.attributes.instanceEnd,d=Math.min(o.instanceCount,c.count),u=-e.near;On.at(1,Un),Un.w=1,Un.applyMatrix4(e.matrixWorldInverse),Un.applyMatrix4(a),Un.multiplyScalar(1/Un.w),Un.x*=r.x/2,Un.y*=r.y/2,Un.z=0,Ah.copy(Un),Th.multiplyMatrices(e.matrixWorldInverse,s);for(let f=0,b=d;f<b;f++){if(ia.fromBufferAttribute(c,f),ra.fromBufferAttribute(l,f),ia.w=1,ra.w=1,ia.applyMatrix4(Th),ra.applyMatrix4(Th),ia.z>u&&ra.z>u)continue;if(ia.z>u){let S=ia.z-ra.z,x=(ia.z-u)/S;ia.lerp(ra,x)}else if(ra.z>u){let S=ra.z-ia.z,x=(ra.z-u)/S;ra.lerp(ia,x)}ia.applyMatrix4(a),ra.applyMatrix4(a),ia.multiplyScalar(1/ia.w),ra.multiplyScalar(1/ra.w),ia.x*=r.x/2,ia.y*=r.y/2,ra.x*=r.x/2,ra.y*=r.y/2,sa.start.copy(ia),sa.start.z=0,sa.end.copy(ra),sa.end.z=0;let g=sa.closestPointToPointParameter(Ah,!0);sa.at(g,Fb);let h=eh.lerp(ia.z,ra.z,g),p=h>=-1&&h<=1,y=Ah.distanceTo(Fb)<Ki*.5;if(p&&y){sa.start.fromBufferAttribute(c,f),sa.end.fromBufferAttribute(l,f),sa.start.applyMatrix4(s),sa.end.applyMatrix4(s);let S=new B,x=new B;On.distanceSqToSegment(sa.start,sa.end,x,S),t.push({point:x,pointOnLine:S,distance:On.origin.distanceTo(x),object:n,face:null,faceIndex:f,uv:null,uv1:null})}}}var Il=class extends nt{constructor(e=new jr,t=new Gr({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,a=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let s=0,o=0,c=t.count;s<c;s++,o+=2)Db.fromBufferAttribute(t,s),Lb.fromBufferAttribute(a,s),i[o]=o===0?0:i[o-1],i[o+1]=i[o]+Db.distanceTo(Lb);let r=e.attributes.instanceDistanceStart;if(r!==void 0&&r.count===t.count)r.data.array=i,r.data.needsUpdate=!0;else{let s=new xi(i,2,1);e.setAttribute("instanceDistanceStart",new xn(s,1,0)),e.setAttribute("instanceDistanceEnd",new xn(s,1,1))}return this}raycast(e,t){let a=this.material.worldUnits,i=e.camera;if(i===null&&!a&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),a===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;On=e.ray;let s=this.matrixWorld,o=this.geometry,c=this.material;Ki=c.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),Rl.copy(o.boundingSphere).applyMatrix4(s);let l;if(a)l=Ki*.5;else{let u=Math.max(i.near,Rl.distanceToPoint(On.origin));l=Ub(i,u,c.resolution)}if(Rl.radius+=l,On.intersectsSphere(Rl)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),kl.copy(o.boundingBox).applyMatrix4(s);let d;if(a)d=Ki*.5;else{let u=Math.max(i.near,kl.distanceToPoint(On.origin));d=Ub(i,u,c.resolution)}kl.expandByScalar(d),On.intersectsBox(kl)!==!1&&(a?Yy(this,t):$y(this,i,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Eh),this.material.uniforms.resolution.value.set(Eh.z,Eh.w))}};var io=[[1,"C",0,0,"S"],[2,"A",16.4,1,"S"],[3,"A",26.4,0,"S"],[4,"A",36.4,1,"S"],[5,"C",46.4,1,"S"],[6,"B",51.5,1,"N"],[7,"A",38.9,1,"N"],[8,"A",28.9,0,"N"],[9,"A",13.9,1,"N"],[10,"B",0,0,"N"]],dt={A:{n:"2+1",net:85.1,brut:111,bal:15,W:10,D:9.6,oda:2,banyo:2},B:{n:"3+1",net:96.1,brut:137,bal:28,W:11.3,D:9.6,oda:3,banyo:2},C:{n:"4+1",net:153.3,brut:213,bal:44,W:16.4,D:11.7,oda:4,banyo:3}},kh=n=>(n=Math.sin(n*127.1+311.7)*43758.5453,n-Math.floor(n)),zb="dr_rezidans_v2",Cl=()=>({st:{},pr:{},leads:[],views:{},cfg:{firma:"",proje:"DEEP TOWER",usd:52,eur:null,min:25,max:48,fark:1.2}}),on=Cl();try{let n=JSON.parse(localStorage.getItem(zb)||"null");n&&n.st&&(on={...Cl(),...n,cfg:{...Cl().cfg,...n.cfg}})}catch{}var ut={get s(){return on},save(){try{localStorage.setItem(zb,JSON.stringify(on))}catch{}},reset(){on=Cl(),this.save()}},va=[];for(let n=1;n<=30;n++)for(let[e,t,a,i,r]of io){let s=dt[t],o=kh(n*13.7+e*3.1),c=r==="S",l=s.brut*126e3*(1+.0085*(n-1))*(c?1.13:1)*(t==="A"?1:1.04);l=Math.round(l/5e4)*5e4;let d=.3+.16*kh(n*2.3+e),f=o<d?"s":o<d+.16?"r":"a";va.push({id:n*100+e,f:n,no:e,t,x0:a,mir:i,side:r,sea:c,corner:t!=="A",p0:l,s0:f})}for(let n=1;n<=30;n++){let e=va.filter(t=>t.f===n);e.filter(t=>t.s0==="a").length<3&&e.filter(t=>t.s0!=="a").slice(0,2).forEach(t=>t.s0="a")}var pt=n=>va.find(e=>e.id===+n),st=n=>on.st[n.id]||n.s0,Lt=n=>on.pr[n.id]||n.p0,Rh=(n,e)=>{on.st[n.id]=e,ut.save()},Ob=(n,e)=>{on.pr[n.id]=e,ut.save()},Ih=n=>{on.views[n.id]=(on.views[n.id]||0)+1,ut.save()},Bb=n=>Math.round((n.sea?26:14)*(.4+kh(n.id*.77))*(1+n.f/40)*(st(n)==="s"?1.3:1));function ro(n,{pes:e,vade:t,ara:a,tes:i}){let r=on.cfg.fark/100,s=n*e/100,o=n*a/100,c=n*i/100,l=Math.max(0,n-s-o-c),d=l*(1+r*t/2),u=t?d/t:0;return{pesinat:s,ara:o,araAdet:o?Math.max(1,Math.floor(t/12)):0,teslim:c,kalan:l,aylik:u,toplam:s+o+c+d,fark:d-l}}var Nl={k:"TL"};function Ht(n,e=Nl.k){let t=on.cfg;e==="USD"&&(n/=t.usd),e==="AED"&&(n=n/t.usd*3.6725),e==="EUR"&&(n/=t.eur||t.usd);let i=(n>=1e6?Math.round(n/1e3)*1e3:Math.round(n/10)*10).toLocaleString("tr-TR");return e==="TL"?i+" TL":e==="USD"?"$"+i:e==="EUR"?"\u20AC"+i:i+" AED"}var Ei={a:3120754,r:14721072,s:10134440},Ch=new Ke().set(1,0,0,-31.4,0,0,1,0,0,-1,0,10.55,0,0,0,1),jb="varying vec3 vW,vN; varying vec2 vU; varying float vZ; void main(){ vU=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal); vZ=position.z; gl_Position=projectionMatrix*viewMatrix*w; }";function Hr(n,e,t,a=!0){let i=[],r=[],s=[],o=n.length,c=0;for(let u=0;u<o;u++){let f=n[u],b=n[(u+1)%o];c+=f[0]*b[1]-b[0]*f[1]}let l=c>0?n:[...n].reverse();for(let u=0;u<o;u++){let f=l[u],b=l[(u+1)%o],m=b[0]-f[0],g=b[1]-f[1],h=Math.hypot(m,g)||1,p=i.length/3;i.push(f[0],f[1],e,b[0],b[1],e,b[0],b[1],t,f[0],f[1],t);for(let y=0;y<4;y++)r.push(g/h,-m/h,0);s.push(p,p+1,p+2,p,p+2,p+3)}if(a){let u=l.map(b=>new Oe(b[0],b[1])),f=Cs.triangulateShape(u,[]);for(let[b,m]of[[t,1],[e,-1]]){let g=i.length/3;for(let h of l)i.push(h[0],h[1],b),r.push(0,0,m);for(let h of f)m>0?s.push(g+h[0],g+h[1],g+h[2]):s.push(g+h[0],g+h[2],g+h[1])}}let d=new Rt;return d.setAttribute("position",new ft(i,3)),d.setAttribute("normal",new ft(r,3)),d.setIndex(s),d}var Pl=class{constructor(e,t){this.X=e,this.as=t,this.g=new ua,this.g.visible=!1,this.root=new ua,this.root.matrixAutoUpdate=!1,this.root.matrix.copy(Ch),this.root.add(this.g),e.scene.add(this.root),this.lids={},this.f=0}async load(e){let{as:t,X:a}=this,i=await t.track(fetch(t.url("d/duvar.json")).then(h=>h.json())),r=h=>{let p=i[h],y=new Rt;return y.setAttribute("position",new at(new Float32Array(p.v).map(S=>S/100),3)),y.setAttribute("normal",new at(new Float32Array(p.n).map(S=>S/100),3)),y.setAttribute("uv",new at(new Float32Array(p.v.length/3*2),2)),y.setIndex(p.i),y},s=(h,p,y)=>a.sm(jb,e.wall,{c0:{value:new B(...h)},c1:{value:new B(...p)},lit:{value:y}},{side:At}),o=s([.8,.77,.71],[.05,.042,.037],.62),c=s([.52,.5,.47],[.05,.042,.037],.38),l=s([.42,.41,.39],[.42,.41,.39],.3),d={A:r("A"),B:r("B"),C:r("C")},u={},f=h=>{let p=t.ld.load(t.url("d/"+h+".webp"));return p.colorSpace=qt,p.anisotropy=t.aniso,p};for(let h of"ABC")u[h]=a.sm(jb,e.top,{mD:{value:f(`ust_${h}_gun`)},mN:{value:f(`ust_${h}_gece`)}},{side:At});let b=await t.track(fetch(t.url("d/sinir.json")).then(h=>h.json()));this.S=b;for(let[h,p,y,S,x]of io){let _=dt[p],M=new ua;M.position.set(y+(S?_.W:0),x=="N"?21.1:0,0),M.scale.set(S?-1:1,x=="N"?-1:1,1);let v=new nt(d[p],o);v.frustumCulled=!1,M.add(v);let w=b[p],I=new an(w[2]-w[0],w[3]-w[1]);I.translate((w[0]+w[2])/2,(w[1]+w[3])/2,.045);let T=new nt(I,u[p]);T.frustumCulled=!1,M.add(T),this.g.add(M);let N=a.K.units.find(j=>j.no==h),D=new nt(Hr(N.poly,2.9,2.92),new ei({color:Ei.a,transparent:!0,opacity:.2,depthWrite:!1,toneMapped:!1}));D.renderOrder=6,this.g.add(D);let C=[];N.poly.forEach((j,F)=>{let X=N.poly[(F+1)%N.poly.length];C.push(j[0],j[1],2.95,X[0],X[1],2.95)});let L=new jr;L.setPositions(C);let O=new Il(L,new Gr({color:Ei.a,linewidth:2.2,transparent:!0,opacity:1,depthTest:!1,toneMapped:!1}));O.renderOrder=7,O.frustumCulled=!1,this.g.add(O),this.lids[h]={lid:D,ln:O,u:N}}let m=[[11.3,9.6],[51.5,9.6],[51.5,11.5],[11.3,11.5]],g=Hr(m,.02,.05);g.setAttribute("uv",new ft(new Array(g.attributes.position.count*2).fill(0),2)),this.g.add(new nt(g,s([.46,.42,.36],[.46,.42,.36],.75)));for(let[h,p]of[["K",c],["M",l]]){let y=new nt(r(h),p);y.frustumCulled=!1,this.g.add(y)}return this.g.traverse(h=>{h.userData.sec=1}),this}show(e,t){this.f=e,this.g.visible=t,this.g.position.z=6+3.2*(e-1)}paint(e,t,a,i){for(let r in this.lids){let{lid:s,ln:o}=this.lids[r],c=e(+r),l=+r===t||+r===a,d=i&&!i(+r);s.material.color.setHex(c=="s"||d?8358028:Ei[c]),s.material.opacity=l?.04:d?.62:c=="s"?.52:c=="r"?.2:.05,o.material.color.setHex(Ei[c]),o.material.linewidth=l?5:2.4,o.material.opacity=d?.25:1}}};var Dl=class{constructor(e){this.ap=e;let t=this.n=e.nav,{nx:a,ny:i}=t,r=this.c=new Float32Array(a*i).fill(0);for(let l=0;l<i;l++)for(let d=0;d<a;d++)r[l*a+d]=t.ok(d,l)?1e3:0;let s=1,o=1.414,c=(l,d)=>l<0||d<0||l>=a||d>=i?0:r[d*a+l];for(let l=0;l<i;l++)for(let d=0;d<a;d++){let u=l*a+d;r[u]&&(r[u]=Math.min(r[u],c(d-1,l)+s,c(d,l-1)+s,c(d-1,l-1)+o,c(d+1,l-1)+o))}for(let l=i-1;l>=0;l--)for(let d=a-1;d>=0;d--){let u=l*a+d;r[u]&&(r[u]=Math.min(r[u],c(d+1,l)+s,c(d,l+1)+s,c(d+1,l+1)+o,c(d-1,l+1)+o))}this.x=t.start[0],this.y=t.start[1],this.vx=0,this.vy=0,this.way=null}cell(e,t){return[Math.floor((e-this.n.x0)/this.n.cell),Math.floor((t-this.n.y0)/this.n.cell)]}clr(e,t){let[a,i]=this.cell(e,t);return a<0||i<0||a>=this.n.nx||i>=this.n.ny?0:this.c[i*this.n.nx+a]*this.n.cell}near(e,t,a=1.2){if(this.n.at(e,t))return[e,t];let[i,r]=this.cell(e,t),s=Math.ceil(a/this.n.cell),o=null,c=1e9;for(let l=-s;l<=s;l++)for(let d=-s;d<=s;d++){let u=d*d+l*l;u<c&&u<=s*s&&this.n.ok(i+d,r+l)&&(c=u,o=[i+d,r+l])}return o&&[this.n.x0+(o[0]+.5)*this.n.cell,this.n.y0+(o[1]+.5)*this.n.cell]}move(e,t){let a=Math.hypot(e,t);if(a<1e-6)return 0;let i=Math.ceil(a/.04),r=0;for(let s=0;s<i;s++){let o=e/i,c=t/i;if(this.n.at(this.x+o,this.y+c))this.x+=o,this.y+=c,r+=a/i;else if(this.n.at(this.x+o,this.y)&&Math.abs(o)>1e-5)this.x+=o,r+=Math.abs(o);else if(this.n.at(this.x,this.y+c)&&Math.abs(c)>1e-5)this.y+=c,r+=Math.abs(c);else{let l=-c,d=o,u=0;for(let f of[1,-1])if(this.n.at(this.x+o+l*f*1.5,this.y+c+d*f*1.5))if(this.x+=o*.3+l*f*.8,this.y+=c*.3+d*f*.8,!this.n.at(this.x,this.y))this.x-=o*.3+l*f*.8,this.y-=c*.3+d*f*.8;else{u=1,r+=a/i*.5;break}if(!u)break}}return r}los(e,t,a=.06){let i=Math.hypot(t[0]-e[0],t[1]-e[1]),r=Math.max(1,Math.ceil(i/.04));for(let s=0;s<=r;s++)if(this.clr(e[0]+(t[0]-e[0])*s/r,e[1]+(t[1]-e[1])*s/r)<a)return!1;return!0}path(e,t){let a=this.near(e,t),i=this.near(this.x,this.y);if(!a||!i)return null;let r=this.n,s=2,o=Math.ceil(r.nx/s),c=Math.ceil(r.ny/s),l=o*c,d=T=>this.c[Math.min(r.ny-1,Math.floor(T/o)*s)*r.nx+Math.min(r.nx-1,T%o*s)]>0,u=(T,N)=>{let[D,C]=this.cell(T,N),L=-1,O=1e9;for(let j=-3;j<=3;j++)for(let F=-3;F<=3;F++){let X=Math.round(D/s)+F,G=Math.round(C/s)+j;if(X<0||G<0||X>=o||G>=c)continue;let $=G*o+X;d($)&&F*F+j*j<O&&(O=F*F+j*j,L=$)}return L},f=u(...i),b=u(...a);if(f<0||b<0)return null;let m=new Float32Array(l).fill(1e9),g=new Int32Array(l).fill(-1),h=[[0,f]];m[f]=0;let p=b%o,y=Math.floor(b/o),S=T=>{h.push(T);let N=h.length-1;for(;N;){let D=N-1>>1;if(h[D][0]<=h[N][0])break;[h[D],h[N]]=[h[N],h[D]],N=D}},x=()=>{let T=h[0],N=h.pop();if(h.length){h[0]=N;let D=0;for(;;){let C=2*D+1,L=D;if(C<h.length&&h[C][0]<h[L][0]&&(L=C),C+1<h.length&&h[C+1][0]<h[L][0]&&(L=C+1),L==D)break;[h[L],h[D]]=[h[D],h[L]],D=L}}return T};for(;h.length;){let[,T]=x();if(T==b)break;let N=T%o,D=Math.floor(T/o);for(let C=-1;C<=1;C++)for(let L=-1;L<=1;L++){if(!L&&!C)continue;let O=N+L,j=D+C;if(O<0||j<0||O>=o||j>=c)continue;let F=j*o+O;if(!d(F)||L&&C&&(!d(D*o+O)||!d(j*o+N)))continue;let X=this.c[Math.min(r.ny-1,j*s)*r.nx+Math.min(r.nx-1,O*s)]*r.cell,G=m[T]+Math.hypot(L,C)*(1+2.2*Math.max(0,.34-X)/.34);G<m[F]&&(m[F]=G,g[F]=T,S([G+Math.hypot(O-p,j-y),F]))}}if(g[b]<0&&f!=b)return null;let _=[];for(let T=b;T>=0;T=g[T])_.push([r.x0+(T%o*s+.5)*r.cell,r.y0+(Math.floor(T/o)*s+.5)*r.cell]);_.reverse(),_.unshift(i),_.push(a);let M=[_[0]],v=0;for(;v<_.length-1;){let T=Math.min(_.length-1,v+60);for(;T>v+1&&!this.los(_[v],_[T],.14);)T--;M.push(_[T]),v=T}let w=[M[0]];for(let T=1;T<M.length-1;T++){let N=M[T-1],D=M[T],C=M[T+1],L=.32,O=Math.hypot(N[0]-D[0],N[1]-D[1]),j=Math.hypot(C[0]-D[0],C[1]-D[1]),F=Math.min(L,O*.45)/O,X=Math.min(L,j*.45)/j,G=[D[0]+(N[0]-D[0])*F,D[1]+(N[1]-D[1])*F],$=[D[0]+(C[0]-D[0])*X,D[1]+(C[1]-D[1])*X];for(let oe=0;oe<=4;oe++){let de=oe/4,Ue=(1-de)*(1-de),Y=2*de*(1-de),se=de*de,_e=[Ue*G[0]+Y*D[0]+se*$[0],Ue*G[1]+Y*D[1]+se*$[1]];w.push(this.n.at(..._e)?_e:D)}}w.push(M[M.length-1]);let I=0;for(let T=1;T<w.length;T++)I+=Math.hypot(w[T][0]-w[T-1][0],w[T][1]-w[T-1][1]);return{p:w,len:I,s:0,i:0}}at(e,t){let a=t;for(let i=1;i<e.p.length;i++){let r=e.p[i-1],s=e.p[i],o=Math.hypot(s[0]-r[0],s[1]-r[1]);if(a<=o||i==e.p.length-1){let c=o?Math.min(1,a/o):1;return[r[0]+(s[0]-r[0])*c,r[1]+(s[1]-r[1])*c]}a-=o}return e.p[e.p.length-1]}};var Zy={yukle:["Proje haz\u0131rlan\u0131yor","Preparing the project"],basla:["Projeyi gez","Explore the project"],ornek:["\xD6rnek proje, sat\u0131\u015F ilan\u0131 de\u011Fildir","Sample project, not a sales listing"],bina:["Bina","Building"],katlar:["Katlar","Floors"],kat:["kat","floor"],daire:["Daire","Apartment"],daireler:["daire","apartments"],mimari:["Mimari proje","Drawings"],karsi:["Kar\u015F\u0131la\u015Ft\u0131r","Compare"],goster:["G\xF6ster","Show"],satista:["Sat\u0131\u015Fta","Available"],rezerve:["Rezerve","Reserved"],satildi:["Sat\u0131ld\u0131","Sold"],hepsi:["T\xFCm\xFC","All"],deniz:["Deniz cephesi","Sea side"],sehir:["\u015Eehir cephesi","City side"],butce:["B\xFCt\xE7e","Budget"],uygun:["daire uygun","apartments match"],kapat:["Kapat","Close"],ac:["A\xE7","Open"],geri:["Geri","Back"],binaya:["Binaya d\xF6n","Back to building"],kataDon:["Kata d\xF6n","Back to floor"],gez:["Daireyi gez","Walk through"],ust:["\xDCstten g\xF6r","View from above"],planAc:["Plan\u0131 a\xE7","Open plan"],rezervEt:["Rezervasyon iste","Request reservation"],favori:["Favorilere ekle","Save"],favoride:["Favorilerde","Saved"],kars1:["Kar\u015F\u0131la\u015Ft\u0131rmaya ekle","Add to compare"],kars2:["Kar\u015F\u0131la\u015Ft\u0131rmadan \xE7\u0131kar","Remove from compare"],paylas:["Ba\u011Flant\u0131y\u0131 payla\u015F","Share link"],kopyalandi:["Ba\u011Flant\u0131 kopyaland\u0131","Link copied"],net:["Net alan","Net area"],brut:["Br\xFCt alan","Gross area"],balkon:["Balkon","Balcony"],cephe:["Cephe","Facing"],oda:["Oda","Rooms"],fiyat:["Fiyat","Price"],m2f:["m\xB2 fiyat\u0131","Price per m\xB2"],durum:["Durum","Status"],katno:["Kat","Floor"],tip:["Tip","Type"],yuk:["Yerden y\xFCkseklik","Height above ground"],banyo:["Banyo","Bathrooms"],kose:["K\xF6\u015Fe daire","Corner apartment"],ileri:["\u0130leri","Forward"],gerig:["Geri","Back"],sol:["Sol","Left"],sag:["Sa\u011F","Right"],solDon:["Sola d\xF6n","Turn left"],sagDon:["Sa\u011Fa d\xF6n","Turn right"],buradasin:["\u015Eu an buradas\u0131n\u0131z","You are here"],oto:["Otomatik tur","Guided tour"],turDur:["Turu durdur","Stop tour"],malzeme:["Malzeme se\xE7","Finishes"],zemin:["Zemin","Floor"],duvar:["Duvar","Walls"],mutfakR:["Mutfak","Kitchen"],olc:["\xD6l\xE7\xFC al","Measure"],olcIp:["Zeminde iki noktaya dokunun","Tap two points on the floor"],mese:["Me\u015Fe","Oak"],ceviz:["Ceviz","Walnut"],gri:["Gri me\u015Fe","Grey oak"],beyaz:["K\u0131r\u0131k beyaz","Off-white"],kum:["Kum","Sand"],ada:["Ada\xE7ay\u0131","Sage"],antrasit:["Antrasit","Anthracite"],yesil:["Zeytin","Olive"],krem:["Krem","Cream"],lacivert:["Lacivert","Navy"],odaya:["Odaya git","Go to room"],girIp:["Bir odaya dokunun, i\xE7ine girin","Tap a room to step inside"],katIp:["Bir daire se\xE7in","Pick an apartment"],binaIp:["Kat se\xE7mek i\xE7in binaya dokunun","Tap the building to pick a floor"],gezIp:["Y\xFCr\xFCmek i\xE7in d\xFC\u011Fmeleri kullan\u0131n, bakmak i\xE7in ekran\u0131 s\xFCr\xFCkleyin","Use the buttons to walk, drag to look around"],saat:["Saat","Time"],gun:["G\xFCnd\xFCz","Day"],gece:["Gece","Night"],aksam:["Ak\u015Fam","Evening"],hazir:["Daire haz\u0131rlan\u0131yor","Preparing the apartment"],sunum:["Sunumu ba\u015Flat","Start presentation"],sunumDur:["Sunumu durdur","Stop presentation"],menu:["Men\xFC","Menu"],firma:["Firma paneli","Developer panel"],senin:["Bu proje sizin olsun","Make it yours"],galeri:["G\xF6rseller ve videolar","Images and videos"],manzara:["Pencereden g\xF6r\xFCnen manzara {k}. kat\u0131n ger\xE7ek y\xFCksekli\u011Finden","The view is rendered from the real height of floor {k}"],hata:["Bu cihazda 3B g\xF6r\xFCnt\xFC a\xE7\u0131lamad\u0131. Farkl\u0131 bir taray\u0131c\u0131 ile deneyin.","3D view could not start on this device. Please try another browser."]},Ft="tr",Nh=n=>{Ft=n,document.documentElement.lang=n},K=(n,e)=>{let t=(Zy[n]||[n,n])[Ft=="tr"?0:1];if(e)for(let a in e)t=t.replace("{"+a+"}",e[a]);return t},W=(n,e)=>Ft=="tr"?n:e,Ai=n=>Ft=="tr"?`${n}. kat`:`Floor ${n}`;var Qy={kat:"M4 8l8-4 8 4-8 4-8-4zM4 12l8 4 8-4M4 16l8 4 8-4",gunes:"M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2",ay:"M20 14.5A8.5 8.5 0 019.5 4a8.5 8.5 0 1010.5 10.5z",menu:"M4 7h16M4 12h16M4 17h16",kapat:"M6 6l12 12M18 6L6 18",geri:"M15 5l-7 7 7 7",kalp:"M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0112 7.4 4.3 4.3 0 0119.5 10c0 5.4-7.5 10-7.5 10z",paylas:"M12 15V4M8 8l4-4 4 4M5 13v6h14v-6",kars:"M9 4H4v16h5zM20 4h-5v16h5zM12 3v18",cetvel:"M3 15L15 3l6 6L9 21zM7 11l2 2M10 8l3 3M13 5l2 2",palet:"M12 3a9 9 0 100 18c1.6 0 2-1 1.6-2-.6-1.5.2-3 2-3H18a3 3 0 003-3c0-5.500-4-10-9-10zM7.500 11h.01M10 7.500h.01M14.500 7.500h.01",oynat:"M8 5l11 7-11 7z",dur:"M7 5h3v14H7zM14 5h3v14h-3z",yuk:"M12 19V5M6 11l6-6 6 6",asa:"M12 5v14M6 13l6 6 6-6",sol:"M19 12H5M11 6l-6 6 6 6",sag:"M5 12h14M13 6l6 6-6 6",donsol:"M4 5v5h5M4.600 10A8 8 0 1112 20",donsag:"M20 5v5h-5M19.400 10A8 8 0 1012 20",plan:"M4 4h16v16H4zM4 12h7M11 4v5M11 15v5M15 12h5",goz:"M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12zM12 9.300a2.700 2.700 0 100 5.400 2.700 2.700 0 000-5.400z",yuru:"M13 4.500a1.300 1.300 0 100-.01M10 21l2-6-2.500-2.500L11 8l3 2 2.500.5M12 15l3 2.500.5 3.500M11 8L8 9.500 7.500 13",bina:"M6 21V4h12v17M4 21h16M9.500 8h1M13.500 8h1M9.500 12h1M13.500 12h1M10.500 21v-4h3v4",ok:"M5 12.500l4.500 4.500L19 7.500",indir:"M12 4v11M8 11l4 4 4-4M5 20h14",foto:"M4 7h4l1.500-2h5L16 7h4v12H4zM12 10a3 3 0 100 6 3 3 0 000-6z",tel:"M6 3h4l1.500 5-2.500 1.500a12 12 0 005.500 5.500L16 12.500l5 1.500v4a2 2 0 01-2 2A16 16 0 014 5a2 2 0 012-2z",mesaj:"M4 5h16v11H9l-5 4z",grafik:"M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6",ayar:"M4 7h9M17 7h3M15 5v4M4 17h3M11 17h9M9 15v4",ev:"M4 11l8-7 8 7M6 10v10h12V10",don:"M4 12a8 8 0 0114-5.300L20 9M20 4v5h-5M20 12a8 8 0 01-14 5.300L4 15M4 20v-5h5",arti:"M12 5v14M5 12h14"},He=(n,e=20)=>`<svg class="i" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${Qy[n]||""}"/></svg>`;var ho=B,Qi=new URLSearchParams(location.search),eM="./",ae=(n,e=document)=>e.querySelector(n),Ta=n=>{let e=document.createElement("template");return e.innerHTML=n.trim(),e.content.firstElementChild},Yt=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Vn=()=>innerWidth<=820,$i=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||(navigator.deviceMemory||8)<=4,zl=matchMedia("(prefers-reduced-motion:reduce)").matches,k={mode:"yuk",f:null,u:null,hour:16.5,ht:16.5,panel:!1,card:!1,fl:{t:null,s:"a",side:null,max:null},cmp:[],fav:[],room:null,tour:!1,olc:null,mat:{zemin:"parke",duvar:0,mutfak:0},hotF:null,hotU:null,rec:!1};Qi.get("firma")&&(ut.s.cfg.firma=Qi.get("firma").slice(0,60));Qi.get("proje")&&(ut.s.cfg.proje=Qi.get("proje").slice(0,40));var Pt,Aa,Ge,Ii,it,le=null,Re=null,jn=null;var Wa={},Jb={},Ca=ae("#c");function Xa(n,e=2400){let t=ae("#nt");t.textContent=n,t.classList.add("on"),clearTimeout(Xa.t),Xa.t=setTimeout(()=>t.classList.remove("on"),e)}var Kb=n=>{n=(n%24+24)%24;let e=Math.round(n*60/5)*5;return String(Math.floor(e/60)%24).padStart(2,"0")+":"+String(e%60).padStart(2,"0")},ya=(n,e,t)=>Math.max(e,Math.min(t,n)),co=(n,e,t,a)=>e+(n-e)*Math.exp(-t*a),Gb=n=>Math.atan2(Math.sin(n),Math.cos(n)),tM=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,qr=0,Yi=0,Xr=0,Jr=new Set,Vr=[],Oh=0,ot=(n=2)=>{Xr=Math.max(Xr,n),!qr&&!k.rec&&(qr=requestAnimationFrame(Yb))},ri=n=>new Promise(e=>{Vr.push([Oh+n,e]),ot()}),tr=(n,e,t=tM)=>new Promise(a=>{zl&&!k.rec&&(n=Math.min(n,.01)),Jr.add({t:0,d:n,fn:e,e:t,ok:a}),ot()}),so=0,Ll=0,si=1,ii=1,Bn=1,Ph=0;function Yb(n){qr=0;let e=Yi?ya((n-Yi)/1e3,.001,.05):.016,t=Yi?n-Yi:16;Yi=n;let a=qh(e);t>34?(so++,Ll=0):t<19&&(Ll++,so=Math.max(0,so-.5)),so>14&&Bn>.7?(Bn=Math.max(.7,Bn*.84),so=0):Ll>90&&Bn<ii&&(Bn=Math.min(ii,Bn*1.12),Ll=0),Xr>0&&Xr--,a||Xr>0?(clearTimeout(Ph),qr=requestAnimationFrame(Yb)):(Yi=0,clearTimeout(Ph),Ph=setTimeout(()=>{!qr&&si<ii&&($b(ii),Ol(),si=ii)},140))}function $b(n){Math.abs(n-si)<.01||(si=n,Pt.setPixelRatio(n),Pt.setSize(innerWidth,innerHeight,!1))}function qh(n){Oh+=n,Math.abs(si-Bn)>.01&&!k.rec&&$b(Bn);for(let t=Vr.length-1;t>=0;t--)Oh>=Vr[t][0]&&Vr.splice(t,1)[0][1]();for(let t of[...Jr]){t.t+=n;let a=Math.min(1,t.t/t.d);t.fn(t.e(a)),a>=1&&(Jr.delete(t),t.ok())}let e=hM(n);return Ol(),e||Jr.size>0||Vr.length>0}var Fl=class{constructor(e){this.v={...e},this.g={...e},this.k=5,this.lim={el:[.03,1.45],d:[20,460]}}set(e,t){if(Object.assign(this.g,e),t)Object.assign(this.v,this.g);else if("az"in e){for(;this.g.az-this.v.az>Math.PI;)this.v.az+=2*Math.PI;for(;this.v.az-this.g.az>Math.PI;)this.v.az-=2*Math.PI}}drag(e,t){this.g.az-=e*.0052,this.g.el=ya(this.g.el+t*.0042,...this.lim.el)}zoom(e){this.g.d=ya(this.g.d*e,...this.lim.d)}step(e){let t=0,a=Math.max(.02,this.v.d);for(let i in this.g){let r=this.g[i]-this.v[i];this.v[i]=Math.abs(r)<1e-5?this.g[i]:co(this.v[i],this.g[i],this.k,e),t=Math.max(t,Math.abs(r)/(i=="az"||i=="el"?1:a))}return t>4e-4}apply(e){let t=this.v,a=Math.cos(t.el);e.position.set(t.x+t.d*a*Math.sin(t.az),t.y+t.d*Math.sin(t.el),t.z+t.d*a*Math.cos(t.az)),e.up.set(0,1,0),e.lookAt(t.x,t.y,t.z)}},gt=new Fl({az:-.62,el:.17,d:260,x:0,y:52,z:0}),cn=new Fl({az:0,el:1,d:18,x:0,y:1,z:0});cn.lim={el:[.35,1.5],d:[5,42]};var er=!zl,_n={x:0,y:0},Bh=40;function Zb(){let n=Vn(),e={l:0,r:0,t:n?64:70,b:n?74:84};return n?k.card&&(e.b=Math.min(innerHeight*.56,ae("#dk").offsetHeight||380)):(k.panel&&(e.l=366),k.card&&(e.r=354)),e}function Dh(n,e,t){let a=Zb(),i=(innerWidth-a.l-a.r)/innerWidth,r=(innerHeight-a.t-a.b)/innerHeight,s=Math.tan(t*Math.PI/360),o=innerWidth/innerHeight;return Math.max(e/2/(s*r),n/2/(s*o*i))}var Hb=()=>innerWidth/innerHeight<.8;function ca(){if(k.mode=="bina"){let n=Dh(72,120,38)+26;return{az:gt.g.az,el:ya(gt.g.el,.06,.5),d:n,x:0,y:53,z:0}}if(k.mode=="kat"){let n=Hb(),e=Dh(n?32:80,n?80:38,38)+6;return{az:n?Math.PI/2:0,el:n?1.18:.94,d:e,x:0,y:6+3.2*(k.f-1)+1,z:n?0:1}}if(k.mode=="maket"&&le){let n=dt[le.t],e=pt(k.u),t=n.W+(le.t=="A"?.4:2),a=n.D+2.4,i=Hb(),r=Dh(i?a+1:t+2,i?t+2.5:a+1,38)+2.2;return{az:(e.side=="S"?0:Math.PI)+(i?Math.PI/2*1:-.32),el:i?1.22:.98,d:r,x:(n.W/2-(le.t=="A"?0:.8))*le.sx,y:.6,z:-(n.D/2-1)*le.sy}}}async function aM(){Nh(Qi.get("dil")=="en"?"en":"tr"),SM();try{Pt=new xl({canvas:Ca,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!Qi.get("kayit")})}catch{ae("#yk p").textContent=K("hata");return}Pt.toneMapping=Gs,Pt.toneMappingExposure=1,Pt.info.autoReset=!0,ii=Math.min(devicePixelRatio||1,2),Bn=si=Math.min(ii,$i?1.5:1.75),Pt.setPixelRatio(si),Pt.setSize(innerWidth,innerHeight,!1),it=new ea(38,innerWidth/innerHeight,.5,4e4),Aa=new wl(eM,Pt),Aa.lite=$i,Aa.onTex=()=>{if(k.mode!="yuk"&&ot(2),le)for(let a in le.probes)le.probes[a].dirty=!0};let n=ae("#yk .pb i");Aa.onp=a=>{n.style.width=Math.round(a*92)+"%",Zi&&Zi(a)},Ca.addEventListener("webglcontextlost",a=>{a.preventDefault(),Xa(W("G\xF6r\xFCnt\xFC yenileniyor","Restoring the view")),setTimeout(()=>location.reload(),900)});try{Ge=new Al(Aa,Pt,$i);let a=Aa.track(fetch(Aa.url("d/kapi.json")).then(i=>i.json()));await document.fonts.load("700 100px Archivo").catch(()=>{}),await Ge.load(),Ge.sign(ut.s.cfg.proje),Ii=new Pl(Ge,Aa),await Ii.load(Nb),jn=await a}catch(a){console.error(a),ae("#yk p").textContent=W("Dosyalar y\xFCklenemedi. \u0130nternet ba\u011Flant\u0131n\u0131z\u0131 kontrol edip sayfay\u0131 yenileyin.","Files could not be loaded. Check your connection and refresh.");return}for(let a of"ABC")fetch(Aa.url(`d/plan_${a}.svg`)).then(i=>i.text()).then(i=>{Jb[a]=i});Ge.mkView($i?640:1024),iM(),Ge.setHour(k.hour),Ge.updateShadow(),Ge.lastSh=k.hour,Aa.onp=a=>Zi&&Zi(a),n.style.width="100%",k.mode="bina",gt.set({...ca(),d:ca().d*1.35,el:.1},!0),gt.set(ca()),AM(),Wh(),await new Promise(a=>setTimeout(a,60)),Ol();let e=()=>{ae("#yk").classList.add("x"),setTimeout(()=>ae("#yk").remove(),700),ot(3),qn(K("binaIp")),document.body.dataset.m="bina",nM()};ae("#yk p").textContent=W("30 kat, 300 daire. Kat\u0131 a\xE7\u0131n, dairenin i\xE7inde y\xFCr\xFCy\xFCn.","30 floors, 300 apartments. Open a floor and walk inside.");let t=ae("#yk button");t.hidden=!1,t.onclick=e,t.focus({preventScroll:!0}),ae("#yk .pb").style.visibility="hidden",(Qi.get("basla")||location.hash.length>2)&&e(),window.__hazir=!0}function nM(){let n=/^#(\d{3,4})(-gez|-ust)?$/.exec(location.hash);n&&pt(n[1])&&(oi(+n[1],!!n[2]),n[2]=="-gez"?Sn(+n[1],"daire"):n[2]&&Sn(+n[1],"maket"))}var jh=!1,Xh=()=>{if(!jh)try{history.pushState({g:1},""),jh=!0}catch{}};function Qb(){return ae("#wn")?(Pa(),k.mode!="bina"):k.olc?(Bl(!1),!0):k.mode=="daire"?(Kh(),!0):k.mode=="maket"?(Gn(pt(k.u).f),!0):k.mode=="kat"?(Ci(),!1):(k.panel&&Xn(!1),!1)}addEventListener("popstate",()=>{jh=!1,k.mode!="yuk"&&Qb()&&Xh()});var wn={};function iM(){let n=new ua;n.matrixAutoUpdate=!1,n.matrix.copy(Ch),n.userData.ov=1,Ge.scene.add(n);let e=(t,a,i)=>{let r=new nt(t,new ei({color:a,transparent:!0,opacity:i,depthWrite:!1,toneMapped:!1,side:At}));return r.renderOrder=8,r.visible=!1,r.userData.ov=1,r.frustumCulled=!1,n.add(r),r};wn.floor=e(Hr(Ge.K.out,-.06,3,!1),16777215,.34),wn.unit={};for(let t of Ge.K.units)wn.unit[t.no]=e(Hr(t.poly,.02,2.98,!0),16777215,.5);wn.inst={};for(let t of Ge.K.units){let a=new Cn(Hr(t.poly,.1,2.84,!1),new ei({color:16777215,transparent:!0,opacity:.46,depthWrite:!1,toneMapped:!1}),30);a.renderOrder=7,a.frustumCulled=!1,a.visible=!1,a.userData.ov=1;for(let i=0;i<30;i++)a.setColorAt(i,new Ze(Ei.a));n.add(a),wn.inst[t.no]=a}}var Ul=n=>{let e=k.fl;return(!e.t||n.t==e.t)&&(!e.s||st(n)==e.s)&&(!e.side||n.side==e.side)&&(!e.max||Lt(n)<=e.max)},Lh=new Ke,rM=new Ze;function Dt(){if(!Ge)return;let n=k.mode=="bina"&&k.panel;for(let t in wn.inst){let a=wn.inst[t];if(a.visible=n,!!n){for(let i=1;i<=30;i++){let r=pt(i*100+ +t),s=Ul(r);Lh.makeTranslation(0,0,6+3.2*(i-1)),s||Lh.scale(new ho(0,0,0)),a.setMatrixAt(i-1,Lh),a.setColorAt(i-1,rM.setHex(Ei[st(r)]))}a.instanceMatrix.needsUpdate=!0,a.instanceColor.needsUpdate=!0}}let e=t=>6+3.2*(t-1);wn.floor.visible=k.mode=="bina"&&!!k.hotF,k.hotF&&(wn.floor.position.z=e(k.hotF));for(let t in wn.unit){let a=wn.unit[t];if(a.visible=!!(k.mode=="bina"&&k.u&&k.u%100==t),a.visible){let i=pt(k.u);i&&(a.position.z=e(i.f),a.material.color.setHex(Ei[st(i)]))}}k.mode=="kat"&&Ii.g.visible&&Ii.paint(t=>st(pt(k.f*100+t)),k.hotU?k.hotU%100:0,k.u&&pt(k.u).f==k.f?k.u%100:0,k.panel?t=>Ul(pt(k.f*100+t)):null),ot()}function Xn(n){k.panel=n,ae("#kp").classList.toggle("on",n);let e=ae("#kb");e.setAttribute("aria-expanded",n),e.innerHTML=n?He("kapat")+`<span>${K("kapat")}</span>`:He("kat")+`<span>${K("katlar")}</span>`,n&&(Vn()&&ar(!1),Hn()),Dt(),ep()}function ar(n){k.card=n,ae("#dk").classList.toggle("on",n),document.body.dataset.c=n?1:0,n&&Vn()&&k.panel&&Xn(!1),ep()}function ep(){let n=ca();n&&(k.mode=="maket"?cn.set({d:n.d}):gt.set({d:n.d}),ot())}var uo=async n=>{let e=ae("#fade");e.classList.add("on"),await ri(.34),await n(),ot(2),await ri(.06),e.classList.remove("on")};async function Ci(){Na(),k.mode=="daire"||k.mode=="maket"?await uo(()=>{ln("bina"),Ge.U.uCut.value=99,Ge.U.uFadeK.value=0,Ge.U.uLift.value=0,Ii.show(1,!1),bo(),gt.set({...ca(),el:.17},!0)}):k.mode=="kat"?await sM():ln("bina"),ar(!1),k.u=null,k.f=null,ln("bina"),gt.set({...ca(),az:gt.g.az,el:.17}),Zr(""),Dt(),qn(K("binaIp"))}function bo(){Ge.updateShadow(),Ge.lastSh=k.hour}async function Gn(n,e){if(Na(),n=ya(n,1,30),k.mode=="daire"||k.mode=="maket"){k.f=n,await uo(()=>{ln("kat"),Vb(n,1),gt.set(ca(),!0)}),Dt(),qn(K("katIp"));return}let t=k.mode;if(k.f=n,k.hotF=null,k.u&&pt(k.u).f!=n&&(k.u=null,ar(!1)),ln("kat"),er=!1,Ii.show(n,!0),gt.k=2.6,gt.set(ca()),Dt(),Hn(),t=="kat"){Vb(n,1),Dt(),gt.k=4,await ri(.5),gt.k=5;return}Ge.U.uCut.value=n,await tr(1.25,a=>{Ge.U.uLift.value=26*a,Ge.U.uFadeK.value=ya((a-.18)/.72,0,1.02)}),bo(),gt.k=5,Dt(),qn(K("katIp"))}function Vb(n,e){Ge.U.uCut.value=n,Ge.U.uLift.value=26*e,Ge.U.uFadeK.value=e*1.02,Ii.show(n,!0),bo()}async function sM(){Yr([]),ln("bina"),gt.k=2.6,gt.set({...ca(),az:-.62,el:.17}),await tr(1.1,n=>{Ge.U.uLift.value=26*(1-n),Ge.U.uFadeK.value=ya(1.02-n*1.1,0,1.02)}),Ii.show(1,!1),Ge.U.uCut.value=99,bo(),gt.k=5}function oi(n,e){let t=pt(n);t&&(k.u=n,Ih(t),bp(t),ar(!0),!e&&(k.mode=="bina"||k.mode=="kat")&&(k.mode!="kat"||k.f!=t.f)?Gn(t.f):Dt(),tp(t.t),Zr(n),Zh())}var Zr=n=>{try{history.replaceState(null,"",location.pathname+location.search+(n?"#"+n:""))}catch{}},Zi=null;function tp(n){if(!Wa[n]){let e=new Sl(Aa,n);Wa[n]={a:e,p:e.load().then(()=>(e.mkMirrors(),e.w=new Dl(e),e.setBg(Ge.vrt.texture),e.ready=!0,e))},Wa[n].p.catch(()=>{delete Wa[n]})}return Wa[n].p}async function oM(n){if(Wa[n]&&Wa[n].a.ready)return Wa[n].a;let e=Aa.n,t=Aa.done,a=tp(n),i=Ta(`<div id="ld" class="p">${K("hazir")}<i><b></b></i></div>`);ae("#app").append(i);let r=ae("b",i);Zi=()=>{r.style.width=Math.round(100*ya((Aa.done-t+.3)/Math.max(1,Aa.n-e+.3),0,1))+"%"},Zi();try{return await a}finally{Zi=null,i.remove()}}function cM(n){if($i)for(let e in Wa)e!=n&&Wa[e].a.ready&&(Wa[e].a.dispose&&Wa[e].a.dispose(),delete Wa[e])}async function Sn(n,e="daire",t=null){Na();let a=pt(n);k.u=n,Ih(a);let i;try{i=await oM(a.t)}catch{Xa(W("Daire y\xFCklenemedi, tekrar deneyin","Could not load the apartment, please try again"));return}if(k.mode=="maket"&&le===i&&le.unit==n&&e=="daire")return po(t);let r=()=>{cM(a.t),lM(i,a),ar(!1),Xn(!1),e=="daire"?(ln("daire"),Jh(t||"antre",!t)):(ln("maket"),cn.set({...ca(),d:ca().d*1.25},!0),cn.set(ca())),Zr(n+(e=="daire"?"-gez":"-ust"))};if((k.mode=="bina"||k.mode=="kat")&&!zl){let s=a.side=="S"?1:-1,o=ap(a);gt.k=1.9,gt.set({az:a.side=="S"?0:Math.PI,el:.32,d:34,x:o[0]-31.4,y:6+3.2*(a.f-1)+1.4,z:-(o[1]-10.55)}),await ri(.95),gt.k=5}await uo(r),e=="daire"?qn(K("gezIp"),5200):qn(K("girIp"))}var ap=n=>{let e=dt[n.t],t=n.x0+e.W/2,a=n.side=="S"?3:18;return[t,a]};function lM(n,e){le=n,Re=n.w,le.unit=e.id;let t=e.mir?-1:1,a=e.side=="S"?1:-1;le.place(t,a,1),np(e),sp();let i=e.side=="S"?-.6:21.7;for(Ge.viewAt(e.x0+dt[e.t].W/2,i,6+3.2*(e.f-1)+1.55),Ge.setHour(k.hour);Ge.viewStep(6););le.setHour(k.hour),k.expo=null;for(let r in le.probes)le.probes[r].dirty=!0;kM()}function np(n){let e=k.hour,t=(a,i,r)=>(r=ya((r-a)/(i-a),0,1),r*r*(3-2*r));le.sunK=n.side=="S"?t(10.8,14.5,e):(1-t(9.2,12.2,e))*t(5.6,7.2,e)}var oa=0,ki=0,Kt=0,xa=0,fo=1.6,bt={f:0,s:0,t:0,vf:0,vs:0,vt:0};function Kr(n){let e=le.toWorld(Re.x,Re.y,fo),a=le.toWorld(...n).sub(e);return[Math.atan2(-a.x,-a.z),ya(Math.atan2(a.y,Math.hypot(a.x,a.z)),-.5,.35)]}function Jh(n,e){let t=jn[le.t].b[n]||jn[le.t].b.antre;if(Re.way=null,e){let a=jn[le.t].g;Re.x=le.nav.start[0],Re.y=le.nav.start[1];let i=zl&&!k.rec?null:Re.path(a[0],a[1]);if(i){i.end=a,i.v=1.45,Re.way=i;let r=Re.at(i,Math.min(i.len,1.2));[Kt,xa]=Kr([r[0],r[1],1.45])}else Re.x=a[0],Re.y=a[1],[Kt,xa]=Kr(a.slice(2))}else Re.x=t[0],Re.y=t[1],[Kt,xa]=Kr(t.slice(2));oa=Kt,ki=xa,fo=1.6,$h(!0)}async function po(n){let e=jn[le.t].b[n||"antre"],t=it.position.clone(),a=it.quaternion.clone(),i=it.fov;ln("daire",!0),Re.x=e[0],Re.y=e[1],[Kt,xa]=Kr(e.slice(2)),oa=Kt,ki=xa;let r=le.toWorld(Re.x,Re.y,fo),s=new Ra().setFromEuler(new za(ki,oa,0,"YXZ")),o=ip();k.fly=!0;let c=r.clone().lerp(t,.25);c.y=t.y*.55,await tr(1.7,l=>{let d=t.clone().lerp(c,l),u=c.clone().lerp(r,l);it.position.copy(d.lerp(u,l)),it.quaternion.copy(a).slerp(s,Math.pow(l,1.25)),it.fov=i+(o-i)*l}),k.fly=!1,ln("daire"),$h(!0),Zr(k.u+"-gez"),qn(K("gezIp"),5200)}var ip=()=>{let n=innerWidth/innerHeight;return n<.8?82:n<1.2?72:62};function Qr(n,e){if(k.mode=="maket")return po(n);let t=jn[le.t].b[n];if(!t)return;let a=Re.path(t[0],t[1]);if(!a){uo(()=>Jh(n));return}return Re.way=a,a.end=t,a.v=e||ya(a.len/3.2,1.15,2.3),ot(),a}async function Kh(){Na(),k.mode=="daire"?(await uo(()=>{ln("maket"),cn.set({...ca(),d:ca().d*1.2},!0),cn.set(ca())}),Zr(k.u+"-ust"),qn(K("girIp"))):Sn(k.u,"maket")}var Wr=0;function Na(){k.tour&&(Wr++,k.tour=!1,fp())}async function rp(){if(k.tour)return Na();let n=++Wr;k.tour=!0,fp();let e=Yh[le.t],t=Math.max(0,e.indexOf(k.room));t==e.length-1&&(t=0);for(let a=0;a<e.length;a++){let i=e[(t+a)%e.length];if(a||k.room!=i){let r=Qr(i,1.35);for(;Re.way&&n==Wr;)await ri(.1)}if(n!=Wr||(await dM(n),n!=Wr))return}Na()}async function dM(n,e=3.6,t=.62){let a=Kt,i=xa;await tr(e,r=>{n==Wr&&(Kt=oa=a+Math.sin(r*Math.PI*2)*t*.5)},r=>r)}var Yh={A:["antre","salon","mutfak","balkon","cocuk","yatak","giyinme","ebanyo","banyo"],B:["antre","mutfak","salon","balkon","cocuk","yatak","ebanyo","calisma","banyo"],C:["antre","salon","mutfak","balkon","calisma","misafir","cocuk","banyo","yatak","giyinme","ebanyo","camasir","wc"]},Wn={zemin:[["parke","mese","#CDB18E"],["parke_ceviz","ceviz","#6E4F38"],["parke_gri","gri","#B4ACA1"]],duvar:[["beyaz",[236,232,224]],["kum",[214,199,178]],["ada",[186,194,178]],["gri2",[198,200,202]]],mutfak:[["yesil",[92,100,90],[224,219,209]],["krem",[214,204,188],[232,227,217]],["lacivert",[46,62,80],[226,222,214]],["antrasit",[58,58,60],[206,200,190]]]};function sp(){let n=k.mat;le.floorTex(n.zemin),le.color(["duvar"],Wn.duvar[n.duvar][1]);let e=Wn.mutfak[n.mutfak];le.color(["mutfak_alt"],e[1]),le.color(["mutfak_ust"],e[2]);for(let t in le.probes)le.probes[t].dirty=!0;ot()}var Fh=16.5,Wb=16.5,Uh=0;function hM(n){let e=!1,t=Zb(),a=(t.r-t.l)/2,i=(t.b-t.t)/2,r=k.mode=="daire",s=r?0:a,o=r?0:i;if(Math.abs(_n.x-s)+Math.abs(_n.y-o)>.4?(_n.x=co(_n.x,s,6,n),_n.y=co(_n.y,o,6,n),e=!0):(_n.x=s,_n.y=o),Math.abs(k.ht-k.hour)>.002){let l=k.ht-k.hour;k.hr&&(l=(l%24+36)%24-12),k.hour+=Math.abs(l)<.02?l:l*(1-Math.exp(-n*(k.hv||9))),k.hour<0&&(k.hour+=24),k.hour>=24&&(k.hour-=24),e=!0,af()}let c=Math.abs(k.hour-Fh)>.004;if(k.mode=="bina"||k.mode=="kat")c&&(Ge.setHour(k.hour),Fh=k.hour,Wh()),Uh+=n,Math.abs((Ge.lastSh??-9)-k.hour)>(e&&Uh<.12?.35:.02)&&!Jr.size&&(bo(),Uh=0),er&&k.mode=="bina"&&!Tt.n&&(gt.g.az+=n*.045,e=!0),e=gt.step(n)||e,Ge.U.uT.value+=n,gt.apply(it),it.position.y=Math.max(it.position.y,2.2),Bh=38,it.near=k.mode=="kat"?2:4;else if(le){if(c&&(Fh=k.hour,np(pt(k.u)),le.setHour(k.hour),Ge.setHour(k.hour),Wh()),Math.abs(Wb-k.hour)>.03&&!Ge.vq.length&&(Wb=k.hour,Ge.vq=[0,1,2,3,4,5]),Ge.vq.length&&(Ge.viewStep(k.rec?6:$i?1:2),e=!0),k.mode=="maket"){e=cn.step(n)||e,cn.apply(it),Bh=38,it.near=.5,le.ceil(!1);let l=Mh(le.avg("salon"),Ha(k.hour).night)*.88;k.expo=k.expo?co(k.expo,l,5,n):l,le.U.fill.value=(.34-.22*Ha(k.hour).night)/k.expo}else le.U.fill.value=k.fly?le.U.fill.value*.92:0,e=fM(n)||e,it.near=.06;k.expo&&(le.U.expo.value=k.expo,le.expoNow=k.expo,le.wbTo(k.mode=="maket"?"salon":k.room||"salon",le.wbOn?1-Math.exp(-n*2.6):1)&&(e=!0),le.wbOn=!0),le.bg.material.uniforms.k.value=Ge.U.expo.value*(1.32-.25*Ha(k.hour).night),le.refresh(Pt,k.room=="mutfak"?"salon":k.room||"salon",k.rec?4:1)&&(e=!0)}return e}function fM(n){let e=!1;if(k.fly)le.ceil(it.position.y<2.5),e=!0;else{let a=1-Math.exp(-n*9);if((bt.f||bt.s||bt.t)&&(k.tour&&Na(),Re.way=null),bt.vf+=(bt.f-bt.vf)*a,bt.vs+=(bt.s-bt.vs)*a,bt.vt+=(bt.t-bt.vt)*a,Math.abs(bt.vf)+Math.abs(bt.vs)+Math.abs(bt.vt)>.01){e=!0,Kt+=bt.vt*n*1.5;let r=bt.run?2.5:1.55,s=-Math.sin(oa),o=-Math.cos(oa),c=Math.cos(oa),l=-Math.sin(oa),d=(s*bt.vf+c*bt.vs*.8)*r*n,u=(o*bt.vf+l*bt.vs*.8)*r*n;Re.move(d*le.sx,-u*le.sy)}else bt.vf=bt.vs=bt.vt=0;if(Re.way){e=!0;let r=Re.way,s=r.len-r.s,o=r.v*Math.min(1,.25+s*1.1,.3+r.s*1.6);r.s=Math.min(r.len,r.s+o*n),[Re.x,Re.y]=Re.at(r,r.s);let c,l;if(s<.9&&r.end&&r.end.length>2)[c,l]=Kr(r.end.slice(2));else{let d=Re.at(r,Math.min(r.len,r.s+1.05));Math.hypot(d[0]-Re.x,d[1]-Re.y)>.12?([c]=Kr([d[0],d[1],fo]),l=-.05):(c=Kt,l=xa)}Kt+=Gb(c-Kt)*(1-Math.exp(-n*(s<.9?4.2:3.6))),xa+=(l-xa)*(1-Math.exp(-n*3)),r.s>=r.len-.004&&(!r.end||r.end.length<3||Math.abs(Gb(c-Kt))<.02)&&(Re.way=null)}let i=1-Math.exp(-n*16);Math.abs(Kt-oa)+Math.abs(xa-ki)>6e-4&&(e=!0),oa+=(Kt-oa)*i,ki+=(xa-ki)*i,le.toWorld(Re.x,Re.y,fo,it.position),it.quaternion.setFromEuler(new za(ki,oa,0,"YXZ")),it.fov=ip(),le.ceil(!0)}$h();let t=Mh(le.avg(k.room||"salon"),Ha(k.hour).night);if(!k.expo)k.expo=t;else{let a=Math.exp(co(Math.log(k.expo),Math.log(t),k.fly?6:2.6,n));Math.abs(a/k.expo-1)>8e-4&&(e=!0),k.expo=a}return e}var uM=(n,e,t)=>{let a=9;for(let i=0,r=n.length-1;i<n.length;r=i++){let[s,o]=n[r],[c,l]=n[i],d=c-s,u=l-o,f=ya(((e-s)*d+(t-o)*u)/(d*d+u*u||1),0,1);a=Math.min(a,Math.hypot(s+d*f-e,o+u*f-t))}return a};function $h(n){let e=le.roomAt(Re.x,Re.y);e&&e.id=="balkon"&&!n&&k.room!="balkon"&&le.rooms.some(t=>t.id!="balkon"&&uM(t.poly,Re.x,Re.y)<.3)&&(e=null),e&&(n||e.id!=k.room)&&(k.room=e.id,pp(e,n)),RM()}var zh=new Oe;function Ol(){if(!Pt||!it)return;let n=innerWidth,e=innerHeight;if(it.aspect=n/e,k.mode!="daire"&&(it.fov=Bh),it.setViewOffset(n,e,_n.x,_n.y,n,e),it.updateProjectionMatrix(),it.updateMatrixWorld(),k.mode=="daire"||k.mode=="maket"){if(!le)return;let t=Ha(k.hour).night;if(k.mode=="maket"&&!k.fly?(le.bg.visible=!1,le.scene.background=bM.setRGB(.8-.77*t,.8-.755*t,.775-.71*t)):(le.bg.visible=!0,le.scene.background=null),k.mode=="daire"){Pt.getDrawingBufferSize(zh);let a=$i?.5:.75;le.mirror(Pt,it,{x:Math.round(zh.x*a),y:Math.round(zh.y*a)})}Pt.render(le.scene,it)}else Ge.pts.material.uniforms.uPx.value=Pt.domElement.height/Math.tan(it.fov*Math.PI/360),Pt.render(Ge.scene,it);mM()}var bM=new Ze,Gh=[],pM=ae("#lb");function Yr(n){for(let e of Gh)e.el.remove();Gh=n;for(let e of n)pM.append(e.el)}var Va=new ho;function mM(){let n=innerWidth,e=innerHeight,t=[],a=k.mode=="maket"||k.mode=="daire";for(let i of Gh){Va.copy(i.p);let r=Va.distanceTo(it.position);if(Va.project(it),!(Va.z<1&&Va.z>-1&&(!i.max||r<i.max)&&(!i.min||r>i.min)&&Math.abs(Va.x)<(i.los?.93:1.15)&&Math.abs(Va.y)<1.1&&(!i.los||gM(i.los)))){i.on!==!1&&(i.el.style.visibility="hidden",i.on=!1);continue}let o=(Va.x+1)/2*n,c=(1-Va.y)/2*e;i.el.style.visibility="visible",i.on=!0,a?(i.w||(i.w=i.el.offsetWidth+6,i.h=i.el.offsetHeight+4),t.push([i,o,c])):i.el.style.transform=`translate(${o.toFixed(1)}px,${c.toFixed(1)}px) translate(-50%,-50%)`}if(a){t.sort((i,r)=>i[2]-r[2]);for(let i=0;i<4;i++)for(let r=0;r<t.length;r++)for(let s=r+1;s<t.length;s++){let o=t[r],c=t[s],l=(o[0].w+c[0].w)/2-Math.abs(o[1]-c[1]),d=(o[0].h+c[0].h)/2-Math.abs(o[2]-c[2]);if(l>0&&d>0){let u=(c[2]>=o[2]?1:-1)*d/2;o[2]-=u,c[2]+=u}}for(let[i,r,s]of t)i.el.style.transform=`translate(${r.toFixed(1)}px,${s.toFixed(1)}px) translate(-50%,-50%)`}k.olc&&yM()}function gM(n){let e=le.rooms.find(i=>i.id==k.room);if(!e)return!0;let t=Math.hypot(n[0]-Re.x,n[1]-Re.y),a=Math.ceil(t/.25);for(let i=1;i<a;i++){let r=i/a;if(t*(1-r)<.3)break;if(!Qh(e.poly,Re.x+(n[0]-Re.x)*r,Re.y+(n[1]-Re.y)*r))return!1}return!0}function Zh(){k.mode=="kat"&&Yr(io.map(([n])=>{let e=pt(k.f*100+n),t=ap(e),a=st(e),i=Ta(`<button class="ul ${a} ${k.u==e.id?"h":""}"><b>${e.id}</b>${dt[e.t].n}</button>`);i.onclick=()=>oi(e.id),i.onpointerenter=()=>{k.hotU=e.id,Dt()},i.onpointerleave=()=>{k.hotU=null,Dt()};let r=e.side=="S"?e.t=="C"?4.6:3.4:17.2;return{el:i,p:new ho(t[0]-31.4,6+3.2*(e.f-1)+3.1,-(r-10.55))}}))}var Ri=n=>Ft=="tr"?n.tr:n.en,vM={salon:["Salon","Living"],mutfak:["Mutfak","Kitchen"],antre:["Antre","Hall"],cocuk:["\xC7ocuk","Kids"],yatak:["Yatak","Master"],giyinme:["Giyinme","Dressing"],ebanyo:["E. banyo","Ensuite"],banyo:["Banyo","Bath"],balkon:["Balkon","Balcony"],misafir:["Misafir","Guest"],calisma:["\xC7al\u0131\u015Fma","Study"],camasir:["\xC7ama\u015F\u0131r","Laundry"],wc:["WC","WC"],kiler:["Kiler","Pantry"]},op=n=>(vM[n.id]||[n.tr,n.en])[Ft=="tr"?0:1];function xM(){Yr(le.rooms.map(n=>{let e=jn[le.t].c&&jn[le.t].c[n.id],t=le.J.nav.rooms.find(o=>o.id==n.id),a=(n.b[0]+n.b[2])/2,i=n.id=="balkon"?-.9:(n.b[1]+n.b[3])/2,r=Ta(`<button class="rl" aria-label="${Ri(n)}">${Vn()||n.m2<9?op(n):Ri(n)}${Vn()||n.m2<9?"":`<small>${String(n.m2).replace(".",Ft=="tr"?",":".")} m\xB2</small>`}</button>`);r.onclick=()=>po(n.id);let s=n.id=="antre"&&t?[t.cx,t.cy]:[a,i];return{el:r,p:le.toWorld(s[0],s[1],1)}}))}function cp(){if(k.mode!="daire")return;let n=[];for(let[e,t,a,i]of jn[le.t].k){let r=a==k.room?i:i==k.room?a:null;if(!r||r=="giris")continue;let s=le.rooms.find(c=>c.id==r);if(!s)continue;let o=Ta(`<button class="rl">${Ri(s)}</button>`);o.onclick=()=>{Na(),Qr(r)},n.push({el:o,p:le.toWorld(e,t,r=="balkon"||a=="mutfak"||i=="mutfak"?2:1.86),min:.9,max:9,los:[e,t]})}Yr(n)}function yM(){let n=ae("#ov"),e=k.olc,t=e.p.map(i=>(Va.set(...i).project(it),Va.z<1?[(Va.x+1)/2*innerWidth,(1-Va.y)/2*innerHeight]:null)),a="";if(t.length==2&&t[0]&&t[1]){let i=Math.hypot(e.p[0][0]-e.p[1][0],e.p[0][2]-e.p[1][2]),r=(t[0][0]+t[1][0])/2,s=(t[0][1]+t[1][1])/2;a+=`<path d="M${t[0]}L${t[1]}" stroke="#fff" stroke-width="3"/><path d="M${t[0]}L${t[1]}" stroke="#C8452C" stroke-width="1.6"/><g transform="translate(${r},${s-16})"><rect x="-38" y="-15" width="76" height="28" rx="7" fill="#12303F"/><text text-anchor="middle" y="5" fill="#fff" font-size="15" font-weight="620">${i.toFixed(2).replace(".",Ft=="tr"?",":".")} m</text></g>`}for(let i of t)i&&(a+=`<circle cx="${i[0]}" cy="${i[1]}" r="6.500" fill="#C8452C" stroke="#fff" stroke-width="2.500"/>`);n.innerHTML=a}function Bl(n){k.olc=n?{p:[]}:null,ae("#ov").innerHTML="",n&&qn(K("olcIp"),6e3),nf(),ot()}var Tt={n:0,p:new Map,x:0,y:0,t:0,mv:0,pd:0},$r=new zs,qb=new Oe;function MM(){Ca.addEventListener("pointerdown",s=>{Ca.setPointerCapture(s.pointerId),Tt.p.set(s.pointerId,[s.clientX,s.clientY]),Tt.n=Tt.p.size,Tt.n==1&&(Tt.mv=0,Tt.t=performance.now()),Tt.n==2&&(Tt.pd=n()),er=!1,oo(),ot()});let n=()=>{let s=[...Tt.p.values()];return Math.hypot(s[0][0]-s[1][0],s[0][1]-s[1][1])};Ca.addEventListener("pointermove",s=>{let o=Tt.p.get(s.pointerId);if(!o){s.pointerType=="mouse"&&_M(s);return}let c=s.clientX-o[0],l=s.clientY-o[1];o[0]=s.clientX,o[1]=s.clientY,Tt.mv+=Math.abs(c)+Math.abs(l);let d=k.mode=="maket"?cn:gt;if(Tt.p.size==2){let u=n();Tt.pd>0&&k.mode!="daire"&&d.zoom(Tt.pd/u),Tt.pd=u,k.mode!="daire"&&d.drag(c*.4,l*.4)}else if(Tt.mv>5)if(k.mode=="daire"){k.tour&&Na(),Re.way&&(Re.way=null);let u=.0021*it.fov/50*(s.pointerType=="mouse"?1.5:2.1);Kt+=c*u,xa=ya(xa+l*u,-1.15,1)}else d.drag(c,l);ot()});let e=s=>{if(!Tt.p.has(s.pointerId))return;let o=Tt.p.size;Tt.p.delete(s.pointerId),Tt.n=Tt.p.size,o==1&&Tt.mv<9&&performance.now()-Tt.t<420&&s.type=="pointerup"&&wM(s)};Ca.addEventListener("pointerup",e),Ca.addEventListener("pointercancel",e),Ca.addEventListener("pointerleave",()=>{(k.hotF||k.hotU)&&(k.hotF=k.hotU=null,ef(null),Dt())}),Ca.addEventListener("wheel",s=>{s.preventDefault(),er=!1;let o=Math.exp(ya(s.deltaY,-120,120)*.0012);if(k.mode=="daire"){let c=-Math.sign(s.deltaY)*.28;Re.way=null,Re.move(-Math.sin(oa)*c*le.sx,Math.cos(oa)*c*le.sy)}else(k.mode=="maket"?cn:gt).zoom(o);ot()},{passive:!1});let t={ArrowUp:"f+",KeyW:"f+",ArrowDown:"f-",KeyS:"f-",ArrowLeft:"t+",ArrowRight:"t-",KeyA:"s-",KeyD:"s+",KeyQ:"t+",KeyE:"t-"},a=new Set,i=()=>{let s={f:0,s:0,t:0};for(let o of a){let c=t[o];s[c[0]]+=c[1]=="+"?1:-1}Object.assign(bt,s),ot()};addEventListener("keydown",s=>{if(!/INPUT|SELECT|TEXTAREA/.test(s.target.tagName)){if(s.key=="Escape"){Qb();return}bt.run=s.shiftKey,k.mode=="daire"&&t[s.code]&&!ae("#wn")&&(s.preventDefault(),a.add(s.code),i())}}),addEventListener("keyup",s=>{bt.run=s.shiftKey,a.delete(s.code)&&i()}),addEventListener("blur",()=>{a.clear(),i()});let r=0;addEventListener("resize",()=>{clearTimeout(r),r=setTimeout(()=>{ii=Math.min(devicePixelRatio||1,2),Pt.setPixelRatio(si),Pt.setSize(innerWidth,innerHeight,!1);let s=ca();s&&(k.mode=="maket"?cn:gt).set(s),ot(3)},120),Pt&&Pt.setSize(innerWidth,innerHeight,!1),ot()}),document.addEventListener("visibilitychange",()=>{document.hidden||(Yi=0,ot(2))})}function Hh(n){qb.set(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),$r.setFromCamera(qb,it)}function lp(){let n=$r.ray.origin,e=$r.ray.direction,t=n.x+31.4,a=10.55-n.z,i=n.y,r=e.x,s=-e.z,o=e.y,c=Ge.K.out,l=1e9,d=null;for(let u=0;u<c.length;u++){let f=c[u],b=c[(u+1)%c.length],m=b[0]-f[0],g=b[1]-f[1],h=r*g-s*m;if(Math.abs(h)<1e-9)continue;let p=((f[0]-t)*g-(f[1]-a)*m)/h,y=((f[0]-t)*s-(f[1]-a)*r)/h;if(p>0&&y>=0&&y<=1&&p<l){let S=i+o*p;S>6&&S<102&&(l=p,d=[t+r*p,a+s*p,S])}}return d}var Qh=(n,e,t)=>{let a=!1;for(let i=0,r=n.length-1;i<n.length;r=i++){let s=n[i],o=n[r];s[1]>t!=o[1]>t&&e<(o[0]-s[0])*(t-s[1])/(o[1]-s[1])+s[0]&&(a=!a)}return a};function dp(n){let e=$r.ray;if(Math.abs(e.direction.y)<1e-5)return null;let t=(n-e.origin.y)/e.direction.y;if(t<0)return null;let a=e.origin.x+e.direction.x*t+31.4,i=10.55-(e.origin.z+e.direction.z*t),r=Ge.K.units.find(s=>Qh(s.poly,a,i));return r?r.no:null}function _M(n){if(k.mode=="bina"){Hh(n);let e=lp(),t=e?ya(Math.floor((e[2]-6)/3.2)+1,1,30):null;t!=k.hotF&&(k.hotF=t,Ca.style.cursor=t?"pointer":"grab",Dt()),ef(t?`${Ai(t)}, ${va.filter(a=>a.f==t&&st(a)=="a").length} ${W("daire sat\u0131\u015Fta","available")}`:null,n)}else if(k.mode=="kat"){Hh(n);let e=dp(6+3.2*(k.f-1)+2.9),t=e?k.f*100+e:null;t!=k.hotU&&(k.hotU=t,Ca.style.cursor=t?"pointer":"grab",Dt())}else Ca.style.cursor=k.olc?"crosshair":"grab"}var Ti=null;function ef(n,e){if(!n){Ti&&Ti.remove(),Ti=null;return}Ti||(Ti=Ta('<div class="kt" style="position:absolute;left:0;top:0;z-index:5"></div>'),ae("#app").append(Ti)),Ti.textContent=n,Ti.style.transform=`translate(${Math.min(e.clientX+16,innerWidth-190)}px,${e.clientY+14}px)`}function wM(n){if(Hh(n),k.mode=="bina"){let e=lp();e&&(ef(null),Gn(Math.floor((e[2]-6)/3.2)+1))}else if(k.mode=="kat"){let e=dp(6+3.2*(k.f-1)+2.9);e&&oi(k.f*100+e)}else if(k.mode=="maket"){let e=$r.ray,t=(1-e.origin.y)/e.direction.y;if(t>0){let a=e.at(t,new ho),i=le.toLocal(a),r=le.rooms.find(s=>Qh(s.poly,...i));r&&po(r.id)}}else if(k.mode=="daire"){let e=$r.ray;if(e.direction.y>-.04)return;let t=-e.origin.y/e.direction.y,a=e.at(t,new ho),i=le.toLocal(a);if(k.olc){k.olc.p.length>1&&(k.olc.p=[]),k.olc.p.push([a.x,.01,a.z]),ot();return}Na();let r=Re.near(...i,.9);if(!r)return;let s=Re.path(...r),o=Math.hypot(r[0]-Re.x,r[1]-Re.y);s&&s.len<Math.max(o*1.9,o+1.4)&&t<14&&(s.v=ya(s.len/2.2,1,2.2),s.end=null,Re.way=s,ot())}}function SM(){let n=ut.s.cfg;ae("#top").innerHTML=`<div id="mrk" class="p"><h1></h1><p></p></div><nav id="nav"><button class="b s m" data-g="mimari">${He("plan")}<span></span></button><button class="b s m" data-g="galeri">${He("foto")}<span></span></button><button class="b s m" data-g="kars">${He("kars")}<span></span></button><button class="b s k" data-g="menu" aria-expanded="false">${He("menu")}</button></nav>`,es(),tf()}function es(){let n=ut.s.cfg;ae("#mrk h1").textContent=n.proje||"DEEP TOWER",ae("#mrk p").textContent=(n.firma?n.firma+", ":"")+K("ornek").toLowerCase().replace(/^./,e=>n.firma?e:e.toUpperCase()),ae("#yk")&&(ae("#yk h2").textContent=n.proje||"DEEP TOWER"),document.title=(n.proje||"DEEP TOWER")+(n.firma?", "+n.firma:"")+W(" | \u0130nteraktif rezidans tan\u0131t\u0131m\u0131"," | Interactive residence tour")}function tf(){let n=(t,a)=>{let i=ae(`[data-g="${t}"]`);if(i){let r=ae("span",i);r&&(r.textContent=a),i.setAttribute("aria-label",a)}};if(n("mimari",K("mimari")),n("galeri",K("galeri")),n("kars",K("karsi")+(k.cmp.length?` (${k.cmp.length})`:"")),n("menu",K("menu")),ae("#yk")&&(ae("#yk p").textContent=k.mode=="yuk"?K("yukle"):K("ornek")),!ae("#yk"))return;let e=ae("#yk button");e&&(e.textContent=K("basla"))}function Vh(){tf(),es(),mp(),ae("#kb").innerHTML=k.panel?He("kapat")+`<span>${K("kapat")}</span>`:He("kat")+`<span>${K("katlar")}</span>`,up(),k.u&&bp(pt(k.u)),ln(k.mode),af(),k.mode=="daire"&&pp(le.rooms.find(n=>n.id==k.room),!0),ot()}var lo=null;function oo(){lo&&(lo.remove(),lo=null,ae('[data-g="menu"]').setAttribute("aria-expanded",!1))}function EM(){if(lo)return oo();let n=lo=Ta(`<div id="mn" class="p" role="menu">${[["bina","bina",K("bina")],["mimari","plan",K("mimari")],["galeri","foto",K("galeri")],["kars","kars",K("karsi")+(k.cmp.length?` (${k.cmp.length})`:"")],["sunum","oynat",k.show?K("sunumDur"):K("sunum")],["firma","grafik",K("firma")],["senin","ayar",K("senin")]].map(([e,t,a])=>`<button class="r" role="menuitem" data-g="${e}">${He(t)}${a}</button>`).join("")}<div class="sg" data-s="k">${["TL","USD","EUR","AED"].map(e=>`<button aria-pressed="${Nl.k==e}" data-k="${e}">${e}</button>`).join("")}</div><div class="sg" data-s="l"><button aria-pressed="${Ft=="tr"}" data-l="tr">T\xFCrk\xE7e</button><button aria-pressed="${Ft=="en"}" data-l="en">English</button></div></div>`);ae("#app").append(n),ae('[data-g="menu"]').setAttribute("aria-expanded",!0),n.onclick=e=>{let t=e.target.closest("button");t&&(t.dataset.k?(Nl.k=t.dataset.k,oo(),Vh()):t.dataset.l?(Nh(t.dataset.l),oo(),Vh()):(oo(),hp(t.dataset.g)))}}var Ut={};function hp(n){if(n=="menu")return EM();if(n=="bina"){k.mode!="bina"&&Ci();return}Ut[n]&&Ut[n]()}function AM(){MM(),mp(),ae("#nav").onclick=t=>{let a=t.target.closest("[data-g]");a&&hp(a.dataset.g)};let n=ae("#kb");n.onclick=()=>{er=!1,Xn(!k.panel)},n.innerHTML=He("kat")+`<span>${K("katlar")}</span>`,n.setAttribute("aria-label",K("katlar")),up();let e=ae("#hrs");e.value=k.hour,e.oninput=()=>{k.hr=!1,k.hv=14,k.ht=+e.value,ae("#hr b").textContent=Kb(k.ht),ot()},ae("#hr button").onclick=()=>{k.hr=!0,k.hv=2.4,k.ht=Ha(k.hour).night>.4?15.5:21.5,ot()},af()}function ts(n,e=2.4){k.hr=!0,k.hv=e,k.ht=n,ot()}function af(){let n=Ha(k.hour).night>.4;ae("#hr b").textContent=Kb(k.hour);let e=ae("#hrs");(document.activeElement!==e||Math.abs(+e.value-k.ht)<.01)&&(e.value=k.hour);let t=ae("#hr button");t.dataset.n!=""+n&&(t.dataset.n=n,t.innerHTML=He(n?"ay":"gunes",22)),t.setAttribute("aria-label",n?W("G\xFCnd\xFCze ge\xE7","Switch to day"):W("Geceye ge\xE7","Switch to night")),e.setAttribute("aria-label",K("saat"))}function Wh(){let n=Ha(k.hour).night>.4?"1":"0";document.body.dataset.n!=n&&(document.body.dataset.n=n)}var Xb=0;function qn(n,e=3800){let t=ae("#ip");t.textContent=n,t.classList.remove("x"),clearTimeout(Xb),Xb=setTimeout(()=>t.classList.add("x"),e)}function ln(n,e){k.mode=n,n!="bina"&&Xh(),document.body.dataset.m=n,e&&Yr([]),k.olc&&n!="daire"&&Bl(!1);let t=n=="daire"||n=="maket";ae("#kb").hidden=t,ae("#kp").hidden=t,t&&k.panel&&Xn(!1),ae("#ge").hidden=n=="bina",ae("#ge").innerHTML="",n=="kat"&&(ae("#ge").hidden=!0);let a=(r,s)=>{let o=Ta(`<button class="b s">${He("geri")}${r}</button>`);o.onclick=s,ae("#ge").append(o)};if(n=="maket"&&a(Ai(pt(k.u).f),()=>{let r=pt(k.u).f;Gn(r)}),n=="daire"&&a(Vn()?"":K("ust"),Kh),ae("#rm").hidden=n!="daire",ae("#pd").hidden=n!="daire",ae("#mp").hidden=n!="daire",ae("#ta").hidden=!t,ae("#ml")&&ae("#ml").remove(),nf(),n=="bina")e||Yr([]);else if(n=="kat"){Zh();let r=ae("#kb2")||Ta('<button id="kb2" class="b s" style="position:absolute;z-index:6"></button>')}else n=="maket"?xM():e||cp();let i=ae("#bb");if(n=="kat"){i||(i=Ta('<div id="bb"></div>'),ae("#app").append(i)),i.innerHTML=`<button class="b s">${He("geri")}${K("bina")}</button><button class="b s k" aria-label="${W("\xDCst kat","Floor up")}">${He("yuk")}</button><b class="p">${Ai(k.f)}</b><button class="b s k" aria-label="${W("Alt kat","Floor down")}">${He("asa")}</button>`;let r=i.querySelectorAll("button");r[0].onclick=Ci,r[1].onclick=()=>k.f<30&&Gn(k.f+1),r[2].onclick=()=>k.f>1&&Gn(k.f-1)}else i&&i.remove();ot()}function nf(){let n=ae("#ta");if(!n||(n.innerHTML="",k.mode!="daire"&&k.mode!="maket"))return;let e=(t,a,i,r={})=>{let s=Vn()&&!r.w,o=Ta(`<button class="b s ${r.a?"a":""} ${s?"k":""}" ${"p"in r?`aria-pressed="${!!r.p}"`:""} aria-label="${a}">${He(t)}${s?"":a}</button>`);return o.onclick=i,n.append(o),o};if(e("ok",Vn()?W("Rezervasyon","Reserve"):K("rezervEt"),()=>Ut.al&&Ut.al(k.u),{a:1,w:1}),k.mode=="maket")e("yuru",K("gez"),()=>po("antre"),{w:1});else{let t=e(k.tour?"dur":"oynat",k.tour?K("turDur"):K("oto"),rp,{p:k.tour});t.id="tr"}e("palet",K("malzeme"),TM),k.mode=="daire"&&e("cetvel",K("olc"),()=>Bl(!k.olc),{p:!!k.olc})}var fp=()=>{k.mode=="daire"&&nf()};function TM(){let n=ae("#ml");if(n){n.remove();return}let e=Ta(`<div id="ml" class="p"><div style="display:flex;align-items:center;margin:-4px -4px 6px 0"><b style="flex:1;font-size:17px;font-weight:660">${K("malzeme")}</b><button class="b k" aria-label="${K("kapat")}">${He("kapat")}</button></div>${[["zemin",K("zemin")],["duvar",K("duvar")],["mutfak",K("mutfakR")]].map(([t,a])=>`<h3>${a}</h3><div class="sw" data-k="${t}">${Wn[t].map((i,r)=>`<button data-i="${r}" aria-pressed="${t=="zemin"?k.mat.zemin==i[0]:k.mat[t]==r}"><i style="background:${t=="zemin"?i[2]:`rgb(${i[1]})`}"></i>${i[0]=="gri2"?W("A\xE7\u0131k gri","Light grey"):K(t=="zemin"?i[1]:i[0])}</button>`).join("")}</div>`).join("")}</div>`);ae("#app").append(e),ae(".b.k",e).onclick=()=>e.remove(),e.onclick=t=>{let a=t.target.closest("[data-i]");if(!a)return;let i=a.parentNode.dataset.k,r=+a.dataset.i;k.mat[i]=i=="zemin"?Wn.zemin[r][0]:r;for(let s of a.parentNode.children)s.setAttribute("aria-pressed",s===a);sp()}}function up(){let n=k.fl,e=Math.ceil(Math.max(...va.map(Lt))/1e6),t=Math.floor(Math.min(...va.map(Lt))/1e6),a=(c,l)=>`<div class="ch" data-f="${c}">${l.map(([d,u])=>`<button aria-pressed="${n[c]===d}" data-v="${d??""}">${u}</button>`).join("")}</div>`;ae("#kp").innerHTML=`<div class="fl">${a("t",[[null,K("hepsi")],["A","2+1"],["B","3+1"],["C","4+1"]])}${a("side",[[null,K("hepsi")],["S",K("deniz")],["N",K("sehir")]])}${a("s",[["a",K("satista")],[null,W("B\xFCt\xFCn daireler","All units")]])}<label class="bt"><span>${K("butce")}</span><input type="range" min="${t}" max="${e}" step="1" value="${n.max?n.max/1e6:e}"><b></b></label><div class="cnt"></div><div class="lg"><span><i></i>${K("satista")}</span><span><i class="r"></i>${K("rezerve")}</span><span><i class="s"></i>${K("satildi")}</span></div></div><div id="kt"></div>`;let i=ae("#kp input"),r=ae("#kp .bt b"),s=()=>r.textContent=+i.value>=e?K("hepsi"):Ht(i.value*1e6);s(),i.oninput=()=>{n.max=+i.value>=e?null:i.value*1e6,s(),Hn(),Dt()},ae("#kp .fl").onclick=c=>{let l=c.target.closest("[data-v]");if(!l)return;let d=l.parentNode.dataset.f;n[d]=l.dataset.v||null;for(let u of l.parentNode.children)u.setAttribute("aria-pressed",u===l);Hn(),Dt()};let o=ae("#kt");o.innerHTML=Array.from({length:30},(c,l)=>30-l).map(c=>`<div class="kr" data-k="${c}"><button data-f="${c}">${Ai(c)}</button><div class="ks">${[10,9,8,7,6,1,2,3,4,5].map(l=>`<button data-u="${c*100+l}" aria-label="${K("daire")} ${c*100+l}"></button>`).join("")}</div></div>`).join(""),o.onclick=c=>{let l=c.target.closest("button");l&&(er=!1,l.dataset.f?Gn(+l.dataset.f):oi(+l.dataset.u))},o.onpointerover=c=>{if(c.pointerType!="mouse")return;let l=c.target.closest(".kr"),d=l?+l.dataset.k:null;d!=k.hotF&&k.mode=="bina"&&(k.hotF=d,Dt())},o.onpointerleave=()=>{k.hotF&&(k.hotF=null,Dt())},Hn()}function Hn(){let n=0;for(let t of document.querySelectorAll("#kt [data-u]")){let a=pt(t.dataset.u),i=Ul(a);i&&n++,t.className=st(a)+(i?"":" o")+(k.u==a.id?" h":"")}for(let t of document.querySelectorAll(".kr"))t.classList.toggle("on",+t.dataset.k===k.f);let e=ae("#kp .cnt");e&&(e.innerHTML=`<b>${n}</b> ${K("uygun")}`)}var qa=(n,e=1)=>n.toLocaleString(Ft=="tr"?"tr-TR":"en-US",{maximumFractionDigits:e}),ci=n=>K({a:"satista",r:"rezerve",s:"satildi"}[n]);function nr(n,e,t){let a=Jb[n];if(!a)return"";let i=/viewBox="([-\d. ]+)"/.exec(a)[1].split(" ").map(Number),r=e<0?-(i[0]+i[2]):i[0],s=t<0?-(i[1]+i[3]):i[1];return a.replace(/viewBox="[^"]+"/,`viewBox="${r} ${s} ${i[2]} ${i[3]}"`).replace('<g class="od">',`<g transform="scale(${e},${t})"><g class="od">`).replace("</svg>","</g></svg>")}function bp(n){let e=dt[n.t],t=st(n),a=ae("#dk");a.innerHTML=`<div class="dh"><div><h2>${K("daire")} ${n.id}</h2><p>${e.n}, ${Ai(n.f)}, ${K(n.sea?"deniz":"sehir").toLowerCase()}${n.corner?", "+K("kose").toLowerCase():""}</p></div><button class="b k" aria-label="${K("kapat")}">${He("kapat")}</button></div><div class="pr"><b>${Ht(Lt(n))}</b><span class="st ${t}" style="display:flex;margin-top:4px"><i class="dot ${t}"></i>${ci(t)}</span></div><div class="ac"><button class="b a f" data-a="gez">${He("yuru")}${K("gez")}</button><button class="b l" data-a="ust">${He("goz")}${K("ust")}</button><button class="b l" data-a="al" ${t=="s"?'disabled style="opacity:.45"':""}>${He("ok")}${W("Rezervasyon","Reserve")}</button><button class="b l" data-a="kars" aria-pressed="${k.cmp.includes(n.id)}">${He("kars")}${W("Kar\u015F\u0131la\u015Ft\u0131r","Compare")}</button><button class="b l" data-a="pay">${He("paylas")}${W("Payla\u015F","Share")}</button></div><button class="pls" aria-label="${K("ust")}">${nr(n.t,n.mir?-1:1,n.side=="S"?1:-1)}</button><dl><dt>${K("net")}</dt><dd>${qa(e.net)} m\xB2</dd><dt>${K("brut")}</dt><dd>${qa(e.brut)} m\xB2</dd><dt>${K("balkon")}</dt><dd>${qa(e.bal)} m\xB2</dd><dt>${K("m2f")}</dt><dd>${Ht(Lt(n)/e.brut)}</dd><dt>${K("yuk")}</dt><dd>${qa(6+3.2*(n.f-1),0)} m</dd></dl>`,a.scrollTop=0,ae(".dh .b",a).onclick=()=>{ar(!1),k.u=null,Zr(""),Dt(),Zh()},ae(".pls",a).onclick=()=>Sn(n.id,"maket"),ae(".ac",a).onclick=i=>{let r=i.target.closest("[data-a]");if(!r||r.disabled)return;let s=r.dataset.a;s=="gez"&&Sn(n.id,"daire"),s=="ust"&&Sn(n.id,"maket"),s=="al"&&Ut.al&&Ut.al(n.id),s=="kars"&&(jl(n.id),r.setAttribute("aria-pressed",k.cmp.includes(n.id))),s=="pay"&&Gl(n.id)}}function jl(n){let e=k.cmp.indexOf(n);e>=0?k.cmp.splice(e,1):(k.cmp.length>=3&&k.cmp.shift(),k.cmp.push(n),Xa(W(`Daire ${n} kar\u015F\u0131la\u015Ft\u0131rmaya eklendi`,`Apartment ${n} added to compare`))),tf()}async function Gl(n){let e=ut.s.cfg,t=new URLSearchParams;e.firma&&t.set("firma",e.firma),e.proje&&e.proje!="DEEP TOWER"&&t.set("proje",e.proje),Ft=="en"&&t.set("dil","en");let a=location.origin+location.pathname+(t+""?"?"+t:"")+(n?"#"+n:"");try{if(navigator.share&&Vn())return await navigator.share({title:document.title,url:a}),a;await navigator.clipboard.writeText(a),Xa(K("kopyalandi"))}catch(i){i.name!="AbortError"&&prompt(W("Ba\u011Flant\u0131","Link"),a)}return a}function pp(n,e){let t=ae("#rm");t.innerHTML=`<b>${Ri(n)}</b><span>${qa(n.m2)} m\xB2</span>`,t.classList.remove("y"),t.offsetWidth,t.classList.add("y");for(let a of document.querySelectorAll("#mp .od polygon"))a.classList.toggle("on",a.dataset.r==n.id);for(let a of document.querySelectorAll("#rs button"))a.classList.toggle("on",a.dataset.r==n.id);cp()}function kM(){let n=ae("#mp");n.innerHTML=nr(le.t,le.sx,le.sy)+`<div id="rs">${Yh[le.t].map(e=>le.rooms.find(t=>t.id==e)).filter(Boolean).map(e=>`<button data-r="${e.id}" title="${Ri(e)}" aria-label="${Ri(e)}">${op(e)}</button>`).join("")}</div>`,ae(".od",n).innerHTML=le.rooms.slice().sort((e,t)=>e.id=="balkon"?-1:1).map(e=>`<polygon data-r="${e.id}" points="${e.poly.map(t=>t[0].toFixed(2)+","+(-t[1]).toFixed(2)).join(" ")}"><title>${Ri(e)}</title></polygon>`).join(""),ae(".ben",n).innerHTML='<path d="M0 0L-1.150 -1.900A2.200 2.200 0 0 1 1.150 -1.900Z"/><circle r=".28"/>',n.classList.remove("gn"),n.onclick=e=>{let t=e.target.closest("[data-r]");if(Vn()&&!n.classList.contains("gn")){n.classList.add("gn");return}t?(n.classList.remove("gn"),Na(),Qr(t.dataset.r)):n.classList.remove("gn")}}function RM(){let n=ae("#mp .ben");if(!n||!Re)return;let e=-Math.sin(oa)*le.sx,t=Math.cos(oa)*le.sy;n.setAttribute("transform",`translate(${Re.x.toFixed(2)},${(-Re.y).toFixed(2)}) rotate(${(Math.atan2(e,t)*180/Math.PI).toFixed(1)})`)}function mp(){let n=ae("#pd");n.innerHTML=[["donsol","t+",K("solDon"),W("D\xF6n","Turn")],["yuk","f+",K("ileri"),K("ileri")],["donsag","t-",K("sagDon"),W("D\xF6n","Turn")],["sol","s-",K("sol"),K("sol")],["asa","f-",K("gerig"),K("gerig")],["sag","s+",K("sag"),K("sag")]].map(([i,r,s,o])=>`<button data-c="${r}" aria-label="${s}" class="${r[0]=="t"?"t":""}">${He(i,22)}${o}</button>`).join("");let e=new Map,t=()=>{let i={f:0,s:0,t:0};for(let r of e.values())i[r[0]]+=r[1]=="+"?1:-1;Object.assign(bt,i),ot()};n.onpointerdown=i=>{let r=i.target.closest("button");r&&(i.preventDefault(),r.setPointerCapture(i.pointerId),r.classList.add("d"),e.set(i.pointerId,r.dataset.c),t())};let a=i=>{e.delete(i.pointerId);for(let r of n.children)[...e.values()].includes(r.dataset.c)||r.classList.remove("d");t()};n.onpointerup=a,n.onpointercancel=a,n.onlostpointercapture=a,n.oncontextmenu=i=>i.preventDefault(),n.onkeydown=i=>{let r=i.target.closest("button");r&&(i.key=="Enter"||i.key==" ")&&(i.preventDefault(),e.set("k",r.dataset.c),t())},n.onkeyup=()=>{e.delete("k"),t()}}function dn(n,e,t={}){Pa();let a=Ta(`<section id="wn" role="dialog" aria-modal="true" aria-label="${Yt(n)}" tabindex="-1"><header><h2>${Yt(n)}</h2>${t.head||""}<button class="b k" aria-label="${K("kapat")}">${He("kapat")}</button></header><div class="gv"></div></section>`),i=ae(".gv",a);return typeof e=="string"?i.innerHTML=e:i.append(e),ae("#app").append(a),Xh(),ae("header .b.k:last-child",a).onclick=Pa,a.focus({preventScroll:!0}),dn.off=t.off,i}function Pa(){let n=ae("#wn");if(n){n.remove();let e=dn.off;dn.off=null,e&&e(),ot(2)}}var IM=()=>({raf:qr,need:Xr,dprNow:si,dprMove:Bn,dprMax:ii,tw:Jr.size,waits:Vr.length,mode:k.mode,w:Ca.width,h:Ca.height}),ka={get A(){return le},get W(){return Re},get X(){return Ge},get R(){return Pt},get cam(){return it},oX:gt,oA:cn,frame:qh,goal:ca,rn:Ri,setSpin(n){er=n,ot()},get yaw(){return Kt},look(n,e){Kt=n,xa=e,ot()},place:n=>{Jh(n),ot()},ORDER:Yh,K:()=>jn,off:_n,draw:Ol,mv:bt,snap(){oa=Kt,ki=xa}};aM();var cf={};yf(cf,{sunum:()=>xp});var Ja=(n,e)=>`<dt>${n}</dt><dd>${e}</dd>`,mo=n=>`${K("daire")} ${n.id}`,vp=n=>`${dt[n.t].n}, ${Ai(n.f)}, ${K(n.sea?"deniz":"sehir").toLowerCase()}`,sf=n=>n.toLocaleDateString(Ft=="tr"?"tr-TR":"en-GB",{day:"numeric",month:"long",weekday:"long"});Ut.al=n=>{let e=pt(n),t=dt[e.t];if(st(e)=="s"){Xa(W("Bu daire sat\u0131ld\u0131","This apartment is sold"));return}let a={step:0,pes:30,vade:24,ara:10,tes:10,ad:"",tel:"",mail:"",not:"",kvkk:!1,gun:0,saat:"14:00",yer:"ofis"},i=[];for(let u=1;i.length<6;u++){let f=new Date;f.setDate(f.getDate()+u),f.getDay()!=0&&i.push(f)}let r=[K("daire"),W("\xD6deme plan\u0131","Payment plan"),W("Bilgileriniz","Your details"),W("Randevu ve onay","Appointment")],s=dn(W("Rezervasyon iste\u011Fi","Reservation request"),'<div class="dar ak"></div>'),o=ae(".ak",s),c=()=>{let u=ro(Lt(e),a);return`<aside class="oz"><div class="pls" style="margin:0;width:100%">${nr(e.t,e.mir?-1:1,e.side=="S"?1:-1)}</div><h3>${mo(e)}</h3><p class="nt">${vp(e)}</p><dl style="padding:10px 0 0">${Ja(K("fiyat"),Ht(Lt(e)))}${a.step>0?Ja(W("Pe\u015Finat","Down payment"),Ht(u.pesinat))+Ja(W(`${a.vade} ay taksit`,`${a.vade} monthly payments`),Ht(u.aylik)):""}</dl></aside>`},l=()=>{let u=a.step,f="";if(u==0&&(f=`<h3>${W("Se\xE7ti\u011Finiz daire","Your apartment")}</h3><dl style="padding:0">${Ja(K("tip"),t.n)}${Ja(K("katno"),e.f)}${Ja(K("cephe"),K(e.sea?"deniz":"sehir"))}${Ja(K("net"),qa(t.net)+" m\xB2")}${Ja(K("brut"),qa(t.brut)+" m\xB2")}${Ja(K("balkon"),qa(t.bal)+" m\xB2")}${Ja(K("banyo"),t.banyo)}${Ja(W("Kapal\u0131 otopark","Indoor parking"),e.t=="A"?W("1 ara\xE7","1 car"):W("2 ara\xE7","2 cars"))}${Ja(W("Teslim","Handover"),W("Haziran 2028","June 2028"))}${Ja(K("durum"),`<span class="st ${st(e)}"><i class="dot ${st(e)}"></i>${ci(st(e))}</span>`)}</dl><h3>${W("Se\xE7ti\u011Finiz malzemeler","Your finishes")}</h3><p>${W("Zemin","Floor")}: ${K(Wn.zemin.find(b=>b[0]==k.mat.zemin)[1])}, ${K("duvar").toLowerCase()}: ${k.mat.duvar==3?W("a\xE7\u0131k gri","light grey"):K(Wn.duvar[k.mat.duvar][0]).toLowerCase()}, ${K("mutfakR").toLowerCase()}: ${K(Wn.mutfak[k.mat.mutfak][0]).toLowerCase()}</p>${st(e)=="r"?`<p class="nt">${W("Bu daire \u015Fu an ba\u015Fka bir al\u0131c\u0131 i\xE7in ayr\u0131lm\u0131\u015F. \u0130ste\u011Finiz yedek s\u0131raya yaz\u0131l\u0131r.","This apartment is on hold for another buyer. Your request joins the waiting list.")}</p>`:""}`),u==1&&(f=`<h3>${W("B\xFCt\xE7enize g\xF6re ayarlay\u0131n","Adjust to your budget")}</h3><div class="fr">${[["pes",W("Pe\u015Finat","Down payment"),20,80,5,"%"],["vade",W("Vade","Term"),6,48,6,W(" ay"," months")],["ara",W("Ara \xF6demeler toplam\u0131","Interim payments"),0,30,5,"%"],["tes",W("Teslimde \xF6denecek","On handover"),0,30,5,"%"]].map(([b,m,g,h,p,y])=>`<label><span style="display:flex;justify-content:space-between">${m}<b data-o="${b}"></b></span><input type="range" data-k="${b}" data-x="${y}" min="${g}" max="${h}" step="${p}" value="${a[b]}"></label>`).join("")}</div><div class="od2"></div><p class="nt">${W("Hesap \xF6rnektir. Ger\xE7ek plan firman\u0131n kampanyas\u0131na g\xF6re belirlenir.","Sample calculation. The actual plan depends on the developer\u2019s campaign.")}</p>`),u==2&&(f=`<h3>${W("Size nas\u0131l ula\u015Fal\u0131m?","How can we reach you?")}</h3><div class="fr"><label>${W("Ad soyad","Full name")}<input data-i="ad" autocomplete="name" value="${Yt(a.ad)}"></label><label>${W("Telefon","Phone")}<input data-i="tel" type="tel" inputmode="tel" autocomplete="tel" placeholder="05xx xxx xx xx" value="${Yt(a.tel)}"></label><label>${W("E-posta (iste\u011Fe ba\u011Fl\u0131)","E-mail (optional)")}<input data-i="mail" type="email" autocomplete="email" value="${Yt(a.mail)}"></label><label>${W("Notunuz (iste\u011Fe ba\u011Fl\u0131)","Note (optional)")}<input data-i="not" value="${Yt(a.not)}"></label><label class="ck"><input type="checkbox" data-c="kvkk" ${a.kvkk?"checked":""}><span>${W("Ki\u015Fisel verilerimin bu istek i\xE7in i\u015Flenmesine ili\u015Fkin ayd\u0131nlatma metnini okudum.","I have read the privacy notice about processing my data for this request.")}</span></label></div><p class="nt">${W("Bu \xF6rnek s\xFCr\xFCmde bilgileriniz hi\xE7bir yere g\xF6nderilmez, yaln\u0131zca bu cihaz\u0131n taray\u0131c\u0131s\u0131nda tutulur.","In this sample version your details are not sent anywhere; they stay in this browser.")}</p><p class="er" role="alert"></p>`),u==3){let b=ro(Lt(e),a);f=`<h3>${W("G\xF6r\xFC\u015Fme g\xFCn\xFC se\xE7in","Pick a day")}</h3><div class="ch" data-g="gun">${i.map((m,g)=>`<button data-v="${g}" aria-pressed="${a.gun==g}">${sf(m)}</button>`).join("")}</div><div class="ch" data-g="saat" style="margin-top:8px">${["10:00","11:30","14:00","15:30","17:00"].map(m=>`<button data-v="${m}" aria-pressed="${a.saat==m}">${m}</button>`).join("")}</div><div class="ch" data-g="yer" style="margin-top:8px">${[["ofis",W("Sat\u0131\u015F ofisinde","At the sales office")],["video",W("G\xF6r\xFCnt\xFCl\xFC g\xF6r\xFC\u015Fme","Video call")],["tel",W("Telefonla","By phone")]].map(([m,g])=>`<button data-v="${m}" aria-pressed="${a.yer==m}">${g}</button>`).join("")}</div><h3>${W("Bundan sonra ne olur?","What happens next?")}</h3><ol class="ad"><li>${W("Sat\u0131\u015F dan\u0131\u015Fman\u0131 sizi arar, daireyi 48 saat ay\u0131r\u0131r.","A consultant calls you and holds the apartment for 48 hours.")}</li><li>${W("\xD6n bilgilendirme formu en az bir g\xFCn \xF6nceden verilir.","You receive the pre-information form at least one day ahead.")}</li><li>${W("S\xF6zle\u015Fme noterde d\xFCzenlenir veya sat\u0131\u015F tapuya tescil edilir.","The contract is notarised or the sale is registered at the land registry.")}</li><li>${W("S\xF6zle\u015Fmeden sonra 14 g\xFCn cayma hakk\u0131n\u0131z vard\u0131r.","You have a 14-day right of withdrawal after signing.")}</li></ol><p class="nt">${W("Bu ad\u0131mda \xF6deme al\u0131nmaz.","No payment is taken at this step.")}</p>`}if(o.innerHTML=`<ol class="sr">${r.map((b,m)=>`<li class="${m==u?"on":m<u?"ok":""}"><button ${m<u?"":"disabled"} data-s="${m}"><i>${m<u?He("ok",15):m+1}</i><span>${b}</span></button></li>`).join("")}</ol><div class="ik"><div class="go">${f}<div class="dg">${u?`<button class="b l" data-go="-1">${K("geri")}</button>`:""}<button class="b a" data-go="1">${u==3?W("\u0130ste\u011Fi g\xF6nder","Send request"):W("Devam et","Continue")}</button></div></div>${c()}</div>`,u==1){let b=()=>{let m=ro(Lt(e),a);for(let y of o.querySelectorAll("[data-k]"))ae(`[data-o="${y.dataset.k}"]`,o).textContent=y.dataset.x=="%"?Ft=="tr"?"%"+a[y.dataset.k]:a[y.dataset.k]+"%":a[y.dataset.k]+y.dataset.x;let g=Math.max(m.toplam,1),h=[[m.pesinat,W("Pe\u015Finat","Down payment"),"#12303F"],[m.aylik*a.vade,W("Taksitler","Instalments"),"#8C6239"],[m.ara,W("Ara \xF6deme","Interim"),"#B99A74"],[m.teslim,W("Teslimde","On handover"),"#6E8792"]].filter(y=>y[0]>0);ae(".od2",o).innerHTML=`<div class="br">${h.map(y=>`<i style="width:${y[0]/g*100}%;background:${y[2]}"></i>`).join("")}</div><dl style="padding:6px 0">${h.map(y=>`<dt><i class="dot" style="background:${y[2]};margin-right:8px"></i>${y[1]}</dt><dd>${y[1]==W("Taksitler","Instalments")?`${a.vade} x ${Ht(m.aylik)}`:y[1]==W("Ara \xF6deme","Interim")&&m.araAdet>1?`${m.araAdet} x ${Ht(m.ara/m.araAdet)}`:Ht(y[0])}</dd>`).join("")}<dt>${W("Vade fark\u0131","Term difference")}</dt><dd>${Ht(m.fark)}</dd><dt><b>${W("Toplam","Total")}</b></dt><dd><b>${Ht(m.toplam)}</b></dd></dl>`;let p=ae(".oz",o);p&&(p.outerHTML=c())};for(let m of o.querySelectorAll("[data-k]"))m.oninput=()=>{if(a[m.dataset.k]=+m.value,a.pes+a.ara+a.tes>100){a.ara=Math.max(0,Math.min(a.ara,100-a.pes-a.tes)),a.tes=Math.max(0,100-a.pes-a.ara);for(let g of o.querySelectorAll("[data-k]"))g.value=a[g.dataset.k]}b()};b()}s.scrollTop=0};o.addEventListener("input",u=>{let f=u.target.dataset.i;f&&(a[f]=u.target.value),u.target.dataset.c&&(a.kvkk=u.target.checked)}),o.addEventListener("click",u=>{let f=u.target.closest("button");if(!f)return;if(f.dataset.v!==void 0){let m=f.parentNode.dataset.g;a[m]=m=="gun"?+f.dataset.v:f.dataset.v;for(let g of f.parentNode.children)g.setAttribute("aria-pressed",g===f);return}if(f.dataset.s!==void 0){a.step=+f.dataset.s,l();return}if(!f.dataset.go)return;let b=+f.dataset.go;if(b>0&&a.step==2){let m=ae(".er",o),g=a.tel.replace(/\D/g,""),h=a.ad.trim().length<3?W("Ad\u0131n\u0131z\u0131 ve soyad\u0131n\u0131z\u0131 yaz\u0131n.","Enter your full name."):g.length<10?W("Telefon numaran\u0131z\u0131 eksiksiz yaz\u0131n.","Enter a complete phone number."):a.mail&&!/^\S+@\S+\.\S+$/.test(a.mail)?W("E-posta adresini kontrol edin.","Check the e-mail address."):a.kvkk?"":W("Devam etmek i\xE7in ayd\u0131nlatma metnini onaylay\u0131n.","Please confirm the privacy notice.");if(h){m.textContent=h;return}}if(b>0&&a.step==3)return d();a.step+=b,l()});let d=()=>{let u="DT-"+String(Date.now()).slice(-6),f=st(e);ut.s.leads.unshift({no:u,t:Date.now(),u:e.id,ad:a.ad.trim(),tel:a.tel.trim(),mail:a.mail.trim(),not:a.not.trim(),gun:i[a.gun].getTime(),saat:a.saat,yer:a.yer,pes:a.pes,vade:a.vade,ara:a.ara,tes:a.tes,mat:{...k.mat},d:"yeni"}),f=="a"&&Rh(e,"r"),ut.save(),Hn(),Dt(),o.innerHTML=`<div class="bt2">${He("ok",44)}<h3>${W("\u0130ste\u011Finiz al\u0131nd\u0131","Request received")}</h3><p>${W(`${mo(e)} sizin ad\u0131n\u0131za ayr\u0131ld\u0131. \u0130stek numaran\u0131z ${u}.`,`${mo(e)} is on hold for you. Your request number is ${u}.`)}</p><p>${sf(i[a.gun])}, ${a.saat}</p><div class="dg" style="justify-content:center"><button class="b l" data-z="firma">${W("Firma bunu nas\u0131l g\xF6r\xFCyor?","See the developer\u2019s side")}</button><button class="b a" data-z="kapat">${W("Projeye d\xF6n","Back to the project")}</button></div><p class="nt">${W("\xD6rnek s\xFCr\xFCm: istek yaln\u0131zca bu cihazdaki firma paneline d\xFC\u015Fer.","Sample version: the request only appears in the developer panel on this device.")}</p></div>`;for(let b of o.querySelectorAll("[data-z]"))b.onclick=()=>{Pa(),b.dataset.z=="firma"&&Ut.firma("talep")};(k.mode=="bina"||k.mode=="kat")&&oi(e.id,!0)};l()};Ut.kars=()=>{if(!k.cmp.length){dn(K("karsi"),`<div class="dar bos">${He("kars",40)}<h3>${W("Hen\xFCz daire eklemediniz","No apartments yet")}</h3><p>${W("Bir daire kart\u0131nda \u201CKar\u015F\u0131la\u015Ft\u0131r\u201D d\xFC\u011Fmesine bas\u0131n. En fazla \xFC\xE7 daireyi yan yana g\xF6rebilirsiniz.","Press \u201CCompare\u201D on an apartment card. You can compare up to three.")}</p></div>`);return}let n=k.cmp.map(pt),e=(a,i,r)=>{let s=n.map(i),o=-1;if(r&&n.length>1){let c=s.map(l=>l[1]);o=c.indexOf(r=="min"?Math.min(...c):Math.max(...c)),c.every(l=>l==c[0])&&(o=-1)}return`<tr><th scope="row">${a}</th>${s.map((c,l)=>`<td class="${l==o?"iyi":""}">${Array.isArray(c)?c[0]:c}</td>`).join("")}</tr>`},t=dn(K("karsi"),`<div class="dar kay"><table class="kt2"><thead><tr><td></td>${n.map(a=>`<td><div class="pls" style="margin:0;width:100%">${nr(a.t,a.mir?-1:1,a.side=="S"?1:-1)}</div><h3>${mo(a)}</h3></td>`).join("")}</tr></thead><tbody>${e(K("durum"),a=>`<span class="st ${st(a)}"><i class="dot ${st(a)}"></i>${ci(st(a))}</span>`)}${e(K("fiyat"),a=>[Ht(Lt(a)),Lt(a)],"min")}${e(K("m2f"),a=>[Ht(Lt(a)/dt[a.t].brut),Lt(a)/dt[a.t].brut],"min")}${e(K("tip"),a=>dt[a.t].n)}${e(K("katno"),a=>a.f)}${e(K("cephe"),a=>K(a.sea?"deniz":"sehir"))}${e(K("net"),a=>[qa(dt[a.t].net)+" m\xB2",dt[a.t].net],"max")}${e(K("brut"),a=>[qa(dt[a.t].brut)+" m\xB2",dt[a.t].brut],"max")}${e(K("balkon"),a=>[qa(dt[a.t].bal)+" m\xB2",dt[a.t].bal],"max")}${e(K("banyo"),a=>dt[a.t].banyo)}${e(W("24 ay taksit (%30 pe\u015Fin)","24 instalments (30% down)"),a=>{let i=ro(Lt(a),{pes:30,vade:24,ara:0,tes:0});return[Ht(i.aylik),i.aylik]},"min")}<tr><td></td>${n.map(a=>`<td><button class="b a" data-g="${a.id}">${K("gez")}</button> <button class="b l" data-x="${a.id}">${W("\xC7\u0131kar","Remove")}</button></td>`).join("")}</tr></tbody></table></div>`);t.onclick=a=>{let i=a.target.closest("button");i&&(i.dataset.g&&(Pa(),Sn(+i.dataset.g,"daire")),i.dataset.x&&(jl(+i.dataset.x),Pa(),Ut.kars()))}};var gp=(n,e)=>{let t=new Blob(["\uFEFF"+e.map(i=>i.map(r=>`"${String(r??"").replace(/"/g,'""')}"`).join(";")).join(`\r
`)],{type:"text/csv;charset=utf-8"}),a=document.createElement("a");a.href=URL.createObjectURL(t),a.download=n,a.click(),setTimeout(()=>URL.revokeObjectURL(a.href),2e3)};Ut.firma=(n="ozet")=>{let e=dn(K("firma"),'<div class="dar fp"></div>',{off:()=>{Hn(),Dt(),k.u&&k.card&&oi(k.u,!0)}}),t=ae(".fp",e),a={s:"",t:"",q:""},i=[["ozet",W("\xD6zet","Overview")],["daire",W("Daireler ve fiyatlar","Units and prices")],["talep",W("\u0130stekler","Requests")],["ayar",W("Ayarlar","Settings")]],r=()=>{let s=va.filter(f=>st(f)=="a"),o=va.filter(f=>st(f)=="r"),c=va.filter(f=>st(f)=="s"),l=f=>f.reduce((b,m)=>b+Lt(m),0),d=ut.s.leads.filter(f=>f.d=="yeni").length,u="";if(n=="ozet"){let f=va.map(g=>[g,Bb(g)+(ut.s.views[g.id]||0)]).filter(g=>st(g[0])!="s").sort((g,h)=>h[1]-g[1]).slice(0,8),b=f[0][1],m=["A","B","C"].map(g=>{let h=va.filter(p=>p.t==g);return[dt[g].n,h.filter(p=>st(p)=="s").length,h.filter(p=>st(p)=="r").length,h.filter(p=>st(p)=="a").length,h.length]});u=`<div class="oz4">${[[s.length,K("satista"),"a",Ht(l(s))],[o.length,K("rezerve"),"r",Ht(l(o))],[c.length,K("satildi"),"s",Ht(l(c))],[ut.s.leads.length,W("Bu cihazdan gelen istek","Requests from this device"),"",d?W(`${d} yeni`,`${d} new`):W("Yeni istek yok","No new requests")]].map(g=>`<div><span>${g[2]?`<i class="dot ${g[2]}"></i> `:""}${g[1]}</span><b>${g[0]}</b><small>${g[3]}</small></div>`).join("")}</div><h3>${W("Tip baz\u0131nda sat\u0131\u015F","Sales by type")}</h3><div class="yg">${m.map(g=>`<div><b>${g[0]}</b><div class="br" role="img" aria-label="${g[0]}: ${g[1]} ${K("satildi")}, ${g[2]} ${K("rezerve")}, ${g[3]} ${K("satista")}"><i style="width:${g[1]/g[4]*100}%;background:var(--csold)"></i><i style="width:${g[2]/g[4]*100}%;background:var(--cres)"></i><i style="width:${g[3]/g[4]*100}%;background:var(--cok)"></i></div><span>${W(`${g[1]} sat\u0131ld\u0131, ${g[3]} sat\u0131\u015Fta`,`${g[1]} sold, ${g[3]} available`)}</span></div>`).join("")}</div><h3>${W("En \xE7ok gezilen daireler","Most visited apartments")}</h3><div class="yg">${f.map(([g,h])=>`<div><b>${g.id}</b><div class="br"><i style="width:${h/b*100}%;background:var(--br)"></i></div><span>${h} ${W("gezinti","visits")}, ${dt[g.t].n}</span></div>`).join("")}</div><p class="nt">${W("Gezinti say\u0131lar\u0131 \xF6rnek veridir, bu cihazdaki gezintiler \xFCzerine eklenir. Ger\xE7ek kurulumda t\xFCm ziyaret\xE7iler say\u0131l\u0131r.","Visit counts are sample data plus visits on this device. A live setup counts every visitor.")}</p>`}if(n=="daire"){let f=va.filter(b=>(!a.s||st(b)==a.s)&&(!a.t||b.t==a.t)&&(!a.q||String(b.id).startsWith(a.q)));u=`<div class="su"><input inputmode="numeric" placeholder="${W("Daire no","Unit no")}" value="${a.q}" data-q><select data-fs><option value="">${W("T\xFCm durumlar","All statuses")}</option>${["a","r","s"].map(b=>`<option value="${b}" ${a.s==b?"selected":""}>${ci(b)}</option>`).join("")}</select><select data-ft><option value="">${W("T\xFCm tipler","All types")}</option>${["A","B","C"].map(b=>`<option value="${b}" ${a.t==b?"selected":""}>${dt[b].n}</option>`).join("")}</select><button class="b l" data-csv="d">${He("indir")}${W("Excel i\xE7in indir","Export for Excel")}</button></div><p class="nt">${W("Durumu veya fiyat\u0131 de\u011Fi\u015Ftirin, bina \xFCzerindeki renkler hemen g\xFCncellenir.","Change a status or price and the building updates at once.")}</p><div class="kay"><table><thead><tr><th>${K("daire")}</th><th>${K("tip")}</th><th>${K("cephe")}</th><th>${K("durum")}</th><th class="n">${K("fiyat")} (TL)</th></tr></thead><tbody>${f.slice(0,60).map(b=>`<tr><td><b>${b.id}</b></td><td>${dt[b.t].n}</td><td>${K(b.sea?"deniz":"sehir")}</td><td><select data-st="${b.id}" aria-label="${K("durum")} ${b.id}">${["a","r","s"].map(m=>`<option value="${m}" ${st(b)==m?"selected":""}>${ci(m)}</option>`).join("")}</select></td><td class="n"><input data-pr="${b.id}" inputmode="numeric" aria-label="${K("fiyat")} ${b.id}" value="${Lt(b).toLocaleString("tr-TR")}" style="text-align:right"></td></tr>`).join("")}</tbody></table></div>${f.length>60?`<p class="nt">${W(`${f.length} daireden ilk 60 tanesi g\xF6steriliyor. Daire no yazarak daralt\u0131n.`,`Showing 60 of ${f.length}. Type a unit number to narrow down.`)}</p>`:""}`}if(n=="talep"){let f=ut.s.leads;u=f.length?`<div class="su"><button class="b l" data-csv="t">${He("indir")}${W("Excel i\xE7in indir","Export for Excel")}</button></div><div class="tl">${f.map((b,m)=>{let g=pt(b.u);return`<article><header><b>${Yt(b.ad)}</b><span class="nt">${b.no}</span></header><p>${mo(g)}, ${vp(g)}, ${Ht(Lt(g))}</p><p>${W("Randevu","Appointment")}: ${sf(new Date(b.gun))}, ${b.saat}, ${{ofis:W("ofiste","at the office"),video:W("g\xF6r\xFCnt\xFCl\xFC","video call"),tel:W("telefonla","by phone")}[b.yer]}</p><p>${W(`Plan: %${b.pes} pe\u015Fin, ${b.vade} ay`,`Plan: ${b.pes}% down, ${b.vade} months`)}. ${K("zemin")}: ${K(Wn.zemin.find(h=>h[0]==b.mat.zemin)[1])}</p>${b.not?`<p>${Yt(b.not)}</p>`:""}<div class="dg"><a class="b l" href="tel:${Yt(b.tel.replace(/[^\d+]/g,""))}">${He("tel")}${Yt(b.tel)}</a><select data-ld="${m}" aria-label="${K("durum")}">${[["yeni",W("Yeni","New")],["arandi",W("Arand\u0131","Called")],["gorusme",W("G\xF6r\xFC\u015F\xFCld\xFC","Met")],["sozlesme",W("S\xF6zle\u015Fme","Contract")],["iptal",W("\u0130ptal","Cancelled")]].map(([h,p])=>`<option value="${h}" ${b.d==h?"selected":""}>${p}</option>`).join("")}</select></div></article>`}).join("")}</div>`:`<div class="bos">${He("mesaj",40)}<h3>${W("Hen\xFCz istek yok","No requests yet")}</h3><p>${W("Bir daire se\xE7ip rezervasyon iste\u011Fi g\xF6nderin, istek buraya d\xFC\u015Fer.","Pick an apartment and send a request; it appears here.")}</p></div>`}if(n=="ayar"){let f=ut.s.cfg;u=`<div class="fr" style="max-width:520px"><label>${W("1 USD ka\xE7 TL","TL per USD")}<input data-cf="usd" inputmode="decimal" value="${f.usd}"></label><label>${W("1 EUR ka\xE7 TL","TL per EUR")}<input data-cf="eur" inputmode="decimal" value="${f.eur||""}"></label><label>${W("Ayl\u0131k vade fark\u0131 (%)","Monthly term difference (%)")}<input data-cf="fark" inputmode="decimal" value="${f.fark}"></label><button class="b l" data-senin>${He("ayar")}${K("senin")}</button><button class="b l" data-sifir>${He("don")}${W("\xD6rnek verileri ilk haline d\xF6nd\xFCr","Reset sample data")}</button></div><p class="nt" style="margin-top:14px">${W("Kurlar \xF6rnektir, sunumdan \xF6nce g\xFCnceline \xE7ekin.","Exchange rates are samples; update them before a presentation.")}</p>`}t.innerHTML=`<div class="ch tb">${i.map(([f,b])=>`<button data-tb="${f}" aria-pressed="${n==f}">${b}${f=="talep"&&d?` (${d})`:""}</button>`).join("")}</div>${u}`};t.onclick=s=>{let o=s.target.closest("button");o&&(o.dataset.tb&&(n=o.dataset.tb,r(),e.scrollTop=0),o.dataset.csv=="d"&&gp("daireler.csv",[["Daire","Kat","Tip","Cephe","Net m2","Brut m2","Durum","Fiyat TL"],...va.map(c=>[c.id,c.f,dt[c.t].n,c.sea?"Deniz":"\u015Eehir",String(dt[c.t].net).replace(".",","),dt[c.t].brut,{a:"Sat\u0131\u015Fta",r:"Rezerve",s:"Sat\u0131ld\u0131"}[st(c)],Lt(c)])]),o.dataset.csv=="t"&&gp("istekler.csv",[["No","Tarih","Ad","Telefon","E-posta","Daire","Randevu","Saat","Pe\u015Finat %","Vade","Not","Durum"],...ut.s.leads.map(c=>[c.no,new Date(c.t).toLocaleString("tr-TR"),c.ad,c.tel,c.mail,c.u,new Date(c.gun).toLocaleDateString("tr-TR"),c.saat,c.pes,c.vade,c.not,c.d])]),"senin"in o.dataset&&(Pa(),Ut.senin()),"sifir"in o.dataset&&(ut.reset(),es(),ka.X.sign(ut.s.cfg.proje),r(),Xa(W("\xD6rnek veriler ilk haline d\xF6nd\xFC","Sample data reset"))))},t.onchange=s=>{let o=s.target.dataset;if(o.st&&(Rh(pt(o.st),s.target.value),Xa(W(`Daire ${o.st}: ${ci(s.target.value)}`,`Unit ${o.st}: ${ci(s.target.value)}`)),Hn(),Dt()),o.pr){let c=+s.target.value.replace(/\D/g,"");c>1e5?(Ob(pt(o.pr),c),s.target.value=c.toLocaleString("tr-TR"),Xa(W(`Daire ${o.pr} fiyat\u0131 g\xFCncellendi`,`Unit ${o.pr} price updated`))):s.target.value=Lt(pt(o.pr)).toLocaleString("tr-TR")}if(o.ld!==void 0&&(ut.s.leads[+o.ld].d=s.target.value,ut.save()),o.cf){let c=parseFloat(s.target.value.replace(",","."));ut.s.cfg[o.cf]=c>0||o.cf=="fark"&&c>=0?c:o.cf=="eur"?null:ut.s.cfg[o.cf],ut.save()}"fs"in o&&(a.s=s.target.value,r()),"ft"in o&&(a.t=s.target.value,r())},t.oninput=s=>{"q"in s.target.dataset&&(a.q=s.target.value.replace(/\D/g,""),clearTimeout(t.t),t.t=setTimeout(()=>{r();let o=ae("[data-q]",t);o.focus(),o.setSelectionRange(9,9)},260))},r()};Ut.senin=()=>{let n=ut.s.cfg,e=dn(K("senin"),`<div class="dar" style="max-width:640px"><p style="font-size:17px;margin-bottom:18px">${W("Firma ve proje ad\u0131n\u0131 yaz\u0131n. \xDCst \xE7ubuk, kulenin \xE7at\u0131s\u0131ndaki yaz\u0131 ve mimari proje bu adla g\xF6r\xFCn\xFCr.","Enter the company and project name. The header, the rooftop sign and the drawings will carry it.")}</p><div class="fr"><label>${W("Firma ad\u0131","Company name")}<input data-a="firma" maxlength="60" value="${Yt(n.firma)}" placeholder="${W("\xD6rnek: Y\u0131ld\u0131z Yap\u0131","e.g. Star Construction")}"></label><label>${W("Proje ad\u0131","Project name")}<input data-a="proje" maxlength="24" value="${Yt(n.proje)}"></label><div class="dg"><button class="b a" data-z="ok">${W("Projeye uygula","Apply to the project")}</button><button class="b l" data-z="link">${He("paylas")}${W("Bu firmaya \xF6zel ba\u011Flant\u0131","Link for this company")}</button></div></div><h3>${W("Sizin projenizde neler de\u011Fi\u015Fir?","What changes in your own build?")}</h3><ul class="ad" style="list-style:disc"><li>${W("Bina, daire planlar\u0131 ve e\u015Fyalar sizin DWG veya 3B dosyan\u0131zdan \xFCretilir.","The building, plans and interiors come from your DWG or 3D files.")}</li><li>${W("Fiyatlar, sat\u0131\u015F durumlar\u0131 ve istekler kendi panelinizde canl\u0131 tutulur.","Prices, availability and requests stay live in your own panel.")}</li><li>${W("Manzara, projenin ger\xE7ek konumundan ve her kat\u0131n y\xFCksekli\u011Finden \xE7ekilir.","Views are captured at the real location and height of each floor.")}</li><li>${W("\u0130\xE7 mek\xE2n g\xF6rselleri st\xFCdyo kalitesinde, istedi\u011Finiz mobilya ve malzemeyle haz\u0131rlan\u0131r.","Interiors are produced at studio quality with your furniture and finishes.")}</li></ul><h3>${W("Kendi projeniz i\xE7in","For your own project")}</h3><p>${W("Kat planlar\u0131n\u0131z\u0131 g\xF6nderin, ayn\u0131 deneyimi projenizle kural\u0131m.","Send your floor plans and we will build the same experience with your project.")}</p><div class="dg" style="margin-top:14px"><a class="b a" target="_blank" rel="noopener" href="https://wa.me/905333163270?text=${encodeURIComponent(W("Merhaba, interaktif proje tan\u0131t\u0131m sistemi i\xE7in bilgi almak istiyorum.","Hello, I would like information about the interactive project showcase."))}">${He("mesaj")}${W("WhatsApp\u2019tan yaz\u0131n","Message on WhatsApp")}</a><a class="b l" href="tel:+905333163270">${He("tel")}0533 316 32 70</a></div><p class="nt" style="margin-top:12px">DEEP REKLAM, deep-reklam.com</p></div>`),t=()=>{for(let a of e.querySelectorAll("[data-a]"))n[a.dataset.a]=a.value.trim()||(a.dataset.a=="proje"?"DEEP TOWER":"");ut.save(),es(),ka.X.sign(n.proje),ot(3)};e.onclick=a=>{let i=a.target.closest("[data-z]");i&&(t(),i.dataset.z=="ok"?(Pa(),k.mode!="bina"&&Ci(),Xa(W(`${n.proje} haz\u0131r`,`${n.proje} is ready`))):Gl(null))}};Ut.mimari=async()=>{let n=[];try{n=await fetch("./p/pafta.json?v=mxz6ovqt").then(f=>f.json())}catch{}let e=await fetch("./d/sinir.json?v=mxz6ovqt").then(f=>f.json()).catch(()=>null),t=0,a="A",i=1,r=dn(K("mimari"),'<div class="mpr"><nav class="ls"></nav><div class="sh"></div></div>',{head:n.length?`<a class="b l k2" href="./p/${n.pdf||"mimari-proje.pdf"}" download>${He("indir")}PDF</a><a class="b l k2" href="./p/mimari-proje.dxf" download>${He("indir")}DXF</a>`:""});r.classList.add("tam");let s=ae(".ls",r),o=ae(".sh",r),c=[["c",W("Plandan 3 boyuta","From plan to 3D")],...n.map((f,b)=>[b,Ft=="tr"?f.tr:f.en])],l=f=>{let b=s.scrollLeft;s.innerHTML=c.map(([g,h])=>`<button data-i="${g}" aria-pressed="${g===f}">${h}</button>`).join(""),s.scrollLeft=b;let m=ae('[aria-pressed="true"]',s);m&&s.scrollWidth>s.clientWidth&&s.scrollTo({left:m.offsetLeft-60,behavior:"smooth"})},d=()=>{l("c");let f=e[a],b=(f[2]-f[0])/(f[3]-f[1]);o.innerHTML=`<div class="cm"><div class="ch">${["A","B","C"].map(h=>`<button data-t="${h}" aria-pressed="${a==h}">${dt[h].n}</button>`).join("")}</div><div class="cb" style="aspect-ratio:${b};--ar:${b}"><div class="alt">${nr(a,1,1)}</div><div class="ust" style="background-image:url(./d/ust_${a}_gun.webp?v=mxz6ovqt)"></div><i class="kl"></i><input type="range" min="0" max="100" value="50" step=".1" aria-label="${W("Plan ve 3 boyut aras\u0131nda kayd\u0131r\u0131n","Slide between plan and 3D")}"></div><p class="nt">${W("\xC7ubu\u011Fu kayd\u0131r\u0131n: solda \xE7izim, sa\u011Fda ayn\u0131 plan\u0131n 3 boyutlu hali.","Drag the bar: drawing on the left, the same plan in 3D on the right.")}</p></div>`;let m=ae("input",o),g=ae(".cb",o);m.oninput=()=>g.style.setProperty("--x",m.value+"%"),m.oninput()},u=f=>{l(f),i=1;let b=n[f],m=ut.s.cfg,g=m.firma||m.proje!="DEEP TOWER";o.innerHTML=`<div class="pf"><div class="pz"><div class="pi"><img src="./p/${b.f}?v=mxz6ovqt" alt="${Yt(Ft=="tr"?b.tr:b.en)}" draggable="false">${g?`<div class="ob"><b>${Yt(m.proje)}</b><span>${Yt(m.firma||W("30 katl\u0131 konut kulesi","30-storey residence"))}</span></div>${f==0?`<div class="ok2"><b>${Yt(m.proje)}</b></div>`:""}`:""}</div></div><div class="zb"><button class="b s k" data-z="1.5" aria-label="${W("Yakla\u015F","Zoom in")}">${He("arti")}</button><button class="b s" data-z="0">${W("S\u0131\u011Fd\u0131r","Fit")}</button></div></div>`;let h=ae(".pz",o),p=ae(".pi",o),y=x=>{let _=(h.scrollLeft+h.clientWidth/2)/h.scrollWidth,M=(h.scrollTop+h.clientHeight/2)/h.scrollHeight;i=x?Math.min(5,i*x):1,p.style.width=i==1?`min(100%,${(h.clientHeight*420/297).toFixed(0)}px)`:i*100+"%",h.scrollLeft=_*h.scrollWidth-h.clientWidth/2,h.scrollTop=M*h.scrollHeight-h.clientHeight/2};y(0),ae(".zb",o).onclick=x=>{let _=x.target.closest("[data-z]");_&&y(+_.dataset.z)},p.ondblclick=()=>y(i>1?0:2.5);let S=null;h.onpointerdown=x=>{x.pointerType=="mouse"&&(S=[x.clientX+h.scrollLeft,x.clientY+h.scrollTop],h.setPointerCapture(x.pointerId))},h.onpointermove=x=>{S&&(h.scrollLeft=S[0]-x.clientX,h.scrollTop=S[1]-x.clientY)},h.onpointerup=()=>S=null};r.onclick=f=>{let b=f.target.closest("button");b&&(b.dataset.i!==void 0&&(b.dataset.i=="c"?d():u(+b.dataset.i)),b.dataset.t&&(a=b.dataset.t,d()))},d()};Ut.galeri=async()=>{let n=[];try{n=await fetch("./v/galeri.json?v=mxz6ovqt").then(t=>t.json())}catch{}let e=dn(K("galeri"),n.length?`<div class="dar"><div class="gl">${n.map(t=>t.v?`<figure class="${t.w||""}"><video src="./v/${t.v}" poster="./v/${t.p}" controls playsinline preload="none"></video><figcaption>${Ft=="tr"?t.tr:t.en}</figcaption></figure>`:`<figure class="${t.w||""}"><img src="./v/${t.i}" loading="lazy" alt="${Yt(Ft=="tr"?t.tr:t.en)}"><figcaption>${Ft=="tr"?t.tr:t.en}</figcaption></figure>`).join("")}</div></div>`:`<div class="dar bos">${He("foto",40)}<h3>${W("G\xF6rseller haz\u0131rlan\u0131yor","Images are being prepared")}</h3></div>`);e.addEventListener("play",t=>{for(let a of e.querySelectorAll("video"))a!==t.target&&a.pause()},!0)};var of=0,Hl=()=>{of++,k.show=!1,delete document.body.dataset.s;let n=ae("#sn");n&&n.remove(),Na()};Ut.sunum=async()=>{if(k.show){Hl();return}await xp()};async function xp(n={}){k.show&&Hl();let e=++of,t=n.video?.58:1;k.show=!0,document.body.dataset.s=1,Pa();let a=Ta(`<div id="sn" class="p"><p></p><button class="b l" aria-label="${K("sunumDur")}">${He("dur")}<span>${K("sunumDur")}</span></button></div>`);n.sessiz||ae("#app").append(a),ae("button",a).onclick=Hl,n.video&&(a.classList.add("vd"),ae("button",a).hidden=!0);let i=d=>{ae("p",a).textContent=d},r=()=>e==of,s=d=>ri(d*t),o=va.filter(d=>d.t=="C"&&!"sr".includes(st(d))).sort((d,u)=>Math.abs(d.f-18)-Math.abs(u.f-18)||d.id-u.id)[0]||pt(1805),c=async(d,u)=>{for(Qr(d,u);r()&&ka.W.way;)await ri(.1)},l=[async()=>{await Ci(),Xn(!1),ka.setSpin(!1),i(W("30 katl\u0131, 300 daireli proje tek ekranda.","A 30-storey, 300-apartment project on one screen.")),ka.oX.k=.55,ka.oX.set({...ka.goal(),az:.55,el:.13}),await s(5.5)},async()=>{i(W("G\xFCn\xFCn her saati: g\xFCn bat\u0131m\u0131 ve gece \u0131\u015F\u0131klar\u0131.","Every hour of the day: sunset and night lights.")),ka.oX.set({az:-.5,el:.1}),ts(21.4,.9),await s(7)},async()=>{ts(15.2,1.1),i(W("Sat\u0131\u015Fta olan daireler bina \xFCzerinde renkle g\xF6r\xFCn\xFCr.","Available apartments light up on the building.")),ka.oX.k=1.5,await s(2),Xn(!0),await s(4),Xn(!1),await s(.6)},async()=>{i(W("Kat a\xE7\u0131l\u0131r, on daire e\u015Fyal\u0131 plan\u0131yla g\xF6r\xFCn\xFCr.","The floor opens to ten furnished apartments.")),await Gn(o.f),await s(4)},async()=>{i(W("Daire se\xE7ilir: fiyat, alan, cephe ve durum haz\u0131r.","Pick one: price, area, facing and status are ready.")),oi(o.id),await s(4)},async()=>{i(W("Tek dokunu\u015Fla dairenin i\xE7i \xFCstten g\xF6r\xFCn\xFCr.","One tap shows the interior from above.")),await Sn(o.id,"maket"),ka.oA.k=1.1,ka.oA.set({az:ka.oA.g.az+.7}),await s(4.5),ka.oA.k=5},async()=>{i(W("Sonra i\xE7eride y\xFCr\xFCn\xFCr. Hangi odada oldu\u011Funuz hep yazar.","Then walk inside. The room name is always on screen.")),await Sn(o.id,"daire","antre"),await s(1);for(let d of n.video?["salon","mutfak"]:["salon","mutfak","yatak"]){if(await c(d,n.video?1.75:1.45),!r())return;await s(2)}},async()=>{i(W("Ayn\u0131 oda gece nas\u0131l g\xF6r\xFCn\xFCr?","How does the same room look at night?")),await c("salon",1.7),r()&&(ts(21.4,.9),await s(6),ts(16.5,1.6),await s(1.5))},async()=>{st(o)!="s"&&(i(W("Be\u011Fenen m\xFC\u015Fteri ayn\u0131 ekrandan rezervasyon ister.","A buyer who likes it requests a reservation on the same screen.")),Ut.al(o.id),await s(5),Pa())},async()=>{i(W("Sat\u0131\u015F ekibi fiyat\u0131, durumu ve talepleri tek panelden y\xF6netir.","The sales team manages prices, status and requests in one panel.")),Ut.firma(),await s(4.5),Pa()},async()=>{i(W("Elinizdeki mimari \xE7izim b\xF6yle 3 boyuta d\xF6n\xFC\u015F\xFCr.","This is how your architectural drawing turns into 3D.")),await Ut.mimari();let d=ae('.cm [data-t="C"]');d&&d.click();let u=ae(".cb input");if(u){let f=(b,m,g)=>tr(g*t,h=>{u.value=b+(m-b)*h,u.oninput()});f(50,97,.01),await s(1.4),await f(97,3,4),await s(1.6)}Pa()},async()=>{await Ci(),i(W("Bu sistem sizin projenizle kurulur.","This system is built with your own project.")),await s(5)}];for(let d of l){if(!r())return;await d()}r()&&Hl()}window.__D={...rf,U:pt,K:cf};
