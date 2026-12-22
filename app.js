(()=>{var Gu=0,pc=1,Hu=2;var na=1,Wu=2,mr=3,ls=0,yn=1,It=2,Si=0,gr=1,mc=2,gc=3,vc=4,oi=5;var Ds=100,Xu=101,qu=102,Yu=103,Zu=104,$u=200,Hn=201,Ku=202,Ju=203,xc=204,cs=205,Qu=206,ju=207,eh=208,th=209,nh=210,ih=211,sh=212,rh=213,ah=214,no=0,ir=1,io=2,sr=3,so=4,ro=5,ao=6,oo=7,_c=0,oh=1,lh=2,bi=0,yc=1,Mc=2,Sc=3,bc=4,wc=5,Tc=6,Ac=7;var Ec=300,qi=301,us=302,ia=303,sa=304,Kn=1e3,mi=1001,lo=1002,Gt=1003,Bo=1004;var Rc=1005;var Kt=1006,ch=1007;var wn=1008;var In=1009,Cc=1010,Pc=1011,vr=1012,zo=1013,Wn=1014,Dn=1015,Tn=1016,ko=1017,Vo=1018,Us=1020,Ic=35902,Lc=35899,Nc=1021,Dc=1022,un=1023,vi=1026,wi=1027,Uc=1028,Go=1029,hs=1030,Ho=1031;var Wo=1033,ra=33776,aa=33777,oa=33778,la=33779,Xo=35840,qo=35841,Yo=35842,Zo=35843,$o=36196,Ko=37492,Jo=37496,Qo=37488,jo=37489,ca=37490,el=37491,tl=37808,nl=37809,il=37810,sl=37811,rl=37812,al=37813,ol=37814,ll=37815,cl=37816,ul=37817,hl=37818,dl=37819,fl=37820,pl=37821,ml=36492,gl=36494,vl=36495,xl=36283,_l=36284,ua=36285,yl=36286;var Ur=2300,co=2301,eo=2302,rc=2303,ac=2400,oc=2401,lc=2402;var uh=3200;var Fc=0,hh=1,Yi="",kn="srgb",ws="srgb-linear",Fr="linear",Bt="srgb";var to=7680;var dh=519,fh=512,ph=513,mh=514,Oc=515,gh=516,vh=517,Bc=518,zc=519,xh=35044;var ds="300 es",$n=2e3,Or=2001;function Id(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Ld={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ld.Float16Array=Float16Array);function Nd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _h(){let i=Br("canvas");return i.style.display="block",i}var du={},rr=null;function kc(...i){let e="THREE."+i.shift();rr?rr("log",e,...i):console.log(e,...i)}function yh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ft(...i){i=yh(i);let e="THREE."+i.shift();if(rr)rr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function dt(...i){i=yh(i);let e="THREE."+i.shift();if(rr)rr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function gi(...i){let e=i.join(" ");e in du||(du[e]=!0,ft(...i))}function Mh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Sh={[no]:no,[io]:ao,[so]:so,[sr]:ro,[ir]:ir,[ao]:io,[oo]:oo,[ro]:sr},xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Nl=Math.PI/180,uo=180/Math.PI;function xr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function wt(i,e,t){return Math.max(e,Math.min(t,i))}function Dd(i,e){return(i%e+e)%e}function Dl(i,e,t){return(1-t)*i+t*e}function Ml(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Vc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ud(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Vc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Fd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Vc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Yc=class Yc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Yc.prototype.isVector2=!0;var ge=Yc,ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let o=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],f=r[a+0],m=r[a+1],p=r[a+2],_=r[a+3];if(d!==_||o!==f||c!==m||u!==p){let g=o*f+c*m+u*p+d*_;g<0&&(f=-f,m=-m,p=-p,_=-_,g=-g);let v=1-l;if(g<.9995){let y=Math.acos(g),T=Math.sin(y);v=Math.sin(v*y)/T,l=Math.sin(l*y)/T,o=o*v+f*l,c=c*v+m*l,u=u*v+p*l,d=d*v+_*l}else{o=o*v+f*l,c=c*v+m*l,u=u*v+p*l,d=d*v+_*l;let y=1/Math.sqrt(o*o+c*c+u*u+d*d);o*=y,c*=y,u*=y,d*=y}}e[t]=o,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],u=n[s+3],d=r[a],f=r[a+1],m=r[a+2],p=r[a+3];return e[t]=l*p+u*d+o*m-c*f,e[t+1]=o*p+u*f+c*d-l*m,e[t+2]=c*p+u*m+l*f-o*d,e[t+3]=u*p-l*d-o*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(n/2),u=l(s/2),d=l(r/2),f=o(n/2),m=o(s/2),p=o(r/2);switch(a){case"XYZ":this._x=f*u*d+c*m*p,this._y=c*m*d-f*u*p,this._z=c*u*p+f*m*d,this._w=c*u*d-f*m*p;break;case"YXZ":this._x=f*u*d+c*m*p,this._y=c*m*d-f*u*p,this._z=c*u*p-f*m*d,this._w=c*u*d+f*m*p;break;case"ZXY":this._x=f*u*d-c*m*p,this._y=c*m*d+f*u*p,this._z=c*u*p+f*m*d,this._w=c*u*d-f*m*p;break;case"ZYX":this._x=f*u*d-c*m*p,this._y=c*m*d+f*u*p,this._z=c*u*p-f*m*d,this._w=c*u*d+f*m*p;break;case"YZX":this._x=f*u*d+c*m*p,this._y=c*m*d+f*u*p,this._z=c*u*p-f*m*d,this._w=c*u*d-f*m*p;break;case"XZY":this._x=f*u*d-c*m*p,this._y=c*m*d-f*u*p,this._z=c*u*p+f*m*d,this._w=c*u*d+f*m*p;break;default:ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],o=t[9],c=t[2],u=t[6],d=t[10],f=n+l+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-o)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>l&&n>d){let m=2*Math.sqrt(1+n-l-d);this._w=(u-o)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(l>d){let m=2*Math.sqrt(1+l-n-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(o+u)/m}else{let m=2*Math.sqrt(1+d-n-l);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(o+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,o=t._y,c=t._z,u=t._w;return this._x=n*u+a*l+s*c-r*o,this._y=s*u+a*o+r*l-n*c,this._z=r*u+a*c+n*o-s*l,this._w=a*u-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);o=Math.sin(o*c)/u,t=Math.sin(t*c)/u,this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Zc=class Zc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*s-l*n),u=2*(l*t-r*s),d=2*(r*n-a*t);return this.x=t+o*c+a*d-l*u,this.y=n+o*u+l*c-r*d,this.z=s+o*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ul.copy(this).projectOnVector(e),this.sub(Ul)}reflect(e){return this.sub(Ul.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zc.prototype.isVector3=!0;var N=Zc,Ul=new N,fu=new ln,$c=class $c{constructor(e,t,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c)}set(e,t,n,s,r,a,l,o,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=l,u[3]=t,u[4]=r,u[5]=o,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],u=n[4],d=n[7],f=n[2],m=n[5],p=n[8],_=s[0],g=s[3],v=s[6],y=s[1],T=s[4],S=s[7],R=s[2],A=s[5],x=s[8];return r[0]=a*_+l*y+o*R,r[3]=a*g+l*T+o*A,r[6]=a*v+l*S+o*x,r[1]=c*_+u*y+d*R,r[4]=c*g+u*T+d*A,r[7]=c*v+u*S+d*x,r[2]=f*_+m*y+p*R,r[5]=f*g+m*T+p*A,r[8]=f*v+m*S+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8];return t*a*u-t*l*c-n*r*u+n*l*o+s*r*c-s*a*o}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8],d=u*a-l*c,f=l*o-u*r,m=c*r-a*o,p=t*d+n*f+s*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=d*_,e[1]=(s*c-u*n)*_,e[2]=(l*n-s*a)*_,e[3]=f*_,e[4]=(u*t-s*o)*_,e[5]=(s*r-l*t)*_,e[6]=m*_,e[7]=(n*o-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+e,-s*c,s*o,-s*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fl.makeScale(e,t)),this}rotate(e){return gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fl.makeRotation(-e)),this}translate(e,t){return gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};$c.prototype.isMatrix3=!0;var mt=$c,Fl=new mt,pu=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mu=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Od(){let i={enabled:!0,workingColorSpace:ws,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Bt&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Bt&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?Fr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ws]:{primaries:e,whitePoint:n,transfer:Fr,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:e,whitePoint:n,transfer:Bt,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}}),i}var Et=Od();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hs,ho=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hs===void 0&&(Hs=Br("canvas")),Hs.width=e.width,Hs.height=e.height;let s=Hs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Hs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Br("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gi(t[n]/255)*255):t[n]=Gi(t[n]);return{data:t,width:e.width,height:e.height}}else return ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bd=0,ar=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=xr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Ol(s[a].image)):r.push(Ol(s[a]))}else r=Ol(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ol(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ho.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ft("Texture: Unable to serialize Texture."),{})}var zd=0,Bl=new N,_n=class i extends xi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=mi,s=mi,r=Kt,a=wn,l=un,o=In,c=i.DEFAULT_ANISOTROPY,u=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=xr(),this.name="",this.source=new ar(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bl).x}get height(){return this.source.getSize(Bl).y}get depth(){return this.source.getSize(Bl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ft(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ft(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ec)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kn:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case lo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kn:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case lo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Ec;_n.DEFAULT_ANISOTROPY=1;var Kc=class Kc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=wt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,o=e.elements,c=o[0],u=o[4],d=o[8],f=o[1],m=o[5],p=o[9],_=o[2],g=o[6],v=o[10];if(Math.abs(u-f)<.01&&Math.abs(d-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+m+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,S=(m+1)/2,R=(v+1)/2,A=(u+f)/4,x=(d+_)/4,E=(p+g)/4;return T>S&&T>R?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=A/n,r=x/n):S>R?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=A/s,r=E/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=x/r,s=E/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-p)*(g-p)+(d-_)*(d-_)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(d-_)/y,this.z=(f-u)/y,this.w=Math.acos((c+m+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this.w=wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this.w=wt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Kc.prototype.isVector4=!0;var pt=Kc,fo=class extends xi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ar(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends fo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ts=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var or=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Oo=class Oo{constructor(e,t,n,s,r,a,l,o,c,u,d,f,m,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c,u,d,f,m,p,_,g)}set(e,t,n,s,r,a,l,o,c,u,d,f,m,p,_,g){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=s,v[1]=r,v[5]=a,v[9]=l,v[13]=o,v[2]=c,v[6]=u,v[10]=d,v[14]=f,v[3]=m,v[7]=p,v[11]=_,v[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oo().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ws.setFromMatrixColumn(e,0).length(),r=1/Ws.setFromMatrixColumn(e,1).length(),a=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*u,m=a*d,p=l*u,_=l*d;t[0]=o*u,t[4]=-o*d,t[8]=c,t[1]=m+p*c,t[5]=f-_*c,t[9]=-l*o,t[2]=_-f*c,t[6]=p+m*c,t[10]=a*o}else if(e.order==="YXZ"){let f=o*u,m=o*d,p=c*u,_=c*d;t[0]=f+_*l,t[4]=p*l-m,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-l,t[2]=m*l-p,t[6]=_+f*l,t[10]=a*o}else if(e.order==="ZXY"){let f=o*u,m=o*d,p=c*u,_=c*d;t[0]=f-_*l,t[4]=-a*d,t[8]=p+m*l,t[1]=m+p*l,t[5]=a*u,t[9]=_-f*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let f=a*u,m=a*d,p=l*u,_=l*d;t[0]=o*u,t[4]=p*c-m,t[8]=f*c+_,t[1]=o*d,t[5]=_*c+f,t[9]=m*c-p,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let f=a*o,m=a*c,p=l*o,_=l*c;t[0]=o*u,t[4]=_-f*d,t[8]=p*d+m,t[1]=d,t[5]=a*u,t[9]=-l*u,t[2]=-c*u,t[6]=m*d+p,t[10]=f-_*d}else if(e.order==="XZY"){let f=a*o,m=a*c,p=l*o,_=l*c;t[0]=o*u,t[4]=-d,t[8]=c*u,t[1]=f*d+_,t[5]=a*u,t[9]=m*d-p,t[2]=p*d-m,t[6]=l*u,t[10]=_*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kd,e,Vd)}lookAt(e,t,n){let s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Qi.crossVectors(n,Bn),Qi.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Qi.crossVectors(n,Bn)),Qi.normalize(),Ea.crossVectors(Bn,Qi),s[0]=Qi.x,s[4]=Ea.x,s[8]=Bn.x,s[1]=Qi.y,s[5]=Ea.y,s[9]=Bn.y,s[2]=Qi.z,s[6]=Ea.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],u=n[1],d=n[5],f=n[9],m=n[13],p=n[2],_=n[6],g=n[10],v=n[14],y=n[3],T=n[7],S=n[11],R=n[15],A=s[0],x=s[4],E=s[8],C=s[12],P=s[1],D=s[5],k=s[9],U=s[13],V=s[2],H=s[6],Y=s[10],B=s[14],se=s[3],G=s[7],ee=s[11],oe=s[15];return r[0]=a*A+l*P+o*V+c*se,r[4]=a*x+l*D+o*H+c*G,r[8]=a*E+l*k+o*Y+c*ee,r[12]=a*C+l*U+o*B+c*oe,r[1]=u*A+d*P+f*V+m*se,r[5]=u*x+d*D+f*H+m*G,r[9]=u*E+d*k+f*Y+m*ee,r[13]=u*C+d*U+f*B+m*oe,r[2]=p*A+_*P+g*V+v*se,r[6]=p*x+_*D+g*H+v*G,r[10]=p*E+_*k+g*Y+v*ee,r[14]=p*C+_*U+g*B+v*oe,r[3]=y*A+T*P+S*V+R*se,r[7]=y*x+T*D+S*H+R*G,r[11]=y*E+T*k+S*Y+R*ee,r[15]=y*C+T*U+S*B+R*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],u=e[2],d=e[6],f=e[10],m=e[14],p=e[3],_=e[7],g=e[11],v=e[15],y=o*m-c*f,T=l*m-c*d,S=l*f-o*d,R=a*m-c*u,A=a*f-o*u,x=a*d-l*u;return t*(_*y-g*T+v*S)-n*(p*y-g*R+v*A)+s*(p*T-_*R+v*x)-r*(p*S-_*A+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],o=e[2],c=e[6],u=e[10];return t*(a*u-l*c)-n*(r*u-l*o)+s*(r*c-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8],d=e[9],f=e[10],m=e[11],p=e[12],_=e[13],g=e[14],v=e[15],y=t*l-n*a,T=t*o-s*a,S=t*c-r*a,R=n*o-s*l,A=n*c-r*l,x=s*c-r*o,E=u*_-d*p,C=u*g-f*p,P=u*v-m*p,D=d*g-f*_,k=d*v-m*_,U=f*v-m*g,V=y*U-T*k+S*D+R*P-A*C+x*E;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/V;return e[0]=(l*U-o*k+c*D)*H,e[1]=(s*k-n*U-r*D)*H,e[2]=(_*x-g*A+v*R)*H,e[3]=(f*A-d*x-m*R)*H,e[4]=(o*P-a*U-c*C)*H,e[5]=(t*U-s*P+r*C)*H,e[6]=(g*S-p*x-v*T)*H,e[7]=(u*x-f*S+m*T)*H,e[8]=(a*k-l*P+c*E)*H,e[9]=(n*P-t*k-r*E)*H,e[10]=(p*A-_*S+v*y)*H,e[11]=(d*S-u*A-m*y)*H,e[12]=(l*C-a*D-o*E)*H,e[13]=(t*D-n*C+s*E)*H,e[14]=(_*T-p*R-g*y)*H,e[15]=(u*R-d*T+f*y)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,o=e.z,c=r*a,u=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,u*l+n,u*o-s*a,0,c*o-s*l,u*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,c=r+r,u=a+a,d=l+l,f=r*c,m=r*u,p=r*d,_=a*u,g=a*d,v=l*d,y=o*c,T=o*u,S=o*d,R=n.x,A=n.y,x=n.z;return s[0]=(1-(_+v))*R,s[1]=(m+S)*R,s[2]=(p-T)*R,s[3]=0,s[4]=(m-S)*A,s[5]=(1-(f+v))*A,s[6]=(g+y)*A,s[7]=0,s[8]=(p+T)*x,s[9]=(g-y)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ws.set(s[0],s[1],s[2]).length(),l=Ws.set(s[4],s[5],s[6]).length(),o=Ws.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ei.copy(this);let c=1/a,u=1/l,d=1/o;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=u,ei.elements[5]*=u,ei.elements[6]*=u,ei.elements[8]*=d,ei.elements[9]*=d,ei.elements[10]*=d,t.setFromRotationMatrix(ei),n.x=a,n.y=l,n.z=o,this}makePerspective(e,t,n,s,r,a,l=$n,o=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),f=(t+e)/(t-e),m=(n+s)/(n-s),p,_;if(o)p=r/(a-r),_=a*r/(a-r);else if(l===$n)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(l===Or)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=$n,o=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),f=-(t+e)/(t-e),m=-(n+s)/(n-s),p,_;if(o)p=1/(a-r),_=a/(a-r);else if(l===$n)p=-2/(a-r),_=-(a+r)/(a-r);else if(l===Or)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Oo.prototype.isMatrix4=!0;var Rt=Oo,Ws=new N,ei=new Rt,kd=new N(0,0,0),Vd=new N(1,1,1),Qi=new N,Ea=new N,Bn=new N,gu=new Rt,vu=new ln,Jn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],u=s[9],d=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(wt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-wt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vu.setFromEuler(this),this.setFromQuaternion(vu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gd=0,xu=new N,Xs=new ln,Fi=new Rt,Ra=new N,Rr=new N,Hd=new N,Wd=new ln,_u=new N(1,0,0),yu=new N(0,1,0),Mu=new N(0,0,1),Su={type:"added"},Xd={type:"removed"},qs={type:"childadded",child:null},zl={type:"childremoved",child:null},kl=!0,Vl=!0,_i=class i extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new Jn,n=new ln,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Rt},normalMatrix:{value:new mt}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=kl,this.matrixWorldAutoUpdate=Vl,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(_u,e)}rotateY(e){return this.rotateOnAxis(yu,e)}rotateZ(e){return this.rotateOnAxis(Mu,e)}translateOnAxis(e,t){return xu.copy(e).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_u,e)}translateY(e){return this.translateOnAxis(yu,e)}translateZ(e){return this.translateOnAxis(Mu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ra.copy(e):Ra.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Rr,Ra,this.up):Fi.lookAt(Ra,Rr,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(Fi),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Su),qs.child=e,this.dispatchEvent(qs),qs.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xd),zl.child=e,this.dispatchEvent(zl),zl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Su),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,e,Hd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,Wd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,u=o.length;c<u;c++){let d=o[c];r(e.shapes,d)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),m=a(e.animations),p=a(e.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(l){let o=[];for(let c in l){let u=l[c];delete u.metadata,o.push(u)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vl=e}};_i.DEFAULT_UP=new N(0,1,0);var Ot=class extends _i{constructor(){super(),this.isGroup=!0,this.type="Group"}},qd={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),v=this._getHandJoint(c,_);g!==null&&(v.matrix.fromArray(g.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=g.radius),v.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,p=.005;c.inputState.pinching&&f>m+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(qd)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},xs={h:0,s:0,l:0};function Gl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var St=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Et.workingColorSpace){return this.r=e,this.g=t,this.b=n,Et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Et.workingColorSpace){if(e=Dd(e,1),t=wt(t,0,1),n=wt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Gl(a,r,e+1/3),this.g=Gl(a,r,e),this.b=Gl(a,r,e-1/3)}return Et.colorSpaceToWorking(this,s),this}setStyle(e,t=kn){function n(r){r!==void 0&&parseFloat(r)<1&&ft("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ft("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ft("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kn){let n=bh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ft("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kn){return Et.workingToColorSpace(Sn.copy(this),e),Math.round(wt(Sn.r*255,0,255))*65536+Math.round(wt(Sn.g*255,0,255))*256+Math.round(wt(Sn.b*255,0,255))}getHexString(e=kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(Sn.copy(this),t);let n=Sn.r,s=Sn.g,r=Sn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,u=(l+a)/2;if(l===a)o=0,c=0;else{let d=a-l;switch(c=u<=.5?d/(a+l):d/(2-a-l),a){case n:o=(s-r)/d+(s<r?6:0);break;case s:o=(r-n)/d+2;break;case r:o=(n-s)/d+4;break}o/=6}return e.h=o,e.s=c,e.l=u,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=kn){Et.workingToColorSpace(Sn.copy(this),e);let t=Sn.r,n=Sn.g,s=Sn.b;return e!==kn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ti),this.setHSL(ti.h+e,ti.s+t,ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ti),e.getHSL(xs),ti.s===0&&(ti.h=xs.h),xs.s===0&&(xs.h=ti.h);let n=Dl(ti.h,xs.h,t),s=Dl(ti.s,xs.s,t),r=Dl(ti.l,xs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new St;St.NAMES=bh;var ns=class extends _i{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ni=new N,Oi=new N,Hl=new N,Bi=new N,Ys=new N,Zs=new N,bu=new N,Wl=new N,Xl=new N,ql=new N,Yl=new pt,Zl=new pt,$l=new pt,kr=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ni.subVectors(e,t),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ni.subVectors(s,t),Oi.subVectors(n,t),Hl.subVectors(e,t);let a=ni.dot(ni),l=ni.dot(Oi),o=ni.dot(Hl),c=Oi.dot(Oi),u=Oi.dot(Hl),d=a*c-l*l;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(c*o-l*u)*f,p=(a*u-l*o)*f;return r.set(1-m-p,p,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,t,n,s,r,a,l,o){return this.getBarycoord(e,t,n,s,Bi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Bi.x),o.addScaledVector(a,Bi.y),o.addScaledVector(l,Bi.z),o)}static getInterpolatedAttribute(e,t,n,s,r,a){return Yl.setScalar(0),Zl.setScalar(0),$l.setScalar(0),Yl.fromBufferAttribute(e,t),Zl.fromBufferAttribute(e,n),$l.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Yl,r.x),a.addScaledVector(Zl,r.y),a.addScaledVector($l,r.z),a}static isFrontFacing(e,t,n,s){return ni.subVectors(n,t),Oi.subVectors(e,t),ni.cross(Oi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),ni.cross(Oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;Ys.subVectors(s,n),Zs.subVectors(r,n),Wl.subVectors(e,n);let o=Ys.dot(Wl),c=Zs.dot(Wl);if(o<=0&&c<=0)return t.copy(n);Xl.subVectors(e,s);let u=Ys.dot(Xl),d=Zs.dot(Xl);if(u>=0&&d<=u)return t.copy(s);let f=o*d-u*c;if(f<=0&&o>=0&&u<=0&&o-u>0)return a=o/(o-u),t.copy(n).addScaledVector(Ys,a);ql.subVectors(e,r);let m=Ys.dot(ql),p=Zs.dot(ql);if(p>=0&&m<=p)return t.copy(r);let _=m*c-o*p;if(_<=0&&c>=0&&p<=0)return l=c/(c-p),t.copy(n).addScaledVector(Zs,l);let g=u*p-m*d;if(g<=0&&d-u>=0&&m-p>=0)return bu.subVectors(r,s),l=(d-u)/(d-u+(m-p)),t.copy(s).addScaledVector(bu,l);let v=1/(g+_+f);return a=_*v,l=f*v,t.copy(n).addScaledVector(Ys,a).addScaledVector(Zs,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},is=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,ii):ii.fromBufferAttribute(r,a),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ca.copy(n.boundingBox)),Ca.applyMatrix4(e.matrixWorld),this.union(Ca)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Cr),Pa.subVectors(this.max,Cr),$s.subVectors(e.a,Cr),Ks.subVectors(e.b,Cr),Js.subVectors(e.c,Cr),!Kl(Yd,$s,Ks,Js,Pa)))return!1;ji.subVectors(Ks,$s),es.subVectors(Js,Ks),_s.subVectors($s,Js);let t=[0,-ji.z,ji.y,0,-es.z,es.y,0,-_s.z,_s.y,ji.z,0,-ji.x,es.z,0,-es.x,_s.z,0,-_s.x,-ji.y,ji.x,0,-es.y,es.x,0,-_s.y,_s.x,0];return Kl(t,$s,Ks,Js,Pa)?(Ia.crossVectors(ji,es),t=[Ia.x,Ia.y,Ia.z],Kl(t,$s,Ks,Js,Pa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zi=[new N,new N,new N,new N,new N,new N,new N,new N],ii=new N,Ca=new is,$s=new N,Ks=new N,Js=new N,ji=new N,es=new N,_s=new N,Cr=new N,Pa=new N,Ia=new N,ys=new N,Yd=[1,0,0,0,1,0,0,0,1];function Kl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ys.fromArray(i,r);let l=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),o=e.dot(ys),c=t.dot(ys),u=n.dot(ys);if(Math.max(-Math.max(o,c,u),Math.min(o,c,u))>l)return!1}return!0}var on=new N,La=new ge,Zd=0,gn=class extends xi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xh,this.updateRanges=[],this.gpuType=Dn,this.version=0,this._normalizationScale=e!==void 0?Vc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)La.fromBufferAttribute(this,t),La.applyMatrix3(e),this.setXY(t,La.x,La.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ud(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fd(e,this.array)}};var Vr=class extends gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Gr=class extends gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Pt=class extends gn{constructor(e,t,n){super(new Float32Array(e),t,n)}},$d=new is,Pr=new N,Jl=new N,cr=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$d.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pr.subVectors(e,this.center);let t=Pr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Pr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pr.copy(e.center).add(Jl)),this.expandByPoint(Pr.copy(e.center).sub(Jl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Kd=0,Zn=new Rt,Ql=new _i,Qs=new N,zn=new is,Ir=new is,fi=new N,Na=new N,Da=new N,kt=class i extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Id(e)?Gr:Vr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,n){return Zn.makeTranslation(e,t,n),this.applyMatrix4(Zn),this}scale(e,t,n){return Zn.makeScale(e,t,n),this.applyMatrix4(Zn),this}lookAt(e){return Ql.lookAt(e),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(Na.addVectors(this.boundingBox.min,zn.min),Da.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(Na),this.boundingBox.expandByPoint(Da)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];Ir.setFromBufferAttribute(l),this.morphTargetsRelative?(Na.addVectors(zn.min,Ir.min),Da.addVectors(zn.max,Ir.max),zn.expandByPoint(Na),zn.expandByPoint(Da)):(zn.expandByPoint(Ir.min),zn.expandByPoint(Ir.max))}zn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)fi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(fi));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],o=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)fi.fromBufferAttribute(l,c),o&&(Qs.fromBufferAttribute(e,c),fi.add(Qs)),s=Math.max(s,n.distanceToSquared(fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)l[C]=new N,o[C]=new N;let u=new N,d=new N,f=new N,m=new ge,p=new ge,_=new ge,g=new N,v=new N;function y(C,P,D){c[C]=c[P]=c[D]=1,u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,P),f.fromBufferAttribute(n,D),m.fromBufferAttribute(r,C),p.fromBufferAttribute(r,P),_.fromBufferAttribute(r,D),d.sub(u),f.sub(u),p.sub(m),_.sub(m);let k=1/(p.x*_.y-_.x*p.y);isFinite(k)&&(g.copy(d).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(k),v.copy(f).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(k),l[C].add(g),l[P].add(g),l[D].add(g),o[C].add(v),o[P].add(v),o[D].add(v))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let C=0,P=T.length;C<P;++C){let D=T[C],k=D.start,U=D.count;for(let V=k,H=Math.min(e.count,k+U);V<H;V+=3)y(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let S=new N,R=new N,A=new N,x=new N;function E(C){A.fromBufferAttribute(s,C),x.copy(A);let P=l[C];S.copy(P),S.sub(A.multiplyScalar(A.dot(P))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),R.crossVectors(x,P);let k=R.dot(o[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,k)}for(let C=0,P=n.count;C<P;++C)c[C]&&E(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new gn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,a=new N,l=new N,o=new N,c=new N,u=new N,d=new N;if(e)for(let f=0,m=e.count;f<m;f+=3){let p=e.getX(f+0),_=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),l.fromBufferAttribute(n,p),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),l.add(u),o.add(u),c.add(u),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fi.fromBufferAttribute(e,t),fi.normalize(),e.setXYZ(t,fi.x,fi.y,fi.z)}toNonIndexed(){function e(l,o){let c=l.array,u=l.itemSize,d=l.normalized,f=new c.constructor(o.length*u),m=0,p=0;for(let _=0,g=o.length;_<g;_++){l.isInterleavedBufferAttribute?m=o[_]*l.data.stride+l.offset:m=o[_]*u;for(let v=0;v<u;v++)f[p++]=c[m++]}return new gn(f,u,d)}if(this.index===null)return ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=e(o,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let u=0,d=c.length;u<d;u++){let f=c[u],m=e(f,n);o.push(m)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],u=[];for(let d=0,f=c.length;d<f;d++){let m=c[d];u.push(m.toJSON(e.data))}u.length>0&&(s[o]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var jl=new N,Jd=new N,Qd=new mt,si=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=jl.subVectors(n,t).cross(Jd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(jl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Qd.getNormalMatrix(e),s=this.coplanarPoint(jl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},jd=0,As=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=xr(),this.name="",this.type="Material",this.blending=gr,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xc,this.blendDst=cs,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=to,this.stencilZFail=to,this.stencilZPass=to,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ft(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ft(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new St().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new si().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ge().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ki=new N,ec=new N,Ua=new N,Fa=new N,po=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,t),ki.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ec.copy(e).add(t).multiplyScalar(.5),Ua.copy(t).sub(e).normalize(),Fa.copy(this.origin).sub(ec);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ua),l=Fa.dot(this.direction),o=-Fa.dot(Ua),c=Fa.lengthSq(),u=Math.abs(1-a*a),d,f,m,p;if(u>0)if(d=a*o-l,f=a*l-o,p=r*u,d>=0)if(f>=-p)if(f<=p){let _=1/u;d*=_,f*=_,m=d*(d+a*f+2*l)+f*(a*d+f+2*o)+c}else f=r,d=Math.max(0,-(a*f+l)),m=-d*d+f*(f+2*o)+c;else f=-r,d=Math.max(0,-(a*f+l)),m=-d*d+f*(f+2*o)+c;else f<=-p?(d=Math.max(0,-(-a*r+l)),f=d>0?-r:Math.min(Math.max(-r,-o),r),m=-d*d+f*(f+2*o)+c):f<=p?(d=0,f=Math.min(Math.max(-r,-o),r),m=f*(f+2*o)+c):(d=Math.max(0,-(a*r+l)),f=d>0?r:Math.min(Math.max(-r,-o),r),m=-d*d+f*(f+2*o)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+l)),m=-d*d+f*(f+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ec).addScaledVector(Ua,f),m}intersectSphere(e,t){if(e.radius<0)return null;ki.subVectors(e.center,this.origin);let n=ki.dot(this.direction),s=ki.dot(ki)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,o,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(l=(e.min.z-f.z)*d,o=(e.max.z-f.z)*d):(l=(e.max.z-f.z)*d,o=(e.min.z-f.z)*d),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,u=l.z,d=e.x-a.x,f=e.y-a.y,m=e.z-a.z,p=t.x-a.x,_=t.y-a.y,g=t.z-a.z,v=n.x-a.x,y=n.y-a.y,T=n.z-a.z,S=Math.abs(o),R=Math.abs(c),A=Math.abs(u),x,E,C,P,D,k,U,V,H,Y,B,se;if(S>=R&&S>=A?(C=o,k=d,H=p,se=v,o>=0?(x=c,E=u,P=f,D=m,U=_,V=g,Y=y,B=T):(x=u,E=c,P=m,D=f,U=g,V=_,Y=T,B=y)):R>=A?(C=c,k=f,H=_,se=y,c>=0?(x=u,E=o,P=m,D=d,U=g,V=p,Y=T,B=v):(x=o,E=u,P=d,D=m,U=p,V=g,Y=v,B=T)):(C=u,k=m,H=g,se=T,u>=0?(x=o,E=c,P=d,D=f,U=p,V=_,Y=v,B=y):(x=c,E=o,P=f,D=d,U=_,V=p,Y=y,B=v)),C===0)return null;let G=x/C,ee=E/C,oe=1/C,Te=P-G*k,Je=D-ee*k,ne=U-G*H,Ee=V-ee*H,Ne=Y-G*se,qe=B-ee*se,be=Ne*Ee-qe*ne,Re=Te*qe-Je*Ne,nt=ne*Je-Ee*Te;if(s){if(be<0||Re<0||nt<0)return null}else if((be<0||Re<0||nt<0)&&(be>0||Re>0||nt>0))return null;let Ce=be+Re+nt;if(Ce===0)return null;let Ae=oe*(be*k+Re*H+nt*se);return(Ce>0?Ae<0:Ae>0)?null:this.at(Ae/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mo=class extends As{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=_c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wu=new Rt,Ms=new po,Oa=new cr,Tu=new N,Ba=new N,za=new N,ka=new N,Au=new N,Eu=new N,Ru=new N,Va=new ge,Ga=new ge,Ha=new ge,tc=new pt,Wa=new pt,Cu=new N,Xa=new N,Ut=class extends _i{constructor(e=new kt,t=new mo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){Wa.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=o[c];d!==0&&(tc.fromBufferAttribute(a[c],t),l?Wa.addScaledVector(tc,d):Wa.addScaledVector(tc.sub(n),d))}n.add(Wa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(r),Ms.copy(e.ray).recast(e.near),!(Oa.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(Oa,Tu)===null||Ms.origin.distanceToSquared(Tu)>(e.far-e.near)**2))&&(wu.copy(r).invert(),Ms.copy(e.ray).applyMatrix4(wu),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ms)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let g=f[p],v=a[g.materialIndex],y=Math.max(g.start,m.start),T=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let S=y,R=T;S<R;S+=3){let A=l.getX(S),x=l.getX(S+1),E=l.getX(S+2);s=qa(this,v,e,n,c,u,d,A,x,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let g=p,v=_;g<v;g+=3){let y=l.getX(g),T=l.getX(g+1),S=l.getX(g+2);s=qa(this,a,e,n,c,u,d,y,T,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let g=f[p],v=a[g.materialIndex],y=Math.max(g.start,m.start),T=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let S=y,R=T;S<R;S+=3){let A=S,x=S+1,E=S+2;s=qa(this,v,e,n,c,u,d,A,x,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let g=p,v=_;g<v;g+=3){let y=g,T=g+1,S=g+2;s=qa(this,a,e,n,c,u,d,y,T,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function ef(i,e,t,n,s,r,a,l){let o;if(e.side===yn?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,e.side===ls,l),o===null)return null;Xa.copy(l),Xa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Xa);return c<t.near||c>t.far?null:{distance:c,point:Xa.clone(),object:i}}function qa(i,e,t,n,s,r,a,l,o,c){i.getVertexAttribute("position",l,Ba),i.getVertexAttribute("position",o,za),i.getVertexAttribute("position",c,ka);let u=ef(i,e,t,n,Ba,za,ka,Cu);if(u){let d=new N;kr.getBarycoord(Cu,Ba,za,ka,d),s&&(i.getVertexAttribute("uv",l,Va),i.getVertexAttribute("uv",o,Ga),i.getVertexAttribute("uv",c,Ha),u.uv=new ge().addScaledVector(Va,d.x).addScaledVector(Ga,d.y).addScaledVector(Ha,d.z)),r&&(i.getVertexAttribute("uv1",l,Va),i.getVertexAttribute("uv1",o,Ga),i.getVertexAttribute("uv1",c,Ha),u.uv1=new ge().addScaledVector(Va,d.x).addScaledVector(Ga,d.y).addScaledVector(Ha,d.z)),a&&(i.getVertexAttribute("normal",l,Au),i.getVertexAttribute("normal",o,Eu),i.getVertexAttribute("normal",c,Ru),u.normal=new N().addScaledVector(Au,d.x).addScaledVector(Eu,d.y).addScaledVector(Ru,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:l,b:o,c,normal:new N,materialIndex:0};kr.getNormal(Ba,za,ka,f.normal),u.face=f,u.barycoord=d}return u}var yi=class extends _n{constructor(e=null,t=1,n=1,s,r,a,l,o,c=Gt,u=Gt,d,f){super(null,a,l,o,c,u,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hr=class extends gn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Ss=new cr,tf=new ge(.5,.5),Ya=new N,Es=class{constructor(e=new si,t=new si,n=new si,s=new si,r=new si,a=new si){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$n,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],c=r[3],u=r[4],d=r[5],f=r[6],m=r[7],p=r[8],_=r[9],g=r[10],v=r[11],y=r[12],T=r[13],S=r[14],R=r[15];if(s[0].setComponents(c-a,m-u,v-p,R-y).normalize(),s[1].setComponents(c+a,m+u,v+p,R+y).normalize(),s[2].setComponents(c+l,m+d,v+_,R+T).normalize(),s[3].setComponents(c-l,m-d,v-_,R-T).normalize(),n)s[4].setComponents(o,f,g,S).normalize(),s[5].setComponents(c-o,m-f,v-g,R-S).normalize();else if(s[4].setComponents(c-o,m-f,v-g,R-S).normalize(),t===$n)s[5].setComponents(c+o,m+f,v+g,R+S).normalize();else if(t===Or)s[5].setComponents(o,f,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(e){Ss.center.set(0,0,0);let t=tf.distanceTo(e.center);return Ss.radius=.7071067811865476+t,Ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ya.x=s.normal.x>0?e.max.x:e.min.x,Ya.y=s.normal.y>0?e.max.y:e.min.y,Ya.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pu=new Rt,go=class i{constructor(){this.coordinateSystem=$n,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Pu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Es),n[s].setFromProjectionMatrix(Pu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Es),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Wr=class extends _n{constructor(e=[],t=qi,n,s,r,a,l,o,c,u){super(e,t,n,s,r,a,l,o,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Rs=class extends _n{constructor(e,t,n,s,r,a,l,o,c){super(e,t,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ri=class extends _n{constructor(e,t,n=Wn,s,r,a,l=Gt,o=Gt,c,u=vi,d=1){if(u!==vi&&u!==wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,a,l,o,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Xr=class extends ri{constructor(e,t=Wn,n=qi,s,r,a=Gt,l=Gt,o,c=vi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,l,o,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},qr=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ss=class i extends kt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],u=[],d=[],f=0,m=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(u,3)),this.setAttribute("uv",new Pt(d,2));function p(_,g,v,y,T,S,R,A,x,E,C){let P=S/x,D=R/E,k=S/2,U=R/2,V=A/2,H=x+1,Y=E+1,B=0,se=0,G=new N;for(let ee=0;ee<Y;ee++){let oe=ee*D-U;for(let Te=0;Te<H;Te++){let Je=Te*P-k;G[_]=Je*y,G[g]=oe*T,G[v]=V,c.push(G.x,G.y,G.z),G[_]=0,G[g]=0,G[v]=A>0?1:-1,u.push(G.x,G.y,G.z),d.push(Te/x),d.push(1-ee/E),B+=1}}for(let ee=0;ee<E;ee++)for(let oe=0;oe<x;oe++){let Te=f+oe+H*ee,Je=f+oe+H*(ee+1),ne=f+(oe+1)+H*(ee+1),Ee=f+(oe+1)+H*ee;o.push(Te,Je,Ee),o.push(Je,ne,Ee),se+=6}l.addGroup(m,se,C),m+=se,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ur=class i extends kt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],l=[],o=[],c=new N,u=new ge;a.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let m=n+d/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),a.push(c.x,c.y,c.z),l.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,o.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Pt(a,3)),this.setAttribute("normal",new Pt(l,3)),this.setAttribute("uv",new Pt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Cs=class i extends kt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],f=[],m=[],p=0,_=[],g=n/2,v=0;y(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Pt(d,3)),this.setAttribute("normal",new Pt(f,3)),this.setAttribute("uv",new Pt(m,2));function y(){let S=new N,R=new N,A=0,x=(t-e)/n;for(let E=0;E<=r;E++){let C=[],P=E/r,D=P*(t-e)+e;for(let k=0;k<=s;k++){let U=k/s,V=U*o+l,H=Math.sin(V),Y=Math.cos(V);R.x=D*H,R.y=-P*n+g,R.z=D*Y,d.push(R.x,R.y,R.z),S.set(H,x,Y).normalize(),f.push(S.x,S.y,S.z),m.push(U,1-P),C.push(p++)}_.push(C)}for(let E=0;E<s;E++)for(let C=0;C<r;C++){let P=_[C][E],D=_[C+1][E],k=_[C+1][E+1],U=_[C][E+1];(e>0||C!==0)&&(u.push(P,D,U),A+=3),(t>0||C!==r-1)&&(u.push(D,k,U),A+=3)}c.addGroup(v,A,0),v+=A}function T(S){let R=p,A=new ge,x=new N,E=0,C=S===!0?e:t,P=S===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,g*P,0),f.push(0,P,0),m.push(.5,.5),p++;let D=p;for(let k=0;k<=s;k++){let V=k/s*o+l,H=Math.cos(V),Y=Math.sin(V);x.x=C*Y,x.y=g*P,x.z=C*H,d.push(x.x,x.y,x.z),f.push(0,P,0),A.x=H*.5+.5,A.y=Y*.5*P+.5,m.push(A.x,A.y),p++}for(let k=0;k<s;k++){let U=R+k,V=D+k;S===!0?u.push(V,V+1,U):u.push(V+1,V,U),E+=3}c.addGroup(v,E,S===!0?1:2),v+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ft("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=n[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,m=(a-u)/f;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=t||(a.isVector2?new ge:new N);return o.copy(l).sub(a).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],a=[],l=new N,o=new Rt;for(let m=0;m<=e;m++){let p=m/e;s[m]=this.getTangentAt(p,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),l.crossVectors(s[m-1],s[m]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(wt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(o.makeRotationAxis(l,p))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(wt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(m=-m);for(let p=1;p<=e;p++)r[p].applyMatrix4(o.makeRotationAxis(s[p],m*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},hr=class extends Vn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(e,t=new ge){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=o-this.aX,m=c-this.aY;o=f*u-m*d+this.aX,c=f*d+m*u+this.aY}return n.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},vo=class extends hr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Gc(){let i=0,e=0,t=0,n=0;function s(r,a,l,o){i=r,e=l,t=-3*r+3*a-2*l-o,n=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,u,d){let f=(a-r)/c-(l-r)/(c+u)+(l-a)/u,m=(l-a)/u-(o-a)/(u+d)+(o-l)/d;f*=u,m*=u,s(a,l,f,m)},calc:function(r){let a=r*r,l=a*r;return i+e*r+t*a+n*l}}}var Iu=new N,Lu=new N,nc=new Gc,ic=new Gc,sc=new Gc,Mi=class extends Vn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,u;this.closed||l>0?c=s[(l-1)%r]:(Lu.subVectors(s[0],s[1]).add(s[0]),c=Lu);let d=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?u=s[(l+2)%r]:(Iu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Iu),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),m),_=Math.pow(d.distanceToSquared(f),m),g=Math.pow(f.distanceToSquared(u),m);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),nc.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,p,_,g),ic.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,p,_,g),sc.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,p,_,g)}else this.curveType==="catmullrom"&&(nc.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),ic.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),sc.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return n.set(nc.calc(o),ic.calc(o),sc.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,l=i*i,o=i*l;return(2*t-2*n+r+a)*o+(-3*t+3*n-2*r-a)*l+r*i+t}function nf(i,e){let t=1-i;return t*t*e}function sf(i,e){return 2*(1-i)*i*e}function rf(i,e){return i*i*e}function Nr(i,e,t,n){return nf(i,e)+sf(i,t)+rf(i,n)}function af(i,e){let t=1-i;return t*t*t*e}function of(i,e){let t=1-i;return 3*t*t*i*e}function lf(i,e){return 3*(1-i)*i*i*e}function cf(i,e){return i*i*i*e}function Dr(i,e,t,n,s){return af(i,e)+of(i,t)+lf(i,n)+cf(i,s)}var Yr=class extends Vn{constructor(e=new ge,t=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Dr(e,s.x,r.x,a.x,l.x),Dr(e,s.y,r.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xo=class extends Vn{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Dr(e,s.x,r.x,a.x,l.x),Dr(e,s.y,r.y,a.y,l.y),Dr(e,s.z,r.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zr=class extends Vn{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_o=class extends Vn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$r=class extends Vn{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Nr(e,s.x,r.x,a.x),Nr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kr=class extends Vn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Nr(e,s.x,r.x,a.x),Nr(e,s.y,r.y,a.y),Nr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jr=class extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Nu(l,o.x,c.x,u.x,d.x),Nu(l,o.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ge().fromArray(s))}return this}},yo=Object.freeze({__proto__:null,ArcCurve:vo,CatmullRomCurve3:Mi,CubicBezierCurve:Yr,CubicBezierCurve3:xo,EllipseCurve:hr,LineCurve:Zr,LineCurve3:_o,QuadraticBezierCurve:$r,QuadraticBezierCurve3:Kr,SplineCurve:Jr}),Mo=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],o=l.getLength(),c=o===0?0:1-a/o;return l.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,o=a.getPoints(l);for(let c=0;c<o.length;c++){let u=o[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new yo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ps=class extends Mo{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Zr(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new $r(this.currentPoint.clone(),new ge(e,t),new ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let l=new Yr(this.currentPoint.clone(),new ge(e,t),new ge(n,s),new ge(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Jr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+l,t+o,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,l,o){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,l,o),this}absellipse(e,t,n,s,r,a,l,o){let c=new hr(e,t,n,s,r,a,l,o);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ai=class extends Ps{constructor(e){super(e),this.uuid=xr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ps().fromJSON(s))}return this}};function uf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=wh(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let l,o,c;if(n&&(r=mf(i,e,r,t)),i.length>80*t){l=i[0],o=i[1];let u=l,d=o;for(let f=t;f<s;f+=t){let m=i[f],p=i[f+1];m<l&&(l=m),p<o&&(o=p),m>u&&(u=m),p>d&&(d=p)}c=Math.max(u-l,d-o),c=c!==0?32767/c:0}return Qr(r,a,t,l,o,c,0),a}function wh(i,e,t,n,s){let r;if(s===Af(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Du(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Du(a/n|0,i[a],i[a+1],r);return r&&dr(r,r.next)&&(ea(r),r=r.next),r}function Is(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(dr(t,t.next)||Qt(t.prev,t,t.next)===0)){if(ea(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Qr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&yf(i,n,s,r);let l=i;for(;i.prev!==i.next;){let o=i.prev,c=i.next;if(r?df(i,n,s,r):hf(i)){e.push(o.i,i.i,c.i),ea(i),i=c.next,l=c.next;continue}if(i=c,i===l){a?a===1?(i=ff(Is(i),e),Qr(i,e,t,n,s,r,2)):a===2&&pf(i,e,t,n,s,r):Qr(Is(i),e,t,n,s,r,1);break}}}function hf(i){let e=i.prev,t=i,n=i.next;if(Qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,l=e.y,o=t.y,c=n.y,u=Math.min(s,r,a),d=Math.min(l,o,c),f=Math.max(s,r,a),m=Math.max(l,o,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=d&&p.y<=m&&Lr(s,l,r,o,a,c,p.x,p.y)&&Qt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function df(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Qt(s,r,a)>=0)return!1;let l=s.x,o=r.x,c=a.x,u=s.y,d=r.y,f=a.y,m=Math.min(l,o,c),p=Math.min(u,d,f),_=Math.max(l,o,c),g=Math.max(u,d,f),v=cc(m,p,e,t,n),y=cc(_,g,e,t,n),T=i.prevZ,S=i.nextZ;for(;T&&T.z>=v&&S&&S.z<=y;){if(T.x>=m&&T.x<=_&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&Lr(l,u,o,d,c,f,T.x,T.y)&&Qt(T.prev,T,T.next)>=0||(T=T.prevZ,S.x>=m&&S.x<=_&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&Lr(l,u,o,d,c,f,S.x,S.y)&&Qt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;T&&T.z>=v;){if(T.x>=m&&T.x<=_&&T.y>=p&&T.y<=g&&T!==s&&T!==a&&Lr(l,u,o,d,c,f,T.x,T.y)&&Qt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;S&&S.z<=y;){if(S.x>=m&&S.x<=_&&S.y>=p&&S.y<=g&&S!==s&&S!==a&&Lr(l,u,o,d,c,f,S.x,S.y)&&Qt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function ff(i,e){let t=i;do{let n=t.prev,s=t.next.next;!dr(n,s)&&Ah(n,t,t.next,s)&&jr(n,s)&&jr(s,n)&&(e.push(n.i,t.i,s.i),ea(t),ea(t.next),t=i=s),t=t.next}while(t!==i);return Is(t)}function pf(i,e,t,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&bf(a,l)){let o=Eh(a,l);a=Is(a,a.next),o=Is(o,o.next),Qr(a,e,t,n,s,r,0),Qr(o,e,t,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function mf(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let l=e[r]*n,o=r<a-1?e[r+1]*n:i.length,c=wh(i,l,o,n,!1);c===c.next&&(c.steiner=!0),s.push(Sf(c))}s.sort(gf);for(let r=0;r<s.length;r++)t=vf(s[r],t);return t}function gf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function vf(i,e){let t=xf(i,e);if(!t)return e;let n=Eh(t,i);return Is(n,n.next),Is(t,t.next)}function xf(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(dr(i,t))return t;do{if(dr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,o=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=o&&n!==t.x&&Th(s<c?n:r,s,o,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);jr(t,i)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&_f(a,t)))&&(a=t,u=d)}t=t.next}while(t!==l);return a}function _f(i,e){return Qt(i.prev,i,e.prev)<0&&Qt(e.next,i,i.next)<0}function yf(i,e,t,n){let s=i;do s.z===0&&(s.z=cc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Mf(s)}function Mf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,l=0;for(let c=0;c<t&&(l++,a=a.nextZ,!!a);c++);let o=t;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,o--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function cc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Sf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Th(i,e,t,n,s,r,a,l){return(s-a)*(e-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(t-a)*(e-l)&&(t-a)*(r-l)>=(s-a)*(n-l)}function Lr(i,e,t,n,s,r,a,l){return!(i===a&&e===l)&&Th(i,e,t,n,s,r,a,l)}function bf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!wf(i,e)&&(jr(i,e)&&jr(e,i)&&Tf(i,e)&&(Qt(i.prev,i,e.prev)||Qt(i,e.prev,e))||dr(i,e)&&Qt(i.prev,i,i.next)>0&&Qt(e.prev,e,e.next)>0)}function Qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function dr(i,e){return i.x===e.x&&i.y===e.y}function Ah(i,e,t,n){let s=$a(Qt(i,e,t)),r=$a(Qt(i,e,n)),a=$a(Qt(t,n,i)),l=$a(Qt(t,n,e));return!!(s!==r&&a!==l||s===0&&Za(i,t,e)||r===0&&Za(i,n,e)||a===0&&Za(t,i,n)||l===0&&Za(t,e,n))}function Za(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function $a(i){return i>0?1:i<0?-1:0}function wf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ah(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function jr(i,e){return Qt(i.prev,i,i.next)<0?Qt(i,e,i.next)>=0&&Qt(i,i.prev,e)>=0:Qt(i,e,i.prev)<0||Qt(i,i.next,e)<0}function Tf(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Eh(i,e){let t=uc(i.i,i.x,i.y),n=uc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Du(i,e,t,n){let s=uc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ea(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function uc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Af(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var hc=class{static triangulate(e,t,n=2){return uf(e,t,n)}},bs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Uu(e),Fu(n,e);let a=e.length;t.forEach(Uu);for(let o=0;o<t.length;o++)s.push(a),a+=t[o].length,Fu(n,t[o]);let l=hc.triangulate(n,s);for(let o=0;o<l.length;o+=3)r.push(l.slice(o,o+3));return r}};function Uu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Fu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Hi=class i extends kt{constructor(e=new ai([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let l=0,o=e.length;l<o;l++){let c=e[l];a(c)}this.setAttribute("position",new Pt(s,3)),this.setAttribute("uv",new Pt(r,2)),this.computeVertexNormals();function a(l){let o=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:m-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Ef,T,S=!1,R,A,x,E;if(v){T=v.getSpacedPoints(u),S=!0,f=!1;let q=v.isCatmullRomCurve3?v.closed:!1;R=v.computeFrenetFrames(u,q),A=new N,x=new N,E=new N}f||(g=0,m=0,p=0,_=0);let C=l.extractPoints(c),P=C.shape,D=C.holes;!bs.isClockWise(P)&&(P=P.reverse());for(let q=0,ae=D.length;q<ae;q++){let he=D[q];bs.isClockWise(he)&&(D[q]=he.reverse())}function U(q){let he=10000000000000001e-36,Le=q[0];for(let le=1;le<=q.length;le++){let Oe=le%q.length,Pe=q[Oe],We=Pe.x-Le.x,Ge=Pe.y-Le.y,st=We*We+Ge*Ge,L=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(Le.x),Math.abs(Le.y)),bt=he*L*L;if(st<=bt){q.splice(Oe,1),le--;continue}Le=Pe}}U(P),D.forEach(U);let V=D.length,H=P;for(let q=0;q<V;q++){let ae=D[q];P=P.concat(ae)}function Y(q,ae,he){return ae||dt("ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(ae,he)}let B=P.length;function se(q,ae,he){let Le,le,Oe,Pe=q.x-ae.x,We=q.y-ae.y,Ge=he.x-q.x,st=he.y-q.y,L=Pe*Pe+We*We,bt=Pe*st-We*Ge;if(Math.abs(bt)>Number.EPSILON){let lt=Math.sqrt(L),K=Math.sqrt(Ge*Ge+st*st),X=ae.x-We/lt,pe=ae.y+Pe/lt,ce=he.x-st/K,we=he.y+Ge/K,b=((ce-X)*st-(we-pe)*Ge)/(Pe*st-We*Ge);Le=X+Pe*b-q.x,le=pe+We*b-q.y;let M=Le*Le+le*le;if(M<=2)return new ge(Le,le);Oe=Math.sqrt(M/2)}else{let lt=!1;Pe>Number.EPSILON?Ge>Number.EPSILON&&(lt=!0):Pe<-Number.EPSILON?Ge<-Number.EPSILON&&(lt=!0):Math.sign(We)===Math.sign(st)&&(lt=!0),lt?(Le=-We,le=Pe,Oe=Math.sqrt(L)):(Le=Pe,le=We,Oe=Math.sqrt(L/2))}return new ge(Le/Oe,le/Oe)}let G=[];for(let q=0,ae=H.length,he=ae-1,Le=q+1;q<ae;q++,he++,Le++)he===ae&&(he=0),Le===ae&&(Le=0),G[q]=se(H[q],H[he],H[Le]);let ee=[],oe,Te=G.concat();for(let q=0,ae=V;q<ae;q++){let he=D[q];oe=[];for(let Le=0,le=he.length,Oe=le-1,Pe=Le+1;Le<le;Le++,Oe++,Pe++)Oe===le&&(Oe=0),Pe===le&&(Pe=0),oe[Le]=se(he[Le],he[Oe],he[Pe]);ee.push(oe),Te=Te.concat(oe)}let Je;if(g===0)Je=bs.triangulateShape(H,D);else{let q=[],ae=[];for(let he=0;he<g;he++){let Le=he/g,le=m*Math.cos(Le*Math.PI/2),Oe=p*Math.sin(Le*Math.PI/2)+_;for(let Pe=0,We=H.length;Pe<We;Pe++){let Ge=Y(H[Pe],G[Pe],Oe);Re(Ge.x,Ge.y,-le),Le===0&&q.push(Ge)}for(let Pe=0,We=V;Pe<We;Pe++){let Ge=D[Pe];oe=ee[Pe];let st=[];for(let L=0,bt=Ge.length;L<bt;L++){let lt=Y(Ge[L],oe[L],Oe);Re(lt.x,lt.y,-le),Le===0&&st.push(lt)}Le===0&&ae.push(st)}}Je=bs.triangulateShape(q,ae)}let ne=Je.length,Ee=p+_;for(let q=0;q<B;q++){let ae=f?Y(P[q],Te[q],Ee):P[q];S?(x.copy(R.normals[0]).multiplyScalar(ae.x),A.copy(R.binormals[0]).multiplyScalar(ae.y),E.copy(T[0]).add(x).add(A),Re(E.x,E.y,E.z)):Re(ae.x,ae.y,0)}for(let q=1;q<=u;q++)for(let ae=0;ae<B;ae++){let he=f?Y(P[ae],Te[ae],Ee):P[ae];S?(x.copy(R.normals[q]).multiplyScalar(he.x),A.copy(R.binormals[q]).multiplyScalar(he.y),E.copy(T[q]).add(x).add(A),Re(E.x,E.y,E.z)):Re(he.x,he.y,d/u*q)}for(let q=g-1;q>=0;q--){let ae=q/g,he=m*Math.cos(ae*Math.PI/2),Le=p*Math.sin(ae*Math.PI/2)+_;for(let le=0,Oe=H.length;le<Oe;le++){let Pe=Y(H[le],G[le],Le);Re(Pe.x,Pe.y,d+he)}for(let le=0,Oe=D.length;le<Oe;le++){let Pe=D[le];oe=ee[le];for(let We=0,Ge=Pe.length;We<Ge;We++){let st=Y(Pe[We],oe[We],Le);S?Re(st.x,st.y+T[u-1].y,T[u-1].x+he):Re(st.x,st.y,d+he)}}}Ne(),qe();function Ne(){let q=s.length/3;if(f){let ae=0,he=B*ae;for(let Le=0;Le<ne;Le++){let le=Je[Le];nt(le[2]+he,le[1]+he,le[0]+he)}ae=u+g*2,he=B*ae;for(let Le=0;Le<ne;Le++){let le=Je[Le];nt(le[0]+he,le[1]+he,le[2]+he)}}else{for(let ae=0;ae<ne;ae++){let he=Je[ae];nt(he[2],he[1],he[0])}for(let ae=0;ae<ne;ae++){let he=Je[ae];nt(he[0]+B*u,he[1]+B*u,he[2]+B*u)}}n.addGroup(q,s.length/3-q,0)}function qe(){let q=s.length/3,ae=0;be(H,ae),ae+=H.length;for(let he=0,Le=D.length;he<Le;he++){let le=D[he];be(le,ae),ae+=le.length}n.addGroup(q,s.length/3-q,1)}function be(q,ae){let he=q.length;for(;--he>=0;){let Le=he,le=he-1;le<0&&(le=q.length-1);for(let Oe=0,Pe=u+g*2;Oe<Pe;Oe++){let We=B*Oe,Ge=B*(Oe+1),st=ae+Le+We,L=ae+le+We,bt=ae+le+Ge,lt=ae+Le+Ge;Ce(st,L,bt,lt)}}}function Re(q,ae,he){o.push(q),o.push(ae),o.push(he)}function nt(q,ae,he){Ae(q),Ae(ae),Ae(he);let Le=s.length/3,le=y.generateTopUV(n,s,Le-3,Le-2,Le-1);Xe(le[0]),Xe(le[1]),Xe(le[2])}function Ce(q,ae,he,Le){Ae(q),Ae(ae),Ae(Le),Ae(ae),Ae(he),Ae(Le);let le=s.length/3,Oe=y.generateSideWallUV(n,s,le-6,le-3,le-2,le-1);Xe(Oe[0]),Xe(Oe[1]),Xe(Oe[3]),Xe(Oe[1]),Xe(Oe[2]),Xe(Oe[3])}function Ae(q){s.push(o[q*3+0]),s.push(o[q*3+1]),s.push(o[q*3+2])}function Xe(q){r.push(q.x),r.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Rf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let l=t[e.shapes[r]];n.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new yo[s.type]().fromJSON(s)),new i(n,e.options)}},Ef={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],l=e[n*3],o=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new ge(r,a),new ge(l,o),new ge(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],l=e[t*3+1],o=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],f=e[s*3],m=e[s*3+1],p=e[s*3+2],_=e[r*3],g=e[r*3+1],v=e[r*3+2];return Math.abs(l-u)<Math.abs(a-c)?[new ge(a,1-o),new ge(c,1-d),new ge(f,1-p),new ge(_,1-v)]:[new ge(l,1-o),new ge(u,1-d),new ge(m,1-p),new ge(g,1-v)]}};function Rf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ls=class i extends kt{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=wt(s,0,Math.PI*2);let r=[],a=[],l=[],o=[],c=[],u=1/t,d=new N,f=new ge,m=new N,p=new N,_=new N,g=0,v=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,v=e[y+1].y-e[y].y,m.x=v*1,m.y=-g,m.z=v*0,_.copy(m),m.normalize(),o.push(m.x,m.y,m.z);break;case e.length-1:_.normalize(),o.push(_.x,_.y,_.z);break;default:g=e[y+1].x-e[y].x,v=e[y+1].y-e[y].y,m.x=v*1,m.y=-g,m.z=v*0,p.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),o.push(m.x,m.y,m.z),_.copy(p)}for(let y=0;y<=t;y++){let T=n+y*u*s,S=Math.sin(T),R=Math.cos(T);for(let A=0;A<=e.length-1;A++){d.x=e[A].x*S,d.y=e[A].y,d.z=e[A].x*R,a.push(d.x,d.y,d.z),f.x=y/t,f.y=A/(e.length-1),l.push(f.x,f.y);let x=o[3*A+0]*S,E=o[3*A+1],C=o[3*A+0]*R;c.push(x,E,C)}}for(let y=0;y<t;y++)for(let T=0;T<e.length-1;T++){let S=T+y*e.length,R=S,A=S+e.length,x=S+e.length+1,E=S+1;r.push(R,A,E),r.push(x,E,A)}this.setIndex(r),this.setAttribute("position",new Pt(a,3)),this.setAttribute("uv",new Pt(l,2)),this.setAttribute("normal",new Pt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var vn=class i extends kt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),o=Math.floor(s),c=l+1,u=o+1,d=e/l,f=t/o,m=[],p=[],_=[],g=[];for(let v=0;v<u;v++){let y=v*f-a;for(let T=0;T<c;T++){let S=T*d-r;p.push(S,-y,0),_.push(0,0,1),g.push(T/l),g.push(1-v/o)}}for(let v=0;v<o;v++)for(let y=0;y<l;y++){let T=y+c*v,S=y+c*(v+1),R=y+1+c*(v+1),A=y+1+c*v;m.push(T,S,A),m.push(S,R,A)}this.setIndex(m),this.setAttribute("position",new Pt(p,3)),this.setAttribute("normal",new Pt(_,3)),this.setAttribute("uv",new Pt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var xn=class i extends kt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,u=[],d=new N,f=new N,m=[],p=[],_=[],g=[];for(let v=0;v<=n;v++){let y=[],T=v/n,S=a+T*l,R=e*Math.cos(S),A=Math.sqrt(e*e-R*R),x=0;v===0&&a===0?x=.5/t:v===n&&o===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){let C=E/t,P=s+C*r;d.x=-A*Math.cos(P),d.y=R,d.z=A*Math.sin(P),p.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),g.push(C+x,1-T),y.push(c++)}u.push(y)}for(let v=0;v<n;v++)for(let y=0;y<t;y++){let T=u[v][y+1],S=u[v][y],R=u[v+1][y],A=u[v+1][y+1];(v!==0||a>0)&&m.push(T,S,A),(v!==n-1||o<Math.PI)&&m.push(S,R,A)}this.setIndex(m),this.setAttribute("position",new Pt(p,3)),this.setAttribute("normal",new Pt(_,3)),this.setAttribute("uv",new Pt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wi=class i extends kt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let o=[],c=[],u=[],d=[],f=new N,m=new N,p=new N;for(let _=0;_<=n;_++){let g=a+_/n*l;for(let v=0;v<=s;v++){let y=v/s*r;m.x=(e+t*Math.cos(g))*Math.cos(y),m.y=(e+t*Math.cos(g))*Math.sin(y),m.z=t*Math.sin(g),c.push(m.x,m.y,m.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),p.subVectors(m,f).normalize(),u.push(p.x,p.y,p.z),d.push(v/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let v=(s+1)*_+g-1,y=(s+1)*(_-1)+g-1,T=(s+1)*(_-1)+g,S=(s+1)*_+g;o.push(v,y,S),o.push(y,T,S)}this.setIndex(o),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(u,3)),this.setAttribute("uv",new Pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Xi=class i extends kt{constructor(e=new Kr(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new N,o=new N,c=new ge,u=new N,d=[],f=[],m=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Pt(d,3)),this.setAttribute("normal",new Pt(f,3)),this.setAttribute("uv",new Pt(m,2));function _(){for(let T=0;T<t;T++)g(T);g(r===!1?t:0),y(),v()}function g(T){u=e.getPointAt(T/t,u);let S=a.normals[T],R=a.binormals[T];for(let A=0;A<=s;A++){let x=A/s*Math.PI*2,E=Math.sin(x),C=-Math.cos(x);o.x=C*S.x+E*R.x,o.y=C*S.y+E*R.y,o.z=C*S.z+E*R.z,o.normalize(),f.push(o.x,o.y,o.z),l.x=u.x+n*o.x,l.y=u.y+n*o.y,l.z=u.z+n*o.z,d.push(l.x,l.y,l.z)}}function v(){for(let T=1;T<=t;T++)for(let S=1;S<=s;S++){let R=(s+1)*(T-1)+(S-1),A=(s+1)*T+(S-1),x=(s+1)*T+S,E=(s+1)*(T-1)+S;p.push(R,A,E),p.push(A,x,E)}}function y(){for(let T=0;T<=t;T++)for(let S=0;S<=s;S++)c.x=T/t,c.y=S/s,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new yo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Fs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ou(s))s.isRenderTargetTexture?(ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ou(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function An(i){let e={};for(let t=0;t<i.length;t++){let n=Fs(i[t]);for(let s in n)e[s]=n[s]}return e}function Ou(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Cf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}var Rh={clone:Fs,merge:An},Pf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,If=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends As{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pf,this.fragmentShader=If,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fs(e.uniforms),this.uniformsGroups=Cf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new St().setHex(s.value);break;case"v2":this.uniforms[n].value=new ge().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Rt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},So=class extends Pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var bo=class extends As{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wo=class extends As{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function js(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ka(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var rs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},To=class extends rs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ac,endingEnd:ac}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case oc:r=e,l=2*t-n;break;case lc:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case oc:a=e,o=2*n-t;break;case lc:a=1,o=n+s[1]-s[0];break;default:a=e-1,o=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,p=(n-t)/(s-t),_=p*p,g=_*p,v=-f*g+2*f*_-f*p,y=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*p+1,T=(-1-m)*g+(1.5+m)*_+.5*p,S=m*g-m*_;for(let R=0;R!==l;++R)r[R]=v*a[u+R]+y*a[c+R]+T*a[o+R]+S*a[d+R];return r}},Ao=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=(n-t)/(s-t),d=1-u;for(let f=0;f!==l;++f)r[f]=a[c+f]*d+a[o+f]*u;return r}},Eo=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ro=class extends rs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-t)/(s-t),_=1-p;for(let g=0;g!==l;++g)r[g]=a[c+g]*_+a[o+g]*p;return r}let f=l*2,m=e-1;for(let p=0;p!==l;++p){let _=a[c+p],g=a[o+p],v=m*f+p*2,y=d[v],T=d[v+1],S=e*f+p*2,R=u[S],A=u[S+1],x=Nf(n,t,y,R,s);r[p]=Ch(x,_,T,A,g)}return r}};function Ch(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Lf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Nf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=Ch(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let o=Lf(r,e,t,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Gn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=js(t,this.TimeBufferType),this.values=js(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:js(e.times,Array),values:js(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ka(e.settings)&&(n.settings={inTangents:js(e.settings.inTangents,Array),outTangents:js(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new To(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ro(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ur:t=this.InterpolantFactoryMethodDiscrete;break;case co:t=this.InterpolantFactoryMethodLinear;break;case eo:t=this.InterpolantFactoryMethodSmooth;break;case rc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ft("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return co;case this.InterpolantFactoryMethodSmooth:return eo;case this.InterpolantFactoryMethodBezier:return rc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ka(this.settings)&&(Bu(this.settings.inTangents,e),Bu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ka(this.settings)&&(zu(this.settings.inTangents,e),zu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(dt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(dt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){dt("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){dt("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(s!==void 0&&Nd(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){dt("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===eo,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=e[l],u=e[l+1];if(c!==u&&(l!==1||c!==e[0]))if(s)o=!0;else{let d=l*n,f=d-n,m=d+n;for(let p=0;p!==n;++p){let _=t[d+p];if(_!==t[f+p]||_!==t[m+p]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let d=l*n,f=a*n;for(let m=0;m!==n;++m)t[f+m]=t[d+m]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)t[o+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ka(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function zu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=co;var as=class extends Gn{constructor(e,t,n){super(e,t,n)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Ur;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}};Co.prototype.ValueTypeName="color";var Po=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}};Po.prototype.ValueTypeName="number";var Io=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-t)/(s-t),c=e*l;for(let u=c+l;c!==u;c+=4)ln.slerpFlat(r,0,a,c-l,a,c,o);return r}},ta=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Io(this.times,this.values,this.getValueSize(),e)}};ta.prototype.ValueTypeName="quaternion";ta.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Gn{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Ur;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Lo=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}};Lo.prototype.ValueTypeName="vector";var No=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,l),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let m=c[d],p=c[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ph=new No,Do=class{constructor(e){this.manager=e!==void 0?e:Ph,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Do.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ja=new N,Qa=new ln,pi=new N,Ns=class extends _i{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ja,Qa,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,Qa,pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ja,Qa,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,Qa,pi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ts=new N,ku=new ge,Vu=new ge,Cn=class extends Ns{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=uo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Nl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return uo*2*Math.atan(Math.tan(Nl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ts.x,ts.y).multiplyScalar(-e/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-e/ts.z)}getViewSize(e,t){return this.getViewBounds(e,ku,Vu),t.subVectors(Vu,ku)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Nl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Uo=class extends Ns{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=u*this.view.offsetY,o=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var cn=class extends kt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var er=-90,tr=1,fr=class extends _i{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(er,tr,e,t);s.layers=this.layers,this.add(s);let r=new Cn(er,tr,e,t);r.layers=this.layers,this.add(r);let a=new Cn(er,tr,e,t);a.layers=this.layers,this.add(a);let l=new Cn(er,tr,e,t);l.layers=this.layers,this.add(l);let o=new Cn(er,tr,e,t);o.layers=this.layers,this.add(o);let c=new Cn(er,tr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,o]=t;for(let c of t)this.remove(c);if(e===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,m),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Fo=class extends Cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Wc="\\[\\]\\.:\\/",Df=new RegExp("["+Wc+"]","g"),Xc="[^"+Wc+"]",Uf="[^"+Wc.replace("\\.","")+"]",Ff=/((?:WC+[\/:])*)/.source.replace("WC",Xc),Of=/(WCOD+)?/.source.replace("WCOD",Uf),Bf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xc),zf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xc),kf=new RegExp("^"+Ff+Of+Bf+zf+"$"),Vf=["material","materials","bones","map"],ja=["__proto__","constructor","prototype"],dc=class{constructor(e,t,n){let s=n||$t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},$t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Df,"")}static parseTrackName(e){let t=kf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let o=n(l.children);if(o)return o}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(ja.includes(n)||ja.includes(t.objectIndex)||ja.includes(s)||ja.includes(r)){dt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;dt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){dt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=dc;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qv=new Float32Array(1);var Jc=class Jc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Jc.prototype.isMatrix2=!0;var fc=Jc;var Vi=Gf();function Gf(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(n[o]=0,n[o|256]=32768,s[o]=24,s[o|256]=24):c<-14?(n[o]=1024>>-c-14,n[o|256]=1024>>-c-14|32768,s[o]=-c-1,s[o|256]=-c-1):c<=15?(n[o]=c+15<<10,n[o|256]=c+15<<10|32768,s[o]=13,s[o|256]=13):c<128?(n[o]=31744,n[o|256]=64512,s[o]=24,s[o|256]=24):(n[o]=31744,n[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[o]=c|u}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function Hf(i){Math.abs(i)>65504&&ft("DataUtils.toHalfFloat(): Value out of range."),i=wt(i,-65504,65504),Vi.floatView[0]=i;let e=Vi.uint32View[0],t=e>>23&511;return Vi.baseTable[t]+((e&8388607)>>Vi.shiftTable[t])}function Wf(i){let e=i>>10;return Vi.uint32View[0]=Vi.mantissaTable[Vi.offsetTable[e]+(i&1023)]+Vi.exponentTable[e],Vi.floatView[0]}var pr=class{static toHalfFloat(e){return Hf(e)}static fromHalfFloat(e){return Wf(e)}};function qc(i,e,t,n){let s=Xf(n);switch(t){case Nc:return i*e;case Uc:return i*e/s.components*s.byteLength;case Go:return i*e/s.components*s.byteLength;case hs:return i*e*2/s.components*s.byteLength;case Ho:return i*e*2/s.components*s.byteLength;case Dc:return i*e*3/s.components*s.byteLength;case un:return i*e*4/s.components*s.byteLength;case Wo:return i*e*4/s.components*s.byteLength;case ra:case aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oa:case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qo:case Zo:return Math.max(i,16)*Math.max(e,8)/4;case Xo:case Yo:return Math.max(i,8)*Math.max(e,8)/2;case $o:case Ko:case Qo:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jo:case ca:case el:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ol:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ul:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case hl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ml:case gl:case vl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case xl:case _l:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ua:case yl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xf(i){switch(i){case In:case Cc:return{byteLength:1,components:1};case vr:case Pc:case Tn:return{byteLength:2,components:1};case ko:case Vo:return{byteLength:2,components:4};case Wn:case zo:case Dn:return{byteLength:4,components:1};case Ic:case Lc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Qh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Yf(i){let e=new WeakMap;function t(o,c){let u=o.array,d=o.usage,f=u.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,u,d),o.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,u){let d=c.array,f=c.updateRanges;if(i.bindBuffer(u,o),f.length===0)i.bufferSubData(u,0,d);else{f.sort(s);let m=0;for(let p=1;p<f.length;p++){let _=f[m],g=f[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++m,f[m]=g)}f.length=m+1;for(let p=0,_=f.length;p<_;p++){let g=f[p];i.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,c));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,c),u.version=o.version}}return{get:r,remove:a,update:l}}var Zf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$f=`#ifdef USE_ALPHAHASH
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
#endif`,Kf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ep=`#ifdef USE_AOMAP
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
#endif`,tp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,np=`#ifdef USE_BATCHING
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
#endif`,ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ap=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,op=`#ifdef USE_IRIDESCENCE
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
#endif`,lp=`#ifdef USE_BUMPMAP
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
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vp=`#define PI 3.141592653589793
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
} // validated`,xp=`vec3 transformedNormal = objectNormal;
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
#endif`,_p=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bp="gl_FragColor = linearToOutputTexel( gl_FragColor );",wp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ip=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dp=`#ifdef USE_GRADIENTMAP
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
}`,Up=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zp=`#ifdef USE_ANISOTROPY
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
#endif`,kp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wp=`PhysicalMaterial material;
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
#endif`,Xp=`uniform sampler2D dfgLUT;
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
}`,qp=`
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
#endif`,Yp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$p=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,em=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,im=`#if defined( USE_POINTS_UV )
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
#endif`,sm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,am=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,om=`#if defined( USE_MORPHCOLORS )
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
#endif`,lm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cm=`#ifdef USE_MORPHTARGETS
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
#endif`,um=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gm=`#ifdef USE_NORMALMAP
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
#endif`,vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ym=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Am=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Em=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Im=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lm=`float getShadowMask() {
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
}`,Nm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dm=`#ifdef USE_SKINNING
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
#endif`,Um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fm=`#ifdef USE_SKINNING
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
#endif`,Om=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vm=`#ifdef USE_TRANSMISSION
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
#endif`,Gm=`#ifdef USE_TRANSMISSION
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ym=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zm=`uniform sampler2D t2D;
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Km=`uniform float backgroundBlurriness;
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`#include <common>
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
}`,e0=`#if DEPTH_PACKING == 3200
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
}`,t0=`#define DISTANCE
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
}`,n0=`#define DISTANCE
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
}`,i0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r0=`uniform float scale;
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
}`,a0=`uniform vec3 diffuse;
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
}`,o0=`#include <common>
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
}`,l0=`uniform vec3 diffuse;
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
}`,c0=`#define LAMBERT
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
}`,u0=`#define LAMBERT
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
}`,h0=`#define MATCAP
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
}`,d0=`#define MATCAP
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
}`,f0=`#define NORMAL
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
}`,p0=`#define NORMAL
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
}`,m0=`#define PHONG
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
}`,g0=`#define PHONG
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
}`,v0=`#define STANDARD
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
}`,x0=`#define STANDARD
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
}`,_0=`#define TOON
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
}`,y0=`#define TOON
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
}`,M0=`uniform float size;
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
}`,S0=`uniform vec3 diffuse;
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
}`,b0=`#include <common>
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
}`,w0=`uniform vec3 color;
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
}`,T0=`uniform float rotation;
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
}`,A0=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:Zf,alphahash_pars_fragment:$f,alphamap_fragment:Kf,alphamap_pars_fragment:Jf,alphatest_fragment:Qf,alphatest_pars_fragment:jf,aomap_fragment:ep,aomap_pars_fragment:tp,batching_pars_vertex:np,batching_vertex:ip,begin_vertex:sp,beginnormal_vertex:rp,bsdfs:ap,iridescence_fragment:op,bumpmap_pars_fragment:lp,clipping_planes_fragment:cp,clipping_planes_pars_fragment:up,clipping_planes_pars_vertex:hp,clipping_planes_vertex:dp,color_fragment:fp,color_pars_fragment:pp,color_pars_vertex:mp,color_vertex:gp,common:vp,defaultnormal_vertex:xp,displacementmap_pars_vertex:_p,displacementmap_vertex:yp,emissivemap_fragment:Mp,emissivemap_pars_fragment:Sp,colorspace_fragment:bp,colorspace_pars_fragment:wp,envmap_fragment:Tp,envmap_common_pars_fragment:Ap,envmap_pars_fragment:Ep,envmap_pars_vertex:Rp,envmap_physical_pars_fragment:zp,envmap_vertex:Cp,fog_vertex:Pp,fog_pars_vertex:Ip,fog_fragment:Lp,fog_pars_fragment:Np,gradientmap_pars_fragment:Dp,lightmap_pars_fragment:Up,lights_lambert_fragment:Fp,lights_lambert_pars_fragment:Op,lights_pars_begin:Bp,lights_toon_fragment:kp,lights_toon_pars_fragment:Vp,lights_phong_fragment:Gp,lights_phong_pars_fragment:Hp,lights_physical_fragment:Wp,lights_physical_pars_fragment:Xp,lights_fragment_begin:qp,lights_fragment_maps:Yp,lights_fragment_end:Zp,lightprobes_pars_fragment:$p,logdepthbuf_fragment:Kp,logdepthbuf_pars_fragment:Jp,logdepthbuf_pars_vertex:Qp,logdepthbuf_vertex:jp,map_fragment:em,map_pars_fragment:tm,map_particle_fragment:nm,map_particle_pars_fragment:im,metalnessmap_fragment:sm,metalnessmap_pars_fragment:rm,morphinstance_vertex:am,morphcolor_vertex:om,morphnormal_vertex:lm,morphtarget_pars_vertex:cm,morphtarget_vertex:um,normal_fragment_begin:hm,normal_fragment_maps:dm,normal_pars_fragment:fm,normal_pars_vertex:pm,normal_vertex:mm,normalmap_pars_fragment:gm,clearcoat_normal_fragment_begin:vm,clearcoat_normal_fragment_maps:xm,clearcoat_pars_fragment:_m,iridescence_pars_fragment:ym,opaque_fragment:Mm,packing:Sm,premultiplied_alpha_fragment:bm,project_vertex:wm,dithering_fragment:Tm,dithering_pars_fragment:Am,roughnessmap_fragment:Em,roughnessmap_pars_fragment:Rm,shadowmap_pars_fragment:Cm,shadowmap_pars_vertex:Pm,shadowmap_vertex:Im,shadowmask_pars_fragment:Lm,skinbase_vertex:Nm,skinning_pars_vertex:Dm,skinning_vertex:Um,skinnormal_vertex:Fm,specularmap_fragment:Om,specularmap_pars_fragment:Bm,tonemapping_fragment:zm,tonemapping_pars_fragment:km,transmission_fragment:Vm,transmission_pars_fragment:Gm,uv_pars_fragment:Hm,uv_pars_vertex:Wm,uv_vertex:Xm,worldpos_vertex:qm,background_vert:Ym,background_frag:Zm,backgroundCube_vert:$m,backgroundCube_frag:Km,cube_vert:Jm,cube_frag:Qm,depth_vert:jm,depth_frag:e0,distance_vert:t0,distance_frag:n0,equirect_vert:i0,equirect_frag:s0,linedashed_vert:r0,linedashed_frag:a0,meshbasic_vert:o0,meshbasic_frag:l0,meshlambert_vert:c0,meshlambert_frag:u0,meshmatcap_vert:h0,meshmatcap_frag:d0,meshnormal_vert:f0,meshnormal_frag:p0,meshphong_vert:m0,meshphong_frag:g0,meshphysical_vert:v0,meshphysical_frag:x0,meshtoon_vert:_0,meshtoon_frag:y0,points_vert:M0,points_frag:S0,shadow_vert:b0,shadow_frag:w0,sprite_vert:T0,sprite_frag:A0},fa=class extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Wr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ss(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:Si});r.uniforms.tEquirect.value=t;let a=new Ut(s,r),l=t.minFilter;return t.minFilter===wn&&(t.minFilter=Kt),new fr(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},wl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new fr(1,10,null),this._boxMesh=new Ut(new ss(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===qi||e.mapping===us?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ih(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ih(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Tl(i,e,t){return new fa(i,{minFilter:wn,generateMipmaps:e,type:Tn,colorSpace:ws,depthBuffer:t})}function yr(i,e,t){return new Pn({name:i,uniforms:e,vertexShader:Tt.cube_vert,fragmentShader:t,side:yn,blending:Si,depthTest:!1,depthWrite:!1})}function Ih(i){return yr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lh(i){return yr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var E0=256,Nh=256,R0=512,eu=class{constructor(e){this._cubeMapGenerator=new wl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ml(6/r),16),E0),l=Math.min(2*a,Nh),o=2/l,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Tl(a,!1,!1),n.texture.minFilter=Kt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=C0());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/l),f.sourceSize.value=l,f.radius.value=a>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===qi||e.mapping===us?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ml(s),Nh),R0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Tl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function C0(){return yr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var He={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Ai={basic:{uniforms:An([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:An([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new St(0)},envMapIntensity:{value:1}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:An([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:An([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:An([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new St(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:An([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:An([He.points,He.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:An([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:An([He.common,He.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:An([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:An([He.sprite,He.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distance:{uniforms:An([He.common,He.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distance_vert,fragmentShader:Tt.distance_frag},shadow:{uniforms:An([He.lights,He.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};Ai.physical={uniforms:An([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var Sl={r:0,b:0,g:0},P0=new Rt,jh=new mt;jh.set(-1,0,0,0,1,0,0,0,1);function I0(i,e,t,n,s,r){let a=new St(0),l=s===!0?0:1,o,c,u=null,d=0,f=null,m=new WeakMap,p=null;function _(R){let A=R.isScene===!0?R.background:null;if(A&&A.isTexture){let x=A.mapping;(x===qi||x===us||x===ia||x===sa)&&R.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=g(R):A=e.get(A)}return A}function g(R){let A=R.background,x=m.get(R);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},m.set(R,x));let E=R.backgroundBlurriness;if(x.texture!==A||x.version!==A.pmremVersion||x.blurriness!==E){let C=A.image;if(!(C&&(A.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new eu(i)),x.renderTarget=p.fromTexture(A,E,x.renderTarget),x.texture!==A&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),A.addEventListener("dispose",x.onTextureDispose),x.texture=A),x.version=A.pmremVersion,x.blurriness=E}return x.renderTarget.texture}function v(R){let A=!1,x=_(R);x===null?T(a,l):x&&x.isColor&&(T(x,1),A=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(R,A){let x=_(A);x&&x.isCubeTexture?(c===void 0&&(c=new Ut(new ss(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:Fs(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(P0.makeRotationFromEuler(A.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jh),c.material.toneMapped=Et.getTransfer(x.colorSpace)!==Bt,(u!==x||d!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(o===void 0&&(o=new Ut(new vn(2,2),new Pn({name:"BackgroundMaterial",uniforms:Fs(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=x,o.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,o.material.toneMapped=Et.getTransfer(x.colorSpace)!==Bt,x.matrixAutoUpdate===!0&&x.updateMatrix(),o.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==i.toneMapping)&&(o.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),o.layers.enableAll(),R.unshift(o,o.geometry,o.material,0,0,null))}function T(R,A){R.getRGB(Sl,Hc(i)),t.buffers.color.setClear(Sl.r,Sl.g,Sl.b,A,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),m=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,A=1){a.set(R),l=A,T(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,T(a,l)},render:v,addToRenderList:y,dispose:S}}function L0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function l(D,k,U,V,H){let Y=!1,B=d(D,V,U,k);r!==B&&(r=B,c(r.object)),Y=m(D,V,U,H),Y&&p(D,V,U,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,S(D,k,U,V),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function o(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function d(D,k,U,V){let H=V.wireframe===!0,Y=n[k.id];Y===void 0&&(Y={},n[k.id]=Y);let B=D.isInstancedMesh===!0?D.id:0,se=Y[B];se===void 0&&(se={},Y[B]=se);let G=se[U.id];G===void 0&&(G={},se[U.id]=G);let ee=G[H];return ee===void 0&&(ee=f(o()),G[H]=ee),ee}function f(D){let k=[],U=[],V=[];for(let H=0;H<t;H++)k[H]=0,U[H]=0,V[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:U,attributeDivisors:V,object:D,attributes:{},index:null}}function m(D,k,U,V){let H=r.attributes,Y=k.attributes,B=0,se=U.getAttributes();for(let G in se)if(se[G].location>=0){let oe=H[G],Te=Y[G];if(Te===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(Te=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(Te=D.instanceColor)),oe===void 0||oe.attribute!==Te||Te&&oe.data!==Te.data)return!0;B++}return r.attributesNum!==B||r.index!==V}function p(D,k,U,V){let H={},Y=k.attributes,B=0,se=U.getAttributes();for(let G in se)if(se[G].location>=0){let oe=Y[G];oe===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(oe=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(oe=D.instanceColor));let Te={};Te.attribute=oe,oe&&oe.data&&(Te.data=oe.data),H[G]=Te,B++}r.attributes=H,r.attributesNum=B,r.index=V}function _(){let D=r.newAttributes;for(let k=0,U=D.length;k<U;k++)D[k]=0}function g(D){v(D,0)}function v(D,k){let U=r.newAttributes,V=r.enabledAttributes,H=r.attributeDivisors;U[D]=1,V[D]===0&&(i.enableVertexAttribArray(D),V[D]=1),H[D]!==k&&(i.vertexAttribDivisor(D,k),H[D]=k)}function y(){let D=r.newAttributes,k=r.enabledAttributes;for(let U=0,V=k.length;U<V;U++)k[U]!==D[U]&&(i.disableVertexAttribArray(U),k[U]=0)}function T(D,k,U,V,H,Y,B){B===!0?i.vertexAttribIPointer(D,k,U,H,Y):i.vertexAttribPointer(D,k,U,V,H,Y)}function S(D,k,U,V){_();let H=V.attributes,Y=U.getAttributes(),B=k.defaultAttributeValues;for(let se in Y){let G=Y[se];if(G.location>=0){let ee=H[se];if(ee===void 0&&(se==="instanceMatrix"&&D.instanceMatrix&&(ee=D.instanceMatrix),se==="instanceColor"&&D.instanceColor&&(ee=D.instanceColor)),ee!==void 0){let oe=ee.normalized,Te=ee.itemSize,Je=e.get(ee);if(Je===void 0)continue;let ne=Je.buffer,Ee=Je.type,Ne=Je.bytesPerElement,qe=Ee===i.INT||Ee===i.UNSIGNED_INT||ee.gpuType===zo;if(ee.isInterleavedBufferAttribute){let be=ee.data,Re=be.isInterleavedBuffer===!0?be.stride:be.itemSize,nt=ee.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let Ce=0;Ce<G.locationSize;Ce++)v(G.location+Ce,be.meshPerAttribute);D.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Ce=0;Ce<G.locationSize;Ce++)g(G.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Ce=0;Ce<G.locationSize;Ce++)T(G.location+Ce,Te/G.locationSize,Ee,oe,Re*Ne,(nt+Te/G.locationSize*Ce)*Ne,qe)}else{if(ee.isInstancedBufferAttribute){for(let be=0;be<G.locationSize;be++)v(G.location+be,ee.meshPerAttribute);D.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let be=0;be<G.locationSize;be++)g(G.location+be);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let be=0;be<G.locationSize;be++)T(G.location+be,Te/G.locationSize,Ee,oe,Te*Ne,Te/G.locationSize*be*Ne,qe)}}else if(B!==void 0){let oe=B[se];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(G.location,oe);break;case 3:i.vertexAttrib3fv(G.location,oe);break;case 4:i.vertexAttrib4fv(G.location,oe);break;default:i.vertexAttrib1fv(G.location,oe)}}}}y()}function R(){C();for(let D in n){let k=n[D];for(let U in k){let V=k[U];for(let H in V){let Y=V[H];for(let B in Y)u(Y[B].object),delete Y[B];delete V[H]}}delete n[D]}}function A(D){if(n[D.id]===void 0)return;let k=n[D.id];for(let U in k){let V=k[U];for(let H in V){let Y=V[H];for(let B in Y)u(Y[B].object),delete Y[B];delete V[H]}}delete n[D.id]}function x(D){for(let k in n){let U=n[k];for(let V in U){let H=U[V];if(H[D.id]===void 0)continue;let Y=H[D.id];for(let B in Y)u(Y[B].object),delete Y[B];delete H[D.id]}}}function E(D){for(let k in n){let U=n[k],V=D.isInstancedMesh===!0?D.id:0,H=U[V];if(H!==void 0){for(let Y in H){let B=H[Y];for(let se in B)u(B[se].object),delete B[se];delete H[Y]}delete U[V],Object.keys(U).length===0&&delete n[k]}}}function C(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:C,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function N0(i,e,t){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),t.update(c,n,1)}function a(o,c,u){u!==0&&(i.drawArraysInstanced(n,o,c,u),t.update(c,n,u))}function l(o,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,u);let f=0;for(let m=0;m<u;m++)f+=c[m];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function D0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==un&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let E=x===Tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==In&&x!==Dn&&!E&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=o(c);u!==c&&(ft("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:S,maxSamples:R,samples:A}}function U0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new si,l=new mt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,m){let p=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,v=i.get(d);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let y=r?0:n,T=y*4,S=v.clippingState||null;o.value=S,S=u(p,f,T,m);for(let R=0;R!==T;++R)S[R]=t[R];v.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,m,p){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=o.value,p!==!0||g===null){let v=m+_*4,y=f.matrixWorldInverse;l.getNormalMatrix(y),(g===null||g.length<v)&&(g=new Float32Array(v));for(let T=0,S=m;T!==_;++T,S+=4)a.copy(d[T]).applyMatrix4(y,l),a.normal.toArray(g,S),g[S+3]=a.constant}o.value=g,o.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var Dh=256,F0=3,O0=20,ed=256,td=16,B0=3,z0=new N,k0=new St,Al=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=z0}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=o.autoClear,f=o.autoClearColor,m=o.autoClearDepth,p=o.autoClearStencil,_=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null&&(e.background=o.getClearColor(k0));let g=new fr(n,s,u);return g.position.copy(l),g.update(o,e),o.autoClear=d,o.autoClearColor=f,o.autoClearDepth=m,o.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Dh,Ml(e))}_fromTexture(e,t){e.mapping===qi||e.mapping===us?this._setSize(e.image.length===0?Dh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Tl(e,!1,!1),n=Math.log2(e)-F0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Tl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=V0(),this._integrationMaterial=G0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/td);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-B0)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(ed*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=H0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function V0(){return yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ed}u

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
	`)}function G0(){return yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:td}},`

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
	`)}function H0(){return yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${O0}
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
	`)}function W0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,m=!1){return f==null?null:m?a(f):r(f)}function r(f){if(f&&f.isTexture){let m=f.mapping;if(m===ia||m===sa)if(e.has(f)){let p=e.get(f).texture;return l(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new fa(p.height);return _.fromEquirectangularTexture(i,f),e.set(f,_),f.addEventListener("dispose",c),l(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,p=m===ia||m===sa,_=m===qi||m===us;if(p||_){let g=t.get(f),v=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==v)return n===null&&(n=new Al(i)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let y=f.image;return p&&y&&y.height>0||_&&y&&o(y)?(n===null&&(n=new Al(i)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function l(f,m){return m===ia?f.mapping=qi:m===sa&&(f.mapping=us),f}function o(f){let m=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&m++;return m===p}function c(f){let m=f.target;m.removeEventListener("dispose",c);let p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function u(f){let m=f.target;m.removeEventListener("dispose",u);let p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function X0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&gi("WebGLRenderer: "+n+" extension not supported."),s}}}function q0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function l(p){o(p.target)}function o(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",l),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let g in _)e.update(_[g],i.ARRAY_BUFFER)}function d(p){let _=p.index,g=p.attributes.position,v=0;if(g===void 0)return;let y=_!==null?_.count:g.count-1,T=g.count>=65535?Gr:Vr,S=new T(Math.ceil(y/3)*6,1),R=S.array;if(_!==null){let x=_.array;v=_.version;for(let E=0,C=0;E<y;E+=3){let P=x[E+0],D=x[E+1],k=x[E+2];R[C++]=P,R[C++]=D,R[C++]=D,R[C++]=k,R[C++]=k,R[C++]=P}}else{v=g.version;for(let x=0,E=0;x<y;x+=3){let C=x+0,P=x+1,D=x+2;R[E++]=C,R[E++]=P,R[E++]=P,R[E++]=D,R[E++]=D,R[E++]=C}}S.version=v;let A=r.get(p);A&&e.remove(A),r.set(p,S)}function f(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&d(p)}else d(p);return r.get(p)}function m(){for(let p in s){let _=s[p].deref();_!==void 0&&o(_)}}return{get:c,update:u,getWireframeAttribute:f,dispose:m}}function Y0(i,e,t){let n;function s(d){n=d}let r,a;function l(d){r=d.type,a=d.bytesPerElement}function o(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*a,m),t.update(f,n,m))}function u(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let _=0;for(let g=0;g<m;g++)_+=f[g];t.update(_,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=u}function Z0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:dt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function $0(i,e,t){let n=new WeakMap,s=new pt;function r(a,l,o){let c=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(l);if(f===void 0||f.count!==d){let C=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let m=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],v=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],T=0;m===!0&&(T=1),p===!0&&(T=2),_===!0&&(T=3);let S=l.attributes.position.count*T,R=1;S>e.maxTextureSize&&(R=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let A=new Float32Array(S*R*4*d),x=new Ts(A,S,R,d);x.type=Dn,x.needsUpdate=!0;let E=T*4;for(let P=0;P<d;P++){let D=g[P],k=v[P],U=y[P],V=S*R*4*P;for(let H=0;H<D.count;H++){let Y=H*E;m===!0&&(s.fromBufferAttribute(D,H),A[V+Y+0]=s.x,A[V+Y+1]=s.y,A[V+Y+2]=s.z,A[V+Y+3]=0),p===!0&&(s.fromBufferAttribute(k,H),A[V+Y+4]=s.x,A[V+Y+5]=s.y,A[V+Y+6]=s.z,A[V+Y+7]=0),_===!0&&(s.fromBufferAttribute(U,H),A[V+Y+8]=s.x,A[V+Y+9]=s.y,A[V+Y+10]=s.z,A[V+Y+11]=U.itemSize===4?s.w:1)}}f={count:d,texture:x,size:new ge(S,R)},n.set(l,f),l.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let p=l.morphTargetsRelative?1:1-m;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function K0(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,f=e.get(c,d);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return f}function l(){r=new WeakMap}function o(c){let u=c.target;u.removeEventListener("dispose",o),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:l}}var J0={[yc]:"LINEAR_TONE_MAPPING",[Mc]:"REINHARD_TONE_MAPPING",[Sc]:"CINEON_TONE_MAPPING",[bc]:"ACES_FILMIC_TONE_MAPPING",[Tc]:"AGX_TONE_MAPPING",[Ac]:"NEUTRAL_TONE_MAPPING",[wc]:"CUSTOM_TONE_MAPPING"};function Q0(i,e,t,n,s,r){let a=new bn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,u=new kt;u.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Pt([0,2,0,0,2,0],2));let d=new So({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ut(u,d),m=new Uo(-1,1,1,-1,0,1),p=null,_=null,g=!1,v,y=null,T=[],S=!1,R=performance.now();this.setSize=function(A,x){a.setSize(A,x),l!==null&&l.setSize(A,x),o!==null&&o.setSize(A,x);for(let E=0;E<T.length;E++){let C=T[E];C.setSize&&C.setSize(A,x)}},this.setEffects=function(A){T=A,S=T.length>0&&T[0].isRenderPass===!0;let x=a.width,E=a.height;T.length>0&&l===null&&(l=new bn(x,E,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),o=new bn(x,E,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&T.some(P=>P.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new ri(x,E),r===!0&&(c.format=wi,c.type=Us)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let P=0;P<T.length;P++){let D=T[P];D.setSize&&D.setSize(x,E),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(A,x){if(g||A.toneMapping===bi&&T.length===0)return!1;if(y=x,x!==null){let E=x.width,C=x.height;(a.width!==E||a.height!==C)&&this.setSize(E,C)}return S===!1&&A.setRenderTarget(a),v=A.toneMapping,A.toneMapping=bi,!0},this.hasRenderPass=function(){return S},this.end=function(A){A.toneMapping=v,g=!0;let x=performance.now(),E=(x-R)/1e3;R=x;let C=a,P=l;for(let D=0;D<T.length;D++){let k=T[D];k.enabled!==!1&&(k.render(A,P,C,E),k.needsSwap!==!1&&(C=P,P=P===l?o:l))}if(p!==A.outputColorSpace||_!==A.toneMapping){p=A.outputColorSpace,_=A.toneMapping,d.defines={},Et.getTransfer(p)===Bt&&(d.defines.SRGB_TRANSFER="");let D=J0[_];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,A.setRenderTarget(y),A.render(f,m),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var nd=new _n,id=new ri(1,1),sd=new Xr(1),rd=new Ts,ad=new or,od=new Wr,Uh=[],Fh=[],Oh=new Float32Array(16),Bh=new Float32Array(9),zh=new Float32Array(4);function Mr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Uh[s];if(r===void 0&&(r=new Float32Array(s),Uh[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function fn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function pn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Rl(i,e){let t=Fh[e];t===void 0&&(t=new Int32Array(e),Fh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function j0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2fv(this.addr,e),pn(t,e)}}function tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;i.uniform3fv(this.addr,e),pn(t,e)}}function ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4fv(this.addr,e),pn(t,e)}}function ig(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;zh.set(n),i.uniformMatrix2fv(this.addr,!1,zh),pn(t,n)}}function sg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;Bh.set(n),i.uniformMatrix3fv(this.addr,!1,Bh),pn(t,n)}}function rg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;Oh.set(n),i.uniformMatrix4fv(this.addr,!1,Oh),pn(t,n)}}function ag(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2iv(this.addr,e),pn(t,e)}}function lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3iv(this.addr,e),pn(t,e)}}function cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4iv(this.addr,e),pn(t,e)}}function ug(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2uiv(this.addr,e),pn(t,e)}}function dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3uiv(this.addr,e),pn(t,e)}}function fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4uiv(this.addr,e),pn(t,e)}}function Cl(i){return i.version===0&&(i.compareFunction=zc,i.needsUpdate=!0),i}function pg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Cl(id):r=nd,t.setTexture2D(e||r,s)}function mg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ad,s)}function gg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Cl(sd):r=od,t.setTextureCube(e||r,s)}function vg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||rd,s)}function xg(i){switch(i){case 5126:return j0;case 35664:return eg;case 35665:return tg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return ag;case 35667:case 35671:return og;case 35668:case 35672:return lg;case 35669:case 35673:return cg;case 5125:return ug;case 36294:return hg;case 36295:return dg;case 36296:return fg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return vg}}function _g(i,e){i.uniform1fv(this.addr,e)}function yg(i,e){let t=Mr(e,this.size,2);i.uniform2fv(this.addr,t)}function Mg(i,e){let t=Mr(e,this.size,3);i.uniform3fv(this.addr,t)}function Sg(i,e){let t=Mr(e,this.size,4);i.uniform4fv(this.addr,t)}function bg(i,e){let t=Mr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function wg(i,e){let t=Mr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Tg(i,e){let t=Mr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ag(i,e){i.uniform1iv(this.addr,e)}function Eg(i,e){i.uniform2iv(this.addr,e)}function Rg(i,e){i.uniform3iv(this.addr,e)}function Cg(i,e){i.uniform4iv(this.addr,e)}function Pg(i,e){i.uniform1uiv(this.addr,e)}function Ig(i,e){i.uniform2uiv(this.addr,e)}function Lg(i,e){i.uniform3uiv(this.addr,e)}function Ng(i,e){i.uniform4uiv(this.addr,e)}function Dg(i,e,t){let n=this.cache,s=e.length,r=Rl(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Cl(id):a=nd;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function Ug(i,e,t){let n=this.cache,s=e.length,r=Rl(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ad,r[a])}function Fg(i,e,t){let n=this.cache,s=e.length,r=Rl(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Cl(sd):a=od;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function Og(i,e,t){let n=this.cache,s=e.length,r=Rl(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||rd,r[a])}function Bg(i){switch(i){case 5126:return _g;case 35664:return yg;case 35665:return Mg;case 35666:return Sg;case 35674:return bg;case 35675:return wg;case 35676:return Tg;case 5124:case 35670:return Ag;case 35667:case 35671:return Eg;case 35668:case 35672:return Rg;case 35669:case 35673:return Cg;case 5125:return Pg;case 36294:return Ig;case 36295:return Lg;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return Og}}var tu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=xg(t.type)}},nu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bg(t.type)}},iu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},Qc=/(\w+)(\])?(\[|\.)?/g;function kh(i,e){i.seq.push(e),i.map[e.id]=e}function zg(i,e,t){let n=i.name,s=n.length;for(Qc.lastIndex=0;;){let r=Qc.exec(n),a=Qc.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){kh(t,c===void 0?new tu(l,i,e):new nu(l,i,e));break}else{let d=t.map[l];d===void 0&&(d=new iu(l),kh(t,d)),t=d}}}var _r=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),o=e.getUniformLocation(t,l.name);zg(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Vh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var kg=37297,Vg=0;function Gg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var Gh=new mt;function Hg(i){Et._getMatrix(Gh,Et.workingColorSpace,i);let e=`mat3( ${Gh.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(i)){case Fr:return[e,"LinearTransferOETF"];case Bt:return[e,"sRGBTransferOETF"];default:return ft("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Gg(i.getShaderSource(e),l)}else return r}function Wg(i,e){let t=Hg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Xg={[yc]:"Linear",[Mc]:"Reinhard",[Sc]:"Cineon",[bc]:"ACESFilmic",[Tc]:"AgX",[Ac]:"Neutral",[wc]:"Custom"};function qg(i,e){let t=Xg[e];return t===void 0?(ft("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bl=new N;function Yg(){Et.getLuminanceCoefficients(bl);let i=bl.x.toFixed(4),e=bl.y.toFixed(4),t=bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function $g(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Kg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function da(i){return i!==""}function Wh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Xh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Jg=/^[ \t]*#include +<([\w\d./]+)>/gm;function su(i){return i.replace(Jg,Qg)}function Qg(i,e){let t=Tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return su(t)}var jg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qh(i){return i.replace(jg,ev)}function ev(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var tv={[na]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};function nv(i){return tv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var iv={[us]:"ENVMAP_MODE_REFRACTION"};function sv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":iv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var rv={[_c]:"ENVMAP_BLENDING_MULTIPLY",[oh]:"ENVMAP_BLENDING_MIX",[lh]:"ENVMAP_BLENDING_ADD"};function av(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":rv[i.combine]||"ENVMAP_BLENDING_NONE"}function ov(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,o=nv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=sv(t),d=av(t),f=Zg(t),m=$g(r),p=s.createProgram(),_,g,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(da).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(da).join(`
`),g.length>0&&(g+=`
`)):(_=[Yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),g=[Yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?Tt.tonemapping_pars_fragment:"",t.toneMapping!==bi?qg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,Wg("linearToOutputTexel",t.outputColorSpace),Yg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(da).join(`
`)),a=su(a),a=Wh(a,t),a=Xh(a,t),l=su(l),l=Wh(l,t),l=Xh(l,t),a=qh(a),l=qh(l),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===ds?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ds?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=v+_+a,T=v+g+l,S=Vh(s,s.VERTEX_SHADER,y),R=Vh(s,s.FRAGMENT_SHADER,T);s.attachShader(p,S),s.attachShader(p,R),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function A(P){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",k=s.getShaderInfoLog(S)||"",U=s.getShaderInfoLog(R)||"",V=D.trim(),H=k.trim(),Y=U.trim(),B=!0,se=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,R);else{let G=Hh(s,S,"vertex"),ee=Hh(s,R,"fragment");dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+G+`
`+ee)}else V!==""?ft("WebGLProgram: Program Info Log:",V):(H===""||Y==="")&&(se=!1);se&&(P.diagnostics={runnable:B,programLog:V,vertexShader:{log:H,prefix:_},fragmentShader:{log:Y,prefix:g}})}s.deleteShader(S),s.deleteShader(R),x=new _r(s,p),E=Kg(s,p)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,kg)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Vg++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=R,this}var lv=0,ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new au(e),t.set(e,n)),n}},au=class{constructor(e){this.id=lv++,this.code=e,this.usedTimes=0}};function cv(i){return i===hs||i===ca||i===ua}function uv(i,e,t,n,s,r){let a=new zr,l=new ru,o=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return o.add(x),x===0?"uv":`uv${x}`}function p(x,E,C,P,D,k){let U=P.fog,V=D.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=e.get(x.envMap||H,Y),se=f[x.type],G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&ft("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let ee=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,oe=ee!==void 0?ee.length:0,Te=0;V.morphAttributes.position!==void 0&&(Te=1),V.morphAttributes.normal!==void 0&&(Te=2),V.morphAttributes.color!==void 0&&(Te=3);let Je,ne,Ee,Ne;if(se){let Be=Ai[se];Je=Be.vertexShader,ne=Be.fragmentShader}else{Je=x.vertexShader,ne=x.fragmentShader;let Be=l.getVertexShaderStage(x),vt=l.getFragmentShaderStage(x);l.update(x,Be,vt),Ee=Be.id,Ne=vt.id}let qe=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),Re=D.isInstancedMesh===!0,nt=D.isBatchedMesh===!0,Ce=!!x.map,Ae=!!x.matcap,Xe=!!B,q=Xe&&B.isPMREMTexture===!0,ae=!!x.aoMap,he=!!x.lightMap,Le=!!x.bumpMap&&x.wireframe===!1,le=!!x.normalMap,Oe=!!x.displacementMap,Pe=!!x.emissiveMap,We=!!x.metalnessMap,Ge=!!x.roughnessMap,st=x.anisotropy>0,L=x.clearcoat>0,bt=x.diffuseRoughness>0,lt=x.dispersion>0,K=x.retroreflectivity>0,X=x.iridescence>0,pe=x.sheen>0,ce=x.transmission>0,we=st&&!!x.anisotropyMap,b=L&&!!x.clearcoatMap,M=L&&!!x.clearcoatNormalMap,z=L&&!!x.clearcoatRoughnessMap,re=bt&&!!x.diffuseRoughnessMap,J=X&&!!x.iridescenceMap,me=X&&!!x.iridescenceThicknessMap,ue=pe&&!!x.sheenColorMap,Q=pe&&!!x.sheenRoughnessMap,te=!!x.specularMap,de=!!x.specularColorMap,_e=!!x.specularIntensityMap,I=ce&&!!x.transmissionMap,ie=ce&&!!x.thicknessMap,fe=!!x.gradientMap,ye=!!x.alphaMap,Ue=x.alphaTest>0,ze=!!x.alphaHash,ct=!!x.extensions,xe=bi;x.toneMapped&&(qe===null||qe.isXRRenderTarget===!0)&&(xe=i.toneMapping);let _t=q?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Qe={shaderID:se,shaderType:x.type,shaderName:x.name,vertexShader:Je,fragmentShader:ne,defines:x.defines,customVertexShaderID:Ee,customFragmentShaderID:Ne,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:nt,batchingColor:nt&&D._colorsTexture!==null,instancing:Re,instancingColor:Re&&D.instanceColor!==null,instancingMorph:Re&&D.morphTexture!==null,outputColorSpace:qe===null?i.outputColorSpace:qe.isXRRenderTarget===!0?qe.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ce,matcap:Ae,envMap:Xe,envMapMode:Xe&&B.mapping,envMapPMREM:q,envMapMaxLod:q?_t.length-1:null,envMapSize:q?_t[0].width:null,aoMap:ae,lightMap:he,bumpMap:Le,normalMap:le,displacementMap:Oe,emissiveMap:Pe,normalMapObjectSpace:le&&x.normalMapType===hh,normalMapTangentSpace:le&&x.normalMapType===Fc,packedNormalMap:le&&x.normalMapType===Fc&&cv(x.normalMap.format),metalnessMap:We,roughnessMap:Ge,anisotropy:st,anisotropyMap:we,clearcoat:L,clearcoatMap:b,clearcoatNormalMap:M,clearcoatRoughnessMap:z,diffuseRoughness:bt,diffuseRoughnessMap:re,dispersion:lt,retroreflection:K,iridescence:X,iridescenceMap:J,iridescenceThicknessMap:me,sheen:pe,sheenColorMap:ue,sheenRoughnessMap:Q,specularMap:te,specularColorMap:de,specularIntensityMap:_e,transmission:ce,transmissionMap:I,thicknessMap:ie,gradientMap:fe,opaque:x.transparent===!1&&x.blending===gr&&x.alphaToCoverage===!1,alphaMap:ye,alphaTest:Ue,alphaHash:ze,combine:x.combine,mapUv:Ce&&m(x.map.channel),aoMapUv:ae&&m(x.aoMap.channel),lightMapUv:he&&m(x.lightMap.channel),bumpMapUv:Le&&m(x.bumpMap.channel),normalMapUv:le&&m(x.normalMap.channel),displacementMapUv:Oe&&m(x.displacementMap.channel),emissiveMapUv:Pe&&m(x.emissiveMap.channel),metalnessMapUv:We&&m(x.metalnessMap.channel),roughnessMapUv:Ge&&m(x.roughnessMap.channel),anisotropyMapUv:we&&m(x.anisotropyMap.channel),clearcoatMapUv:b&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&m(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&m(x.diffuseRoughnessMap.channel),iridescenceMapUv:J&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:me&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&m(x.sheenRoughnessMap.channel),specularMapUv:te&&m(x.specularMap.channel),specularColorMapUv:de&&m(x.specularColorMap.channel),specularIntensityMapUv:_e&&m(x.specularIntensityMap.channel),transmissionMapUv:I&&m(x.transmissionMap.channel),thicknessMapUv:ie&&m(x.thicknessMap.channel),alphaMapUv:ye&&m(x.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(le||st),vertexNormals:!!V.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!V.attributes.uv&&(Ce||ye),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||V.attributes.normal===void 0&&le===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:be,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:Te,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Be=>Be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:Ce&&x.map.isVideoTexture===!0&&Et.getTransfer(x.map.colorSpace)===Bt,decodeVideoTextureEmissive:Pe&&x.emissiveMap.isVideoTexture===!0&&Et.getTransfer(x.emissiveMap.colorSpace)===Bt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===It,flipSided:x.side===yn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ct&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&x.extensions.multiDraw===!0||nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Qe.vertexUv1s=o.has(1),Qe.vertexUv2s=o.has(2),Qe.vertexUv3s=o.has(3),o.clear(),Qe}function _(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)E.push(C),E.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(g(E,x),v(E,x)),E.push(x.customProgramCacheKey),E.join()}function g(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function v(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let E=f[x.type],C;if(E){let P=Ai[E];C=Rh.clone(P.uniforms)}else C=x.uniforms;return C}function T(x,E){let C=u.get(E);return C!==void 0?++C.usedTimes:(C=new ov(i,E,x,s),c.push(C),u.set(E,C)),C}function S(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function R(x){l.remove(x)}function A(){l.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:T,releaseProgram:S,releaseShaderCache:R,programs:c,dispose:A}}function hv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function dv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Zh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $h(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function l(f,m,p,_,g,v){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:m,material:p,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:g,group:v},i[e]=y):(y.id=f.id,y.object=f,y.geometry=m,y.material=p,y.materialVariant=a(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=g,y.group=v),e++,y}function o(f,m,p,_,g,v,y){y.reversedDepth===!0&&(g=-g);let T=l(f,m,p,_,g,v);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):t.push(T)}function c(f,m,p,_,g,v){let y=l(f,m,p,_,g,v);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function u(f,m){t.length>1&&t.sort(f||dv),n.length>1&&n.sort(m||Zh),s.length>1&&s.sort(m||Zh)}function d(){for(let f=e,m=i.length;f<m;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:d,sort:u}}function fv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new $h,i.set(n,[a])):s>=r.length?(a=new $h,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function pv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new St};break;case"SpotLight":t={position:new N,direction:new N,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new St,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new St,groundColor:new St};break;case"RectAreaLight":t={color:new St,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function mv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var gv=0;function vv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function xv(i){let e=new pv,t=mv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new Rt,a=new Rt;function l(c){let u=0,d=0,f=0,m=0,p=0,_=0,g=0,v=0,y=0,T=0,S=0,R=0,A=0,x=0,E=0,C=0;c.sort(vv);for(let D=0,k=c.length;D<k;D++){let U=c[D],V=U.color,H=U.intensity,Y=U.distance,B=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===hs?B=U.shadow.map.texture:B=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=V.r*H,d+=V.g*H,f+=V.b*H;else if(U.isSunLight){let se=e.get(U);if(se.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let G=U.shadow,ee=t.get(U);ee.shadowIntensity=G.intensity,ee.shadowBias=G.bias,ee.shadowNormalBias=G.normalBias,ee.shadowRadius=G.radius,ee.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[p]=ee,n.sunShadowMap[p]=B;let oe=G.getViewportCount();for(let Te=0;Te<oe;Te++)n.sunShadowMatrix[_+Te]=G.getMatrix(Te),n.sunShadowCascade[_+Te]=G._cascadeData[Te];_+=oe,p++}n.sun[m]=se,m++}else if(U.isDirectionalLight){let se=e.get(U);if(se.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let G=U.shadow,ee=t.get(U);ee.shadowIntensity=G.intensity,ee.shadowBias=G.bias,ee.shadowNormalBias=G.normalBias,ee.shadowRadius=G.radius,ee.shadowMapSize=G.mapSize,n.directionalShadow[g]=ee,n.directionalShadowMap[g]=B,n.directionalShadowMatrix[g]=U.shadow.matrix,R++}n.directional[g]=se,g++}else if(U.isSpotLight){let se=e.get(U);se.position.setFromMatrixPosition(U.matrixWorld),se.color.copy(V).multiplyScalar(H),se.distance=Y,se.coneCos=Math.cos(U.angle),se.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),se.decay=U.decay,n.spot[y]=se;let G=U.shadow;if(U.map&&(n.spotLightMap[E]=U.map,E++,G.updateMatrices(U),U.castShadow&&C++),n.spotLightMatrix[y]=G.matrix,U.castShadow){let ee=t.get(U);ee.shadowIntensity=G.intensity,ee.shadowBias=G.bias,ee.shadowNormalBias=G.normalBias,ee.shadowRadius=G.radius,ee.shadowMapSize=G.mapSize,n.spotShadow[y]=ee,n.spotShadowMap[y]=B,x++}y++}else if(U.isRectAreaLight){let se=e.get(U);se.color.copy(V).multiplyScalar(H),se.halfWidth.set(U.width*.5,0,0),se.halfHeight.set(0,U.height*.5,0),n.rectArea[T]=se,T++}else if(U.isPointLight){let se=e.get(U);if(se.color.copy(U.color).multiplyScalar(U.intensity),se.distance=U.distance,se.decay=U.decay,U.castShadow){let G=U.shadow,ee=t.get(U);ee.shadowIntensity=G.intensity,ee.shadowBias=G.bias,ee.shadowNormalBias=G.normalBias,ee.shadowRadius=G.radius,ee.shadowMapSize=G.mapSize,ee.shadowCameraNear=G.camera.near,ee.shadowCameraFar=G.camera.far,n.pointShadow[v]=ee,n.pointShadowMap[v]=B,n.pointShadowMatrix[v]=U.shadow.matrix,A++}n.point[v]=se,v++}else if(U.isHemisphereLight){let se=e.get(U);se.skyColor.copy(U.color).multiplyScalar(H),se.groundColor.copy(U.groundColor).multiplyScalar(H),n.hemi[S]=se,S++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let P=n.hash;(P.sunLength!==m||P.directionalLength!==g||P.pointLength!==v||P.spotLength!==y||P.rectAreaLength!==T||P.hemiLength!==S||P.numSunShadows!==p||P.numDirectionalShadows!==R||P.numPointShadows!==A||P.numSpotShadows!==x||P.numSpotMaps!==E)&&(n.sun.length=m,n.directional.length=g,n.spot.length=y,n.rectArea.length=T,n.point.length=v,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+E-C,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=C,P.sunLength=m,P.directionalLength=g,P.pointLength=v,P.spotLength=y,P.rectAreaLength=T,P.hemiLength=S,P.numSunShadows=p,P.numDirectionalShadows=R,P.numPointShadows=A,P.numSpotShadows=x,P.numSpotMaps=E,n.version=gv++)}function o(c,u){let d=0,f=0,m=0,p=0,_=0,g=0,v=u.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let S=c[y];if(S.isSunLight){let R=n.sun[d];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(v),d++}else if(S.isDirectionalLight){let R=n.directional[f];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(v),f++}else if(S.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(v),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(v),p++}else if(S.isRectAreaLight){let R=n.rectArea[_];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(v),a.identity(),r.copy(S.matrixWorld),r.premultiply(v),a.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let R=n.point[m];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(v),m++}else if(S.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(v),g++}}}return{setup:l,setupView:o,state:n}}function Kh(i){let e=new xv(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function l(d){n.push(d)}function o(){e.setup(t),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function _v(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new Kh(i),e.set(s,[l])):r>=a.length?(l=new Kh(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mv=`uniform sampler2D shadow_pass;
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
}`,Sv=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],bv=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Jh=new Rt,ha=new N,jc=new N;function wv(i,e,t){let n=new Es,s=new ge,r=new ge,a=new pt,l=new bo,o=new wo,c={},u=t.maxTextureSize,d={[ls]:yn,[yn]:ls,[It]:It},f=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:yv,fragmentShader:Mv}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let p=new kt;p.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ut(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=na;let v=this.type;this.render=function(A,x,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===Wu&&(ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=na);let C=i.getRenderTarget(),P=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Si),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let U=v!==this.type;U&&x.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(H=>H.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,H=A.length;V<H;V++){let Y=A[V],B=Y.shadow;if(B===void 0){ft("WebGLShadowMap:",Y,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let se=B.getFrameExtents();s.multiply(se),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/se.x),s.x=r.x*se.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/se.y),s.y=r.y*se.y,B.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=G,B.map===null||U===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===mr){if(Y.isPointLight){ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new bn(s.x,s.y,{format:hs,type:Tn,minFilter:Kt,magFilter:Kt,generateMipmaps:!1}),B.map.texture.name=Y.name+".shadowMap",B.map.depthTexture=new ri(s.x,s.y,Dn),B.map.depthTexture.name=Y.name+".shadowMapDepth",B.map.depthTexture.format=vi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Gt,B.map.depthTexture.magFilter=Gt}else Y.isPointLight?(B.map=new fa(s.x),B.map.depthTexture=new Xr(s.x,Wn)):(B.map=new bn(s.x,s.y),B.map.depthTexture=new ri(s.x,s.y,Wn)),B.map.depthTexture.name=Y.name+".shadowMap",B.map.depthTexture.format=vi,this.type===na?(B.map.depthTexture.compareFunction=G?Bc:Oc,B.map.depthTexture.minFilter=Kt,B.map.depthTexture.magFilter=Kt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Gt,B.map.depthTexture.magFilter=Gt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let ee=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();Y.isPointLight!==!0&&B.updateMatrices(Y,E);let oe=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:E.layers;for(let Te=0;Te<ee;Te++){let Je=B.getCamera(Te);if(Y.isPointLight){let ne=B.camera,Ee=B.matrix,Ne=Y.distance||ne.far;Ne!==ne.far&&(ne.far=Ne,ne.updateProjectionMatrix()),ha.setFromMatrixPosition(Y.matrixWorld),ne.position.copy(ha),jc.copy(ne.position),jc.add(Sv[Te]),ne.up.copy(bv[Te]),ne.lookAt(jc),ne.updateMatrixWorld(),Ee.makeTranslation(-ha.x,-ha.y,-ha.z),Jh.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Jh,ne.coordinateSystem,ne.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,Te),i.clear();else{Te===0&&(i.setRenderTarget(B.map),i.clear());let ne=B.getViewport(Te);a.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),k.viewport(a)}n=B.getFrustum(Te),S(x,E,Je,Y,oe,this.type)}B.isPointLightShadow!==!0&&this.type===mr&&y(B,E),B.needsUpdate=!1}v=this.type,g.needsUpdate=!1,i.setRenderTarget(C,P,D)};function y(A,x){let E=e.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null?A.mapPass=new bn(s.x,s.y,{format:hs,type:Tn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(x,null,E,f,_,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value.set(A.map.width,A.map.height),m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(x,null,E,m,_,null)}function T(A,x,E,C){let P=null,D=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)P=D;else if(P=E.isPointLight===!0?o:l,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let k=P.uuid,U=x.uuid,V=c[k];V===void 0&&(V={},c[k]=V);let H=V[U];H===void 0&&(H=P.clone(),V[U]=H,x.addEventListener("dispose",R)),P=H}if(P.visible=x.visible,P.wireframe=x.wireframe,C===mr?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:d[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,E.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let k=i.properties.get(P);k.light=E}return P}function S(A,x,E,C,P,D){if(A.visible===!1)return;if(A.layers.test(P)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&D===mr)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let V=e.update(A),H=A.material;if(Array.isArray(H)){let Y=V.groups;for(let B=0,se=Y.length;B<se;B++){let G=Y[B],ee=H[G.materialIndex];if(ee&&ee.visible){let oe=T(A,ee,C,D);A.onBeforeShadow(i,A,x,E,V,oe,G),i.renderBufferDirect(E,null,V,oe,A,G),A.onAfterShadow(i,A,x,E,V,oe,G)}}}else if(H.visible){let Y=T(A,H,C,D);A.onBeforeShadow(i,A,x,E,V,Y,null),i.renderBufferDirect(E,null,V,Y,A,null),A.onAfterShadow(i,A,x,E,V,Y,null)}}let U=A.children;for(let V=0,H=U.length;V<H;V++)S(U[V],x,E,C,P,D)}function R(A){A.target.removeEventListener("dispose",R);for(let E in c){let C=c[E],P=A.target.uuid;P in C&&(C[P].dispose(),delete C[P])}}}function Tv(i,e){function t(){let I=!1,ie=new pt,fe=null,ye=new pt(0,0,0,0);return{setMask:function(Ue){fe!==Ue&&!I&&(i.colorMask(Ue,Ue,Ue,Ue),fe=Ue)},setLocked:function(Ue){I=Ue},setClear:function(Ue,ze,ct,xe,_t){_t===!0&&(Ue*=xe,ze*=xe,ct*=xe),ie.set(Ue,ze,ct,xe),ye.equals(ie)===!1&&(i.clearColor(Ue,ze,ct,xe),ye.copy(ie))},reset:function(){I=!1,fe=null,ye.set(-1,0,0,0)}}}function n(){let I=!1,ie=!1,fe=null,ye=null,Ue=null;return{setReversed:function(ze){if(ie!==ze){let ct=e.get("EXT_clip_control");ze?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT),ie=ze;let xe=Ue;Ue=null,this.setClear(xe)}},getReversed:function(){return ie},setTest:function(ze){ze?be(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(ze){fe!==ze&&!I&&(i.depthMask(ze),fe=ze)},setFunc:function(ze){if(ie&&(ze=Sh[ze]),ye!==ze){switch(ze){case no:i.depthFunc(i.NEVER);break;case ir:i.depthFunc(i.ALWAYS);break;case io:i.depthFunc(i.LESS);break;case sr:i.depthFunc(i.LEQUAL);break;case so:i.depthFunc(i.EQUAL);break;case ro:i.depthFunc(i.GEQUAL);break;case ao:i.depthFunc(i.GREATER);break;case oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=ze}},setLocked:function(ze){I=ze},setClear:function(ze){Ue!==ze&&(Ue=ze,ie&&(ze=1-ze),i.clearDepth(ze))},reset:function(){I=!1,fe=null,ye=null,Ue=null,ie=!1}}}function s(){let I=!1,ie=null,fe=null,ye=null,Ue=null,ze=null,ct=null,xe=null,_t=null;return{setTest:function(Qe){I||(Qe?be(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(Qe){ie!==Qe&&!I&&(i.stencilMask(Qe),ie=Qe)},setFunc:function(Qe,Be,vt){(fe!==Qe||ye!==Be||Ue!==vt)&&(i.stencilFunc(Qe,Be,vt),fe=Qe,ye=Be,Ue=vt)},setOp:function(Qe,Be,vt){(ze!==Qe||ct!==Be||xe!==vt)&&(i.stencilOp(Qe,Be,vt),ze=Qe,ct=Be,xe=vt)},setLocked:function(Qe){I=Qe},setClear:function(Qe){_t!==Qe&&(i.clearStencil(Qe),_t=Qe)},reset:function(){I=!1,ie=null,fe=null,ye=null,Ue=null,ze=null,ct=null,xe=null,_t=null}}}let r=new t,a=new n,l=new s,o={},c=new WeakMap,u={},d={},f={},m=new WeakMap,p=[],_=null,g=!1,v=null,y=null,T=null,S=null,R=null,A=null,x=null,E=new St(0,0,0),C=0,P=!1,D=null,k=null,U=null,V=null,H=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,se=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=se>=1):G.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=se>=2);let ee=null,oe={},Te=i.getParameter(i.SCISSOR_BOX),Je=i.getParameter(i.VIEWPORT),ne=new pt().fromArray(Te),Ee=new pt().fromArray(Je);function Ne(I,ie,fe,ye){let Ue=new Uint8Array(4),ze=i.createTexture();i.bindTexture(I,ze),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ct=0;ct<fe;ct++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,Ue):i.texImage2D(ie+ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ue);return ze}let qe={};qe[i.TEXTURE_2D]=Ne(i.TEXTURE_2D,i.TEXTURE_2D,1),qe[i.TEXTURE_CUBE_MAP]=Ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),qe[i.TEXTURE_2D_ARRAY]=Ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),qe[i.TEXTURE_3D]=Ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),be(i.DEPTH_TEST),a.setFunc(sr),le(!1),Oe(pc),be(i.CULL_FACE),he(Si);function be(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function Re(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function nt(I,ie){return I===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===ie&&f[i.READ_FRAMEBUFFER]===ie?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ie),f[i.DRAW_FRAMEBUFFER]=ie,f[i.READ_FRAMEBUFFER]=ie,!0):f[I]===ie?!1:(i.bindFramebuffer(I,ie),f[I]=ie,!0)}function Ce(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),f[I]||null}function Ae(I,ie){let fe=p,ye=!1;if(I){fe=m.get(ie),fe===void 0&&(fe=[],m.set(ie,fe));let Ue=I.textures;if(fe.length!==Ue.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let ze=0,ct=Ue.length;ze<ct;ze++)fe[ze]=i.COLOR_ATTACHMENT0+ze;fe.length=Ue.length,ye=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,ye=!0);ye&&i.drawBuffers(fe)}function Xe(I){return _!==I?(i.useProgram(I),_=I,!0):!1}let q={[Ds]:i.FUNC_ADD,[Xu]:i.FUNC_SUBTRACT,[qu]:i.FUNC_REVERSE_SUBTRACT};q[Yu]=i.MIN,q[Zu]=i.MAX;let ae={[$u]:i.ZERO,[Hn]:i.ONE,[Ku]:i.SRC_COLOR,[xc]:i.SRC_ALPHA,[nh]:i.SRC_ALPHA_SATURATE,[eh]:i.DST_COLOR,[Qu]:i.DST_ALPHA,[Ju]:i.ONE_MINUS_SRC_COLOR,[cs]:i.ONE_MINUS_SRC_ALPHA,[th]:i.ONE_MINUS_DST_COLOR,[ju]:i.ONE_MINUS_DST_ALPHA,[ih]:i.CONSTANT_COLOR,[sh]:i.ONE_MINUS_CONSTANT_COLOR,[rh]:i.CONSTANT_ALPHA,[ah]:i.ONE_MINUS_CONSTANT_ALPHA};function he(I,ie,fe,ye,Ue,ze,ct,xe,_t,Qe){if(I===Si){g===!0&&(Re(i.BLEND),g=!1);return}if(g===!1&&(be(i.BLEND),g=!0),I!==oi){if(I!==v||Qe!==P){if((y!==Ds||R!==Ds)&&(i.blendEquation(i.FUNC_ADD),y=Ds,R=Ds),Qe)switch(I){case gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mc:i.blendFunc(i.ONE,i.ONE);break;case gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:dt("WebGLState: Invalid blending: ",I);break}else switch(I){case gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gc:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vc:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",I);break}T=null,S=null,A=null,x=null,E.set(0,0,0),C=0,v=I,P=Qe}return}Ue=Ue||ie,ze=ze||fe,ct=ct||ye,(ie!==y||Ue!==R)&&(i.blendEquationSeparate(q[ie],q[Ue]),y=ie,R=Ue),(fe!==T||ye!==S||ze!==A||ct!==x)&&(i.blendFuncSeparate(ae[fe],ae[ye],ae[ze],ae[ct]),T=fe,S=ye,A=ze,x=ct),(xe.equals(E)===!1||_t!==C)&&(i.blendColor(xe.r,xe.g,xe.b,_t),E.copy(xe),C=_t),v=I,P=!1}function Le(I,ie){I.side===It?Re(i.CULL_FACE):be(i.CULL_FACE);let fe=I.side===yn;ie&&(fe=!fe),le(fe),I.blending===gr&&I.transparent===!1?he(Si):he(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ye=I.stencilWrite;l.setTest(ye),ye&&(l.setMask(I.stencilWriteMask),l.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),l.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),We(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?be(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(I){D!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),D=I)}function Oe(I){I!==Gu?(be(i.CULL_FACE),I!==k&&(I===pc?i.cullFace(i.BACK):I===Hu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),k=I}function Pe(I){I!==U&&(B&&i.lineWidth(I),U=I)}function We(I,ie,fe){I?(be(i.POLYGON_OFFSET_FILL),(V!==ie||H!==fe)&&(V=ie,H=fe,a.getReversed()&&(ie=-ie,fe=-fe),i.polygonOffset(ie,fe))):Re(i.POLYGON_OFFSET_FILL)}function Ge(I){I?be(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function st(I){I===void 0&&(I=i.TEXTURE0+Y-1),ee!==I&&(i.activeTexture(I),ee=I)}function L(I,ie,fe){fe===void 0&&(ee===null?fe=i.TEXTURE0+Y-1:fe=ee);let ye=oe[fe];ye===void 0&&(ye={type:void 0,texture:void 0},oe[fe]=ye),(ye.type!==I||ye.texture!==ie)&&(ee!==fe&&(i.activeTexture(fe),ee=fe),i.bindTexture(I,ie||qe[I]),ye.type=I,ye.texture=ie)}function bt(){let I=oe[ee];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function lt(){try{i.compressedTexImage2D(...arguments)}catch(I){dt("WebGLState:",I)}}function K(){try{i.compressedTexImage3D(...arguments)}catch(I){dt("WebGLState:",I)}}function X(){try{i.texSubImage2D(...arguments)}catch(I){dt("WebGLState:",I)}}function pe(){try{i.texSubImage3D(...arguments)}catch(I){dt("WebGLState:",I)}}function ce(){try{i.compressedTexSubImage2D(...arguments)}catch(I){dt("WebGLState:",I)}}function we(){try{i.compressedTexSubImage3D(...arguments)}catch(I){dt("WebGLState:",I)}}function b(){try{i.texStorage2D(...arguments)}catch(I){dt("WebGLState:",I)}}function M(){try{i.texStorage3D(...arguments)}catch(I){dt("WebGLState:",I)}}function z(){try{i.texImage2D(...arguments)}catch(I){dt("WebGLState:",I)}}function re(){try{i.texImage3D(...arguments)}catch(I){dt("WebGLState:",I)}}function J(I){return d[I]!==void 0?d[I]:i.getParameter(I)}function me(I,ie){d[I]!==ie&&(i.pixelStorei(I,ie),d[I]=ie)}function ue(I){ne.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),ne.copy(I))}function Q(I){Ee.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Ee.copy(I))}function te(I,ie){let fe=c.get(ie);fe===void 0&&(fe=new WeakMap,c.set(ie,fe));let ye=fe.get(I);ye===void 0&&(ye=i.getUniformBlockIndex(ie,I.name),i.uniformBlockBinding(ie,ye,ye),fe.set(I,ye))}function de(I,ie,fe){let Ue=c.get(ie).get(I);o[Ue]!==fe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ue,fe),o[Ue]=fe)}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},ee=null,oe={},f={},o={},m=new WeakMap,p=[],_=null,g=!1,v=null,y=null,T=null,S=null,R=null,A=null,x=null,E=new St(0,0,0),C=0,P=!1,D=null,k=null,U=null,V=null,H=null,ne.set(0,0,i.canvas.width,i.canvas.height),Ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:be,disable:Re,bindFramebuffer:nt,getBoundFramebuffer:Ce,drawBuffers:Ae,useProgram:Xe,setBlending:he,setMaterial:Le,setFlipSided:le,setCullFace:Oe,setLineWidth:Pe,setPolygonOffset:We,setScissorTest:Ge,activeTexture:st,bindTexture:L,unbindTexture:bt,compressedTexImage2D:lt,compressedTexImage3D:K,texImage2D:z,texImage3D:re,pixelStorei:me,getParameter:J,updateUBOMapping:te,uniformBlockBinding:de,texStorage2D:b,texStorage3D:M,texSubImage2D:X,texSubImage3D:pe,compressedTexSubImage2D:ce,compressedTexSubImage3D:we,scissor:ue,viewport:Q,reset:_e}}function Av(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,u=new WeakMap,d=new Set,f,m=new WeakMap,p=new Set,_=new FinalizationRegistry(b=>p.delete(b)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(b,M){return g?new OffscreenCanvas(b,M):Br("canvas")}function y(b,M,z){let re=1,J=we(b);if((J.width>z||J.height>z)&&(re=z/Math.max(J.width,J.height)),re<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let me=Math.floor(re*J.width),ue=Math.floor(re*J.height);f===void 0&&(f=v(me,ue));let Q=M?v(me,ue):f;return Q.width=me,Q.height=ue,Q.getContext("2d").drawImage(b,0,0,me,ue),ft("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+me+"x"+ue+")."),Q}else return"data"in b&&ft("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),b;return b}function T(b){return b.type===Dn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function S(b){i.generateMipmap(b)}function R(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(b,M,z,re,J,me=!1){if(b!==null){if(i[b]!==void 0)return i[b];ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ue;re&&(ue=e.get("EXT_texture_norm16"),ue||ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=M;if(M===i.RED&&(z===i.FLOAT&&(Q=i.R32F),z===i.HALF_FLOAT&&(Q=i.R16F),z===i.UNSIGNED_BYTE&&(Q=i.R8),z===i.UNSIGNED_SHORT&&ue&&(Q=ue.R16_EXT),z===i.SHORT&&ue&&(Q=ue.R16_SNORM_EXT)),M===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Q=i.R8UI),z===i.UNSIGNED_SHORT&&(Q=i.R16UI),z===i.UNSIGNED_INT&&(Q=i.R32UI),z===i.BYTE&&(Q=i.R8I),z===i.SHORT&&(Q=i.R16I),z===i.INT&&(Q=i.R32I)),M===i.RG&&(z===i.FLOAT&&(Q=i.RG32F),z===i.HALF_FLOAT&&(Q=i.RG16F),z===i.UNSIGNED_BYTE&&(Q=i.RG8),z===i.UNSIGNED_SHORT&&ue&&(Q=ue.RG16_EXT),z===i.SHORT&&ue&&(Q=ue.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Q=i.RG8UI),z===i.UNSIGNED_SHORT&&(Q=i.RG16UI),z===i.UNSIGNED_INT&&(Q=i.RG32UI),z===i.BYTE&&(Q=i.RG8I),z===i.SHORT&&(Q=i.RG16I),z===i.INT&&(Q=i.RG32I)),M===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),z===i.UNSIGNED_INT&&(Q=i.RGB32UI),z===i.BYTE&&(Q=i.RGB8I),z===i.SHORT&&(Q=i.RGB16I),z===i.INT&&(Q=i.RGB32I)),M===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),z===i.UNSIGNED_INT&&(Q=i.RGBA32UI),z===i.BYTE&&(Q=i.RGBA8I),z===i.SHORT&&(Q=i.RGBA16I),z===i.INT&&(Q=i.RGBA32I)),M===i.RGB&&(z===i.UNSIGNED_SHORT&&ue&&(Q=ue.RGB16_EXT),z===i.SHORT&&ue&&(Q=ue.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),M===i.RGBA){let te=me?Fr:Et.getTransfer(J);z===i.FLOAT&&(Q=i.RGBA32F),z===i.HALF_FLOAT&&(Q=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Q=te===Bt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&ue&&(Q=ue.RGBA16_EXT),z===i.SHORT&&ue&&(Q=ue.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(b,M){let z;return b?M===null||M===Wn||M===Us?z=i.DEPTH24_STENCIL8:M===Dn?z=i.DEPTH32F_STENCIL8:M===vr&&(z=i.DEPTH24_STENCIL8,ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Wn||M===Us?z=i.DEPTH_COMPONENT24:M===Dn?z=i.DEPTH_COMPONENT32F:M===vr&&(z=i.DEPTH_COMPONENT16),z}function E(b,M){return T(b)===!0||b.isFramebufferTexture&&b.minFilter!==Gt&&b.minFilter!==Kt?Math.log2(Math.max(M.width,M.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?M.mipmaps.length:1}function C(b){let M=new WeakRef(b);n.get(b).__ref=M,p.add(M),_.register(b,M,M)}function P(b){let M=n.get(b).__ref;M!==void 0&&(p.delete(M),_.unregister(M))}function D(b){U(b.target)}function k(b){V(b.target)}function U(b){b.removeEventListener("dispose",D),P(b),Y(b),b.isVideoTexture&&u.delete(b),b.isHTMLTexture&&d.delete(b)}function V(b){b.removeEventListener("dispose",k),P(b),se(b)}function H(){for(let b of p){let M=b.deref();M!==void 0&&(M.isRenderTarget===!0?V(M):U(M))}p.clear(),d.clear()}function Y(b){let M=n.get(b);if(M.__webglInit===void 0)return;let z=b.source,re=m.get(z);if(re){let J=re[M.__cacheKey];J.usedTimes--,J.usedTimes===0&&B(b),Object.keys(re).length===0&&m.delete(z)}n.remove(b)}function B(b){let M=n.get(b);i.deleteTexture(M.__webglTexture);let z=b.source,re=m.get(z);delete re[M.__cacheKey],a.memory.textures--}function se(b){let M=n.get(b);M.__depthDisposeCallback&&M.__depthDisposeCallback();let z=b.depthTexture;if(z&&z.renderTarget===b&&U(z),b.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let me=0;me<M.__webglFramebuffer[J].length;me++)i.deleteFramebuffer(M.__webglFramebuffer[J][me]);else i.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)i.deleteFramebuffer(M.__webglFramebuffer[J]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let re=b.textures;for(let J=0,me=re.length;J<me;J++){let ue=n.get(re[J]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),a.memory.textures--),n.remove(re[J])}n.remove(b)}let G=0;function ee(){G=0}function oe(){return G}function Te(b){G=b}function Je(){let b=G;return b>=s.maxTextures&&ft("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,b}function ne(b){let M=[];return M.push(b.wrapS),M.push(b.wrapT),M.push(b.wrapR||0),M.push(b.magFilter),M.push(b.minFilter),M.push(b.anisotropy),M.push(b.internalFormat),M.push(b.format),M.push(b.type),M.push(b.generateMipmaps),M.push(b.mipmapsAutoUpdate),M.push(b.premultiplyAlpha),M.push(b.flipY),M.push(b.unpackAlignment),M.push(b.colorSpace),M.join()}function Ee(b,M){let z=n.get(b);if(b.isVideoTexture&&pe(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&z.__version!==b.version){let re=b.image;if(re===null)ft("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)ft("WebGLRenderer: Texture marked for update but image is incomplete");else{he(z,b,M);return}}else b.isExternalTexture&&(z.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+M)}function Ne(b,M){let z=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&z.__version!==b.version){he(z,b,M);return}else b.isExternalTexture&&(z.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+M)}function qe(b,M){let z=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&z.__version!==b.version){he(z,b,M);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+M)}function be(b,M){let z=n.get(b);if(b.version>0&&z.__version!==b.version){Le(z,b,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+M)}let Re={[Kn]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[lo]:i.MIRRORED_REPEAT},nt={[Gt]:i.NEAREST,[Bo]:i.NEAREST_MIPMAP_NEAREST,[Rc]:i.NEAREST_MIPMAP_LINEAR,[Kt]:i.LINEAR,[ch]:i.LINEAR_MIPMAP_NEAREST,[wn]:i.LINEAR_MIPMAP_LINEAR},Ce={[fh]:i.NEVER,[zc]:i.ALWAYS,[ph]:i.LESS,[Oc]:i.LEQUAL,[mh]:i.EQUAL,[Bc]:i.GEQUAL,[gh]:i.GREATER,[vh]:i.NOTEQUAL};function Ae(b,M){let z=M.magFilter,re=M.minFilter;if(M.type===Dn&&M.format!==vi&&M.format!==wi&&e.has("OES_texture_float_linear")===!1&&((z!==Gt||re!==Gt&&re!==Bo)&&gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Gt,re=re!==Gt&&re!==Kt&&M.mipmaps.length>0?Bo:Gt),i.texParameteri(b,i.TEXTURE_WRAP_S,Re[M.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Re[M.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Re[M.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,nt[z]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,nt[re]),M.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,Ce[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Gt||M.minFilter!==Rc&&M.minFilter!==wn||M.type===Dn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Xe(b,M){let z=!1;b.__webglInit===void 0&&(b.__webglInit=!0,M.addEventListener("dispose",D),C(M));let re=M.source,J=m.get(re);J===void 0&&(J={},m.set(re,J));let me=ne(M);if(me!==b.__cacheKey){J[me]===void 0&&(J[me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),J[me].usedTimes++;let ue=J[b.__cacheKey];ue!==void 0&&(J[b.__cacheKey].usedTimes--,ue.usedTimes===0&&B(M)),b.__cacheKey=me,b.__webglTexture=J[me].texture}return z}function q(b,M,z){return Math.floor(Math.floor(b/z)/M)}function ae(b,M,z,re){let me=b.updateRanges;if(me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,z,re,M.data);else{me.sort((_e,I)=>_e.start-I.start);let ue=0;for(let _e=1;_e<me.length;_e++){let I=me[ue],ie=me[_e],fe=I.start+I.count,ye=q(ie.start,M.width,4),Ue=q(I.start,M.width,4);ie.start<=fe+1&&ye===Ue&&q(ie.start+ie.count-1,M.width,4)===ye?I.count=Math.max(I.count,ie.start+ie.count-I.start):(++ue,me[ue]=ie)}me.length=ue+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),de=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let _e=0,I=me.length;_e<I;_e++){let ie=me[_e],fe=Math.floor(ie.start/4),ye=Math.ceil(ie.count/4),Ue=fe%M.width,ze=Math.floor(fe/M.width),ct=ye,xe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,ze),t.texSubImage2D(i.TEXTURE_2D,0,Ue,ze,ct,xe,z,re,M.data)}b.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,de)}}function he(b,M,z){let re=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(re=i.TEXTURE_3D);let J=Xe(b,M),me=M.source;t.bindTexture(re,b.__webglTexture,i.TEXTURE0+z);let ue=n.get(me);if(me.version!==ue.__version||J===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let xe=Et.getPrimaries(Et.workingColorSpace),_t=M.colorSpace===Yi?null:Et.getPrimaries(M.colorSpace),Qe=M.colorSpace===Yi||xe===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let te=y(M.image,!1,s.maxTextureSize);te=ce(M,te);let de=r.convert(M.format,M.colorSpace),_e=r.convert(M.type),I=A(M.internalFormat,de,_e,M.normalized,M.colorSpace,M.isVideoTexture);Ae(re,M);let ie,fe=M.mipmaps,ye=M.isVideoTexture!==!0,Ue=ue.__version===void 0||J===!0,ze=me.dataReady,ct=E(M,te);if(M.isDepthTexture)I=x(M.format===wi,M.type),Ue&&(ye?t.texStorage2D(i.TEXTURE_2D,1,I,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,I,te.width,te.height,0,de,_e,null));else if(M.isDataTexture)if(fe.length>0){ye&&Ue&&t.texStorage2D(i.TEXTURE_2D,ct,I,fe[0].width,fe[0].height);for(let xe=0,_t=fe.length;xe<_t;xe++)ie=fe[xe],ye?ze&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ie.width,ie.height,de,_e,ie.data):t.texImage2D(i.TEXTURE_2D,xe,I,ie.width,ie.height,0,de,_e,ie.data);M.generateMipmaps=!1}else ye?(Ue&&t.texStorage2D(i.TEXTURE_2D,ct,I,te.width,te.height),ze&&ae(M,te,de,_e)):t.texImage2D(i.TEXTURE_2D,0,I,te.width,te.height,0,de,_e,te.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ye&&Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,I,fe[0].width,fe[0].height,te.depth);for(let xe=0,_t=fe.length;xe<_t;xe++)if(ie=fe[xe],M.format!==un)if(de!==null)if(ye){if(ze)if(M.layerUpdates.size>0){let Qe=qc(ie.width,ie.height,M.format,M.type);for(let Be of M.layerUpdates){let vt=ie.data.subarray(Be*Qe/ie.data.BYTES_PER_ELEMENT,(Be+1)*Qe/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Be,ie.width,ie.height,1,de,vt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,ie.width,ie.height,te.depth,de,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,I,ie.width,ie.height,te.depth,0,ie.data,0,0);else ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,ie.width,ie.height,te.depth,de,_e,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,I,ie.width,ie.height,te.depth,0,de,_e,ie.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ye&&Ue&&t.texStorage2D(i.TEXTURE_2D,ct,I,fe[0].width,fe[0].height);for(let xe=0,_t=fe.length;xe<_t;xe++)ie=fe[xe],M.format!==un?de!==null?ye?ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,ie.width,ie.height,de,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,I,ie.width,ie.height,0,ie.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?ze&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ie.width,ie.height,de,_e,ie.data):t.texImage2D(i.TEXTURE_2D,xe,I,ie.width,ie.height,0,de,_e,ie.data)}else if(M.isDataArrayTexture)if(ye){if(Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,I,te.width,te.height,te.depth),ze)if(M.layerUpdates.size>0){let xe=qc(te.width,te.height,M.format,M.type);for(let _t of M.layerUpdates){let Qe=te.data.subarray(_t*xe/te.data.BYTES_PER_ELEMENT,(_t+1)*xe/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_t,te.width,te.height,1,de,_e,Qe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,de,_e,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,te.width,te.height,te.depth,0,de,_e,te.data);else if(M.isData3DTexture)ye?(Ue&&t.texStorage3D(i.TEXTURE_3D,ct,I,te.width,te.height,te.depth),ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,de,_e,te.data)):t.texImage3D(i.TEXTURE_3D,0,I,te.width,te.height,te.depth,0,de,_e,te.data);else if(M.isFramebufferTexture){if(Ue)if(ye)t.texStorage2D(i.TEXTURE_2D,ct,I,te.width,te.height);else{let xe=te.width,_t=te.height;for(let Qe=0;Qe<ct;Qe++)t.texImage2D(i.TEXTURE_2D,Qe,I,xe,_t,0,de,_e,null),xe>>=1,_t>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let xe=i.canvas;if(xe.getAttribute("content")!=="drawable"&&xe.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==xe){xe.appendChild(te),d.add(M),xe.onpaint=vt=>{let en=vt.changedElements;for(let Fn of d)en.includes(Fn.image)&&(Fn.needsUpdate=!0)},xe.requestPaint();return}let _t;try{_t=xe.getElementImageDefaultSize(te)}catch(vt){if(vt.name!=="InvalidStateError")throw vt;xe.requestPaint();return}let Qe=Math.ceil(_t.width),Be=Math.ceil(_t.height);if(Qe===0||Be===0)return;(Ue||b.__width!==Qe||b.__height!==Be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Qe,Be,0,i.RGBA,i.UNSIGNED_BYTE,null),b.__width=Qe,b.__height=Be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,te,{width:Qe,height:Be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(fe.length>0){if(ye&&Ue){let xe=we(fe[0]);t.texStorage2D(i.TEXTURE_2D,ct,I,xe.width,xe.height)}for(let xe=0,_t=fe.length;xe<_t;xe++)ie=fe[xe],ye?ze&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,de,_e,ie):t.texImage2D(i.TEXTURE_2D,xe,I,de,_e,ie);M.generateMipmaps=!1}else if(ye){if(Ue){let xe=we(te);t.texStorage2D(i.TEXTURE_2D,ct,I,xe.width,xe.height)}ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,_e,te)}else t.texImage2D(i.TEXTURE_2D,0,I,de,_e,te);T(M)&&M.mipmapsAutoUpdate===!0&&S(re),ue.__version=me.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function Le(b,M,z){if(M.image.length!==6)return;let re=Xe(b,M),J=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+z);let me=n.get(J);if(J.version!==me.__version||re===!0){t.activeTexture(i.TEXTURE0+z);let ue=Et.getPrimaries(Et.workingColorSpace),Q=M.colorSpace===Yi?null:Et.getPrimaries(M.colorSpace),te=M.colorSpace===Yi||ue===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let de=M.isCompressedTexture||M.image[0].isCompressedTexture,_e=M.image[0]&&M.image[0].isDataTexture,I=[];for(let Be=0;Be<6;Be++)!de&&!_e?I[Be]=y(M.image[Be],!0,s.maxCubemapSize):I[Be]=_e?M.image[Be].image:M.image[Be],I[Be]=ce(M,I[Be]);let ie=I[0],fe=r.convert(M.format,M.colorSpace),ye=r.convert(M.type),Ue=A(M.internalFormat,fe,ye,M.normalized,M.colorSpace),ze=M.isVideoTexture!==!0,ct=me.__version===void 0||re===!0,xe=J.dataReady,_t=E(M,ie);Ae(i.TEXTURE_CUBE_MAP,M);let Qe;if(M.isDepthTexture){if(Ue=x(M.format===wi,M.type),ct)if(ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ue,ie.width,ie.height);else for(let Be=0;Be<6;Be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ue,ie.width,ie.height,0,fe,ye,null)}else if(de){ze&&ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_t,Ue,ie.width,ie.height);for(let Be=0;Be<6;Be++){Qe=I[Be].mipmaps;for(let vt=0;vt<Qe.length;vt++){let en=Qe[vt];M.format!==un?fe!==null?ze?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,vt,0,0,en.width,en.height,fe,en.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,vt,Ue,en.width,en.height,0,en.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,vt,0,0,en.width,en.height,fe,ye,en.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,vt,Ue,en.width,en.height,0,fe,ye,en.data)}}}else{if(Qe=M.mipmaps,ze&&ct){Qe.length>0&&_t++;let Be=we(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_t,Ue,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(_e){ze?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,I[Be].width,I[Be].height,fe,ye,I[Be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ue,I[Be].width,I[Be].height,0,fe,ye,I[Be].data);for(let vt=0;vt<Qe.length;vt++){let Fn=Qe[vt].image[Be].image;ze?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,vt+1,0,0,Fn.width,Fn.height,fe,ye,Fn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,vt+1,Ue,Fn.width,Fn.height,0,fe,ye,Fn.data)}}else{ze?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,fe,ye,I[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ue,fe,ye,I[Be]);for(let vt=0;vt<Qe.length;vt++){let en=Qe[vt];ze?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,vt+1,0,0,fe,ye,en.image[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,vt+1,Ue,fe,ye,en.image[Be])}}}T(M)&&M.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),me.__version=J.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function le(b,M,z,re,J,me){let ue=r.convert(z.format,z.colorSpace),Q=r.convert(z.type),te=A(z.internalFormat,ue,Q,z.normalized,z.colorSpace),de=n.get(M),_e=n.get(z);if(_e.__renderTarget=M,!de.__hasExternalTextures){let I=Math.max(1,M.width>>me),ie=Math.max(1,M.height>>me);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,me,te,I,ie,M.depth,0,ue,Q,null):t.texImage2D(J,me,te,I,ie,0,ue,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),X(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,J,_e.__webglTexture,0,K(M)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,J,_e.__webglTexture,me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(b,M,z){if(i.bindRenderbuffer(i.RENDERBUFFER,b),M.depthBuffer){let re=M.depthTexture,J=re&&re.isDepthTexture?re.type:null,me=x(M.stencilBuffer,J),ue=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;X(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,K(M),me,M.width,M.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,K(M),me,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,me,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,b)}else{let re=M.textures;for(let J=0;J<re.length;J++){let me=re[J],ue=r.convert(me.format,me.colorSpace),Q=r.convert(me.type),te=A(me.internalFormat,ue,Q,me.normalized,me.colorSpace);X(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,K(M),te,M.width,M.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,K(M),te,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,te,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(b,M,z){let re=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(M.depthTexture);J.__renderTarget=M;let me=re?M.depthTexture.image[0]:M.depthTexture.image;(!J.__webglTexture||me.width!==M.width||me.height!==M.height)&&(me.width=M.width,me.height=M.height,M.depthTexture.needsUpdate=!0),re?be(M.depthTexture,0):Ee(M.depthTexture,0);let ue=J.__webglTexture,Q=K(M),te=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,de=M.depthTexture.format===wi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===vi)X(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,te,ue,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,de,te,ue,0);else if(M.depthTexture.format===wi)X(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,te,ue,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,de,te,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function We(b){let M=n.get(b),z=b.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==b.depthTexture){let re=b.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),re){let J=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,re.removeEventListener("dispose",J)};re.addEventListener("dispose",J),M.__depthDisposeCallback=J}M.__boundDepthTexture=re}if(b.depthTexture&&!M.__autoAllocateDepthBuffer)if(z)for(let re=0;re<6;re++)Pe(M.__webglFramebuffer[re],b,re);else b.texture.mipmaps.length>0?Pe(M.__webglFramebuffer[0],b,0):Pe(M.__webglFramebuffer,b,0);else if(z){M.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[re]),M.__webglDepthbuffer[re]===void 0)M.__webglDepthbuffer[re]=i.createRenderbuffer(),Oe(M.__webglDepthbuffer[re],b,!1);else{let J=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=M.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,me)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Oe(M.__webglDepthbuffer,b,!1);else{let J=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(b,M,z){let re=n.get(b);M!==void 0&&le(re.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&We(b)}function st(b){let M=b.texture,z=n.get(b),re=n.get(M);b.addEventListener("dispose",k),C(b);let J=b.textures,me=b.isWebGLCubeRenderTarget===!0,ue=J.length>1;if(ue||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=M.version,a.memory.textures++),me){z.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0){z.__webglFramebuffer[Q]=[];for(let te=0;te<M.mipmaps.length;te++)z.__webglFramebuffer[Q][te]=i.createFramebuffer()}else z.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(M.mipmaps.length>0){z.__webglFramebuffer=[];for(let Q=0;Q<M.mipmaps.length;Q++)z.__webglFramebuffer[Q]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(ue)for(let Q=0,te=J.length;Q<te;Q++){let de=n.get(J[Q]);de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&X(b)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Q=0;Q<J.length;Q++){let te=J[Q];z.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[Q]);let de=r.convert(te.format,te.colorSpace),_e=r.convert(te.type),I=A(te.internalFormat,de,_e,te.normalized,te.colorSpace,b.isXRRenderTarget===!0),ie=K(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,I,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,z.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Oe(z.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(me){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),Ae(i.TEXTURE_CUBE_MAP,M);for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0)for(let te=0;te<M.mipmaps.length;te++)le(z.__webglFramebuffer[Q][te],b,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,te);else le(z.__webglFramebuffer[Q],b,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);T(M)?S(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let Q=0,te=J.length;Q<te;Q++){let de=J[Q],_e=n.get(de),I=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(I=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,_e.__webglTexture),Ae(I,de),le(z.__webglFramebuffer,b,de,i.COLOR_ATTACHMENT0+Q,I,0),T(de)&&S(I)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Q=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,re.__webglTexture),Ae(Q,M),M.mipmaps.length>0)for(let te=0;te<M.mipmaps.length;te++)le(z.__webglFramebuffer[te],b,M,i.COLOR_ATTACHMENT0,Q,te);else le(z.__webglFramebuffer,b,M,i.COLOR_ATTACHMENT0,Q,0);T(M)?S(Q):M.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&We(b)}function L(b){let M=b.textures;for(let z=0,re=M.length;z<re;z++){let J=M[z];if(T(J)&&J.mipmapsAutoUpdate===!0){let me=R(b),ue=n.get(J).__webglTexture;t.bindTexture(me,ue),S(me),t.unbindTexture()}}}let bt=[];function lt(b){if(b.samples>0){if(X(b)===!1){let M=b.textures,z=b.width,re=b.height,J=i.COLOR_BUFFER_BIT,me=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(b),Q=M.length>1;if(Q)for(let de=0;de<M.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let de=0;de<M.length;de++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[de]);let _e=n.get(M[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,z,re,0,0,z,re,J,i.NEAREST),o===!0&&(bt.length=0,bt.push(i.COLOR_ATTACHMENT0+de),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&bt.push(me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let de=0;de<M.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,ue.__webglColorRenderbuffer[de]);let _e=n.get(M[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,_e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&o){let M=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function K(b){return Math.min(s.maxSamples,b.samples)}function X(b){let M=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function pe(b){let M=a.render.frame;u.get(b)!==M&&(u.set(b,M),b.update())}function ce(b,M){let z=b.colorSpace,re=b.format,J=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||z!==ws&&z!==Yi&&(Et.getTransfer(z)===Bt?(re!==un||J!==In)&&ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",z)),M}function we(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=Je,this.resetTextureUnits=ee,this.getTextureUnits=oe,this.setTextureUnits=Te,this.setTexture2D=Ee,this.setTexture2DArray=Ne,this.setTexture3D=qe,this.setTextureCube=be,this.rebindTextures=Ge,this.setupRenderTarget=st,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=le,this.useMultisampledRTT=X,this.dispose=H}function Ev(i,e){function t(n,s=Yi){let r,a=Et.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===ko)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ic)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cc)return i.BYTE;if(n===Pc)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===zo)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===Tn)return i.HALF_FLOAT;if(n===Nc)return i.ALPHA;if(n===Dc)return i.RGB;if(n===un)return i.RGBA;if(n===vi)return i.DEPTH_COMPONENT;if(n===wi)return i.DEPTH_STENCIL;if(n===Uc)return i.RED;if(n===Go)return i.RED_INTEGER;if(n===hs)return i.RG;if(n===Ho)return i.RG_INTEGER;if(n===Wo)return i.RGBA_INTEGER;if(n===ra||n===aa||n===oa||n===la)if(a===Bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xo||n===qo||n===Yo||n===Zo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$o||n===Ko||n===Jo||n===Qo||n===jo||n===ca||n===el)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$o||n===Ko)return a===Bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jo)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Qo)return r.COMPRESSED_R11_EAC;if(n===jo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ca)return r.COMPRESSED_RG11_EAC;if(n===el)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===tl||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===ul||n===hl||n===dl||n===fl||n===pl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tl)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nl)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===il)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sl)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rl)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===al)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ol)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ll)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cl)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ul)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hl)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dl)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fl)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pl)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ml||n===gl||n===vl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ml)return a===Bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xl||n===_l||n===ua||n===yl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===xl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Rv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cv=`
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

}`,ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new qr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pn({vertexShader:Rv,fragmentShader:Cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lu=class extends xi{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,u=null,d=null,f=null,m=null,p=null,_=typeof XRWebGLBinding<"u",g=new ou,v={},y=t.getContextAttributes(),T=null,S=null,R=[],A=[],x=new ge,E=null,C=null,P=new Cn;P.viewport=new pt;let D=new Cn;D.viewport=new pt;let k=[P,D],U=new Fo,V=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let Ee=R[ne];return Ee===void 0&&(Ee=new lr,R[ne]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(ne){let Ee=R[ne];return Ee===void 0&&(Ee=new lr,R[ne]=Ee),Ee.getGripSpace()},this.getHand=function(ne){let Ee=R[ne];return Ee===void 0&&(Ee=new lr,R[ne]=Ee),Ee.getHandSpace()};function Y(ne){let Ee=A.indexOf(ne.inputSource);if(Ee===-1)return;let Ne=R[Ee];Ne!==void 0&&(Ne.update(ne.inputSource,ne.frame,c||a),Ne.dispatchEvent({type:ne.type,data:ne.inputSource}))}function B(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",se);for(let ne=0;ne<R.length;ne++){let Ee=A[ne];Ee!==null&&(A[ne]=null,R[ne].disconnect(Ee))}V=null,H=null,g.reset();for(let ne in v)delete v[ne];if(e.setRenderTarget(T),m=null,f=null,d=null,s=null,S=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(x.width,x.height,!1),C!==null){let ne=C.camera;ne.fov=C.fov,ne.zoom=C.zoom,ne.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){l=ne,n.isPresenting===!0&&ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",B),s.addEventListener("inputsourceschange",se),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ne=null,qe=null,be=null;y.depth&&(be=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ne=y.stencil?wi:vi,qe=y.stencil?Us:Wn);let Re={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Re),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new bn(f.textureWidth,f.textureHeight,{format:un,type:In,depthTexture:new ri(f.textureWidth,f.textureHeight,qe,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ne={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Ne),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new bn(m.framebufferWidth,m.framebufferHeight,{format:un,type:In,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),Je.setContext(s),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function se(ne){for(let Ee=0;Ee<ne.removed.length;Ee++){let Ne=ne.removed[Ee],qe=A.indexOf(Ne);qe>=0&&(A[qe]=null,R[qe].disconnect(Ne))}for(let Ee=0;Ee<ne.added.length;Ee++){let Ne=ne.added[Ee],qe=A.indexOf(Ne);if(qe===-1){for(let Re=0;Re<R.length;Re++)if(Re>=A.length){A.push(Ne),qe=Re;break}else if(A[Re]===null){A[Re]=Ne,qe=Re;break}if(qe===-1)break}let be=R[qe];be&&be.connect(Ne)}}function G(ne,Ee){Ee===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(Ee.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let Ee=ne.near,Ne=ne.far;g.texture!==null&&(g.depthNear>0&&(Ee=g.depthNear),g.depthFar>0&&(Ne=g.depthFar)),U.near=D.near=P.near=Ee,U.far=D.far=P.far=Ne,(V!==U.near||H!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),V=U.near,H=U.far),U.layers.mask=ne.layers.mask|6,P.layers.mask=U.layers.mask&-5,D.layers.mask=U.layers.mask&-3;let qe=ne.parent,be=U.cameras;G(U,qe);for(let Re=0;Re<be.length;Re++)G(be[Re],qe);U.projectionMatrix.copy(P.projectionMatrix),U.projectionMatrixInverse.copy(P.projectionMatrixInverse),C===null&&ne.isPerspectiveCamera&&(C={camera:ne,fov:ne.fov,zoom:ne.zoom}),ee(ne,U,qe)};function ee(ne,Ee,Ne){Ne===null?ne.matrix.copy(Ee.matrixWorld):(ne.matrix.copy(Ne.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(Ee.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(Ee.projectionMatrix),ne.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=uo*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&m===null))return o},this.setFoveation=function(ne){o=ne,f!==null&&(f.fixedFoveation=ne),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ne)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(ne){return v[ne]};let oe=null;function Te(ne,Ee){if(u=Ee.getViewerPose(c||a),p=Ee,u!==null){let Ne=u.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let qe=!1;Ne.length!==U.cameras.length&&(U.cameras.length=0,qe=!0);for(let Ce=0;Ce<Ne.length;Ce++){let Ae=Ne[Ce],Xe=null;if(m!==null)Xe=m.getViewport(Ae);else{let ae=d.getViewSubImage(f,Ae);Xe=ae.viewport,Ce===0&&(e.setRenderTargetTextures(S,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(S))}let q=k[Ce];q===void 0&&(q=new Cn,q.layers.enable(Ce),q.viewport=new pt,k[Ce]=q),q.matrix.fromArray(Ae.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(Ae.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Ce===0&&(U.matrix.copy(q.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),qe===!0&&U.cameras.push(q)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Ce=d.getDepthInformation(Ne[0]);Ce&&Ce.isValid&&Ce.texture&&g.init(Ce,s.renderState)}if(be&&be.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let Ce=0;Ce<Ne.length;Ce++){let Ae=Ne[Ce].camera;if(Ae){let Xe=v[Ae];Xe||(Xe=new qr,v[Ae]=Xe);let q=d.getCameraImage(Ae);Xe.sourceTexture=q}}}}for(let Ne=0;Ne<R.length;Ne++){let qe=A[Ne],be=R[Ne];qe!==null&&be!==void 0&&be.update(qe,Ee,c||a)}oe&&oe(ne,Ee),Ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ee}),p=null}let Je=new Qh;Je.setAnimationLoop(Te),this.setAnimationLoop=function(ne){oe=ne},this.dispose=function(){}}},Pv=new Rt,ld=new mt;ld.set(-1,0,0,0,1,0,0,0,1);function Iv(i,e){function t(g,v){g.matrixAutoUpdate===!0&&g.updateMatrix(),v.value.copy(g.matrix)}function n(g,v){v.color.getRGB(g.fogColor.value,Hc(i)),v.isFog?(g.fogNear.value=v.near,g.fogFar.value=v.far):v.isFogExp2&&(g.fogDensity.value=v.density)}function s(g,v,y,T,S){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(g,v):v.isMeshLambertMaterial?(r(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(g,v),d(g,v)):v.isMeshPhongMaterial?(r(g,v),u(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(g,v),f(g,v),v.isMeshPhysicalMaterial&&m(g,v,S)):v.isMeshMatcapMaterial?(r(g,v),p(g,v)):v.isMeshDepthMaterial?r(g,v):v.isMeshDistanceMaterial?(r(g,v),_(g,v)):v.isMeshNormalMaterial?r(g,v):v.isLineBasicMaterial?(a(g,v),v.isLineDashedMaterial&&l(g,v)):v.isPointsMaterial?o(g,v,y,T):v.isSpriteMaterial?c(g,v):v.isShadowMaterial?(g.color.value.copy(v.color),g.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(g,v){g.opacity.value=v.opacity,v.color&&g.diffuse.value.copy(v.color),v.emissive&&g.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(g.map.value=v.map,t(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,t(v.alphaMap,g.alphaMapTransform)),v.bumpMap&&(g.bumpMap.value=v.bumpMap,t(v.bumpMap,g.bumpMapTransform),g.bumpScale.value=v.bumpScale,v.side===yn&&(g.bumpScale.value*=-1)),v.normalMap&&(g.normalMap.value=v.normalMap,t(v.normalMap,g.normalMapTransform),g.normalScale.value.copy(v.normalScale),v.side===yn&&g.normalScale.value.negate()),v.displacementMap&&(g.displacementMap.value=v.displacementMap,t(v.displacementMap,g.displacementMapTransform),g.displacementScale.value=v.displacementScale,g.displacementBias.value=v.displacementBias),v.emissiveMap&&(g.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,g.emissiveMapTransform)),v.specularMap&&(g.specularMap.value=v.specularMap,t(v.specularMap,g.specularMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest);let y=e.get(v),T=y.envMap,S=y.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(Pv.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ld),g.reflectivity.value=v.reflectivity,g.ior.value=v.ior,g.refractionRatio.value=v.refractionRatio),v.lightMap&&(g.lightMap.value=v.lightMap,g.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,g.lightMapTransform)),v.aoMap&&(g.aoMap.value=v.aoMap,g.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,g.aoMapTransform))}function a(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,v.map&&(g.map.value=v.map,t(v.map,g.mapTransform))}function l(g,v){g.dashSize.value=v.dashSize,g.totalSize.value=v.dashSize+v.gapSize,g.scale.value=v.scale}function o(g,v,y,T){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.size.value=v.size*y,g.scale.value=T*.5,v.map&&(g.map.value=v.map,t(v.map,g.uvTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,t(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function c(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.rotation.value=v.rotation,v.map&&(g.map.value=v.map,t(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,t(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function u(g,v){g.specular.value.copy(v.specular),g.shininess.value=Math.max(v.shininess,1e-4)}function d(g,v){v.gradientMap&&(g.gradientMap.value=v.gradientMap)}function f(g,v){g.metalness.value=v.metalness,v.metalnessMap&&(g.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,g.metalnessMapTransform)),g.roughness.value=v.roughness,v.roughnessMap&&(g.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,g.roughnessMapTransform)),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)}function m(g,v,y){g.ior.value=v.ior,v.diffuseRoughness>0&&(g.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),v.sheen>0&&(g.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),g.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(g.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,g.sheenColorMapTransform)),v.sheenRoughnessMap&&(g.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,g.sheenRoughnessMapTransform))),v.clearcoat>0&&(g.clearcoat.value=v.clearcoat,g.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(g.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,g.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(g.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===yn&&g.clearcoatNormalScale.value.negate())),v.dispersion>0&&(g.dispersion.value=v.dispersion),v.retroreflectivity>0&&(g.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(g.iridescence.value=v.iridescence,g.iridescenceIOR.value=v.iridescenceIOR,g.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(g.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,g.iridescenceMapTransform)),v.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),v.transmission>0&&(g.transmission.value=v.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),v.transmissionMap&&(g.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,g.transmissionMapTransform)),g.thickness.value=v.thickness,v.thicknessMap&&(g.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=v.attenuationDistance,g.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(g.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(g.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=v.specularIntensity,g.specularColor.value.copy(v.specularColor),v.specularColorMap&&(g.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,g.specularColorMapTransform)),v.specularIntensityMap&&(g.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,v){v.matcap&&(g.matcap.value=v.matcap)}function _(g,v){let y=e.get(v).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Lv(i,e,t,n){let s={},r={};function a(y,T){let S=T.program;n.uniformBlockBinding(y,S,s[y.id])}function l(y,T){let S=s[y.id];S===void 0&&(p(y),S=o(y),s[y.id]=S,y.addEventListener("dispose",g));let R=T.program;n.updateUBOMapping(y,R);let A=e.render.frame;r[y.id]!==A&&(c(y),r[y.id]=A)}function o(y){let T=i.createBuffer(),S=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,S,R),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(y){let T=s[y.id],S=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let A=0,x=S.length;A<x;A++){let E=S[A];if(Array.isArray(E))for(let C=0,P=E.length;C<P;C++)u(E[C],A,C,R);else u(E,A,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,T,S,R){if(f(y,T,S,R)===!0){let A=y.__offset,x=y.value;if(Array.isArray(x)){let E=0;for(let C=0;C<x.length;C++){let P=x[C],D=_(P,!0);d(P,y.__data,E),E+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,y.__data)}}function d(y,T,S){typeof y=="number"||typeof y=="boolean"?T[S]=y:y.isMatrix3?(T[S]=y.elements[0],T[S+1]=y.elements[1],T[S+2]=y.elements[2],T[S+3]=0,T[S+4]=y.elements[3],T[S+5]=y.elements[4],T[S+6]=y.elements[5],T[S+7]=0,T[S+8]=y.elements[6],T[S+9]=y.elements[7],T[S+10]=y.elements[8],T[S+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-S),S):y.toArray(T,S)}function f(y,T,S,R){let A=y.value,x=T+"_"+S;if(Array.isArray(A)){R[x]===void 0&&(R[x]=[]);let E=R[x],C=!1;for(let P=0;P<A.length;P++)m(A[P],E,P)===!0&&(C=!0);return C}return m(A,R,x)}function m(y,T,S){if(T[S]===void 0)return typeof y=="number"||typeof y=="boolean"?T[S]=y:ArrayBuffer.isView(y)?T[S]=y.slice():T[S]=y.clone(),!0;{let R=T[S];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return T[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function p(y){let T=y.uniforms,S=0,R=16;for(let x=0,E=T.length;x<E;x++){let C=Array.isArray(T[x])?T[x]:[T[x]];for(let P=0,D=C.length;P<D;P++){let k=C[P],U=Array.isArray(k.value)?k.value:[k.value],V=Array.isArray(T[x])||Array.isArray(k.value),H=S;for(let B=0,se=U.length;B<se;B++){let G=U[B],ee=_(G,V),oe=S%R,Te=oe%ee.boundary,Je=oe+Te;S+=Te,Je!==0&&R-Je<ee.storage&&(S+=R-Je),B===0&&(H=S),S+=ee.storage}let Y=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Y((S-H)/Float32Array.BYTES_PER_ELEMENT),k.__offset=H}}let A=S%R;return A>0&&(S+=R-A),y.__size=S,y.__cache={},this}function _(y,T){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):ft("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(y){let T=y.target;T.removeEventListener("dispose",g),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function v(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:l,dispose:v}}var Nv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function Dv(){return Ti===null&&(Ti=new yi(Nv,16,16,hs,Tn),Ti.name="DFG_LUT",Ti.minFilter=Kt,Ti.magFilter=Kt,Ti.wrapS=mi,Ti.wrapT=mi,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var El=class{constructor(e={}){let{canvas:t=_h(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:m=In}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=m,g=new Set([Wo,Ho,Go]),v=new Set([In,Wn,vr,Us,ko,Vo]),y=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,A=null,x=[],E=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,D=!1,k=null,U=null,V=null,H=null;this._outputColorSpace=kn;let Y=0,B=0,se=null,G=-1,ee=null,oe=new pt,Te=new pt,Je=null,ne=new St(0),Ee=0,Ne=t.width,qe=t.height,be=1,Re=null,nt=null,Ce=new pt(0,0,Ne,qe),Ae=new pt(0,0,Ne,qe),Xe=!1,q=new Es,ae=new go,he=!1,Le=!1,le=new Rt,Oe=new N,Pe=new pt,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function st(){return se===null?be:1}let L=n;function bt(w,F){return t.getContext(w,F)}let lt,K,X,pe,ce,we,b,M,z,re,J,me,ue,Q,te,de,_e,I,ie,fe,ye,Ue,ze;try{let w={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",_t,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",Be,!1),L===null){let F="webgl2";if(L=bt(F,w),L===null)throw bt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ct()}catch(w){throw t.removeEventListener("webglcontextlost",_t,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),dt("WebGLRenderer: "+w.message),w}function ct(){lt=new X0(L),lt.init(),ye=new Ev(L,lt),K=new D0(L,lt,e,ye),X=new Tv(L,lt),K.reversedDepthBuffer&&f&&X.buffers.depth.setReversed(!0),U=L.createFramebuffer(),V=L.createFramebuffer(),H=L.createFramebuffer(),pe=new Z0(L),ce=new hv,we=new Av(L,lt,X,ce,K,ye,pe),b=new W0(P),M=new Yf(L),Ue=new L0(L,M),z=new q0(L,M,pe,Ue),re=new K0(L,z,M,Ue,pe),I=new $0(L,K,we),te=new U0(ce),J=new uv(P,b,lt,K,Ue,te),me=new Iv(P,ce),ue=new fv,Q=new _v(lt),_e=new I0(P,b,X,re,p,o),de=new wv(P,re,K),ze=new Lv(L,pe,K,X),ie=new N0(L,lt,pe),fe=new Y0(L,lt,pe),pe.programs=J.programs,P.capabilities=K,P.extensions=lt,P.properties=ce,P.renderLists=ue,P.shadowMap=de,P.state=X,P.info=pe}_!==In&&(C=new Q0(_,t.width,t.height,l,s,r));let xe=new lu(P,L);this.xr=xe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let w=lt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=lt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(w){w===void 0||w===be||(be=w,this.setSize(Ne,qe,!1))},this.getSize=function(w){return w.set(Ne,qe)},this.setSize=function(w,F,j=!0){if(xe.isPresenting){ft("WebGLRenderer: Can't change size while VR device is presenting.");return}Ne=w,qe=F,t.width=Math.floor(w*be),t.height=Math.floor(F*be),j===!0&&(t.style.width=w+"px",t.style.height=F+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(Ne*be,qe*be).floor()},this.setDrawingBufferSize=function(w,F,j){Ne=w,qe=F,be=j,t.width=Math.floor(w*j),t.height=Math.floor(F*j),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,w,F)},this.setEffects=function(w){if(_===In){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let F=0;F<w.length;F++)if(w[F].isOutputPass===!0){ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(oe)},this.getViewport=function(w){return w.copy(Ce)},this.setViewport=function(w,F,j,W){w.isVector4?Ce.set(w.x,w.y,w.z,w.w):Ce.set(w,F,j,W),X.viewport(oe.copy(Ce).multiplyScalar(st()).round())},this.getScissor=function(w){return w.copy(Ae)},this.setScissor=function(w,F,j,W){w.isVector4?Ae.set(w.x,w.y,w.z,w.w):Ae.set(w,F,j,W),X.scissor(Te.copy(Ae).multiplyScalar(st()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(w){X.setScissorTest(Xe=w)},this.setOpaqueSort=function(w){Re=w},this.setTransparentSort=function(w){nt=w},this.getClearColor=function(w){return w.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,j=!0){let W=0;if(w){let Z=!1;if(se!==null){let Se=se.texture.format;Z=g.has(Se)}if(Z){let Se=se.texture.type,je=v.has(Se),De=_e.getClearColor(),ke=_e.getClearAlpha(),Ze=De.r,rt=De.g,xt=De.b;je?(y[0]=Ze,y[1]=rt,y[2]=xt,y[3]=ke,L.clearBufferuiv(L.COLOR,0,y)):(T[0]=Ze,T[1]=rt,T[2]=xt,T[3]=ke,L.clearBufferiv(L.COLOR,0,T))}else W|=L.COLOR_BUFFER_BIT}F&&(W|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(W|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&L.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),k=w},this.dispose=function(){t.removeEventListener("webglcontextlost",_t,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),C!==null&&C.dispose(),_e.dispose(),ue.dispose(),Q.dispose(),we.dispose(),ce.dispose(),b.dispose(),re.dispose(),z.dispose(),Ue.dispose(),ze.dispose(),J.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Ji),xe.removeEventListener("sessionend",Ta),hi.stop()};function _t(w){w.preventDefault(),kc("WebGLRenderer: Context Lost."),D=!0}function Qe(){kc("WebGLRenderer: Context Restored."),D=!1;let w=pe.autoReset,F=de.enabled,j=de.autoUpdate,W=de.needsUpdate,Z=de.type;ct(),pe.autoReset=w,de.enabled=F,de.autoUpdate=j,de.needsUpdate=W,de.type=Z}function Be(w){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function vt(w){let F=w.target;F.removeEventListener("dispose",vt),en(F)}function en(w){Fn(w),ce.remove(w)}function Fn(w){let F=ce.get(w).programs;F!==void 0&&(F.forEach(function(j){J.releaseProgram(j)}),(w.isShaderMaterial||w.isNodeMaterial)&&J.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,j,W,Z,Se){F===null&&(F=We);let je=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,De=mn(w,F,j,W,Z);X.setMaterial(W,je);let ke=j.index,Ze=1;if(W.wireframe===!0){if(ke=z.getWireframeAttribute(j),ke===void 0)return;Ze=2}let rt=j.drawRange,xt=j.attributes.position,et=rt.start*Ze,yt=(rt.start+rt.count)*Ze;Se!==null&&(et=Math.max(et,Se.start*Ze),yt=Math.min(yt,(Se.start+Se.count)*Ze)),ke!==null?(et=Math.max(et,0),yt=Math.min(yt,ke.count)):xt!=null&&(et=Math.max(et,0),yt=Math.min(yt,xt.count));let Yt=yt-et;if(Yt<0||Yt===1/0)return;Ue.setup(Z,W,De,j,ke);let Nt,Dt=ie;if(ke!==null&&(Nt=M.get(ke),Dt=fe,Dt.setIndex(Nt)),Z.isMesh)W.wireframe===!0?(X.setLineWidth(W.wireframeLinewidth*st()),Dt.setMode(L.LINES)):Dt.setMode(L.TRIANGLES);else if(Z.isLine){let dn=W.linewidth;dn===void 0&&(dn=1),X.setLineWidth(dn*st()),Z.isLineSegments?Dt.setMode(L.LINES):Z.isLineLoop?Dt.setMode(L.LINE_LOOP):Dt.setMode(L.LINE_STRIP)}else Z.isPoints?Dt.setMode(L.POINTS):Z.isSprite&&Dt.setMode(L.TRIANGLES);if(Z.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))Dt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let dn=Z._multiDrawStarts,Ke=Z._multiDrawCounts,O=Z._multiDrawCount,$=ke?M.get(ke).bytesPerElement:1,Ve=ce.get(W).currentProgram.getUniforms();for(let Me=0;Me<O;Me++)Ve.setValue(L,"_gl_DrawID",Me),Dt.render(dn[Me]/$,Ke[Me])}else if(Z.isInstancedMesh)Dt.renderInstances(et,Yt,Z.count);else if(j.isInstancedBufferGeometry){let dn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ke=Math.min(j.instanceCount,dn);Dt.renderInstances(et,Yt,Ke)}else Dt.render(et,Yt)};function Tr(w,F,j,W){k!==null&&w.isNodeMaterial&&k.setObject(W,w),he===!0&&te.setState(w,j,!1),w.transparent===!0&&w.side===It&&w.forceSinglePass===!1?(w.side=yn,w.needsUpdate=!0,Ui(w,F,W),w.side=ls,w.needsUpdate=!0,Ui(w,F,W),w.side=It):Ui(w,F,W)}this.compile=function(w,F,j=null){j===null&&(j=w),k!==null&&k.renderStart(w,F,j),A=Q.get(j),A.init(F),E.push(A),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(F.layers)&&(A.pushLight(Z),Z.castShadow&&A.pushShadow(Z))}),w!==j&&w.traverseVisible(function(Z){Z.isLight&&Z.layers.test(F.layers)&&(A.pushLight(Z),Z.castShadow&&A.pushShadow(Z))}),A.setupLights(),k!==null&&k.updateLights(A.state.lightsArray),Le=this.localClippingEnabled,he=te.init(this.clippingPlanes,Le),he===!0&&te.setGlobalState(this.clippingPlanes,F),k!==null&&de.render(A.state.shadowsArray,j,F);let W=new Set;return w.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Se=Z.material;if(Se)if(Array.isArray(Se))for(let je=0;je<Se.length;je++){let De=Se[je];Tr(De,j,F,Z),W.add(De)}else Tr(Se,j,F,Z),W.add(Se)}),A=E.pop(),k!==null&&k.renderEnd(),W},this.compileAsync=function(w,F,j=null){let W=this.compile(w,F,j);return new Promise(Z=>{function Se(){if(W.forEach(function(je){let ke=ce.get(je).currentProgram;(ke===void 0||ke.isReady())&&W.delete(je)}),W.size===0){Z(w);return}setTimeout(Se,10)}lt.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Li=null;function wa(w){Li&&Li(w)}function Ji(){hi.stop()}function Ta(){hi.start()}let hi=new Qh;hi.setAnimationLoop(wa),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(w){Li=w,xe.setAnimationLoop(w),w===null?hi.stop():hi.start()},xe.addEventListener("sessionstart",Ji),xe.addEventListener("sessionend",Ta),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;k!==null&&k.renderStart(w,F);let j=xe.enabled===!0&&xe.isPresenting===!0,W=C!==null&&(se===null||j)&&C.begin(P,se);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(F),F=xe.getCamera()),w.isScene===!0&&w.onBeforeRender(P,w,F,se),A=Q.get(w,E.length),A.init(F),A.state.textureUnits=we.getTextureUnits(),E.push(A),le.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ae.setFromArrayCamera(F):q.setFromProjectionMatrix(le,$n,F.reversedDepth),Le=this.localClippingEnabled,he=te.init(this.clippingPlanes,Le),R=ue.get(w,x.length),R.init(),x.push(R),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){let je=P.xr.getDepthSensingMesh();je!==null&&On(je,F,-1/0,P.sortObjects)}On(w,F,0,P.sortObjects),R.finish(),k!==null&&k.updateLights(A.state.lightsArray),P.sortObjects===!0&&R.sort(Re,nt),Ge=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,Ge&&_e.addToRenderList(R,w),this.info.autoReset===!0&&this.info.reset(),he===!0&&te.beginShadows();let Z=A.state.shadowsArray;if(de.render(Z,w,F),he===!0&&te.endShadows(),(W&&C.hasRenderPass())===!1){let je=R.opaque,De=R.transmissive;if(A.setupLights(),F.isArrayCamera){let ke=F.cameras;if(De.length>0)for(let Ze=0,rt=ke.length;Ze<rt;Ze++){let xt=ke[Ze];Ni(je,De,w,xt)}Ge&&_e.render(w);for(let Ze=0,rt=ke.length;Ze<rt;Ze++){let xt=ke[Ze];hn(R,w,xt,xt.viewport)}}else De.length>0&&Ni(je,De,w,F),Ge&&_e.render(w),hn(R,w,F)}se!==null&&B===0&&(we.updateMultisampleRenderTarget(se),we.updateRenderTargetMipmap(se)),W&&C.end(P),w.isScene===!0&&w.onAfterRender(P,w,F),Ue.resetDefaultState(),G=-1,ee=null,E.pop(),E.length>0?(A=E[E.length-1],we.setTextureUnits(A.state.textureUnits),he===!0&&te.setGlobalState(P.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,k!==null&&k.renderEnd()};function On(w,F,j,W){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)j=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)A.pushLight(w),w.castShadow&&A.pushShadow(w);else if(w.isSprite){let je=F.isArrayCamera?ae:q;if(!w.frustumCulled||w.intersectsFrustum(je)){W&&Pe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(le);let De=re.update(w),ke=w.material;ke.visible&&R.push(w,De,ke,j,Pe.z,null,F)}}else if(w.isMesh||w.isLine||w.isPoints){let je=F.isArrayCamera?ae:q;if(!w.frustumCulled||w.intersectsFrustum(je)){let De=re.update(w),ke=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Pe.copy(w.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Pe.copy(De.boundingSphere.center)),Pe.applyMatrix4(w.matrixWorld).applyMatrix4(le)),Array.isArray(ke)){let Ze=De.groups;for(let rt=0,xt=Ze.length;rt<xt;rt++){let et=Ze[rt],yt=ke[et.materialIndex];yt&&yt.visible&&R.push(w,De,yt,j,Pe.z,et,F)}}else ke.visible&&R.push(w,De,ke,j,Pe.z,null,F)}}}let Se=w.children;for(let je=0,De=Se.length;je<De;je++)On(Se[je],F,j,W)}function hn(w,F,j,W){let{opaque:Z,transmissive:Se,transparent:je}=w;A.setupLightsView(j),he===!0&&te.setGlobalState(P.clippingPlanes,j),W&&X.viewport(oe.copy(W)),Z.length>0&&Di(Z,F,j),Se.length>0&&Di(Se,F,j),je.length>0&&Di(je,F,j),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function Ni(w,F,j,W){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[W.id]===void 0){let et=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[W.id]=new bn(1,1,{generateMipmaps:!0,type:et?Tn:In,minFilter:wn,samples:Math.max(4,K.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}let Se=A.state.transmissionRenderTarget[W.id],je=W.viewport||oe;Se.setSize(je.z*P.transmissionResolutionScale,je.w*P.transmissionResolutionScale);let De=P.getRenderTarget(),ke=P.getActiveCubeFace(),Ze=P.getActiveMipmapLevel();P.setRenderTarget(Se),P.getClearColor(ne),Ee=P.getClearAlpha(),Ee<1&&P.setClearColor(16777215,.5),P.clear(),Ge&&_e.render(j);let rt=P.toneMapping;P.toneMapping=bi;let xt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),A.setupLightsView(W),he===!0&&te.setGlobalState(P.clippingPlanes,W),Di(w,j,W),we.updateMultisampleRenderTarget(Se),we.updateRenderTargetMipmap(Se),lt.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let yt=0,Yt=F.length;yt<Yt;yt++){let Nt=F[yt],{object:Dt,geometry:dn,material:Ke,group:O}=Nt;if(Ke.side===It&&Dt.layers.test(W.layers)){let $=Ke.side;Ke.side=yn,Ke.needsUpdate=!0,gs(Dt,j,W,dn,Ke,O),Ke.side=$,Ke.needsUpdate=!0,et=!0}}et===!0&&(we.updateMultisampleRenderTarget(Se),we.updateRenderTargetMipmap(Se))}P.setRenderTarget(De,ke,Ze),P.setClearColor(ne,Ee),xt!==void 0&&(W.viewport=xt),P.toneMapping=rt}function Di(w,F,j){let W=F.isScene===!0?F.overrideMaterial:null;for(let Z=0,Se=w.length;Z<Se;Z++){let je=w[Z],{object:De,geometry:ke,group:Ze}=je,rt=je.material;rt.allowOverride===!0&&W!==null&&(rt=W),De.layers.test(j.layers)&&gs(De,F,j,ke,rt,Ze)}}function gs(w,F,j,W,Z,Se){k!==null&&Z.isNodeMaterial&&k.setObject(w,Z),w.onBeforeRender(P,F,j,W,Z,Se),w.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Z.onBeforeRender(P,F,j,W,w,Se),Z.transparent===!0&&Z.side===It&&Z.forceSinglePass===!1?(Z.side=yn,Z.needsUpdate=!0,P.renderBufferDirect(j,F,W,Z,w,Se),Z.side=ls,Z.needsUpdate=!0,P.renderBufferDirect(j,F,W,Z,w,Se),Z.side=It):P.renderBufferDirect(j,F,W,Z,w,Se),w.onAfterRender(P,F,j,W,Z,Se)}function ks(w){let F=0;for(let j of w)j.texture!==null&&F++;return F}function Ui(w,F,j){F.isScene!==!0&&(F=We);let W=ce.get(w),Z=A.state.lights,Se=A.state.shadowsArray,je=Z.state.version,De=J.getParameters(w,Z.state,Se,F,j,A.state.lightProbeGridArray),ke=J.getProgramCacheKey(De),Ze=W.programs;W.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;let rt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;W.envMap=b.get(w.envMap||W.environment,rt),W.envMapRotation=W.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Ze===void 0&&(w.addEventListener("dispose",vt),Ze=new Map,W.programs=Ze,W.programVariants=new Map);let xt=Ze.get(ke);if(xt!==void 0){if(W.currentProgram===xt&&W.lightsStateVersion===je)return tn(w,De),xt}else De.uniforms=J.getUniforms(w),k!==null&&w.isNodeMaterial&&k.build(w,j,De),w.onBeforeCompile(De,P),xt=J.acquireProgram(De,ke),Ze.set(ke,xt),W.uniforms=De.uniforms;let et=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(et.clippingPlanes=te.uniform),tn(w,De),W.needsLights=Aa(w),W.lightsStateVersion=je,W.needsLights&&(et.ambientLightColor.value=Z.state.ambient,et.sunLights.value=Z.state.sun,et.sunLightShadows.value=Z.state.sunShadow,et.directionalLights.value=Z.state.directional,et.directionalLightShadows.value=Z.state.directionalShadow,et.spotLights.value=Z.state.spot,et.spotLightShadows.value=Z.state.spotShadow,et.rectAreaLights.value=Z.state.rectArea,et.ltc_1.value=Z.state.rectAreaLTC1,et.ltc_2.value=Z.state.rectAreaLTC2,et.pointLights.value=Z.state.point,et.pointLightShadows.value=Z.state.pointShadow,et.hemisphereLights.value=Z.state.hemi,et.sunShadowMatrix.value=Z.state.sunShadowMatrix,et.sunShadowCascade.value=Z.state.sunShadowCascade,et.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,et.spotLightMatrix.value=Z.state.spotLightMatrix,et.spotLightMap.value=Z.state.spotLightMap,et.pointShadowMatrix.value=Z.state.pointShadowMatrix),W.numLightProbeGrids=ks(A.state.lightProbeGridArray),W.currentProgram=xt,W.uniformsList=null,xt}function Ar(w,F,j,W,Z){let Se=ce.get(w),je=Se.currentProgram.id+","+W+","+Z,De=Se.programVariants.get(je);return De===void 0?(De=Ui(w,F,j),Se.programVariants.set(je,De)):(Se.currentProgram=De,Se.uniformsList=null,Se.outputColorSpace=W,Se.toneMapping=Z),De}function vs(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=_r.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function tn(w,F){let j=ce.get(w);j.outputColorSpace=F.outputColorSpace,j.batching=F.batching,j.batchingColor=F.batchingColor,j.instancing=F.instancing,j.instancingColor=F.instancingColor,j.instancingMorph=F.instancingMorph,j.skinning=F.skinning,j.morphTargets=F.morphTargets,j.morphNormals=F.morphNormals,j.morphColors=F.morphColors,j.morphTargetsCount=F.morphTargetsCount,j.numClippingPlanes=F.numClippingPlanes,j.numIntersection=F.numClipIntersection,j.vertexAlphas=F.vertexAlphas,j.vertexTangents=F.vertexTangents,j.toneMapping=F.toneMapping}function mn(w,F,j,W,Z){F.isScene!==!0&&(F=We),we.resetTextureUnits();let Se=F.fog,je=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,De=se===null?P.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Et.workingColorSpace,ke=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ze=b.get(W.envMap||je,ke),rt=W.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,xt=!!j.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),et=!!j.morphAttributes.position,yt=!!j.morphAttributes.normal,Yt=!!j.morphAttributes.color,Nt=bi;W.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Nt=P.toneMapping);let Dt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,dn=Dt!==void 0?Dt.length:0,Ke=ce.get(W),O=A.state.lights;if(he===!0&&(Le===!0||w!==ee)){let Ie=w===ee&&W.id===G;te.setState(W,w,Ie)}let $=!1,Ve=!1;W.version===Ke.__version?Ke.needsLights&&Ke.lightsStateVersion!==O.state.version||Z.isBatchedMesh&&Ke.batching===!1||!Z.isBatchedMesh&&Ke.batching===!0||Z.isBatchedMesh&&Ke.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ke.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ke.instancing===!1||!Z.isInstancedMesh&&Ke.instancing===!0||Z.isSkinnedMesh&&Ke.skinning===!1||!Z.isSkinnedMesh&&Ke.skinning===!0||Z.isInstancedMesh&&Ke.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ke.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ke.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ke.instancingMorph===!1&&Z.morphTexture!==null||Ke.envMap!==Ze||W.fog===!0&&Ke.fog!==Se||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==te.numPlanes||Ke.numIntersection!==te.numIntersection)||Ke.vertexAlphas!==rt||Ke.vertexTangents!==xt||Ke.morphTargets!==et||Ke.morphNormals!==yt||Ke.morphColors!==Yt||Ke.morphTargetsCount!==dn||Ke.numLightProbeGrids!==ks(A.state.lightProbeGridArray)?$=!0:(Ke.outputColorSpace!==De||Ke.toneMapping!==Nt)&&(Ve=!0):($=!0,Ke.__version=W.version);let Me=Ke.currentProgram;($===!0||Ve===!0)&&(Me=Ve===!0?Ar(W,F,Z,De,Nt):Ui(W,F,Z),k&&W.isNodeMaterial&&k.onUpdateProgram(W,Me,Ke));let it=!1,tt=!1,Ye=!1,Fe=Me.getUniforms(),ut=Ke.uniforms;if(X.useProgram(Me.program)&&(it=!0,tt=!0,Ye=!0),W.id!==G&&(G=W.id,tt=!0),it||ee!==w){X.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Fe.setValue(L,"projectionMatrix",w.projectionMatrix),Fe.setValue(L,"viewMatrix",w.matrixWorldInverse);let $e=Fe.map.cameraPosition;$e!==void 0&&$e.setValue(L,Oe.setFromMatrixPosition(w.matrixWorld)),K.logarithmicDepthBuffer&&Fe.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Fe.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),ee!==w&&(ee=w,tt=!0,Ye=!0)}if(Ke.needsLights&&(O.state.sunShadowMap.length>0&&Fe.setValue(L,"sunShadowMap",O.state.sunShadowMap,we),O.state.directionalShadowMap.length>0&&Fe.setValue(L,"directionalShadowMap",O.state.directionalShadowMap,we),O.state.spotShadowMap.length>0&&Fe.setValue(L,"spotShadowMap",O.state.spotShadowMap,we),O.state.pointShadowMap.length>0&&Fe.setValue(L,"pointShadowMap",O.state.pointShadowMap,we)),Z.isSkinnedMesh){Fe.setOptional(L,Z,"bindMatrix"),Fe.setOptional(L,Z,"bindMatrixInverse");let Ie=Z.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),Fe.setValue(L,"boneTexture",Ie.boneTexture,we))}Z.isBatchedMesh&&(Fe.setOptional(L,Z,"batchingTexture"),Fe.setValue(L,"batchingTexture",Z._matricesTexture,we),Fe.setOptional(L,Z,"batchingIdTexture"),Fe.setValue(L,"batchingIdTexture",Z._indirectTexture,we),Fe.setOptional(L,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Fe.setValue(L,"batchingColorTexture",Z._colorsTexture,we));let Ft=j.morphAttributes;if((Ft.position!==void 0||Ft.normal!==void 0||Ft.color!==void 0)&&I.update(Z,j,Me),(tt||Ke.receiveShadow!==Z.receiveShadow)&&(Ke.receiveShadow=Z.receiveShadow,Fe.setValue(L,"receiveShadow",Z.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(ut.envMapIntensity.value=F.environmentIntensity),ut.dfgLUT!==void 0&&(ut.dfgLUT.value=Dv()),tt){if(Fe.setValue(L,"toneMappingExposure",P.toneMappingExposure),Ke.needsLights&&di(ut,Ye),Se&&W.fog===!0&&me.refreshFogUniforms(ut,Se),me.refreshMaterialUniforms(ut,W,be,qe,A.state.transmissionRenderTarget[w.id]),Ke.needsLights&&Ke.numLightProbeGrids>0){let Ie=S,$e=0;for(let At of A.state.lightProbeGridArray)At.texture!==null&&(Ie.textures[$e]=At.texture,Ie.min[$e]=At.boundingBox.min,Ie.max[$e]=At.boundingBox.max,Ie.resolution[$e]=At.resolution,Ie.intensity[$e]=At.intensity,$e++);for(let At in Ie)Ie[At].length=$e;ut.probesSH.value=Ie.textures,ut.probesMin.value=Ie.min,ut.probesMax.value=Ie.max,ut.probesResolution.value=Ie.resolution,ut.probesIntensity.value=Ie.intensity}_r.upload(L,vs(Ke),ut,we)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(_r.upload(L,vs(Ke),ut,we),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Fe.setValue(L,"center",Z.center),Fe.setValue(L,"modelViewMatrix",Z.modelViewMatrix),Fe.setValue(L,"normalMatrix",Z.normalMatrix),Fe.setValue(L,"modelMatrix",Z.matrixWorld),W.uniformsGroups!==void 0){let Ie=W.uniformsGroups;for(let $e=0,At=Ie.length;$e<At;$e++){let Jt=Ie[$e];ze.update(Jt,Me),ze.bind(Jt,Me)}}return Me}function di(w,F){w.ambientLightColor.needsUpdate=F,w.sunLights.needsUpdate=F,w.sunLightShadows.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function Aa(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(w,F,j){let W=ce.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ce.get(w.texture).__webglTexture=F,ce.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:j,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let j=ce.get(w);j.__webglFramebuffer=F,j.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,j=0){se=w,Y=F,B=j;let W=null,Z=!1,Se=!1;if(w){let De=ce.get(w);if(De.__useDefaultFramebuffer!==void 0){X.bindFramebuffer(L.FRAMEBUFFER,De.__webglFramebuffer),oe.copy(w.viewport),Te.copy(w.scissor),Je=w.scissorTest,X.viewport(oe),X.scissor(Te),X.setScissorTest(Je),G=-1;return}else if(De.__webglFramebuffer===void 0)we.setupRenderTarget(w);else if(De.__hasExternalTextures)we.rebindTextures(w,ce.get(w.texture).__webglTexture,ce.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let rt=w.depthTexture;if(De.__boundDepthTexture!==rt){if(rt!==null&&ce.has(rt)&&(w.width!==rt.image.width||w.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");we.setupDepthRenderbuffer(w)}}let ke=w.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Se=!0);let Ze=ce.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ze[F])?W=Ze[F][j]:W=Ze[F],Z=!0):w.samples>0&&we.useMultisampledRTT(w)===!1?W=ce.get(w).__webglMultisampledFramebuffer:Array.isArray(Ze)?W=Ze[j]:W=Ze,oe.copy(w.viewport),Te.copy(w.scissor),Je=w.scissorTest}else oe.copy(Ce).multiplyScalar(be).round(),Te.copy(Ae).multiplyScalar(be).round(),Je=Xe;if(j!==0&&(W=U),X.bindFramebuffer(L.FRAMEBUFFER,W)&&X.drawBuffers(w,W),X.viewport(oe),X.scissor(Te),X.setScissorTest(Je),Z){let De=ce.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,De.__webglTexture,j)}else if(Se){let De=F;for(let ke=0;ke<w.textures.length;ke++){let Ze=ce.get(w.textures[ke]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+ke,Ze.__webglTexture,j,De)}}else if(w!==null&&j!==0){let De=ce.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,De.__webglTexture,j)}G=-1};function Er(w){let F=ce.get(w);return(F.__readFormat!==w.format||F.__readType!==w.type)&&(F.__readFormat=w.format,F.__readType=w.type,F.__formatReadable=K.textureFormatReadable(w.format),F.__typeReadable=K.textureTypeReadable(w.type)),F}this.readRenderTargetPixels=function(w,F,j,W,Z,Se,je,De=0){if(!(w&&w.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=ce.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&je!==void 0&&(ke=ke[je]),Array.isArray(ke)&&(ke=ke[0]),ke){let Ze=X.getBoundFramebuffer(L.READ_FRAMEBUFFER);X.bindFramebuffer(L.READ_FRAMEBUFFER,ke);try{let rt=w.textures[De],xt=rt.format,et=rt.type;w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+De);let yt=Er(rt);if(yt.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(yt.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-W&&j>=0&&j<=w.height-Z&&L.readPixels(F,j,W,Z,ye.convert(xt),ye.convert(et),Se)}finally{X.bindFramebuffer(L.READ_FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(w,F,j,W,Z,Se,je,De=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=ce.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&je!==void 0&&(ke=ke[je]),Array.isArray(ke)&&(ke=ke[0]),ke)if(F>=0&&F<=w.width-W&&j>=0&&j<=w.height-Z){let Ze=X.getBoundFramebuffer(L.READ_FRAMEBUFFER);X.bindFramebuffer(L.READ_FRAMEBUFFER,ke);let rt=w.textures[De],xt=rt.format,et=rt.type;w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+De);let yt=Er(rt);if(yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Yt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Yt),L.bufferData(L.PIXEL_PACK_BUFFER,Se.byteLength,L.STREAM_READ),L.readPixels(F,j,W,Z,ye.convert(xt),ye.convert(et),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),X.bindFramebuffer(L.READ_FRAMEBUFFER,Ze);let Nt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Mh(L,Nt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Yt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Se),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Yt),L.deleteSync(Nt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,j=0){let W=Math.pow(2,-j),Z=Math.floor(w.image.width*W),Se=Math.floor(w.image.height*W),je=F!==null?F.x:0,De=F!==null?F.y:0;we.setTexture2D(w,0),X.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,j,0,0,je,De,Z,Se),X.unbindTexture()},this.copyTextureToTexture=function(w,F,j=null,W=null,Z=0,Se=0){let je,De,ke,Ze,rt,xt,et,yt,Yt,Nt=w.isCompressedTexture?w.mipmaps[Se]:w.image;if(j!==null)je=j.max.x-j.min.x,De=j.max.y-j.min.y,ke=j.isBox3?j.max.z-j.min.z:1,Ze=j.min.x,rt=j.min.y,xt=j.isBox3?j.min.z:0;else{let Fe=Math.pow(2,-Z);je=Math.floor(w.width*Fe),De=Math.floor(w.height*Fe),w.isDataArrayTexture?ke=Nt.depth:w.isData3DTexture?ke=Math.floor(Nt.depth*Fe):ke=1,Ze=0,rt=0,xt=0}W!==null?(et=W.x,yt=W.y,Yt=W.z):(et=0,yt=0,Yt=0);let Dt=ye.convert(F.format),dn=ye.convert(F.type),Ke;F.isData3DTexture?(we.setTexture3D(F,0),Ke=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(we.setTexture2DArray(F,0),Ke=L.TEXTURE_2D_ARRAY):(we.setTexture2D(F,0),Ke=L.TEXTURE_2D),X.activeTexture(L.TEXTURE0),X.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),X.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),X.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let O=X.getParameter(L.UNPACK_ROW_LENGTH),$=X.getParameter(L.UNPACK_IMAGE_HEIGHT),Ve=X.getParameter(L.UNPACK_SKIP_PIXELS),Me=X.getParameter(L.UNPACK_SKIP_ROWS),it=X.getParameter(L.UNPACK_SKIP_IMAGES);X.pixelStorei(L.UNPACK_ROW_LENGTH,Nt.width),X.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Nt.height),X.pixelStorei(L.UNPACK_SKIP_PIXELS,Ze),X.pixelStorei(L.UNPACK_SKIP_ROWS,rt),X.pixelStorei(L.UNPACK_SKIP_IMAGES,xt);let tt=w.isDataArrayTexture||w.isData3DTexture,Ye=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let Fe=ce.get(w),ut=ce.get(F),Ft=ce.get(Fe.__renderTarget),Ie=ce.get(ut.__renderTarget);X.bindFramebuffer(L.READ_FRAMEBUFFER,Ft.__webglFramebuffer),X.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let $e=0;$e<ke;$e++)tt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ce.get(w).__webglTexture,Z,xt+$e),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ce.get(F).__webglTexture,Se,Yt+$e)),L.blitFramebuffer(Ze,rt,Ze+je,rt+De,et,yt,et+je,yt+De,L.DEPTH_BUFFER_BIT,L.NEAREST);X.bindFramebuffer(L.READ_FRAMEBUFFER,null),X.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(Z!==0||w.isRenderTargetTexture||ce.has(w)){let Fe=ce.get(w),ut=ce.get(F);X.bindFramebuffer(L.READ_FRAMEBUFFER,V),X.bindFramebuffer(L.DRAW_FRAMEBUFFER,H);for(let Ft=0;Ft<ke;Ft++)tt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Fe.__webglTexture,Z,xt+Ft):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Fe.__webglTexture,Z),Ye?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ut.__webglTexture,Se,Yt+Ft):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ut.__webglTexture,Se),Z!==0?L.blitFramebuffer(Ze,rt,Ze+je,rt+De,et,yt,et+je,yt+De,L.COLOR_BUFFER_BIT,L.NEAREST):Ye?L.copyTexSubImage3D(Ke,Se,et,yt,Yt+Ft,Ze,rt,je,De):L.copyTexSubImage2D(Ke,Se,et,yt,Ze,rt,je,De);X.bindFramebuffer(L.READ_FRAMEBUFFER,null),X.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ye?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(Ke,Se,et,yt,Yt,je,De,ke,Dt,dn,Nt.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(Ke,Se,et,yt,Yt,Nt.width,Nt.height,ke,Dt,Nt.data):L.texSubImage3D(Ke,Se,et,yt,Yt,je,De,ke,Dt,dn,Nt):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Se,et,yt,je,De,Dt,dn,Nt.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Se,et,yt,Nt.width,Nt.height,Dt,Nt.data):L.texSubImage2D(L.TEXTURE_2D,Se,et,yt,je,De,Dt,dn,Nt);X.pixelStorei(L.UNPACK_ROW_LENGTH,O),X.pixelStorei(L.UNPACK_IMAGE_HEIGHT,$),X.pixelStorei(L.UNPACK_SKIP_PIXELS,Ve),X.pixelStorei(L.UNPACK_SKIP_ROWS,Me),X.pixelStorei(L.UNPACK_SKIP_IMAGES,it),Se===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&L.generateMipmap(Ke),X.unbindTexture()},this.initRenderTarget=function(w){ce.get(w).__webglFramebuffer===void 0&&we.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?we.setTextureCube(w,0):w.isData3DTexture?we.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?we.setTexture2DArray(w,0):we.setTexture2D(w,0),X.unbindTexture()},this.resetState=function(){Y=0,B=0,se=null,X.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}};var cu=`
precision highp float; precision highp sampler3D;
uniform sampler3D volL, volD; uniform vec3 vLo, vHi; uniform vec3 uGar; uniform float uIrr, uLit, uTime, uDk; uniform vec3 uSky, uFlash; uniform float uSun; uniform vec3 uBg; uniform vec4 uIris;
#define IRIS (uIris.w>.5&&distance(gl_FragCoord.xy,uIris.xy)<uIris.z)
const vec3 SUN = normalize(vec3(-.457,.669,.585));
#define SUNC (vec3(1.30,1.17,.98)*uSun)
#define SKYC (vec3(.80,.90,1.06)*uSky)
const vec3 WARM = vec3(1.,.50,.17);
struct Li { vec3 sky; vec3 sun; vec3 warm; vec3 wdir; };
float litAt(float y){ return smoothstep(0., 1.4, uLit*10.4 - y); }                 // \u0433\u0438\u0440\u043B\u044F\u043D\u0434\u0430 \u0437\u0430\u0433\u043E\u0440\u0430\u0435\u0442\u0441\u044F \u0441\u043D\u0438\u0437\u0443 \u0432\u0432\u0435\u0440\u0445
Li lightAt(vec3 p){
  vec3 u = (p-vLo)/(vHi-vLo); vec4 a = texture(volL,u), b = texture(volD,u);
  float o = smoothstep(.5,.40, max(abs(u.x-.5),abs(u.z-.5))) * step(u.y,1.);
  a = mix(vec4(0,0,0,1), a, o); b = mix(vec4(.5,.5,.5,1.), b, o);
  Li l; l.sky = (SKYC+uFlash)*mix(.20,1.,b.a); l.sun = SUNC*a.a; vec3 e = a.rgb*a.rgb; l.warm = WARM*dot(e,uGar)*uIrr*(.60+.9*uDk)*litAt(p.y); l.wdir = b.xyz*2.-1.; return l; }
float occ(vec3 s){ return s.x/(SKYC.x+uFlash.x); }
vec3 qrot(vec4 q, vec3 v){ return v + 2.*cross(q.xyz, cross(q.xyz,v)+q.w*v); }
float hash(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vnoise(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z); }
`,pa=`
uniform sampler2D envT; float envA = 0., envL = 0.;
vec3 env(vec3 d, float lod){ float c=cos(envA), s=sin(envA); d=vec3(d.x*c-d.z*s,d.y,d.x*s+d.z*c); vec2 u = vec2(.5+atan(d.x,-d.z)/6.2831853, .5+asin(clamp(d.y,-1.,1.))/3.14159265); return textureLod(envT,u,lod).rgb*mix(uSky*.94+.06*uSun,vec3(.66,.74,.92),envL)+uFlash*.35*smoothstep(-.2,.9,d.y); }
`;var ma=i=>new N(i[0],i[1],i[2]);function cd(i,e,t,n,s){let r=i.meta,a=K=>{let X=r[K],pe={float32:Float32Array,int16:Int16Array,uint16:Uint16Array,uint32:Uint32Array,uint8:Uint8Array,int8:Int8Array}[X.t];return new pe(i.buf,X.o,X.l)},[l,o,c]=r.vol.n,u=K=>{let X=new or(a(K),l,o,c);return X.format=un,X.minFilter=X.magFilter=Kt,X.unpackAlignment=1,X.needsUpdate=!0,X};Object.assign(t,{volL:{value:u("volL")},volD:{value:u("volD")},vLo:{value:ma(r.vol.lo)},vHi:{value:ma(r.vol.hi)},uIrr:{value:r.volL.max*.021},envT:{value:e.env}});let d=(K,X,pe={},ce={})=>new Pn({glslVersion:ds,uniforms:Object.assign({},t,ce),vertexShader:cu+K,fragmentShader:cu+`out vec4 O;
`+X,...pe}),f=(K,X,pe=0)=>{let ce=new Ut(K,X);return ce.frustumCulled=!1,ce.renderOrder=pe,n.add(ce),ce},m=(K,X,pe=!1)=>new gn(K,X,pe),p=(K,X,pe=!1)=>new Hr(K,X,pe),_=r.stops.map(K=>({...K,v:ma(K.p)})),g=200,v,y=a("twP"),T=a("twQ"),S=a("twS"),R=a("twK"),A=S.length,x=new Uint8Array(A),E=_.map((K,X)=>{let pe=[];for(let ce=0;ce<A;ce++){let we=Math.hypot(y[ce*3]-K.p[0],y[ce*3+1]-K.p[1],y[ce*3+2]-K.p[2]);we<1.5&&!x[ce]&&pe.push([we,ce])}return pe.sort((ce,we)=>ce[0]-we[0]),pe.slice(0,460).map(([,ce])=>(x[ce]=X+1,ce))});for(let K=0;K<A;K++)Math.hypot(y[K*3],y[K*3+2])>6&&(x[K]=g);let C=(K,X)=>{let pe=X.length,ce=new Float32Array(pe*4),we=new Int16Array(pe*4),b=new Uint8Array(pe*4);return X.forEach((M,z)=>{ce.set([y[M*3],y[M*3+1],y[M*3+2],S[M]],z*4),we.set(T.subarray(M*4,M*4+4),z*4),b.set([R[M*3],R[M*3+1],R[M*3+2],x[M]],z*4)}),K.setAttribute("iP",p(ce,4)),K.setAttribute("iQ",p(we,4,!0)),K.setAttribute("iK",p(b,4)),K.instanceCount=pe,K},P=`
  vec3 leaf(vec3 alb, vec3 N, vec3 V, vec3 sky, vec3 sun, vec3 warm, vec3 wd, float tip){
    alb *= mix(1., 1.25, tip); float nl = dot(N,SUN), wr = clamp(nl*.6+.4,0.,1.), bk = pow(clamp(dot(-V,SUN),0.,1.),3.);
    vec3 c = alb*(sky*(.62+.38*N.y)*1.02 + sun*(wr*1.25 + bk*.8*vec3(.9,1.1,.5)) + warm*(.62+.5*dot(N,wd)));
    vec3 H = normalize(SUN+V); c += sun*pow(max(dot(N,H),0.),26.)*.10 + sky*pow(clamp(1.-abs(dot(N,V)),0.,1.),4.)*.05; return c; }`;{let K=new cn,X=[],pe=[],ce=[],we=[],b=.55,M=(re,J,me,ue,Q)=>{let te=X.length/3;for(let de=0;de<=Q;de++)for(let _e=0;_e<2;_e++){let I=de/Q;X.push(...re(I,_e));let[ie,fe]=J===1?[I,_e]:[_e,I];pe.push(ie*.25,(me+(1-fe)*ue)/2048),ce.push(J)}for(let de=0;de<Q;de++){let _e=te+de*2;we.push(_e,_e+1,_e+3,_e,_e+3,_e+2)}};M((re,J)=>[(J*2-1)*b,re*1.1-.04,0],0,0,512,2),M((re,J)=>[0,re*1.1-.04,(J-.5)*b],1,512,256,2),M((re,J)=>[(J*2-1)*b,.5,(re-.5)*b],2,768,256,1),K.setAttribute("position",m(new Float32Array(X),3)),K.setAttribute("uv",m(new Float32Array(pe),2)),K.setAttribute("pl",m(new Float32Array(ce),1)),K.setIndex(we);{let re=me=>Math.hypot(y[me*3],y[me*3+2])/(2.95*Math.pow(Math.max(.02,1-(y[me*3+1]-.4)/8.3),.85)+.3)+(y[me*3+1]>6.3&&Math.hypot(y[me*3],y[me*3+2])<3?3:0),J=Float32Array.from({length:A},(me,ue)=>re(ue));C(K,[...Array(A).keys()].sort((me,ue)=>J[ue]-J[me]))}let z=d(`in float pl; in vec4 iP; in vec4 iQ; in vec4 iK; out vec2 vUv; out vec3 vX,vY,vZ,vV,vS,vW,vD; out float vSun,vVar,vF,vTip; uniform float uNear,uStop,uFar_,uBack;
      void main(){ vec4 q=normalize(iQ); vec3 l=position; l.z -= .10*l.y*l.y*step(pl,1.5); vec3 w=iP.xyz+qrot(q,l)*iP.w; float k=iK.x; vUv=uv+vec2(mod(k,4.)*.25, floor(k/4.)*.5);
        vec3 X=qrot(q,vec3(1,0,0)),Y=qrot(q,vec3(0,1,0)),Z=qrot(q,vec3(0,0,1)); if(pl<.5){vX=X;vY=Y;vZ=Z;}else if(pl<1.5){vX=Y;vY=Z;vZ=X;}else{vX=X;vY=Z;vZ=-Y;}
        vV=cameraPosition-w; vec3 V=normalize(cameraPosition-(iP.xyz+qrot(q,vec3(0.,.5,0.))*iP.w)); float e=abs(dot(V,vZ)); vF=smoothstep(.10,.42,e)*(1.-uNear*step(abs(iK.w-uStop),.5))*(1.-uFar_*step(150.,iK.w)); if(dot(V,vZ)<0.) vZ=-vZ;
        Li L=lightAt(w); vS=L.sky; vW=L.warm; vSun=L.sun.x/SUNC.x; vD=L.wdir; vVar=iK.y/255.; vTip=l.y; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); if(vF<.02||(uBack>.5&&dot(iP.xz,normalize(cameraPosition.xz))<-.55&&length(iP.xz)<6.)) gl_Position=vec4(3.,3.,3.,1.); }`,P+`in vec2 vUv; in vec3 vX,vY,vZ,vV,vS,vW,vD; in float vSun,vVar,vF,vTip; uniform sampler2D twA,twB;
      void main(){ vec3 b=texture(twB,vUv).xyz; vec2 px=fwidth(vUv)*2048.; float mip=max(0.,log2(max(px.x,px.y))); float a=b.z*(1.+mip*.32); a=clamp((a-.42)/max(fwidth(a),.08)+.5,0.,1.)*vF; if(a<.06) discard;
        vec2 n2=(b.xy*2.-1.)*exp2(-mip*.12); vec3 N=normalize(vX*n2.x+vY*n2.y+vZ*(sqrt(max(0.,1.-dot(n2,n2)))+.15)); vec3 al=pow(texture(twA,vUv).rgb,vec3(2.2))*1.30*mix(vec3(.66,.95,1.10),vec3(.92,1.02,.90),vVar);
        O=vec4(leaf(al,N,normalize(vV),vS,SUNC*vSun,vW,vD,vTip*vTip*.6),a); }`,{side:It,alphaToCoverage:!0},{twA:{value:e.twA},twB:{value:e.twB}});f(K,z,3),v=K}let D=_.map(()=>{let K=new Ot;return K.visible=!1,n.add(K),K}),k=[];for(let K=0;K<5;K++)k.push(null);_.forEach((K,X)=>{for(let pe=0;pe<5;pe++){let ce=E[X].filter(z=>R[z*3]===pe);if(!ce.length)continue;let we=new cn;we.setAttribute("position",m(a(`cn${pe}v`),3)),we.setAttribute("nn",m(a(`cn${pe}n`),3,!0)),we.setAttribute("cc",m(a(`cn${pe}c`),4,!0)),we.setIndex(m(a(`cn${pe}t`),1)),C(we,ce);let b=k[pe]||(k[pe]=d(`in vec3 nn; in vec4 cc; in vec4 iP; in vec4 iQ; in vec4 iK; out vec3 vN,vV,vS,vW,vD,vC; out float vSun,vTip;
      void main(){ vec4 q=normalize(iQ); vec3 l=position/16000.; vec3 w=iP.xyz+qrot(q,l)*iP.w; vN=qrot(q,nn); vV=cameraPosition-w; Li L=lightAt(w); vS=L.sky; vW=L.warm; vSun=L.sun.x/SUNC.x; vD=L.wdir; vTip=cc.a; float r=length(l.xz); vC=pow(cc.rgb,vec3(2.2))*1.55*mix(vec3(.66,.95,1.10),vec3(.92,1.02,.90),iK.y/255.)*(.72+.5*smoothstep(.0,.12,r)); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,P+"in vec3 vN,vV,vS,vW,vD,vC; in float vSun,vTip; uniform float uNear; void main(){ vec3 V=normalize(vV),N=normalize(vN); if(dot(N,V)<0.) N=-N; O=vec4(leaf(vC,N,V,vS,SUNC*vSun,vW,vD,vTip*vTip*.6),uNear); }",{side:It,alphaToCoverage:!0})),M=new Ut(we,b);M.frustumCulled=!1,M.renderOrder=2,D[X].add(M)}});let U=a("brP"),V=a("brQ"),H=a("brS"),Y=a("brT"),B=(K,X="")=>`in vec3 nn; in vec4 iP; in vec4 iQ; in float iS; uniform float uNear,uStop,uFar_,uBack; out vec3 vN,vV,vP,vS,vW,vD; out float vSun; void main(){ vec4 q=normalize(iQ); vec3 w=iP.xyz+qrot(q,position/${K})*iP.w; vN=qrot(q,dot(nn,nn)<.2?vec3(0.,0.,1.):nn); vV=cameraPosition-w; vP=w; Li L=lightAt(w+vN*.05); vS=L.sky; vW=L.warm; vSun=L.sun.x/SUNC.x; vD=L.wdir; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); if((iS>150.&&uFar_>.5)||(uBack>.5&&iS<150.&&dot(w.xz,normalize(cameraPosition.xz))<-.9)) gl_Position=vec4(3.,3.,3.,1.); ${X} }`,se="in vec3 nn; out vec3 vN,vV,vP,vS,vW,vD; out float vSun; void main(){ vec3 w=position; vN=nn; vV=cameraPosition-w; vP=w; Li L=lightAt(w+vN*.05); vS=L.sky; vW=L.warm; vSun=L.sun.x/SUNC.x; vD=L.wdir; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",G=`in vec3 vN,vV,vP,vS,vW,vD; in float vSun;
`,ee=G+`void main(){ vec3 N=normalize(vN),V=normalize(vV); float d=length(vV); float fine=exp(-d*.35); N=normalize(N+(vec3(vnoise(vP*62.),vnoise(vP*62.+7.),vnoise(vP*62.+13.))-.5)*.42*fine);
    float nl=dot(N,SUN); vec3 c=vec3(.93,.95,.985)*(vS*(.60+.36*N.y)+SUNC*vSun*(smoothstep(-.35,1.,nl)*.72)+vW*vec3(.62,.70,.80)*(.35+.45*dot(N,vD)))+vec3(.02,.05,.10)*vS*uSky;
    float g=pow(hash(floor(vP*420.)),70.); c+=g*pow(max(dot(N,normalize(SUN+V)),0.),6.)*fine*2.; O=vec4(c,1.); }`,oe=G+"void main(){ vec3 N=normalize(vN); float n=vnoise(vP*vec3(38.,9.,38.)); vec3 al=mix(vec3(.050,.030,.019),vec3(.13,.085,.055),n); O=vec4(al*(vS*(.6+.4*N.y)+SUNC*vSun*clamp(dot(N,SUN),0.,1.)+vW*(.6+.5*dot(N,vD))),1.); }",Te=d(B("10000."),ee),Je=d(B("10000.","if(uNear>.02&&abs(iS-uStop)<.5) gl_Position=vec4(3.,3.,3.,1.);"),ee),ne=d(B("10000."),oe,{side:It});for(let K=0;K<14;K++){let X=[],pe={},ce=_.map(()=>[]);for(let b=0;b<Y.length;b++)if(Y[b]===K){X.push(b);let M=new N(0,1,0).applyQuaternion(new ln(V[b*4],V[b*4+1],V[b*4+2],V[b*4+3]).normalize()).multiplyScalar(H[b]*[.34,.55,.8,1.1,1.45,1.85,2.3][K>>1]*.85).add(ma(U.subarray(b*3)));Math.hypot(M.x,M.z)>6?pe[b]=g:_.forEach((z,re)=>{!pe[b]&&M.distanceTo(z.v)<.95&&(pe[b]=re+1,ce[re].push(b))})}let we=(b,M,z,re,J,me=n)=>{if(!b.length)return;let ue=new cn,Q=new Float32Array(b.length*4),te=new Int16Array(b.length*4),de=new Float32Array(b.length);b.forEach((_e,I)=>{de[I]=pe[_e]||0,Q.set([U[_e*3],U[_e*3+1],U[_e*3+2],H[_e]],I*4),te.set(V.subarray(_e*4,_e*4+4),I*4)}),ue.setAttribute("position",m(a(M),3)),ue.setAttribute("nn",m(a(re),3,!0)),ue.setIndex(m(a(z),1)),ue.setAttribute("iP",p(Q,4)),ue.setAttribute("iQ",p(te,4,!0)),ue.setAttribute("iS",p(de,1)),ue.instanceCount=b.length,me.add(f(ue,J,1))};we(X,`st${K}v`,`st${K}t`,`st${K}n`,ne),we(X,`sn${K}0v`,`sn${K}0t`,`sn${K}0n`,Je),ce.forEach((b,M)=>we(b,`sn${K}1v`,`sn${K}1t`,`sn${K}1n`,Te,D[M]))}let Ee=(K,X)=>{let pe=new kt;return pe.setAttribute("position",m(a(K+"V"),3)),pe.setAttribute("nn",m(a(K+"N"),3,!0)),pe.setIndex(m(a(K+"T"),1)),f(pe,X,1)};Ee("trunk",d(se,oe));let Ne=pa+G+"uniform vec3 uC; uniform float uL,uE; void main(){ vec3 N=normalize(vN),V=normalize(vV),R=reflect(-V,N); float f=pow(clamp(1.-dot(N,V),0.,1.),5.); O=vec4(mix(uC,vec3(1.),f)*(env(R,uL)*(.35+.65*occ(vS))+vW*.4)+uC*uE,1.); }",qe=(K,X,pe=0)=>d(se,Ne,{side:It},{uC:{value:new St(...K)},uL:{value:X},uE:{value:pe}});Ee("star",d(se,Ne.replace("O=vec4(mix(uC","vec3 E=env(R,uL); float lu=dot(E,vec3(.33))/max(uSky.y,.05); vec3 g=mix(uC*uC*.55,uC*1.08,smoothstep(.25,1.35,lu)); O=vec4(mix(g").replace("(env(R,uL)*","(E*"),{side:It},{uC:{value:new St(1,.6,.16)},uL:{value:2.6},uE:{value:.1}}));{let K=[[.1,7.36],[.104,7.375],[.098,7.39],[.074,7.43],[.057,7.5],[.047,7.6],[.041,7.7],[.04,7.8],[.03,7.9]].map(we=>new ge(...we)),X=new Ls(K,40),pe=[];for(let we=0;we<=420;we++){let b=we/420,M=7.4+b*.4,z=.04+.052*Math.pow(1-b,2.4)+.006,re=b*2*Math.PI*9;pe.push(new N(Math.cos(re)*z,M,Math.sin(re)*z))}let ce=qe([1,.64,.25],2.6,.1);for(let we of[X,new Xi(new Mi(pe),900,.0085,7),...[[7.378,.104,.01],[7.795,.044,.01]].map(([b,M,z])=>{let re=new Wi(M,z,10,48);return re.rotateX(Math.PI/2),re.translate(0,b,0),re})])we.setAttribute("nn",we.attributes.normal),f(we,ce,1)}let be=a("baP"),Re=a("baR"),nt=a("baM"),Ce=Re.length,Ae=new xn(1,34,24),Xe=new kt;Xe.setAttribute("position",m(a("dropV"),3)),Xe.setAttribute("normal",m(a("dropN"),3,!0)),Xe.setIndex(m(a("dropT"),1));let q="in vec4 iP; in float iM; out vec3 vN,vV,vL,vS,vW; out float vM,vSun,vA; void main(){ vA=atan(iP.x,iP.z)-.234; vec3 p=position; if(iM<0.) p.y=min(p.y,1.26); vec3 w=iP.xyz+p*iP.w; vN=normalize(normal); vL=position; vV=cameraPosition-w; vM=iM<0.?-1.-iM:iM; Li L=lightAt(w+normalize(vec3(iP.x,0.,iP.z))*.12); vS=L.sky; vSun=L.sun.x/SUNC.x; vW=L.warm; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",ae=d(q,pa+`in vec3 vN,vV,vL,vS,vW; in float vM,vSun,vA; void main(){ envA=vA; vec3 N=normalize(vN),V=normalize(vV); int m=int(vM+.5); vec3 c=vec3(.9,.56,.2); float rl=1.2; vec3 L=normalize(vL);
      if(m==1||m==7||m==9) c=vec3(.60,.016,.022); else if(m==3) {c=vec3(.60,.02,.025); rl=4.6;} else if(m==5) c=vec3(.33,.008,.02); else if(m==2) rl=4.4; else if(m==4){rl=2.6;} else if(m==6){c=vec3(.95,.76,.54); rl=4.4;} else if(m==8){c=vec3(.93,.90,.86); rl=4.;} else if(m==10){rl=2.;}
      float a=atan(L.z,L.x); if(m==9||m==8){ float b=abs(fract((L.y+.05*sin(a*4.+L.y*9.))*4.5)-.5); float w=fwidth(b)+.02; float k=1.-smoothstep(.07,.07+w,b); c=mix(c,vec3(.95,.62,.22),k); rl=mix(rl,3.,k);} if(m==7){ float b=vnoise(L*7.); float k=smoothstep(.70,.74,b); c=mix(c,vec3(.93,.93,.95),k*.9); rl=mix(rl,4.5,k);} 
      if(m==4){ vec3 h=vec3(hash(floor(L*70.)),hash(floor(L*70.)+3.),hash(floor(L*70.)+9.))-.5; N=normalize(N+h*.7);} if(m==10){ vec3 q=floor(L*5.+.5)/5.; N=normalize(mix(N,normalize(q),.55)); }
      vec3 R=reflect(-V,N); float f=pow(clamp(1.-dot(N,V),0.,1.),5.), oc=.30+.70*occ(vS); vec3 col=c*env(R,rl+1.2)*oc; col=mix(col,env(reflect(-V,normalize(vN)),1.6)*oc,.045+.75*f*step(rl,3.)+.15*f); col+=c*(vS*.22+vW*.35+SUNC*vSun*.25*max(dot(N,SUN),0.)); O=vec4(col,1.); }`),he=(K,X)=>{let pe=new cn;pe.index=K.index,pe.setAttribute("position",K.attributes.position),pe.setAttribute("normal",K.attributes.normal);let ce=[...Array(Ce).keys()].filter(X),we=new Float32Array(ce.length*4),b=new Float32Array(ce.length);return ce.forEach((M,z)=>{we.set([be[M*3],be[M*3+1],be[M*3+2],Re[M]],z*4),b[z]=M>=Ce-r.nSB?-1-nt[M*2]:nt[M*2]}),pe.setAttribute("iP",p(we,4)),pe.setAttribute("iM",p(b,1)),pe.instanceCount=ce.length,pe},Le=[];for(let K=0,X=0;K<Ce;K++)!nt[K*2+1]&&Re[K]>.055&&Re[K]<.155&&be[K*3+1]<7.4&&X++%5<2&&Le.push(K);let le=new Set(Le);f(he(Ae,K=>!nt[K*2+1]&&!le.has(K)),ae,1),f(he(Xe,K=>nt[K*2+1]),ae,1);let Oe=new kt;Oe.setAttribute("position",m(a("capV"),3)),Oe.setAttribute("normal",m(a("capN"),3,!0)),Oe.setIndex(m(a("capT"),1));let Pe=d(q,pa+"in vec3 vN,vV,vL,vS,vW; in float vM,vSun,vA; void main(){ envA=vA; vec3 N=normalize(vN),V=normalize(vV); vec3 c=vec3(1.,.68,.32); O=vec4(c*env(reflect(-V,N),3.)*(.3+.7*occ(vS))+c*vW*.2,1.); }",{side:It});f(he(Oe,K=>!le.has(K)),Pe,1);let We=Le.map(K=>[be[K*3],be[K*3+1],be[K*3+2],Re[K]]),Ge=a("bulbs"),st=Ge.length/3;{let K=a("wire"),X=[];for(let we=0;we<K.length;we+=3)X.push(ma(K.subarray(we)));let pe=new Xi(new Mi(X),2600,.0042,4),ce=new kt;ce.setAttribute("position",pe.attributes.position),ce.setAttribute("nn",pe.attributes.normal),ce.index=pe.index,f(ce,d(se,G+"void main(){ O=vec4(vec3(.018,.040,.024)*(vS+SUNC*vSun*.6+vW*.3),1.); }"),1)}let L="float tw(float i){ float g=mod(i,3.); float s=sin(uTime*(.8+fract(i*.618)*1.7)+i*2.4); return litAt(iP.y)*(g<.5?uGar.x:g<1.5?uGar.y:uGar.z)*(.72+.5*s*s*s); }",bt=new Float32Array(st*4);for(let K=0;K<st;K++)bt.set([Ge[K*3],Ge[K*3+1],Ge[K*3+2],K],K*4);{let K=new xn(1,12,9),X=new cn;X.index=K.index,X.setAttribute("position",K.attributes.position),X.setAttribute("normal",K.attributes.normal),X.setAttribute("iP",p(bt,4)),X.instanceCount=st,f(X,d(`in vec4 iP; out vec3 vN,vV; out float vT; ${L} void main(){ vec3 w=iP.xyz+position*vec3(.0165,.022,.0165); vN=normal; vV=cameraPosition-w; vT=tw(iP.w); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,"in vec3 vN,vV; in float vT; void main(){ float f=max(dot(normalize(vN),normalize(vV)),0.); O=vec4(mix(vec3(.75,.55,.35)*.6, mix(vec3(1.,.42,.10)*3.2,vec3(1.,.80,.46)*7.,f*f),clamp(vT,0.,1.3)),1.); }"),1);let pe=new vn(1,1),ce=new cn;ce.index=pe.index,ce.setAttribute("position",pe.attributes.position),ce.setAttribute("uv",pe.attributes.uv),ce.setAttribute("iP",X.attributes.iP),ce.instanceCount=st,f(ce,d(`in vec4 iP; out vec2 vU; out float vT; ${L} void main(){ vU=uv*2.-1.; vT=tw(iP.w); vec4 p=viewMatrix*vec4(iP.xyz,1.); float d=-p.z; p.xy+=position.xy*(.20+.012*d); p.xyz*=1.-.05/d; gl_Position=projectionMatrix*p; }`,"in vec2 vU; in float vT; void main(){ float r=length(vU); if(r>1.||IRIS) discard; float g=pow(1.-r,3.); O=vec4(vec3(1.,.50,.15)*g*(.9+1.3*uDk)*vT,0.); }",{transparent:!0,depthWrite:!1,blending:oi,blendSrc:Hn,blendDst:Hn}),20)}let lt;{let K=a("groundAx"),X=a("ground"),pe=K.length,ce=lt=(ue,Q)=>{let te=fe=>{let ye=0;for(;ye<pe-2&&K[ye+1]<fe;)ye++;return[ye,Math.min(1,Math.max(0,(fe-K[ye])/(K[ye+1]-K[ye])))]},[de,_e]=te(ue),[I,ie]=te(Q);return(X[de*pe+I]*(1-_e)+X[(de+1)*pe+I]*_e)*(1-ie)+(X[de*pe+I+1]*(1-_e)+X[(de+1)*pe+I+1]*_e)*ie},we=130,b=200,M=[],z=[];for(let ue=0;ue<=we;ue++){let Q=.02+78*Math.pow(ue/we,2.2);for(let te=0;te<b;te++){let de=te/b*6.2831853,_e=Q*Math.cos(de),I=Q*Math.sin(de);M.push(_e,ce(_e,-I),I)}}for(let ue=0;ue<we;ue++)for(let Q=0;Q<b;Q++){let te=(Q+1)%b,de=ue*b+Q,_e=ue*b+te,I=de+b,ie=_e+b;z.push(de,_e,ie,de,ie,I)}let re=new kt;re.setAttribute("position",m(new Float32Array(M),3)),re.setIndex(z),re.computeVertexNormals(),re.setAttribute("nn",re.attributes.normal);let J=r.gmap.size,me=new yi(a("gmap"),J,J,un);me.minFilter=me.magFilter=Kt,me.needsUpdate=!0,f(re,d("in vec3 nn; out vec3 vN,vP,vV; void main(){ vN=nn; vP=position; vV=cameraPosition-position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",`in vec3 vN,vP,vV; uniform sampler2D gm; void main(){ vec3 N=normalize(vN),V=normalize(vV); float r=length(vP.xz), d=length(vV), fi=exp(-d*.16); N=normalize(N*vec3(1.,1.,1.)+(vec3(vnoise(vP*34.),.5,vnoise(vP*34.+9.))-.5)*.34*fi); vec2 u=vP.xz/${(2*r.gmap.r).toFixed(1)}+.5; vec4 g=texture(gm,u); float e=smoothstep(.5,.40,max(abs(u.x-.5),abs(u.y-.5))); g=mix(vec4(1.,1.,0.,1.),g,e);
      float nl=max(dot(N,SUN),0.); vec3 c=vec3(.96,.97,.99)*((SKYC+uFlash)*.52*(.12+.88*g.r)+SUNC*nl*.72*g.g+WARM*g.b*g.b*(.55+1.3*uDk)*uLit*dot(uGar,vec3(.333)))+vec3(.02,.05,.10)*(1.-g.r)*.5*uSky; c*=mix(vec3(.50,.58,.72),vec3(1.),g.r)*mix(vec3(.80,.86,.94),vec3(1.),g.g); float s=pow(hash(floor(vP*240.)),90.); c+=s*fi*2.2*g.g;
      c=mix(c,uBg,smoothstep(7.5,25.,r)); O=vec4(c,1.); }`,{},{gm:{value:me}}),0)}return{twigs:v,stops:_,nearG:D,figs:We,meta:r,box:r.box,VW:se,IN:G,SNOW:ee,H:lt,mat:d,add:f,bulbs:Ge,sphere:Ae,capG:Oe,capM:()=>Pe,ENV:pa,IA:p,A:m,raw:a,METAL:Ne}}function ud(i,e){let s=document.createElement("canvas");s.width=4096,s.height=2048;let r=s.getContext("2d"),a="#f00",l="#0f0";r.fillStyle="#000",r.fillRect(0,0,4096,2048),r.globalCompositeOperation="lighter",r.textAlign="center",r.lineCap="round";let o=(_,g,v,y,T=0)=>{r.font=`900 ${y}px Rubik`,r.letterSpacing=T+"px",r.fillStyle=a,r.fillText(_,g+T/2,v)},c=(_,g,v=a)=>{r.fillStyle=v,r.fillRect(0,_-g/2,4096,g)},u=(_,g,v,y,T)=>{r.save(),r.translate(_,g),r.strokeStyle=y,r.lineWidth=T;for(let S=0;S<6;S++){r.rotate(Math.PI/3),r.beginPath(),r.moveTo(0,0),r.lineTo(0,-v);for(let[R,A]of[[.45,.26],[.7,.2]])r.moveTo(0,-v*R),r.lineTo(v*A,-v*(R+A*.8)),r.moveTo(0,-v*R),r.lineTo(-v*A,-v*(R+A*.8));r.stroke()}r.restore()};for(let _ of[-1,1]){let g=v=>1024+_*v;c(g(505),7),c(g(528),3),c(g(640),3),c(g(663),7);for(let v=0;v<40;v++){let y=(v+.5)/40*4096;v%2?u(y,g(584),40,a,5.5):(r.fillStyle=a,r.save(),r.translate(y,g(584)),r.rotate(Math.PI/4),r.fillRect(-11,-11,22,22),r.restore())}for(let v=0;v<64;v++){r.fillStyle=a;let y=(v+.5)/64*4096;r.beginPath(),r.ellipse(y,g(705),11,8,0,0,7),r.fill(),r.beginPath(),r.moveTo(y-26,g(740)),r.quadraticCurveTo(y,g(840),y+26,g(740)),r.lineWidth=4,r.strokeStyle=a,r.stroke()}}for(let _ of[0,.5,1])u(_*4096,2048/2,150,a,9),u(_*4096,2048/2-260,62,a,6),u(_*4096,2048/2+260,62,a,6);let d=4096*.25;{let _=new Path2D(i);r.save(),r.translate(d,2048/2-235),r.scale(.47,.47),r.translate(-505,-470),r.fillStyle=a,r.fill(_,"evenodd"),r.restore()}o("6 \u0444\u0435\u0432\u0440\u0430\u043B\u044F",d,2048/2+172,196,-4),o("\u0433\u043E\u0434 \u041E\u0433\u043D\u0435\u043D\u043D\u043E\u0439 \u041A\u043E\u0437\u044B",d,2048/2+322,92),d=4096*.75,o("118",d,2048/2+72,520,-14),o("\u0432\u044B\u0445\u043E\u0434\u043D\u044B\u0445 \u0434\u043D\u0435\u0439",d,2048/2+240,122),o("\u0432 2027 \u0433\u043E\u0434\u0443",d,2048/2+372,94);let f=7,m=()=>(f=f*16807%2147483647)/2147483647;r.fillStyle=l;for(let _=0;_<9e3;_++){let g=Math.pow(m(),2.6)*.42,v=m()<.75?g:1-g*.7,y=1+m()*3.2;r.globalAlpha=.35+m()*.65,r.beginPath(),r.ellipse(m()*4096,v*2048,y/Math.max(.25,Math.sin(v*Math.PI)),y,0,0,7),r.fill()}r.globalAlpha=1;let p=new Rs(s);return p.wrapS=Kn,p.generateMipmaps=!0,p.minFilter=wn,p.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),p}function hd(i,e,t,n,s){let r=new xn(1,128,96),a=new Ot;h=i.stops[0],a.position.copy(h.v).add(new N(0,h.th,0)),n.add(a);let l={bt:{value:e},uOc:{value:1}},c=i.mat("out vec3 vN,vV,vT,vP; out vec2 vU; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=mat3(modelMatrix)*normal; vT=mat3(modelMatrix)*vec3(position.z,0.,-position.x); vU=uv; vV=cameraPosition-w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",i.ENV+`in vec3 vN,vV,vT,vP; in vec2 vU; uniform sampler2D bt; void main(){ vec3 N0=normalize(vN),V=normalize(vV),T=normalize(vT+1e-5),B=cross(N0,T); vec2 px=vec2(1./4096.,1./2048.)*1.6; vec4 k=texture(bt,vU);
      float gx=texture(bt,vU+vec2(px.x,0.)).r-texture(bt,vU-vec2(px.x,0.)).r, gy=texture(bt,vU+vec2(0.,px.y)).r-texture(bt,vU-vec2(0.,px.y)).r; float au=smoothstep(.35,.65,k.r); vec3 N=normalize(N0-(T*-gx+B*-gy)*.42);
      float gr=vnoise(vec3(vU*vec2(900.,450.),1.)); vec3 Ng=normalize(N+(vec3(gr,vnoise(vec3(vU*vec2(900.,450.),5.)),.5)-.5)*.10);
      vec3 R=reflect(-V,N0), Rg=reflect(-V,Ng); float nv=max(dot(N0,V),0.), f=pow(clamp(1.-nv,0.,1.),5.);
      vec3 red=mix(vec3(.50,.006,.014),vec3(.20,.001,.008),pow(clamp(1.-nv,0.,1.),1.6)); vec3 cR=red*(env(R,1.)*.80+env(N0,6.5)*.38)+env(R,.4)*(.030+.75*f);
      vec3 gold=vec3(1.,.68,.29); vec3 cG=gold*(env(Rg,4.2)*.80+env(N0,6.5)*.45)+env(Rg,2.)*f*.5; cG=max(cG,gold*.30);
      vec3 c=mix(cR,cG,au); float fr=k.g*(.5+.5*smoothstep(-.2,.7,N0.y)); c=mix(c,vec3(.92,.95,1.)*(.55+.45*max(dot(N0,SUN),0.))*uSky,fr*.85);
      vec3 H=normalize(SUN+V); c+=SUNC*pow(max(dot(N0,H),0.),900.)*5.; O=vec4(c,1.); }`,{},l),u=new Ut(r,c);u.scale.setScalar(h.r),u.position.y=-h.th,u.renderOrder=1,u.frustumCulled=!1,a.add(u);let d=i.mat("out vec3 vN,vV; void main(){ vec4 w=modelMatrix*vec4(position,1.); vN=mat3(modelMatrix)*normal; vV=cameraPosition-w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",i.ENV+"in vec3 vN,vV; void main(){ vec3 N=normalize(vN),V=normalize(vV); vec3 c=vec3(1.,.70,.33); O=vec4(c*(env(reflect(-V,N),2.6)*.9+.05),1.); }",{side:It}),f=new Ut(i.capG,d);return f.frustumCulled=!1,f.renderOrder=1,u.add(f),{h,root:a,spin:u,cord:s(h,1.27)}}function dd(i){let e=new Ut(new vn(2,2)),t=new ns,n=new Ns;e.frustumCulled=!1,t.add(e);let s="out vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",r=`precision highp float; in vec2 u; out vec4 O;
`,a=(le,Oe)=>new Pn({glslVersion:ds,vertexShader:s,fragmentShader:r+le,uniforms:Oe,depthTest:!1,depthWrite:!1,blending:Si}),l=(le={})=>new bn(4,4,{type:Tn,depthBuffer:!1,minFilter:Kt,magFilter:Kt,...le}),o=l({depthBuffer:!0,samples:4,depthTexture:new ri(4,4,Wn)}),c=l(),u=l(),d=l(),f=[l(),l()],m=l(),p=l(),_=[l(),l(),l(),l()],g=_.map(()=>l()),v="uniform float uF,uA,uN,uFar; float lin(float z){ return uN*uFar/(uFar-z*(uFar-uN)); } float coc(float z){ float d=lin(z); return clamp((d-uF)/d*uA,-1.,1.); }",y={uF:{value:5},uA:{value:0},uN:{value:.1},uFar:{value:120}},T={value:1},S=a(`uniform sampler2D c,z; uniform vec2 px; uniform float uK; ${v} void main(){ vec3 s=vec3(0.); float w=0.,k=0.; for(int i=0;i<4;i++){ vec2 o=min(u*uK+(vec2(i%2,i/2)-.5)*px,uK-px*.5); vec3 q=texture(c,o).rgb; q=any(isnan(q))?vec3(0.):min(q,vec3(9.)); float t=1./(1.+max(q.r,max(q.g,q.b))*.35); s+=q*t; w+=t; k+=coc(texture(z,o).r)*.25; } O=vec4(s/w,k); }`,{c:{value:o.texture},z:{value:o.depthTexture},px:{value:new ge},uK:T,...y}),R=le=>a(`uniform sampler2D c; uniform vec2 px; uniform float R,uRo; void main(){ vec4 m=texture(c,u); vec3 s=m.rgb; float w=1., mc=abs(m.a), nr=0.; float a=uRo; for(int i=1;i<${le};i++){ a+=2.39996323; float r=sqrt(float(i)/${le}.); vec4 q=texture(c,u+vec2(cos(a),sin(a))*r*R*px); float qc=q.a>m.a?min(abs(q.a),mc*1.15):abs(q.a); float k=smoothstep(r-.12,r+.06,qc); s+=q.rgb*k; w+=k; nr+=k*step(q.a,-.06)*step(q.a,m.a-.05); } O=vec4(s/w,mix(m.a,-1.,clamp(nr/w*1.6,0.,1.))); }`,{c:{value:null},px:{value:new ge},R:{value:16},uRo:{value:0}}),A=R(24),x=R(12),E=A,C=a("uniform sampler2D c; uniform vec2 px; void main(){ vec4 m=texture(c,u); vec4 s=m*2.; s+=texture(c,u+px*vec2(1.,.4)); s+=texture(c,u+px*vec2(-.4,1.)); s+=texture(c,u-px*vec2(1.,.4)); s+=texture(c,u-px*vec2(-.4,1.)); O=mix(m,s/6.,smoothstep(.03,.2,abs(m.a))); }",{c:{value:null},px:{value:new ge}}),P="vec4 ov4(sampler2D t, vec2 p){ vec4 q=texture(t,p); if(any(isnan(q))) q=vec4(0.); return vec4(clamp(q.rgb,0.,16.),clamp(q.a,0.,1.)); }",D=a(`${P} uniform sampler2D c; uniform vec2 px; uniform float th; uniform sampler2D ov; uniform float uDk,uK; void main(){ vec3 s=vec3(0.); for(int i=0;i<4;i++){ s+=min(texture(c,u+(vec2(i%2,i/2)-.5)*px*2.).rgb,vec3(12.))*.25; } if(th>0.){ float l=max(s.r,max(s.g,s.b)); s*=clamp((l-th)/max(l,1e-3),0.,1.); vec4 q=ov4(ov,u*uK); s=s*(1.-q.a)+max(q.rgb-.55,0.)*1.3*uDk; } O=vec4(s,1.); }`,{c:{value:null},px:{value:new ge},th:{value:0},ov:{value:u.texture},uDk:{value:0},uK:T}),k=a("uniform sampler2D c; uniform vec2 d; void main(){ vec3 s=texture(c,u).rgb*.227; s+=(texture(c,u+d*1.385).rgb+texture(c,u-d*1.385).rgb)*.316; s+=(texture(c,u+d*3.231).rgb+texture(c,u-d*3.231).rgb)*.0703; O=vec4(s,1.); }",{c:{value:null},d:{value:new ge}}),U=a(`uniform sampler2D c,z,b; uniform float uK; ${v} void main(){ vec2 m=min(u*uK,uK-1./vec2(textureSize(c,0))); vec3 a=texture(c,m).rgb; a=any(isnan(a))?vec3(0.):min(a,vec3(40.)); vec4 f=texture(b,u); vec2 px=1./vec2(textureSize(c,0)); float k=0.; for(int i=0;i<4;i++) k+=abs(coc(texture(z,min(u*uK+(vec2(i%2,i/2)-.5)*px*1.2,uK-px)).r))*.2; k+=abs(coc(texture(z,m).r))*.2; k=max(k,abs(f.a)*.9); k=smoothstep(.05,.22,k); O=vec4(mix(a,f.rgb,k),k); }`,{c:{value:o.texture},z:{value:o.depthTexture},b:{value:p.texture},uK:T,...y}),V="vec3 yc(vec3 v){ return vec3(dot(v,vec3(.25,.5,.25)),dot(v,vec3(.5,0.,-.5)),dot(v,vec3(-.25,.5,-.25))); } vec3 rgb(vec3 v){ return vec3(v.x+v.y-v.z,v.x+v.z,v.x-v.y-v.z); }",H=new bn(4,4,{count:2,type:Tn,depthBuffer:!1,minFilter:Gt,magFilter:Gt}),Y=new Pn({glslVersion:ds,vertexShader:s,fragmentShader:`precision highp float; layout(location=0) out vec4 A; layout(location=1) out vec4 Bb; uniform sampler2D c,z; uniform vec2 uIn; ${V} void main(){ ivec2 ic=ivec2(gl_FragCoord.xy), mx=ivec2(uIn)-1; vec3 m1=vec3(0.),m2=vec3(0.),lo=vec3(9.),hi=vec3(-9.); float zn=1.,k0=0.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ ivec2 k=clamp(ic+ivec2(x,y),ivec2(0),mx); vec4 v4=texelFetch(c,k,0); vec3 v=v4.rgb; v=yc(v/(1.+max(v.r,max(v.g,v.b)))); m1+=v; m2+=v*v; lo=min(lo,v); hi=max(hi,v); if(x==0&&y==0) k0=v4.a; if(((x+y)&1)==0) zn=min(zn,texelFetch(z,k,0).r); } m1/=9.; vec3 sd=sqrt(max(m2/9.-m1*m1,0.))*1.35; A=vec4(max(lo,m1-sd),14./(140.-zn*139.9)); Bb=vec4(min(hi,m1+sd),k0); }`,uniforms:{c:{value:d.texture},z:{value:o.depthTexture},uIn:{value:new ge}},depthTest:!1,depthWrite:!1,blending:Si}),B=a(`uniform sampler2D c,hs,b0,b1; uniform vec2 uIn,uJ,uOut; uniform mat4 uRe,uRb,uIv; uniform vec4 uOb; uniform float uHas,uMv; ${V}
    vec3 cub(vec2 p){ vec2 s=uOut, x=p*s, t=floor(x-.5)+.5, f=x-t; vec2 w0=f*(-.5+f*(1.-.5*f)), w1=1.+f*f*(-2.5+1.5*f), w2=f*(.5+f*(2.-1.5*f)), w3=f*f*(-.5+.5*f), w12=w1+w2; vec2 a=(t-1.)/s, b=(t+w2/w12)/s, e=(t+2.)/s; float n=w12.x*w0.y+w0.x*w12.y+w12.x*w12.y+w3.x*w12.y+w12.x*w3.y; return max((texture(hs,vec2(b.x,a.y)).rgb*w12.x*w0.y+texture(hs,vec2(a.x,b.y)).rgb*w0.x*w12.y+texture(hs,b).rgb*w12.x*w12.y+texture(hs,vec2(e.x,b.y)).rgb*w3.x*w12.y+texture(hs,vec2(b.x,e.y)).rgb*w12.x*w3.y)/n,0.); }
    void main(){ vec2 q=u*uIn+uJ; ivec2 mx=ivec2(uIn)-1, ic=clamp(ivec2(floor(q)),ivec2(0),mx), i0=ivec2(floor(q-.5)); vec2 d=vec2(ic)+.5-q; float rt=uOut.x/uIn.x; vec4 A=texelFetch(b0,ic,0), Bb=texelFetch(b1,ic,0); float kb=Bb.a, ge=mix(2.6*mix(1.,rt,.5),1.,kb), w=0.; vec3 s=vec3(0.);
      for(int i=0;i<4;i++){ ivec2 k=i0+ivec2(i&1,i>>1); vec2 e=vec2(k)+.5-q; vec3 v=texelFetch(c,clamp(k,ivec2(0),mx),0).rgb; float g=exp(-dot(e,e)*ge)*max(0.,1.-abs(e.x)*.999)*max(0.,1.-abs(e.y)*.999)+1e-5; s+=v/(1.+max(v.r,max(v.g,v.b)))*g; w+=g; }
      s=yc(s/w); vec4 cp=vec4(u*2.-1.,1.0014296-.2001430/A.a,1.), p=uRe*cp; if(uOb.w>0.){ vec4 wp=uIv*cp; if(distance(wp.xyz/wp.w,uOb.xyz)<uOb.w) p=uRb*cp; } vec2 pu=p.xy/p.w*.5+.5; float mv=length((pu-u)*uOut); vec3 col=s;
      if(uHas>.5&&all(greaterThan(pu,vec2(0.)))&&all(lessThan(pu,vec2(1.)))){ vec3 h=yc(cub(pu)), L=min(A.rgb,s), Hh=max(Bb.rgb,s), cn=(L+Hh)*.5, ex=(Hh-L)*.5+1e-4, o=h-cn, a=abs(o/ex); float k=max(a.x,max(a.y,a.z)); if(k>1.) h=cn+o/k;
        float al=mix(.095*exp(-dot(d*rt,d*rt)*.55)+.012,.075,kb); al=mix(al,max(al,.17),clamp(mv*.10+uMv,0.,1.)); col=mix(h,s,al); }
      O=vec4(max(rgb(col),0.),kb); }`,{c:{value:d.texture},b0:{value:H.textures[0]},b1:{value:H.textures[1]},hs:{value:null},uIn:{value:new ge},uJ:{value:new ge},uOut:{value:new ge},uRe:{value:new Rt},uRb:{value:new Rt},uIv:{value:new Rt},uOb:{value:new pt(0,0,0,0)},uHas:{value:0},uMv:{value:0}}),se=l(),G=a("uniform sampler2D g0,g1,g2,g3; void main(){ O=vec4(texture(g0,u).rgb*.10+texture(g1,u).rgb*.10+texture(g2,u).rgb*.09+texture(g3,u).rgb*.08,1.); }",{g0:{value:_[0].texture},g1:{value:_[1].texture},g2:{value:_[2].texture},g3:{value:_[3].texture}}),ee=a(`${P} uniform sampler2D c,gl,ov; uniform float uT,uDk,uK,uSh; uniform vec2 px;
    vec3 neutral(vec3 c){ float s=.8-.04,d=.15; float x=min(c.r,min(c.g,c.b)); float o=x<.08?x-6.25*x*x:.04; c-=o; float p=max(c.r,max(c.g,c.b)); if(p<s) return c; float e=1.-s; float n=1.-e*e/(p+e-s); c*=n/p; float g=1.-1./(d*(p-n)+1.); return mix(c,vec3(n),g); }
    void main(){ vec4 a4=texture(c,u); vec3 a=a4.rgb,n1=texture(c,u+vec2(px.x,0.)).rgb,n2=texture(c,u-vec2(px.x,0.)).rgb,n3=texture(c,u+vec2(0.,px.y)).rgb,n4=texture(c,u-vec2(0.,px.y)).rgb; vec3 lo=min(a,min(min(n1,n2),min(n3,n4))), hi=max(a,max(max(n1,n2),max(n3,n4))); vec3 am=sqrt(clamp(min(lo,1.-hi)/max(hi,1e-3),0.,1.)); float w=-uSh*(1.-a4.a)*min(am.r,min(am.g,am.b)); a=clamp((a+(n1+n2+n3+n4)*w)/(1.+4.*w),0.,.995);
      vec3 col=a/(1.-max(a.r,max(a.g,a.b))); vec2 m=min(u*uK,uK-1./vec2(textureSize(ov,0))); vec4 q=ov4(ov,m); col=col*(1.-q.a)+q.rgb; float bk=1.+1.6*uDk; col+=bk*texture(gl,u).rgb;
      col=neutral(col*1.03); col=pow(max(col,0.),vec3(1./2.2)); float n=fract(sin(dot(gl_FragCoord.xy+uT,vec2(12.9898,78.233)))*43758.5453); O=vec4(col+(n-.5)/255.*1.5,1.); }`,{ov:{value:u.texture},c:{value:null},gl:{value:se.texture},uT:{value:0},uSh:{value:.17},px:{value:new ge},uK:T,uDk:{value:0}}),oe=(le,Oe)=>{e.material=le,i.setRenderTarget(Oe),i.render(t,n)},Te=0,Je=0,ne=0,Ee=0,Ne=0,qe=0,be=0,Re=0,nt=new Rt,Ce=new Rt,Ae=new Rt,Xe=new Rt,q={o:null,was:null},ae=new Rt,he=(le,Oe)=>{let Pe=1,We=0;for(;le>0;)Pe/=Oe,We+=Pe*(le%Oe),le=le/Oe|0;return We},Le=Array.from({length:24},(le,Oe)=>[he(Oe+1,2)-.5,he(Oe+1,3)-.5]);return{main:o,over:u,cu:y,obj:q,get iw(){return Ne},get ih(){return qe},scale(le){le=Math.round(Te*le)/Te,T.value=le,Ne=Math.round(Te*le),qe=Math.round(Je*le);for(let Oe of[o,u,d,H])Oe.viewport.set(0,0,Ne,qe)},dusk(le){ee.uniforms.uDk.value=D.uniforms.uDk.value=le},lite(le){E=le?x:A,o.samples!==(le?2:4)&&(o.dispose(),o.samples=le?2:4),ee.uniforms.uSh.value=le?.2:.17},size(le,Oe,Pe,We){Te=le,Je=Oe,ne=Pe,Ee=We,Re=0,o.setSize(Te,Je),u.setSize(Te,Je),d.setSize(Te,Je),H.setSize(Te,Je),f.forEach(L=>L.setSize(ne,Ee));let Ge=Te>>1,st=Je>>1;[c,m,p].forEach(L=>L.setSize(Ge,st)),se.setSize(Math.max(2,Te/4|0),Math.max(2,Je/4|0)),_.forEach((L,bt)=>{let lt=2<<bt;L.setSize(Math.max(2,Te/lt/2|0),Math.max(2,Je/lt/2|0)),g[bt].setSize(L.width,L.height)})},jitter(le){let[Oe,Pe]=Le[be++%Le.length],We=le.projectionMatrix.elements;nt.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse);let Ge=[We[8],We[9]];return We[8]-=Oe*2/Ne,We[9]-=Pe*2/qe,B.uniforms.uJ.value.set(Oe,Pe),()=>{We[8]=Ge[0],We[9]=Ge[1]}},draw(le,Oe=0){S.uniforms.px.value.set(1/Te,1/Je),oe(S,c);let Pe=new ge(2/Te,2/Je);y.uA.value>.02?(E.uniforms.c.value=c.texture,E.uniforms.px.value.copy(Pe),E.uniforms.R.value=Je/2*.03,oe(E,m),C.uniforms.c.value=m.texture,C.uniforms.px.value.copy(Pe),oe(C,p)):(C.uniforms.c.value=c.texture,oe(C,p));let We=c;_.forEach((L,bt)=>{D.uniforms.c.value=We.texture,D.uniforms.px.value.set(1/We.width,1/We.height),D.uniforms.th.value=bt?0:1.7,oe(D,L);for(let[lt,K,X]of[[L,g[bt],[1/L.width,0]],[g[bt],L,[0,1/L.height]]])k.uniforms.c.value=lt.texture,k.uniforms.d.value.set(...X),oe(k,K);We=L}),oe(U,d),oe(G,se),Y.uniforms.uIn.value.set(Ne,qe),oe(Y,H);let Ge=B.uniforms,st=f[be&1];if(Ge.hs.value=f[1-(be&1)].texture,Ge.uIn.value.set(Ne,qe),Ge.uOut.value.set(ne,Ee),Ge.uHas.value=Re,Ge.uMv.value=Oe,Ge.uRe.value.multiplyMatrices(Ce,ae.copy(nt).invert()),Ge.uIv.value.copy(ae),q.o){let L=q.o.matrixWorld;q.was===q.o?(Ge.uRb.value.copy(Xe.copy(L).invert()).multiply(ae).premultiply(Ae).premultiply(Ce),Ge.uOb.value.set(L.elements[12],L.elements[13],L.elements[14],q.r)):Ge.uOb.value.w=0,Ae.copy(L),q.was=q.o}else Ge.uOb.value.w=0,q.was=null;oe(B,st),Ce.copy(nt),Re=1,ee.uniforms.c.value=st.texture,ee.uniforms.px.value.set(1/ne,1/Ee),ee.uniforms.uT.value=le%10,oe(ee,null)}}}var Ei=()=>new Rt,at=(i=0,e=0,t=0,n=0,s=0,r=0,a=1)=>Ei().compose(new N(i,e,t),new ln().setFromEuler(new Jn(n,s,r)),Array.isArray(a)?new N(...a):new N(a,a,a)),Wt=[1,.68,.29],ci=[.5,.01,.018],Pl=[.88,.84,.76],Uv=[.012,.16,.075];var ga=[.9,.92,.95];var Ct=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.k=[],this.i=[]}add(e,t,n,s=0,r=1.4){let a=e.attributes.position,l=e.attributes.normal,o=e.attributes.uv,c=this.p.length/3,u=new N,d=new mt().getNormalMatrix(t||Ei());for(let m=0;m<a.count;m++)u.fromBufferAttribute(a,m),t&&u.applyMatrix4(t),this.p.push(u.x,u.y,u.z),u.fromBufferAttribute(l,m).applyMatrix3(d).normalize(),this.n.push(u.x,u.y,u.z),this.u.push(o?o.getX(m):0,o?o.getY(m):0),this.c.push(...n),this.k.push(s,r);let f=t&&t.determinant()<0;if(e.index)for(let m=0;m<e.index.count;m+=3){let p=e.index.getX(m),_=e.index.getX(m+1),g=e.index.getX(m+2);this.i.push(c+p,c+(f?g:_),c+(f?_:g))}else for(let m=0;m<a.count;m++)this.i.push(c+m);return this}geo(){let e=new kt,t=(n,s,r)=>e.setAttribute(n,new gn(new Float32Array(r),s));return t("position",3,this.p),t("normal",3,this.n),t("uv",2,this.u),t("cc",3,this.c),t("kk",2,this.k),e.setIndex(this.i),e}},$i=(i,e=64)=>new Ls(i.map(t=>new ge(...t)),e),qn=(i=24)=>new xn(1,i,Math.round(i*.7)),Yn=(i,e,t,n=24,s=!1)=>new Cs(i,e,t,n,1,s),Xn=(i,e,t=40,n=10)=>new Wi(i,e,n,t),va=(i,e,t)=>new ss(i,e,t),Fv=(i,e,t,n=.02)=>{let s=new ai,r=i/2-n,a=e/2-n;s.moveTo(-r,-e/2),s.lineTo(r,-e/2),s.absarc(r,-a,n,-Math.PI/2,0),s.absarc(r,a,n,0,Math.PI/2),s.absarc(-r,a,n,Math.PI/2,Math.PI),s.absarc(-r,-a,n,Math.PI,Math.PI*1.5);let l=new Hi(s,{depth:t-.012,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2,curveSegments:5});return l.translate(0,0,-t/2+.006),l},fd=(i,e,t,n)=>{let s=new ai;for(let c=0;c<i*2;c++){let u=c/i*Math.PI+Math.PI/2,d=c%2?t:e;s[c?"lineTo":"moveTo"](Math.cos(u)*d,Math.sin(u)*d)}let r=new kt,a=[],l=i*2,o=c=>{let u=c/i*Math.PI+Math.PI/2,d=c%2?t:e;return[Math.cos(u)*d,Math.sin(u)*d,0]};for(let c of[n,-n])for(let u=0;u<l;u++){let d=o(u),f=o((u+1)%l);c>0?a.push(0,0,c,...d,...f):a.push(0,0,c,...f,...d)}return r.setAttribute("position",new gn(new Float32Array(a),3)),r.computeVertexNormals(),r},li=(i,e,t=1)=>i.add(Yn(.1*t,.12*t,.14*t,20),at(0,e,0),Wt,1,2.4).add(Xn(.075*t,.016*t,24,8),at(0,e+.13*t,0),Wt,1,2),xa=(i,e,t)=>{let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");return s.fillStyle="#000",s.fillRect(0,0,i,e),s.textAlign="center",s.textBaseline="middle",s.lineCap="round",t(s,i,e),n},fs=(i,e,t,n,s,r="#f00",a=0)=>{i.font=`900 ${s}px Rubik`,i.letterSpacing=a+"px",i.fillStyle=r,i.fillText(e,t+a/2,n)};function pd(i){let e=Math.min(8,i.capabilities.getMaxAnisotropy()),t=o=>{let c=new Rs(o);return c.wrapS=Kn,c.generateMipmaps=!0,c.minFilter=wn,c.anisotropy=e,c},n=xa(2048,2048,(o,c)=>{o.fillStyle="#0f0",o.fillRect(0,0,c,c),o.translate(c/2,c/2);let u=980,d=(f,m,p="#f00")=>{o.strokeStyle=p,o.lineWidth=m,o.beginPath(),o.arc(0,0,f,0,7),o.stroke()};d(u-14,20),d(u-44,5),d(u-62,3,"#00f"),d(u-104,3,"#00f"),d(u-128,5),d(420,6),d(404,3),d(150,5);for(let f=0;f<240;f++)o.save(),o.rotate(f*Math.PI/120),f%4?(o.fillStyle="#00f",o.fillRect(-1.5,-u+62,3,18)):f%20?(o.fillStyle="#00f",o.fillRect(-4,-u+62,8,42)):(o.fillStyle="#f00",o.beginPath(),o.moveTo(-17,-u+54),o.lineTo(17,-u+54),o.lineTo(0,-u+122),o.fill()),o.restore();for(let f=1;f<=12;f++){let m=f*Math.PI/6;fs(o,String(f),Math.sin(m)*658+(f===10||f===11?8:0),-Math.cos(m)*658+14,208,"#00f",f>9?-10:0)}o.strokeStyle="#f00",o.globalAlpha=.55,o.lineWidth=2.4;for(let f=0;f<48;f++)o.save(),o.rotate(f*Math.PI/24),o.beginPath(),o.moveTo(0,-156),o.quadraticCurveTo(110,-270,0,-398),o.quadraticCurveTo(-110,-270,0,-156),o.stroke(),o.restore();o.globalAlpha=1,o.fillStyle="#0f0",o.beginPath(),o.roundRect(-190,218,380,136,68),o.fill(),o.strokeStyle="#f00",o.lineWidth=5,o.stroke(),fs(o,"2027",0,292,112,"#00f")}),s=xa(4096,2048,(o,c,u)=>{let d=p=>(p+180)/360*c,f=p=>(90-p)/180*u;o.strokeStyle="rgba(255,0,0,.34)",o.lineWidth=3;for(let p=-180;p<=180;p+=15)o.beginPath(),o.moveTo(d(p),f(84)),o.lineTo(d(p),f(-84)),o.stroke();for(let p=-75;p<=75;p+=15)o.lineWidth=p?3:7,o.beginPath(),o.moveTo(0,f(p)),o.lineTo(c,f(p)),o.stroke();let m=window.NY.land;o.beginPath();for(let p of m){for(let _=0;_<p.length;_+=2)o[_?"lineTo":"moveTo"](d(p[_]/20),f(p[_+1]/20));o.closePath()}o.fillStyle="#000",o.fill("evenodd"),o.fillStyle="#f00",o.globalAlpha=.96,o.fill("evenodd"),o.globalAlpha=1,o.strokeStyle="#f00",o.lineWidth=5,o.lineJoin="round",o.stroke();for(let p of _a)o.fillStyle="#0f0",o.beginPath(),o.ellipse(d(p.l),f(p.b),17/Math.cos(p.b/57.3),17,0,0,7),o.fill(),o.strokeStyle="#00f",o.lineWidth=5,o.stroke()}),r=xa(2048,1024,o=>{for(let c of[0,1]){if(o.save(),o.translate(512+1024*c,512),o.strokeStyle="#00f",o.fillStyle="#00f",c)o.lineWidth=5,o.beginPath(),o.arc(0,0,470,0,7),o.stroke(),[410,300,385,250,420,330,280,400,230,360,300,415,270,350].forEach((d,f)=>{let m=f*2.399963;o.lineWidth=5,o.beginPath(),o.moveTo(0,0),o.lineTo(Math.cos(m)*d,Math.sin(m)*d),o.stroke();for(let p=0;p<7;p++){let _=d*(.52+p*.065),g=(p*7+f*5)%3?9:20;o.lineWidth=3.4,o.beginPath(),o.moveTo(Math.cos(m)*_-Math.sin(m)*g,Math.sin(m)*_+Math.cos(m)*g),o.lineTo(Math.cos(m)*_+Math.sin(m)*g,Math.sin(m)*_-Math.cos(m)*g),o.stroke()}}),o.beginPath(),o.arc(0,0,20,0,7),o.fill();else{for(let u=210;u<478;u+=6.2)o.lineWidth=u%40<7?4:2.2,o.globalAlpha=.55,o.beginPath(),o.arc(0,0,u,0,7),o.stroke();o.globalAlpha=1,o.beginPath(),o.arc(0,0,188,0,7),o.fill(),fs(o,"50 \u043B\u0435\u0442",0,-46,84),fs(o,"\u0432 \u043F\u0443\u0442\u0438",0,38,56),fs(o,"1977",0,112,46),o.fillStyle="#000",o.beginPath(),o.arc(0,158,0,0,7),o.fill()}o.restore()}}),a=xa(2048,1024,(o,c,u)=>{let d=(f,m)=>{o.fillStyle="#00f",o.fillRect(0,f,c,m)};d(120,6),d(138,3),d(700,3),d(712,8),d(860,8),d(880,3);for(let f=0;f<32;f++){o.save(),o.translate((f+.5)*c/32,786),o.strokeStyle="#00f",o.lineWidth=5;for(let m=0;m<6;m++)o.rotate(Math.PI/3),o.beginPath(),o.moveTo(0,0),o.lineTo(0,-30),o.stroke();o.restore()}for(let f of[.25,.75])fs(o,"108",f*c,420,310,"#00f",4)}),l=([o,c])=>t(xa(1024,512,(u,d,f)=>{u.strokeStyle="#f00",u.lineWidth=7,u.strokeRect(26,26,d-52,f-52),u.lineWidth=3,u.strokeRect(42,42,d-84,f-84),fs(u,o,d/2,212,226,"#00f",-4),fs(u,c,d/2,396,116,"#b00020".replace("#b00020","#00f"))}));return{dial:t(n),earth:t(s),disc:t(r),bell:t(a),tags:[["21\u201323","\u0444\u0435\u0432\u0440\u0430\u043B\u044F"],["6\u20138","\u043C\u0430\u0440\u0442\u0430"],["1\u20133","\u043C\u0430\u044F"],["8\u201310","\u043C\u0430\u044F"],["12\u201314","\u0438\u044E\u043D\u044F"]].map(l)}}var _a=[{l:-157.4,b:1.9},{l:139.7,b:35.7},{l:23.7,b:38},{l:-3.7,b:40.4},{l:12.6,b:55.7},{l:-3.2,b:55.9},{l:-43.2,b:-22.9}],ps=i=>`in vec3 cc; in vec2 kk; ${i?"in vec4 iP; in float iA;":""} out vec3 vN,vV,vC,vP,vS,vW; out vec2 vU,vK; out float vSun,vA; void main(){
  ${i?"float c=cos(iA),s=sin(iA); mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c); vec3 w=iP.xyz+R*position*iP.w; vN=R*normal; vA=atan(iP.x,iP.z)-.234; Li L=lightAt(w+normalize(vec3(iP.x,0.,iP.z))*.12);":"vec4 q=modelMatrix*vec4(position,1.); vec3 w=q.xyz; vN=mat3(modelMatrix)*normal; vA=atan(w.x,w.z)-.234; Li L=lightAt(w+normalize(vec3(w.x,0.,w.z)+1e-4)*.10);"}
  vS=L.sky; vW=L.warm; vSun=L.sun.x/SUNC.x; vC=cc; vK=kk; vU=uv; vP=position; vV=cameraPosition-w; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,Sr=i=>i+`in vec3 vN,vV,vC,vP,vS,vW; in vec2 vU,vK; in float vSun,vA; uniform sampler2D bt; uniform float uGlow,uKey; uniform vec4 uMid;
  void main(){ envA=vA; envL=uKey; vec3 S_=mix(vS,vec3(.40,.47,.62),uKey), D_=SUNC*vSun+vec3(.55,.52,.50)*uKey, X_=mix(uSky,vec3(.62),uKey); vec3 N=normalize(vN),V=normalize(vV); if(dot(N,V)<0.) N=-N; int k=int(vK.x+.5); vec3 c=vC; float me=k==1?1.:0., ro=vK.y, oc=.45+.55*occ(vS); vec3 em=vec3(0.);
    if(k==4){ vec3 t=texture(bt,vU).rgb; vec2 px=1.5/vec2(textureSize(bt,0)); vec3 dx=vec3(texture(bt,vU+vec2(px.x,0.)).rgb-texture(bt,vU-vec2(px.x,0.)).rgb), dy=vec3(texture(bt,vU+vec2(0.,px.y)).rgb-texture(bt,vU-vec2(0.,px.y)).rgb); float g=smoothstep(.3,.7,t.r);
      if(ro>5.){ me=1.; ro-=5.; c*=1.-.72*smoothstep(.2,.7,t.b); c=mix(c,vec3(1.,.74,.36),g); vec3 X=dFdx(vV),Y=dFdy(vV); N=normalize(N+(dFdx(t.b)*X+dFdy(t.b)*Y)*0.); }         // \u0433\u0440\u0430\u0432\u0438\u0440\u043E\u0432\u043A\u0430 \u043F\u043E \u043C\u0435\u0442\u0430\u043B\u043B\u0443
      else { c=mix(c,vec3(.89,.86,.79),smoothstep(.3,.7,t.g)); c=mix(c,vec3(.018,.028,.06),smoothstep(.2,.7,t.b)); c=mix(c,vec3(1.,.66,.27),g); me=g; ro=mix(ro,3.4,g); }
      if(uMid.w>0.){ float lon=(vU.x-.5)*360.; float d=mod(uMid.x-lon+720.,360.); float on=1.-smoothstep(uMid.y-2.,uMid.y,d); float ln=exp(-pow((d-uMid.y)/1.4,2.)); me=mix(me*.25,me,on); c=mix(mix(c*vec3(.55,.62,.9),vec3(.30,.38,.52),g),c,on); em+=vec3(1.,.50,.14)*g*.16*on+vec3(1.6,1.0,.40)*ln*.9; } }
    float nv=max(dot(N,V),0.), f=pow(1.-nv,5.); vec3 R=reflect(-V,N); vec3 sk=mix(S_,vec3(dot(S_,vec3(.36,.38,.26))),.75)*vec3(1.05,1.,.95); vec3 dif=c*(sk*(.60+.34*N.y)+D_*.55*max(dot(N,SUN),0.)+vW*.55+env(N,6.5)*vec3(1.1,1.,.86)*.22);
    vec3 o; if(k==2){ o=c*uGlow; } else if(k==3){ float s=pow(hash(floor(vP*160.)),40.); o=vec3(.93,.95,.99)*(S_*(.62+.34*N.y)+D_*.6*max(dot(N,SUN),0.)+vW*.5+.10*X_)+s*1.4*X_.x; } else if(k==5){ o=dif*1.15; }
    else { vec3 E=env(R,ro+.6); float lu=dot(E,vec3(.33))/max(X_.y,.03); vec3 mt=mix(c*c*.75,c,smoothstep(.10,1.05,lu))*E*mix(.42,1.04,smoothstep(.15,1.25,lu))*oc*(.80+.20*smoothstep(-.6,.5,N.y))+c*vW*.4+env(R,2.)*f*.35; mt=mix(c*(pow(E,vec3(1.35))*1.02+env(N,6.5)*.12)*oc*mix(.62,1.,nv)+env(R,2.)*f*.35,mt,smoothstep(.55,.35,c.b)); vec3 la=dif+env(R,ro)*(.035+.70*f*oc)*(ro>2.9?.3:1.); o=mix(la,mt,me); if(me>.5) o=max(o,c*c*.14*X_.x); vec3 H=normalize(SUN+V); o+=(SUNC+uKey*vec3(1.2,1.15,1.1))*pow(max(dot(N,H),0.),ro<2.?700.:90.)*(ro<2.?3.:.35)*(1.-me*.3); }
    O=vec4(o+em,1.); }`,md=[[0,.92],[.18,.9],[.3,.8],[.36,.62],[.42,.3],[.5,.02],[.62,-.18],[.78,-.34],[.8,-.42],[.74,-.42],[.6,-.24],[.46,-.02],[.36,.3],[.28,.62],[0,.8]];function Ov(){let i=[],e=new Ct;e.add($i(md.map(([t,n])=>[t*1.1,n*1.1-.2]),28),null,Wt,1,2.2).add(qn(12),at(0,-.62,0,0,0,0,.17),ci,0,1).add(Xn(.68,.035,28,6),at(0,-.42,0,Math.PI/2),ci,0,1.2),li(e,.86),i.push(e.geo()),e=new Ct;{let t=[];for(let s=0;s<=26;s++){let r=s/26;t.push([.3*Math.pow(1-r,.8)*(1+.13*Math.sin(r*46))+.004,.8-r*2.5])}e.add($i(t.reverse(),16),null,[.62,.8,.95],1,1.6),li(e,.84,.9),i.push(e.geo())}e=new Ct,e.add(fd(5,1.12,.5,.3),at(0,-.12,0),[1,.6,.2],1,2.6),li(e,.98,.8),i.push(e.geo()),e=new Ct;{let t=new Mi([[0,-1.2],[0,-.4],[0,.35],[.1,.72],[.42,.92],[.74,.72],[.8,.38]].map(a=>new N(a[0]-.3,a[1],0))),n=new Xi(t,60,.155,12),s=n.attributes.uv,r=s.count;e.add(n,null,ga,0,1.2);for(let a=0;a<r;a++)(s.getX(a)*7+s.getY(a))%1<.5&&e.c.splice(a*3,3,.62,.012,.02);e.add(qn(12),at(-.3,-1.2,0,0,0,0,.155),ga,0,1.2).add(qn(12),at(.5,.38,0,0,0,0,.155),ci,0,1.2),i.push(e.geo())}e=new Ct,e.add(va(1.15,.95,.9),at(0,-.45,0),[.33,.11,.035],5).add(new Cs(.02,.98,.72,4,1),at(0,.38,0,0,Math.PI/4,0),ci,0,2).add(new Cs(.02,.92,.5,4,1),at(0,.56,0,0,Math.PI/4,0),ga,3).add(va(.3,.52,.04),at(0,-.66,.46),[.16,.05,.02],5).add(va(.24,.24,.04),at(-.36,-.38,.46),[1,.62,.22],2).add(va(.24,.24,.04),at(.36,-.38,.46),[1,.62,.22],2).add(va(.16,.4,.16),at(.42,.5,.1),[.4,.06,.04],5),li(e,.86,.7),i.push(e.geo()),e=new Ct;{for(let t=0;t<9;t++)for(let n=0;n<9;n++){let s=t/8,r=.62-s*1.5,a=.52*Math.sin(Math.PI*(.16+s*.8))+.04,l=(n+t%2*.5)/9*6.2832;e.add(qn(7),at(Math.sin(l)*a,r,Math.cos(l)*a,.9,l,0,[.17,.05,.22]),[.3,.13,.05],0,3.2).add(qn(6),at(Math.sin(l)*a*1.18,r-.1,Math.cos(l)*a*1.18,.9,l,0,[.12,.035,.08]),ga,3)}e.add(qn(14),at(0,-.12,0,0,0,0,[.42,.74,.42]),[.16,.07,.03],5),li(e,.82,.9),i.push(e.geo())}e=new Ct,e.add(Yn(.62,.62,.78,30),at(0,-.3,0),ci,0,1.4).add(Yn(.66,.66,.1,30),at(0,.12,0),Wt,1,2.4).add(Yn(.66,.66,.1,30),at(0,-.72,0),Wt,1,2.4).add(Yn(.6,.6,.02,30),at(0,.18,0),Pl,5);for(let t=0;t<12;t++){let n=t/12*6.2832,s=(t+.5)/12*6.2832;for(let[r,a]of[[1,n],[-1,s]])e.add(Yn(.016,.016,.8,6),at(Math.sin(a)*.635,-.3,Math.cos(a)*.635,0,a,r*.21),Wt,1,2.4)}li(e,.26,.9),i.push(e.geo()),e=new Ct,e.add($i([[0,-1],[.2,-1],[.26,-.6],[.2,-.1],[0,-.1]],24),null,Pl,0,2).add(new xn(.72,28,12,0,6.2832,0,1.75),at(0,-.18,0,0,0,0,[1,.92,1]),ci,0,1);for(let t=0;t<11;t++){let n=t*2.4,s=.35+t%4*.3;e.add(qn(8),at(Math.sin(n)*Math.sin(s)*.71,-.18+Math.cos(s)*.66,Math.cos(n)*Math.sin(s)*.71,0,0,0,.09+t%3*.02),ga,0,1.5)}return li(e,.54,.8),i.push(e.geo()),i}function gd(i,e,t){let n=Ov(),s=i.mat(ps(!0),Sr(i.ENV),{side:It},{bt:{value:t.dial},uGlow:{value:2.2},uKey:{value:0},uMid:{value:new pt(0,0,0,0)}});n.forEach((r,a)=>{let l=i.figs.filter((d,f)=>f%n.length===a),o=new cn;o.index=r.index;for(let d in r.attributes)o.setAttribute(d,r.attributes[d]);let c=new Float32Array(l.length*4),u=new Float32Array(l.length);l.forEach((d,f)=>{let m=d[3]*1.28;c.set([d[0],d[1]-.1*m,d[2],m],f*4),u[f]=Math.atan2(d[0],d[2])+(f*37%11/11-.5)*.9}),o.setAttribute("iP",i.IA(c,4)),o.setAttribute("iA",i.IA(u,1)),o.instanceCount=l.length,i.add(o,s,1)})}function vd(i,e,t,n,s){let r=(p,_={},g={})=>i.mat(ps(!1),Sr(i.ENV),{side:It,..._},{bt:{value:p||t.dial},uGlow:{value:2.2},uMid:{value:new pt(0,0,0,0)},uKey:{value:0},...g}),a=r(),l={value:0},o=r(null,{},{uKey:l}),c=(p,_=a,g,v=1)=>{let y=new Ut(p.geo?p.geo():p,_);return y.frustumCulled=!1,y.renderOrder=v,g.add(y),y},u={},d=(p,_,g)=>{let v=[],y=Math.round(p/.0032);for(let T=0;T<=y;T++){let S=T/y,R=S*p/.021*6.2832+_;v.push(new N(Math.cos(R)*g,-S*p,Math.sin(R)*g))}return new Xi(new Mi(v),y*2,g*1.12,7)},f=(p,_,g=a)=>{let v=new Ot,y=new Ct,T=new Ct,S=.0031,R=-p.hw-.002,A=p.th-_*p.r+R+.004,x=new ln().setFromUnitVectors(new N(0,0,1),new N(...p.bd)),E=new N(...p.bd),C=new N(1,1,1);y.add(d(A,0,S),at(0,R,0),[1,.62,.2],1,2.2).add(d(A,Math.PI,S),at(0,R,0),[.62,.012,.022],5);for(let D of[R-.006,R-A+.002])y.add(qn(14),at(0,D,0,0,0,0,[.0088,.0078,.0088]),[1,.62,.2],1,2.2);for(let D=0;D<4;D++)T.add(Xn(p.hw+.0035,.0046,36,8),Ei().compose(E.clone().multiplyScalar((D-1.5)*.0088),x,C),D%2?[.62,.012,.022]:[1,.62,.2],D%2?5:1,2.2);v.position.set(p.p[0],p.p[1]+p.th,p.p[2]),n.add(v);let P=new Ot;return v.add(P),c(y,g,P),c(T,g,v),P};u.cord=f,u.key=l;let m=(p,_,g)=>{let v=i.stops.find(S=>S.n===p),y=new Ot,T=new Ot;return y.position.set(v.p[0],v.p[1]+v.th,v.p[2]),T.position.y=-v.th,T.scale.setScalar(v.r),y.add(T),n.add(y),u[p]={h:v,root:y,spin:T,cord:f(v,_,g)}};{let p=m("watch",1.62),_=new Ct;_.add($i([[0,-.17],[.62,-.17],[.9,-.13],[1.02,-.02],[1.04,.06],[1.01,.13],[.93,.16],[.89,.13],[.89,.09],[0,.09]],96),at(0,0,0,Math.PI/2),Wt,1,1.6).add(Xn(.985,.022,96,8),at(0,0,.135),Wt,1,1).add(Yn(.12,.14,.2,24),at(0,1.12,0),Wt,1,2).add(Xn(.24,.035,40,10),at(0,1.36,0),Wt,1,1.4);for(let S=0;S<26;S++){let R=S/26*6.2832;_.add(Yn(.014,.014,.15,6),at(Math.sin(R)*.15,1.24,Math.cos(R)*.15),Wt,1,2)}_.add(Yn(.15,.15,.13,26),at(0,1.24,0),Wt,1,2.6),c(_,a,p.spin);let g=new ur(.89,96);c(new Ct().add(g,at(0,0,.094),Pl,4,2.6),r(t.dial),p.spin);let v=new Ct;v.add(fd(16,.62,.4,.035),at(0,0,-.17),Wt,1,1.4).add(Xn(.72,.012,80,6),at(0,0,-.165),ci,0,1),c(v,a,p.spin);let y=(S,R,A,x,E=.12)=>{let C=new ai;C.moveTo(-R*.4,-E),C.lineTo(R*.4,-E),C.lineTo(R,S*.72),C.lineTo(0,S),C.lineTo(-R,S*.72),C.closePath();let P=new Hi(C,{depth:.008,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:1});return c(new Ct().add(P,at(0,0,A),x,x===ci?0:1,2),a,p.spin)};p.hh=y(.47,.042,.115,[.1,.13,.22]),p.mm=y(.7,.03,.13,[.1,.13,.22]),p.ss=y(.76,.01,.146,ci,.2),c(new Ct().add(qn(14),at(0,0,.15,0,0,0,[.05,.05,.02]),Wt,1,1),a,p.spin);let T=i.mat(ps(!1),"in vec3 vN,vV,vC,vP,vS,vW; in vec2 vU,vK; in float vSun,vA; void main(){ O=vec4(vec3(.10,.07,.05)*.20,.20); }",{transparent:!0,depthWrite:!1,side:It,blending:oi,blendSrc:Hn,blendDst:cs});for(let[S,R,A]of[["hh",p.hh,.5],["mm",p.mm,.8],["ss",p.ss,1.1]]){let x=new Ot,E=new Ut(R.geometry,T);x.position.set(.022*A,-.03*A,.0965),x.scale.z=1e-4,E.frustumCulled=!1,E.renderOrder=32,x.add(E),p.spin.add(x),p["s"+S]=E}{let S=new xn(1.9,64,16,0,6.2832,0,Math.asin(.46842105263157896));S.rotateX(Math.PI/2),S.translate(0,0,.13-Math.sqrt(1.9*1.9-.89*.89)+.02);let R=new Ut(S,i.mat("out vec3 vN,vV; out float vA; void main(){ vec4 w=modelMatrix*vec4(position,1.); vN=mat3(modelMatrix)*normal; vV=cameraPosition-w.xyz; vA=atan(w.x,w.z)-.234; gl_Position=projectionMatrix*viewMatrix*w; }",i.ENV+"in vec3 vN,vV; in float vA; void main(){ envA=vA; vec3 N=normalize(vN),V=normalize(vV); float f=pow(1.-max(dot(N,V),0.),4.); vec3 e=min(env(reflect(-V,N),4.2),vec3(2.4)); float hl=smoothstep(1.3,3.2,max(e.r,max(e.g,e.b))); O=vec4(e*(.012+.45*f),f*.4); }",{transparent:!0,depthWrite:!1,blending:oi,blendSrc:Hn,blendDst:cs}));R.frustumCulled=!1,R.renderOrder=34,p.spin.add(R),p.glass=R}p.root.traverse(S=>{S.isMesh&&S.renderOrder<31&&(S.renderOrder=31)})}{let p=m("earth",1.28),_=new xn(1,128,80);p.mid={value:new pt(210,0,0,1)},p.gl=new Ot,p.tilt=new Ot,p.spin.add(p.tilt),p.tilt.add(p.gl),c(new Ct().add(_,null,[.012,.075,.2],4,.9),r(t.earth,{},{uMid:p.mid}),p.gl);let g=new Ct;li(g,1.03,1.1),c(g,a,p.spin)}{let p=m("sputnik",1.22,o),_=new Ct,g=[.5,.55,.64];_.add(qn(72),null,g,1,.9).add(Xn(1,.035,96,8),at(0,0,0,0,Math.PI/2-.35,0),[.7,.74,.8],1,2);for(let[v,y]of[[.55,.55],[-.55,.55],[.55,-.55],[-.55,-.55]]){let T=new N(.62,v,y).normalize(),S=new N(-1,v*.62,y*.62).normalize(),R=new ln().setFromUnitVectors(new N(0,1,0),S),A=2.7,x=T.clone().multiplyScalar(.98).addScaledVector(S,A/2),E=Ei().compose(x,R,new N(1,1,1));_.add(Yn(.022,.04,A,10),E,[.46,.51,.6],1,1.4),_.add(qn(12),Ei().compose(T.clone().multiplyScalar(.97),R,new N(.1,.16,.1)),[.62,.66,.72],1,2)}li(_,1.02,.9),c(_,o,p.spin)}{let p=m("record",1.3,o),_=new Ct;_.add(Yn(1,1,.035,128,!0),at(0,0,0,Math.PI/2),Wt,1,1.8).add(Xn(1,.026,128,8),null,Wt,1,1.4).add(Xn(.075,.03,24,8),at(0,1.1,0),Wt,1,1.4),c(_,o,p.spin);let g=y=>{let T=new ur(1,128),S=T.attributes.uv;for(let R=0;R<S.count;R++)S.setX(R,S.getX(R)*.5+y*.5);return T};p.disc=new Ot,p.spin.add(p.disc);let v=i.mat(ps(!1),Sr(i.ENV).replace("void main(){","float disk=1.; vec3 irid=vec3(0.); void main(){").replace("O=vec4(o+em,1.)","O=vec4(o*disk+irid*X_+em,1.)").replace("float nv=","if(k==4){ float r=length(vP.xy); vec3 T0=normalize(vec3(-vP.y,vP.x,0.)); float gr=sin(r*520.)*.5+.5; vec3 rad=normalize(vV)-N*dot(N,V); N=normalize(N+(hash(vec3(floor(r*260.),1.,2.))-.5)*.10*rad); float an=atan(vP.y,vP.x), sh=dot(normalize(vV),normalize(cross(vec3(0.,1.,0.),N)))*3.2+.75; float w1=pow(abs(cos(an-sh)),22.), w2=pow(abs(cos(an-sh*1.3-1.25)),46.); disk=(.50+1.15*w1*(.75+.25*gr)+.55*w2)*smoothstep(0.,.16,r+.12); float lb=1.-smoothstep(.355,.365,r); disk=mix(disk,.52,lb); irid=(1.-lb)*(.5+.5*cos(vec3(0.,2.1,4.2)+r*26.+an*2.))*w1*.10; } float nv="),{side:It},{bt:{value:t.disc},uGlow:{value:1},uKey:l,uMid:{value:new pt(0,0,0,0)}});c(new Ct().add(g(0),at(0,0,.019),Wt,4,7.6),v,p.disc),c(new Ct().add(g(1),at(0,0,-.019,0,Math.PI,0),Wt,4,7.6),v,p.disc)}{let p=m("bell",1.38),_=new Ct,g=md.slice(1,9).map(([y,T])=>[y*1.22,T*1.14-.18]).reverse();p.sw=new Ot,p.sw.position.y=1,p.spin.add(p.sw);let v=$i(g,128);c(new Ct().add(v,at(0,-1,0),Wt,4,6.9),r(t.bell),p.sw),_.add($i([[0,.9],[.22,.86],[.24,.84]].map(([y,T])=>[y,T]).reverse(),48),at(0,-1,0),Wt,1,2).add($i([[.9,-.64],[.72,-.46],[.54,-.18],[.42,.2],[.3,.55],[0,.72]],64),at(0,-1,0),[.55,.32,.12],1,4).add(Xn(.965,.03,96,8),at(0,-1.655,0,Math.PI/2),Wt,1,1.4),li(_,-.1,1.1),c(_,a,p.sw),p.cl=new Ot,p.cl.position.y=-.5,p.sw.add(p.cl),c(new Ct().add(Yn(.02,.02,1.1,8),at(0,-.55,0),Wt,1,2).add(qn(24),at(0,-1.18,0,0,0,0,.15),ci,0,.8),a,p.cl)}{let p=m("sun",1.62),_=new Ct;p.glow={value:1};for(let v=0;v<16;v++){let y=v/16*6.2832,T=v%2?.4:.58,S=new ai;S.moveTo(-.14,0),S.quadraticCurveTo(-.12,T*.5,0,T),S.quadraticCurveTo(.12,T*.5,.14,0);let R=new Hi(S,{depth:.03,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:8});_.add(R,Ei().makeRotationZ(-y).multiply(at(0,.92,-.015)),Wt,1,v%2?1.6:2.6)}_.add(Xn(.94,.05,96,12),null,Wt,1,1.4).add(Xn(.06,.02,24,8),at(0,1.56,0),Wt,1,1.6),c(_,a,p.spin),p.core=c(new Ct().add(new xn(.9,96,64),at(0,0,0,0,0,0,[1,1,.42]),[1,.42,.06],2,1),i.mat(ps(!1),i.ENV+"in vec3 vN,vV,vC,vP,vS,vW; in vec2 vU,vK; in float vSun,vA; uniform float uGlow; void main(){ envA=vA; vec3 N=normalize(vN),V=normalize(vV); float nv=max(dot(N,V),0.); float n=vnoise(vP*5.+uTime*.12)+.5*vnoise(vP*11.-uTime*.2); vec3 c=mix(vec3(1.,.30,.03),vec3(1.,.72,.22),smoothstep(.35,1.1,n)*nv); O=vec4(c*(.80+.25*nv)*uGlow+env(reflect(-V,N),.6)*(.05+.6*pow(1.-nv,5.)),1.); }",{},{uGlow:p.glow}),p.spin),p.moon=new Ot,n.add(p.moon),p.moonM=c(new Ct().add(qn(80),null,[.035,.045,.085],0,1.3),i.mat(ps(!1),Sr(i.ENV).replace("float nv=","float cr=vnoise(vP*3.2)+.5*vnoise(vP*8.)+.25*vnoise(vP*19.); c=mix(vec3(.018,.024,.05),vec3(.10,.12,.19),smoothstep(.55,1.15,cr)); float nv=").replace("uniform float uGlow","uniform float uLimb,uGlow").replace("O=vec4(o+em,1.);","O=vec4(o+em,1.); float z_=max(dot(normalize(vN),normalize(vV)),0.), d_=1.-sqrt(max(1.-z_*z_,0.)); O.rgb=mix(O.rgb,vec3(2.1,1.68,1.12),(1.-smoothstep(.1,2.8,d_/max(fwidth(d_),1e-5)))*uLimb);"),{},{uLimb:p.limb={value:0},bt:{value:t.dial},uGlow:{value:1},uKey:{value:0},uMid:{value:new pt(0,0,0,0)}}),p.moon);let g=new Ct;li(g,1.02,.9),g.add(Yn(.01,.01,14,6),at(0,8.2,0),[.9,.7,.4],1,3),c(g,a,p.moon)}{let p=u.box=s,_=p.g;t.tags.forEach((g,v)=>{let y=new Ot;_.add(y),c(new Ct().add(new vn(.98,.49),at(0,0,.013),Pl,4,4),r(g),y),c(new Ct().add(Fv(1.02,.53,.02,.04),null,v%2?ci:Uv,0,2).add(Xn(.03,.008,20,6),at(0,.285,0),Wt,1,1.6),a,y),p.tags.push(y)})}return u}function xd(i,e,t,n,s){let{raw:r,A:a,meta:l}=i,o={},c=[],u=i.mat("in vec3 nn; in vec4 cc; uniform float uS; out vec3 vN,vV,vC,vP,vS,vW; out float vK,vSun; void main(){ vec3 l=position*uS; vec4 q=modelMatrix*vec4(l,1.); vec3 w=q.xyz; vN=mat3(modelMatrix)*nn; vV=cameraPosition-w; vP=l; vC=cc.rgb*cc.rgb; vK=cc.a*255.; Li L=lightAt(w); vS=L.sky; vW=L.warm; vSun=L.sun.x/SUNC.x; gl_Position=projectionMatrix*viewMatrix*q; }",i.ENV+`in vec3 vN,vV,vC,vP,vS,vW; in float vK,vSun; void main(){ vec3 N=normalize(vN),V=normalize(vV); if(dot(N,V)<0.) N=-N; int k=int(vK+.5); float d=length(vV), fi=exp(-d*.12), nl=dot(N,SUN), nv=max(dot(N,V),0.); vec3 c=vC; float ao=clamp(.55+.45*N.y+.25,.35,1.);
      if(k==5){ float n=vnoise(vP*vec3(60.,22.,60.)); c*=mix(1.,.62+.76*n,fi); N=normalize(N+(vec3(n,vnoise(vP*70.+5.),vnoise(vP*70.+9.))-.5)*.45*fi); }
      vec3 o=c*(vS*(.58+.36*N.y)*ao+SUNC*vSun*(k==5?clamp(nl*.7+.3,0.,1.):max(nl,0.))*.85+vW*.6)*1.12; if(k==5) o+=(vS*.30+SUNC*vSun*.25)*pow(1.-nv,3.)*(.25+c);
      vec3 tr=vec3(-vV.x,0.,-vV.z)+vec3(cameraPosition.x,0.,cameraPosition.z); float dt=length(tr.xz); vec3 wl=normalize(vec3(-tr.x,1.6,-tr.z)); vec3 gl=WARM*uLit*(.06+1.0*uDk)*clamp(dot(N,wl)*.7+.3,0.,1.)*7./(4.+dt*dt); o+=c*gl*1.6+(k==5?gl*pow(1.-nv,2.)*.10:vec3(0.)); if(k==1) o=c*env(reflect(-V,N),3.4)*1.05+c*.06*uSky; else if(k==2) o+=env(reflect(-V,N),.8)*(.05+.6*pow(1.-nv,5.)); else if(k==4) o=c*(3.+5.*uDk)+vec3(.6,.25,.05); else if(k==3){ float g=pow(hash(floor(vP*150.)),40.); o=gl*.9+vec3(.93,.95,.985)*(vS*(.60+.36*N.y)+SUNC*vSun*smoothstep(-.35,1.,nl)*.72+vW*.4)+vec3(.02,.05,.10)*vS*uSky+g*fi*uSky; }
      O=vec4(o,1.); }`,{side:It});for(let d of l.place){let f="pr_"+d.m;if(!o[d.m]){let _=o[d.m]=new kt;_.setAttribute("position",a(r(f+"V"),3)),_.setAttribute("nn",a(r(f+"N"),3,!0)),_.setAttribute("cc",a(r(f+"C"),4,!0)),_.setIndex(a(r(f+"T"),1)),_.computeBoundingSphere(),_.s=l[f+"V"].s;let g=_.boundingSphere;_.c=g.center.clone().multiplyScalar(_.s),_.r=g.radius*_.s,g.center.copy(_.c),g.radius=_.r*1.1}let m=o[d.m],p=new Ut(m,m.mt||(m.mt=(()=>{let _=u.clone();return _.uniforms={...u.uniforms,uS:{value:m.s}},_})()));p.renderOrder=1,p.position.set(d.x,d.y,d.z),p.rotation.y=d.a,p.scale.setScalar(d.s),n.add(p),c.push({q:d,m:p,t:-9,c:new N(m.c.x,m.c.y,m.c.z).applyAxisAngle(new N(0,1,0),d.a).multiplyScalar(d.s).add(p.position),r:m.r*d.s,ph:d.x*7.3})}{let d=l.place.filter(_=>_.m==="lantern"),f=new Float32Array(d.length*4);d.forEach((_,g)=>f.set([_.x,_.y+.26*_.s,_.z,g],g*4));let m=new cn,p=new vn(1,1);m.index=p.index,m.setAttribute("position",p.attributes.position),m.setAttribute("uv",p.attributes.uv),m.setAttribute("iP",i.IA(f,4)),m.instanceCount=d.length,i.add(m,i.mat("in vec4 iP; out vec2 vU; out float k; void main(){ vU=uv*2.-1.; k=(.20+1.1*uDk)*(.9+.1*sin(uTime*9.+iP.w*4.)*sin(uTime*5.3+iP.w)); vec4 p=viewMatrix*vec4(iP.xyz,1.); p.xy+=position.xy*2.6; p.xyz*=1.+.25/p.z; gl_Position=projectionMatrix*p; }","in vec2 vU; in float k; void main(){ float r=length(vU); if(r>1.||IRIS) discard; O=vec4(vec3(1.,.46,.12)*(pow(1.-r,4.)*.9+exp(-r*r*90.)*.8)*k,0.); }",{transparent:!0,depthWrite:!1,blending:oi,blendSrc:Hn,blendDst:Hn}),20)}{let d=[12.9,13.48,11.31,13.06,13.74,13.27],f=170,m=new Float32Array(f*4),p=new Float32Array(f*4),_=29,g=()=>(_=_*16807%2147483647)/2147483647,v=[],y=0;for(;v.length<f&&y++<9e3;){let R=g()*6.2832,A=v.length/f,x=15+27*Math.pow(g(),.8),E=Math.sin(R)*x,C=Math.cos(R)*x,P=Math.abs((R*57.2958+16+540)%360-180);P<34||x<21&&P<62||v.some(D=>Math.hypot(D[0]-E,D[1]-C)<1.9)||v.push([E,C,x])}v.sort((R,A)=>A[2]-R[2]),v.forEach(([R,A,x],E)=>{let C=g()*6|0,P=.62+g()*.45;m.set([R,i.H(R,-A)-.25,A,d[C]*P],E*4),p.set([C,g()<.5?-1:1,g(),x],E*4)});let T=new cn,S=new vn(1,1);T.index=S.index,T.setAttribute("position",S.attributes.position),T.setAttribute("uv",S.attributes.uv),T.setAttribute("iP",i.IA(m,4)),T.setAttribute("iB",i.IA(p,4)),T.instanceCount=v.length,i.add(T,i.mat("in vec4 iP,iB; out vec2 vU; out float vF,vH; void main(){ vec3 b=iP.xyz; vec2 d=cameraPosition.xz-b.xz; float L=length(d); vec3 r=normalize(vec3(d.y,0.,-d.x)); vec3 w=b+r*position.x*iP.w*.5*iB.y+vec3(0.,(uv.y)*iP.w,0.); vH=uv.y; vU=vec2((iB.x+uv.x)/6.,uv.y); vF=mix(.42,.80,smoothstep(13.,42.,iB.w))+.10*iB.z; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); if(L<9.) gl_Position=vec4(3.,3.,3.,1.); }","in vec2 vU; in float vF,vH; uniform sampler2D ft; void main(){ float y=1.-vU.y; float a=texture(ft,vec2(vU.x,.5+.5*clamp(y,.004,.998))).r; a=clamp((a-.45)/max(fwidth(a),.08)+.5,0.,1.)*smoothstep(.0,.10,vH); if(a<.05) discard; vec3 c=pow(texture(ft,vec2(vU.x,.5*clamp(y,.002,.996))).rgb,vec3(2.2)); c=c*(SKYC*.8+SUNC*.55)*1.1+uFlash*.12*c; float f=clamp(vF+.35*(1.-smoothstep(0.,.45,vH)),0.,.97); O=vec4(mix(c,uBg*vec3(.93,.965,1.),f),a); }",{side:It,alphaToCoverage:!0},{ft:{value:t}}),0)}return{items:c,hop(d,f){f-d.t>.7&&(d.t=f)},tick(d){for(let f of c){let m=d-f.t,p=f.q.m,_=f.m,g=0,v=1+(s?0:Math.sin(d*1.6+f.ph)*(p==="snowman"?.003:0)),y=0;if(m<.75){let T=m/.75,S={snowman:.1}[p]||.03;g=Math.sin(T*Math.PI)*S,v*=1+.1*Math.sin(T*Math.PI*3)*(1-T),y=p==="snowman"?Math.sin(T*6.2832)*.5:Math.sin(T*Math.PI*2)*.12}_.position.y=f.q.y+g,_.scale.set(f.q.s,f.q.s*v,f.q.s),_.rotation.y=f.q.a+y}}}}var Ri={transparent:!0,depthWrite:!1,depthTest:!1,blending:oi,blendSrc:Hn,blendDst:cs},Ki="uniform sampler2D zT; uniform vec2 uRes; float ln(float z){ return 14./(140.-z*139.9); } float seen(){ float b=ln(texture(zT,gl_FragCoord.xy/uRes).r), d=ln(gl_FragCoord.z); return smoothstep(-.02,.06,b-d); }",Ci=(i,e,t)=>{let n=new cn,s=new vn(1,1);n.index=s.index,n.setAttribute("position",s.attributes.position),n.setAttribute("uv",s.attributes.uv);for(let r in t)n.setAttribute(r,i.IA(t[r],4));return n.instanceCount=e,n},Os=i=>{let e=new Float32Array(i*4);for(let t=0;t<e.length;t++)e[t]=Math.random();return e};function _d(i,e,t,n,s,r){let a={zT:{value:s.main.depthTexture},uRes:{value:new ge}},l=(Re,nt,Ce)=>{let Ae=new Ut(Re,nt);return Ae.frustumCulled=!1,Ae.renderOrder=Ce,n.add(Ae),Ae},o=256,c=1/90,u=new Float32Array(o*4),d=new yi(u,o,1,un,Dn);d.minFilter=d.magFilter=Gt;let f=[],m={hT:{value:d},uAmp:{value:1},uW:{value:1}},p=`uniform sampler2D hT; uniform float uAmp,uW; vec4 hs(float a){ float x=clamp(a,0.,1.)*${(o-1).toFixed(1)}; int i=int(x); return mix(texelFetch(hT,ivec2(i,0),0),texelFetch(hT,ivec2(min(i+1,${o-1}),0),0),fract(x)); }`;{let Ce=[],Ae=[];for(let q=0;q<=200;q++)for(let ae=0;ae<6;ae++)Ce.push(q/200,ae/6,0);for(let q=0;q<200;q++)for(let ae=0;ae<6;ae++){let he=q*6+ae,Le=q*6+(ae+1)%6;Ae.push(he,Le,Le+6,he,Le+6,he+6)}let Xe=new cn;Xe.setAttribute("position",new gn(new Float32Array(Ce),3)),Xe.setIndex(Ae),Xe.setAttribute("s",i.IA(new Float32Array([0,1,0,0,2.1,.55,.9,0,4.2,.42,1.1,0]),4)),Xe.instanceCount=3,i.add(Xe,i.mat(`in vec4 s; out vec3 vN,vV; out float a; ${p} void main(){ float u=position.x; vec4 c=hs(u*.62), n=hs(u*.62+.012); vec3 t=c.xyz-n.xyz; t=dot(t,t)<1e-9?vec3(0.,1.,0.):normalize(t); vec3 b=normalize(cross(t,vec3(.02,1.,.03))), d=cross(b,t); float ph=u*22.-uTime*3.+s.x; vec3 w=c.xyz+(b*cos(ph)+d*sin(ph))*s.z*.085*smoothstep(0.,.3,u)*uW; float an=position.y*6.2831853; vec3 q=b*cos(an)+d*sin(an); float th=.012*s.y*uW*uAmp*smoothstep(0.,.02,u)*pow(1.-u,1.1)*c.w; w+=q*th; vN=q; vV=cameraPosition-w; a=u; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); if(c.w<.02) gl_Position=vec4(3.,3.,3.,1.); }`,i.ENV+"in vec3 vN,vV; in float a; void main(){ vec3 N=normalize(vN),V=normalize(vV); vec3 c=vec3(1.,.62,.20); O=vec4(c*env(reflect(-V,N),2.)*.95+c*(.18+1.1*uDk*(1.-a))+vec3(3.,1.9,.7)*exp(-a*26.),1.); }",{},m),33)}let _;_=l(Ci(i,2600,{s:Os(2600)}),i.mat(`in vec4 s; out vec2 vU; out vec3 vC; out float vA; ${p} void main(){ float age=fract(s.x+uTime*.42); vec4 h=hs(age*.93); float r=.03+.62*pow(age,.8); vec3 j=vec3(s.y,s.z,s.w)*2.-1.; j*=inversesqrt(max(dot(j,j),.2)); vec3 p=h.xyz+j*r*(.10+.90*s.y*s.y)*uW+vec3(0.,-.55*age*age*uW,0.)+vec3(sin(uTime+s.y*40.),0.,cos(uTime*1.2+s.w*40.))*.03; float tw=pow(.5+.5*sin(uTime*(3.+6.*s.z)+s.w*60.),4.);
        vec4 v=viewMatrix*vec4(p,1.); vA=h.w*uAmp*pow(1.-age,1.2)*smoothstep(0.,.03,age); float sz=(.0008+.0024*s.z*s.z)*(1.+1.1*tw)*(1.-.45*uDk)*min(sqrt(uW)*.75+.45,1.)*step(.01,vA)*-v.z; v.xy+=position.xy*sz*2.; vU=uv*2.-1.; vC=mix(mix(vec3(.62,.34,.05),vec3(1.5,.75,.20),uDk),vec3(2.8,1.9,.75),tw); gl_Position=projectionMatrix*v; }`,`${Ki} in vec2 vU; in vec3 vC; in float vA; void main(){ float r=length(vU); float a=smoothstep(1.,.15,r)*clamp(vA*2.,0.,1.); a*=seen(); if(a<.01) discard; O=vec4(vC*a,a); }`,Ri,{...m,...a}),22),l(Ci(i,1,{s:new Float32Array(4)}),i.mat(`in vec4 s; out vec2 vU; out float k; ${p} void main(){ vec4 h=hs(0.); vec4 v=viewMatrix*vec4(h.xyz,1.); v.xy+=position.xy*.045*(.5+.3*sqrt(uW))*h.w*-v.z; vU=uv*2.-1.; k=h.w*uAmp; gl_Position=projectionMatrix*v; }`,`${Ki} in vec2 vU; in float k; void main(){ float r=length(vU); if(r>1.) discard; float g=exp(-r*r*26.)*1.2+pow(1.-r,3.)*.40; g*=seen()*k; O=vec4(vec3(1.9,1.25,.50)*g,g*.55); }`,Ri,{...m,...a}),23);let g={p:new N(3,1,4),v:new N,on:1,push(Re){for(f.unshift([Re,g.p.x,g.p.y,g.p.z,g.on]);f.length>3&&Re-f[f.length-1][0]>o*c+.1;)f.pop();let nt=0;for(let Ce=0;Ce<o;Ce++){let Ae=Re-Ce*c;for(;nt<f.length-2&&f[nt+1][0]>Ae;)nt++;let Xe=f[nt],q=f[Math.min(nt+1,f.length-1)],ae=Math.min(1,Math.max(0,(Xe[0]-Ae)/Math.max(1e-5,Xe[0]-q[0])));for(let he=0;he<4;he++)u[Ce*4+he]=Xe[he+1]+(q[he+1]-Xe[he+1])*ae}d.needsUpdate=!0},u:m,clear(){f.length=0}},v={value:0},T=l(Ci(i,r?0:1300,{s:Os(1300)}),i.mat("in vec4 s; out vec2 vU; out float vA; uniform float uFl; void main(){ vec3 bx=vec3(15.,11.,15.); vec3 p=s.xyz*bx; p.y-=uTime*(.38+.4*s.w)+uFl*(.4+s.w); p.x+=sin(uTime*.5+s.w*30.)*.35+uTime*.10; p.z+=cos(uTime*.4+s.x*30.)*.3; p=mod(p-cameraPosition,bx)-bx*.5; vec4 v=mat4(mat3(viewMatrix))*vec4(p,1.); float d=-v.z; float sz=.011+.020*s.w*s.w; v.xy+=position.xy*sz*2.; vU=uv*2.-1.; vA=smoothstep(.35,1.1,d)*smoothstep(7.4,5.,length(p)); gl_Position=projectionMatrix*v; }",`${Ki} in vec2 vU; in float vA; void main(){ float r=length(vU); float a=smoothstep(1.,.25,r)*vA*.85; a*=seen(); if(IRIS) a=0.; if(a<.01) discard; O=vec4(mix(vec3(.78,.90,1.06),vec3(1.3),smoothstep(.8,.0,r))*mix(vec3(1.),vec3(.34,.44,.72),uDk)*a,a); }`,Ri,{uFl:v,...a}),25),S=14,R=380,A={value:Array.from({length:S},()=>new pt(0,0,0,-99))},x={value:Array.from({length:S},()=>new pt(1,1,1,1))},E={value:Array.from({length:S},()=>new pt(1,0,0,0))},C;{let Re=S*R,nt=Os(Re),Ce=new Float32Array(Re*4);for(let Ae=0;Ae<Re;Ae++)Ce.set([Ae/R|0,Ae%R/R,Math.random(),Math.random()],Ae*4);C=l(Ci(i,Re,{s:nt,b:Ce}),i.mat(`in vec4 s; in vec4 b; out vec2 vU; out vec4 vC; out float vL; uniform vec4 uB[${S}],uK[${S}],uQ[${S}];
      vec3 at(vec3 o,vec3 d,float R,float t,float g){ return o+d*R*(1.-exp(-t*2.6))/1.-vec3(0.,g*t*t,0.); }
      void main(){ int i=int(b.x+.5); vec4 B=uB[i],K=uK[i],Q=uQ[i]; float t=uTime-B.w, life=Q.y*(.72+.5*s.w); vC=vec4(0.); vU=uv*2.-1.; vL=1.; gl_Position=vec4(3.,3.,3.,1.); if(t<-1.1||t>life) return; vec3 p0,p1; vec3 col=K.rgb; float al,sz=Q.z;
        if(t<0.){ if(b.y>.10||Q.w<.5) return; float q=-t; float lag=b.y*3.2; float h=q+lag; if(h>1.1) return; p0=B.xyz-vec3(sin(h*9.+b.x)*.05,h*(6.5+h*3.),0.); p1=p0-vec3(0.,.30,0.); col=vec3(1.7,1.05,.45); al=.8*(1.-lag); sz*=.7; }
        else { float z=1.-2.*(b.y+.5/${R}.), a=b.y*${R}.*2.39996, r=sqrt(1.-z*z); vec3 d=vec3(r*cos(a),z,r*sin(a)); float sp=Q.w>2.5?1.:.80+.35*s.x; if(Q.w>1.5&&Q.w<2.5) d.y*=.12; float g=Q.x*.045; p0=at(B.xyz,d*sp,Q.x,t,g); p1=at(B.xyz,d*sp,Q.x,max(0.,t-.10-.05*Q.y),g); float k=t/life; al=pow(1.-k,1.1); float fl=mix(1.,.35+.9*step(.4,fract(uTime*(5.+6.*s.y)+s.z*9.)),smoothstep(.45,.9,k)); al*=fl; col=mix(mix(vec3(2.2),col,smoothstep(0.,.16,t)),s.z<.22?vec3(1.6,1.25,.75):col,1.); }
        vec4 a0=viewMatrix*vec4(p0,1.), a1=viewMatrix*vec4(p1,1.); vec2 e=a0.xy-a1.xy; float L=length(e); vec2 dr=L>1e-5?e/L:vec2(0.,1.), nn=vec2(dr.y,-dr.x); float w=sz*max(1.,-a0.z*.05); vec4 c=mix(a1,a0,uv.y); c.xy+=dr*(uv.y-.5)*w*2.+nn*position.x*w*2.; vL=(L+2.*w)/(2.*w); vC=vec4(col,al); gl_Position=projectionMatrix*c; }`,`${Ki} in vec2 vU; in vec4 vC; in float vL; void main(){ if(vC.a<.01) discard; float y=(vU.y*.5+.5)*vL*2.; float e=y<1.?1.-y:y>vL*2.-1.?y-(vL*2.-1.):0.; float r=length(vec2(vU.x,e)); float a=smoothstep(1.,.1,r)*mix(.12,1.,pow(vU.y*.5+.5,1.6)); a*=vC.a*seen(); O=vec4(vC.rgb*(1.+1.4*smoothstep(.5,0.,r))*a,a*.85); }`,Ri,{uB:A,uK:x,uQ:E,...a}),24)}let P=0,D=(Re,nt,Ce,{R:Ae=3.2,life:Xe=2.1,sz:q=.035,type:ae=1}={})=>{let he=P++%S;A.value[he].set(Re.x,Re.y,Re.z,nt),x.value[he].set(Ce[0],Ce[1],Ce[2],1),E.value[he].set(Ae,Xe,q,ae)},k=13e3,U=new Float32Array(k*4),V=new Float32Array(k*4),H=Ci(i,k,{s:Os(k),a:U,c:V}),Y={value:-99},B={value:new N},se={value:.05},G=l(H,i.mat(`in vec4 s,a,c; out vec2 vU; out vec4 vC; uniform float uT0,uSz; uniform vec3 uO; void main(){ float t=uTime-uT0-a.w; vU=uv*2.-1.; vC=vec4(0.); gl_Position=vec4(3.,3.,3.,1.); if(t<0.||uT0<-50.) return; float e=1.-exp(-t*3.4); vec3 q=uO+vec3(c.w,0.,0.); vec3 d=normalize(s.xyz*2.-1.+1e-3); vec3 p=mix(q+d*2.6*(1.-exp(-t*5.)),a.xyz,smoothstep(.05,1.,e)); p+=vec3(sin(uTime*1.7+s.x*50.),cos(uTime*1.3+s.y*50.),0.)*.022*(1.+3.*exp(-t));
      float dr=fract(s.w*7.+uTime*(.05+.10*s.z)); float fall=step(.80,s.x); p.y-=fall*dr*dr*1.1; float tw=.55+.75*pow(.5+.5*sin(uTime*(2.+5.*s.y)+s.z*60.),3.); vec4 v=viewMatrix*vec4(p,1.); float sz=uSz*(.42+.62*s.y*s.y)*(1.-.5*fall); v.xy+=position.xy*sz*2.; vC=vec4(mix(c.rgb*1.2,vec3(2.),exp(-t*2.5)*.7)*tw,smoothstep(0.,.1,t)*(1.-fall*dr)); gl_Position=projectionMatrix*v; }`,`${Ki} in vec2 vU; in vec4 vC; void main(){ float r=length(vU); float a=smoothstep(1.,.05,r)*vC.a; a*=seen(); if(a<.01) discard; O=vec4(vC.rgb*(1.+1.2*smoothstep(.45,0.,r))*a,a*.8); }`,Ri,{uT0:Y,uO:B,uSz:se,...a}),26),ee=[[1.7,.2,.16],[1.75,.72,.12],[1.7,1.25,.3],[.28,1.35,.5],[.18,.95,1.7],[.48,.48,1.9],[1.35,.32,1.55],[1.8,.35,.75]],oe=(Re,nt,Ce,Ae,Xe=13e3)=>{H.instanceCount=Xe;let q=document.createElement("canvas");q.width=1600,q.height=420;let ae=q.getContext("2d",{willReadFrequently:!0}),he=[],Le=[];Re.forEach((Pe,We)=>{ae.fillStyle="#000",ae.fillRect(0,0,1600,420),ae.fillStyle="#fff",ae.textAlign="left",ae.textBaseline="alphabetic";let Ge=280;ae.font=`900 ${Ge}px Rubik`;let st=ae.measureText(Pe[0]).width;st>1560&&(Ge*=1560/st,ae.font=`900 ${Ge}px Rubik`);let L=ae.measureText(Pe[0]).width;ae.fillText(Pe[0],20,310);let bt=[...Pe[0]].map((pe,ce)=>20+ae.measureText(Pe[0].slice(0,ce+1)).width),lt=ae.getImageData(0,0,1600,420).data,K=[],X=Math.min(Pe[3]/(Ge*.7),Pe[4]/L);for(let pe=0;pe<420;pe+=2)for(let ce=0;ce<1600;ce+=2)lt[(pe*1600+ce)*4]>128&&K.push([ce,pe]);K.forEach(pe=>he.push([Pe[1]+(pe[0]-20-L/2)*X,Pe[2]+(310-pe[1])*X,We,bt.findIndex(ce=>pe[0]<=ce)<0?bt.length-1:bt.findIndex(ce=>pe[0]<=ce),L])),Le.push(K.length*X*X)});let le=Le.reduce((Pe,We)=>Pe+We,0),Oe=0;Re.forEach((Pe,We)=>{let Ge=he.filter(L=>L[2]===We),st=We===Re.length-1?Xe-Oe:Math.round(Xe*Le[We]/le);for(let L=0;L<st;L++,Oe++){let bt=Ge[Math.random()*Ge.length|0],lt=ee[(bt[3]+We*3)%ee.length],K=bt[0]+(Math.random()-.5)*.04,X=bt[1]+(Math.random()-.5)*.04;U.set([nt.x+Ce.x*K+Ae.x*X,nt.y+Ce.y*K+Ae.y*X,nt.z+Ce.z*K+Ae.z*X,.35*We+Math.random()*.25],Oe*4),V.set([...lt,0],Oe*4)}}),H.attributes.a.needsUpdate=H.attributes.c.needsUpdate=!0},Te=(Re,nt,Ce,Ae)=>l(Ci(i,Re,{s:Float32Array.from({length:Re*4},(Xe,q)=>q%4?0:q/4/Re)}),i.mat(`in vec4 s; out vec2 vU; out float vK; uniform vec4 uP; uniform vec2 uS; void main(){ vK=s.x; vU=uv*2.-1.; vec4 v=viewMatrix*vec4(uP.xyz,1.); ${nt} gl_Position=projectionMatrix*v; if(uP.w<.01) gl_Position=vec4(3.,3.,3.,1.); }`,`${Ki} in vec2 vU; in float vK; uniform vec4 uP; uniform vec2 uS; ${Ce}`,Ri,{...Ae,...a}),21),Je={uP:{value:new pt(0,0,0,0)},uS:{value:new ge(1,0)}};Te(5,"float k=fract(vK+uTime*.22); vK=k; v.xy+=position.xy*uS.x*(1.+k*9.);","void main(){ float r=length(vU); float w=fwidth(r)*1.6; float a=smoothstep(w,0.,abs(r-.96))*pow(1.-vK,1.6)*smoothstep(0.,.08,vK)*uP.w*.85; a*=seen(); if(a<.004) discard; O=vec4(mix(vec3(.55,.012,.02),vec3(1.2,.5,.2),uDk)*a,a); }",Je);let ne={uP:{value:new pt(0,0,0,0)},uS:{value:new ge(1,9)}};Te(3,"float k=(uS.y-vK*.9)*.75; vK=k; v.xy+=position.xy*uS.x*(1.+max(k,0.)*7.);","void main(){ if(vK<0.||vK>1.) discard; float r=length(vU); float a=smoothstep(.10*(1.-vK)+.02,0.,abs(r-.9))*pow(1.-vK,1.5)*.7*uP.w; a*=seen(); if(a<.004) discard; O=vec4(vec3(1.1,.62,.16)*a,a); }",ne);let Ee={uP:{value:new pt(0,0,0,0)},uS:{value:new ge(1,0)}};Te(1,"v.xy+=position.xy*uS.x*2.; ","void main(){ float r=length(vU)*4.6; if(r>4.6) discard; float an=atan(vU.y,vU.x); float st=.55+.45*vnoise(vec3(cos(an)*2.3,sin(an)*2.3,uTime*.10))+.5*vnoise(vec3(cos(an)*7.,sin(an)*7.,uTime*.16+4.)); float rr=max(r-1.,0.), fw=fwidth(r)*1.5, g=(exp(-rr*(1.55/st))*1.25+exp(-rr*14.)*1.6)*smoothstep(1.-fw,1.+fw,r); g*=uP.w*smoothstep(4.6,2.6,r); if(g<.004) discard; O=vec4(mix(vec3(1.0,.80,.52),vec3(.75,.85,1.25),smoothstep(1.,3.,r))*g,min(g,1.)*.35); }",Ee);let Ne={uP:{value:new pt(0,0,0,0)},uS:{value:new ge(1,0)}};Te(1,"v.xy+=position.xy*uS.x*2.;","void main(){ float r=length(vU); if(r>1.) discard; float an=atan(vU.y,vU.x)+uTime*.05; float ry=pow(abs(cos(an*4.)),14.)*.55+pow(abs(cos(an*6.+1.)),30.)*.35; float g=exp(-r*r*16.)*.42+exp(-r*4.6)*ry*.8; g*=uP.w*smoothstep(1.,.55,r); if(g<.004) discard; O=vec4(vec3(1.5,1.0,.42)*g,min(1.,g)*.75); }",Ne);{let nt=Os(1500),Ce=7,Ae=()=>(Ce=Ce*16807%2147483647)/2147483647;for(let q=0;q<1500;q++){let ae=-.02+1*Ae(),he=Ae()*6.2832;nt.set([he,ae,Ae(),Math.pow(Ae(),5)],q*4)}let Xe=l(Ci(i,1500,{s:nt}),i.mat("in vec4 s; out vec2 vU; out vec3 vC; void main(){ float r=sqrt(max(0.,1.-s.y*s.y)); vec3 d=vec3(cos(s.x)*r,s.y,sin(s.x)*r); vec4 v=viewMatrix*vec4(cameraPosition+d*95.,1.); float tw=.62+.38*sin(uTime*(.7+2.4*s.z)+s.x*70.); v.xy+=position.xy*(.13+.62*s.w)*(.9+.2*tw)*1.25; vU=uv*2.-1.; vC=mix(vec3(.62,.78,1.25),vec3(1.25,1.05,.78),step(.72,s.z))*(.55+1.9*s.w)*tw*smoothstep(.35,.95,uDk)*smoothstep(-.02,.16,s.y); gl_Position=projectionMatrix*v; if(uDk<.35) gl_Position=vec4(3.,3.,3.,1.); }",`${Ki} in vec2 vU; in vec3 vC; void main(){ float r=length(vU); if(r>1.) discard; float a=(exp(-r*r*7.)*1.35+max(0.,1.-abs(vU.x)*14.)*max(0.,1.-r)*.35+max(0.,1.-abs(vU.y)*14.)*max(0.,1.-r)*.35)*seen(); O=vec4(vC*a,0.); }`,Ri,a),20.5);Xe.userData.world=1}let qe={uR:{value:new pt(0,0,0,0)},uRD:{value:1},uAs:{value:1.6},uMo:{value:0}},be="float zc=projectionMatrix[2][2]*(-uRD)+projectionMatrix[3][2];";return l(Ci(i,1700,{s:Os(1700)}),i.mat(`in vec4 s; out vec2 vU; out vec3 vC; out float vA; uniform vec4 uR; uniform float uRD,uAs; void main(){ ${be} float life=fract(s.y*7.+uTime*(.9+1.3*s.z)), a=s.x*6.2831853+uTime*.35; float th=.30+.9*s.w*s.w; float r=uR.z*(1.+.012*(s.z-.5))+life*th*.36; float a2=a+life*th*.55/max(uR.z,.12); vec2 d=vec2(cos(a2),sin(a2)), tg=normalize(vec2(-d.y,d.x)*.85+d*.62); vec2 c=d*r-vec2(0.,.10*life*life); float sz=(.0028+.0050*s.z*s.z)*(1.-.6*life), ln=sz*(1.6+9.*(1.-life)*s.w); vec2 q=c+tg*position.y*ln*2.+vec2(tg.y,-tg.x)*position.x*sz*2.;
    vU=uv*2.-1.; vA=uR.w*pow(1.-life,1.3)*(.35+.65*s.w); vC=mix(vec3(2.6,1.35,.38),vec3(3.2,2.5,1.4),step(.8,s.z)*(1.-life)); gl_Position=vec4((uR.xy+q/vec2(uAs,1.))*uRD,zc,uRD); if(uR.w<.01) gl_Position=vec4(3.,3.,3.,1.); }`,`${Ki} in vec2 vU; in vec3 vC; in float vA; void main(){ float r=length(vU); float a=smoothstep(1.,.1,r)*vA*seen(); if(a<.01) discard; O=vec4(vC*a,a*.55); }`,Ri,{...qe,...a}),27),l(Ci(i,1,{s:new Float32Array(4)}),i.mat(`in vec4 s; out vec2 vU; uniform vec4 uR; uniform float uRD,uAs; void main(){ ${be} vU=position.xy*2.*(1.+.22/max(uR.z,.05)); gl_Position=vec4((uR.xy+vU*uR.z/vec2(uAs,1.))*uRD,zc,uRD); if(uR.w<.01) gl_Position=vec4(3.,3.,3.,1.); }`,`${Ki} in vec2 vU; uniform vec4 uR; void main(){ float r=(length(vU)-1.)*uR.z, an=atan(vU.y,vU.x); float w=.75+.35*sin(an*7.+uTime*5.)+.25*sin(an*13.-uTime*7.); float g=exp(-r*r*9000.)*1.5+exp(-abs(r)*34.)*.46*w; g*=uR.w*seen(); if(g<.004) discard; O=vec4(vec3(2.3,1.25,.38)*g,min(1.,g)*.6); }`,Ri,{...qe,...a}),26.5),l(Ci(i,220,{s:Os(220)}),i.mat("in vec4 s; out vec2 vU; out float vA; uniform float uAs,uMo; void main(){ vec2 p=vec2(fract(s.x+uTime*.006*(s.z-.5)+.02*sin(uTime*.3+s.y*20.)),fract(s.y+uTime*.012*(.3+s.w)))*2.2-1.1; float b=step(.86,s.w); float sz=mix(.0022+.004*s.z,.016+.022*s.z,b); vU=uv*2.-1.; vA=uMo*mix(.55+.45*sin(uTime*(1.+2.*s.z)+s.w*40.),.16,b)*mix(1.,-1.,b); gl_Position=vec4(p+position.xy*sz*2./vec2(uAs,1.),-.9,1.); if(uMo<.01) gl_Position=vec4(3.,3.,3.,1.); }","in vec2 vU; in float vA; void main(){ if(!IRIS) discard; float r=length(vU); float a=vA>0.?smoothstep(1.,.1,r)*vA:smoothstep(1.,.86,r)*(.55+.45*r)*-vA; if(a<.004) discard; O=vec4(vec3(1.9,1.0,.34)*a,a*.35); }",Ri,{...qe}),28),{snow:T,dust:_,sparks:C,words:G,rim:qe,halo:Ne,uZ:a,uFl:v,comet:g,burst:D,layout:oe,uT0:Y,uO:B,uSz:se,PAL:ee,sig:Je,gong:ne,cor:Ee}}var En=1024;function Sd(i,e){let t=document.createElement("canvas");t.width=En,t.height=En;let n=t.getContext("2d",{willReadFrequently:!0}),s=i.height/En,r=new Uint8Array(En*En*4*s);for(let l=0;l<s;l++)n.drawImage(i,0,l*En,En,En,0,0,En,En),r.set(n.getImageData(0,0,En,En).data,l*En*En*4);let a=new Ts(r,En,En,s);return a.format=un,a.type=In,a.wrapS=a.wrapT=Kn,a.generateMipmaps=!0,a.minFilter=wn,a.magFilter=Kt,a.anisotropy=e,a.needsUpdate=!0,a}var yd=i=>`in vec3 nn; in vec2 uu; in vec2 kk; ${i?"in vec4 iP,iR;":"uniform vec4 uR;"} uniform float uS,uOpen; out vec3 vN,vV,vS,vW; out vec2 vU,vK,vL; out float vSun,vA; void main(){ vec3 l=position*uS; vec2 k=kk*255.; vK=vec2(k.x,k.y/255.); if(k.x>2.5&&k.x<3.5){ l.y=mix(.60,l.y,uOpen); l.xz*=mix(.80,1.,uOpen); }
  ${i?"float c=iR.x,s=iR.y; mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c); vec3 w=iP.xyz+R*l*iP.w; vN=R*nn; vL=iR.zw;":"vec3 w=(modelMatrix*vec4(l,1.)).xyz; vN=mat3(modelMatrix)*nn; vL=uR.zw;"} vU=uu*(32767./6000.); vV=cameraPosition-w; Li L=lightAt(w+normalize(vec3(w.x,0.,w.z)+1e-4)*.12+vec3(0.,.06,0.)); vS=L.sky; vW=L.warm; vSun=L.sun.x/SUNC.x; vA=atan(w.x,w.z)-.234; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,Md=i=>i+`precision highp sampler2DArray; in vec3 vN,vV,vS,vW; in vec2 vU,vK,vL; in float vSun,vA; uniform sampler2DArray gt; uniform float uGlow;
  void main(){ envA=vA; vec3 V=normalize(vV),N=normalize(vN); int k=int(vK.x+.5); if((k==1||k==3)&&dot(N,V)<0.) N=-N; int ly=int(vL.x+.5), rb=int(vL.y+.5); float ao=clamp(pow(vK.y,.85)*1.45+.04,0.,1.);
    vec3 px=dFdx(vV),py=dFdy(vV); vec2 ux=dFdx(vU),uy=dFdy(vU); vec3 cT=cross(py,N)*ux.x+cross(N,px)*uy.x, cB=cross(py,N)*ux.y+cross(N,px)*uy.y; float im=inversesqrt(max(max(dot(cT,cT),dot(cB,cB)),1e-20)); vec3 Tt=cT*im,Bb=cB*im;
    vec3 G=mix(vS,vec3(dot(vS,vec3(.36,.38,.26))),.55)*vec3(1.05,1.01,.95); vec3 o; float up=.62+.34*N.y;
    if(k==0){ vec3 al=pow(texture(gt,vec3(vU,float(ly))).rgb,vec3(2.2)); float fo=ly==0?smoothstep(.10,.32,al.g):ly==1?smoothstep(.22,.42,al.g):ly==3?smoothstep(.56,.34,al.b):0.; vec2 c=texture(gt,vec3(vU*.83+.37,4.)).xy*2.-1.; vec2 c2=texture(gt,vec3(vU.yx*.31+.11,4.)).xy*2.-1.; N=normalize(N+(Tt*(c.x*.85+c2.x*.7)-Bb*(c.y*.85+c2.y*.7))*(ly==2?.8:.65)); vec3 R=reflect(-V,N); float nv=max(dot(N,V),0.), f=.04+.96*pow(1.-nv,5.), nl=max(dot(N,SUN),0.);
      vec3 d=al*(G*up*ao+SUNC*vSun*nl*.85*smoothstep(.05,.55,ao)+vW*.7*ao); float gl=ly==2?.15:.75; o=d+env(R,3.4)*f*gl*ao*(.4+.6*occ(vS)); vec3 H=normalize(SUN+V); o+=SUNC*vSun*pow(max(dot(N,H),0.),46.)*.10*gl;
      vec3 g=vec3(1.,.66,.27)*(env(R,3.)*.95+.05*G)*mix(.35,1.,ao)+vec3(1.,.66,.27)*vW*.3; o=mix(o,g,fo); }
    else if(k==1){ vec3 c=rb==0?vec3(.72,.36,.060):rb==1?vec3(.46,.007,.018):rb==2?vec3(.010,.15,.065):vec3(.82,.77,.68); float wv=texture(gt,vec3(vU*vec2(.32,1.6),4.)).b-.5, e=min(vU.x,1.-vU.x); float wn=vnoise(vec3(vU.x*1.6,vU.y*9.,float(rb)*3.+vL.x)), w2=vnoise(vec3(vU.x*2.2+7.,vU.y*23.,vL.x*5.)); c*=mix(.50,1.,smoothstep(.0,.045,e))*(1.-.30*smoothstep(.018,.0,abs(e-.085))); N=normalize(N+Tt*(wv*.12+(vU.x-.5)*.55)+Bb*((wn-.5)*.24+(w2-.5)*.10));
      vec3 R=reflect(-V,N); float nv=max(dot(N,V),0.), nl=dot(N,SUN), f=pow(1.-nv,4.); vec3 H=normalize(SUN+V); float th=dot(Bb,H), an=pow(max(1.-th*th,0.),60.)*max(nl*.6+.4,0.); vec3 E=env(R,3.2); float lu=dot(E,vec3(.33))/max(uSky.y,.03);
      o=c*(G*up*.50*ao+SUNC*vSun*(max(nl,0.)*.50+max(-nl,0.)*.12)*smoothstep(.0,.5,ao)+vW*.7*ao); o+=mix(c*1.35,vec3(1.),.10)*E*smoothstep(.55,1.65,lu)*.62*ao*(.92+.2*(wn-.5)); o+=mix(c,vec3(1.),.35)*(SUNC*vSun*an*.55+E*f*.30)*ao*(.90+.3*wv); }
    else if(k==2){ vec3 c=vec3(.84,.79,.70); o=c*(G*up*ao*.9+SUNC*vSun*max(dot(N,SUN),0.)*.5*ao)+vec3(1.,.55,.18)*uGlow*.28*ao; }
    else if(k==3){ float sh=fract(vU.x*61.7); vec3 c=mix(vec3(.90,.83,.70),vec3(.95,.92,.86),sh); if(sh>.86) c=vec3(.80,.52,.20); if(sh<.09) c=vec3(.62,.05,.06); float nl=dot(N,SUN); o=c*(G*(.70+.22*N.y)*mix(.30,1.,ao)+SUNC*vSun*(max(nl,0.)*.55+.14)*mix(.4,1.,ao))+vec3(1.,.58,.22)*uGlow*.24*(1.-ao*.7); }
    else o=vec3(1.,.60,.22)*uGlow;
    O=vec4(o,1.); }`;function bd(i,e,t,n){let{raw:s,A:r,IA:a,meta:l}=i,o={value:t},c=g=>{let v=new kt,y="gf_"+g;return v.setAttribute("position",r(s(y+"V"),3)),v.setAttribute("nn",r(s(y+"N"),3,!0)),v.setAttribute("uu",r(s(y+"U"),2,!0)),v.setAttribute("kk",r(s(y+"K"),2,!0)),v.setIndex(r(s(y+"T"),1)),[v,l[y+"V"].s]};for(let g of["wrapA","wrapB","wrapC"]){let v=l.gifts.filter(x=>x.m===g),[y,T]=c(g),S=new cn;S.index=y.index;for(let x in y.attributes)S.setAttribute(x,y.attributes[x]);let R=new Float32Array(v.length*4),A=new Float32Array(v.length*4);v.forEach((x,E)=>{R.set([x.x,x.y,x.z,x.s],E*4),A.set([Math.cos(x.a),Math.sin(x.a),x.l,x.r],E*4)}),S.setAttribute("iP",a(R,4)),S.setAttribute("iR",a(A,4)),S.instanceCount=v.length,i.add(S,i.mat(yd(!0),Md(i.ENV),{side:It},{gt:o,uS:{value:T},uOpen:{value:1},uGlow:{value:0}}),1)}let u=i.box,d=new Ot,f={value:0},m={value:0};d.position.set(u.x,u.y,u.z),d.rotation.y=Math.atan2(u.x,u.z)-68*Math.PI/180,d.scale.setScalar(u.s),n.add(d);let p=(g,v)=>{let[y,T]=c(g),S=new Ut(y,i.mat(yd(!1),Md(i.ENV),{side:It},{gt:o,uS:{value:T},uOpen:m,uGlow:f,uR:{value:new pt(0,0,0,0)}}));return S.frustumCulled=!1,S.renderOrder=1,v.add(S),S};p("base",d);let _=new Ot;return _.position.set(0,.79,0),d.add(_),p("lid",_),{g:d,lid:_,glow:f,open:m,tags:[]}}var ya=6.2831853,Il=(i,e,t)=>Ei().makeTranslation(i,e,t),wd=[[1,.66,.27],[.98,.5,.26],[1,.74,.38],[.62,.6,.6]];function Bv(i,e,t,n,s){let r=i*e/2,a=r+e*.95,l=r-e*1.15,o=new ai,c=(g,v)=>[Math.cos(v)*g,Math.sin(v)*g];for(let g=0;g<i;g++){let v=g/i*ya,y=ya/i;for(let[T,S]of[[l,-.5],[l,-.29],[a,-.12],[a,.12],[l,.29]]){let R=c(T,v+S*y);g||S>-.5?o.lineTo(...R):o.moveTo(...R)}}o.closePath();let u=r*.3,d=l*.84,f=Math.min(.5,e*1.5/u);for(let g=0;g<n;g++){let v=g/n*ya,y=(g+1)/n*ya,T=new Ps,S=f*.5,R=f*.5*u/d;T.absarc(0,0,d,v+R,y-R,!1),T.absarc(0,0,u,y-S,v+S,!0),T.closePath(),o.holes.push(T)}let m=new Hi(o,{depth:s,bevelEnabled:!0,bevelSize:e*.1,bevelThickness:e*.14,bevelSegments:2,curveSegments:14}),p=new Ct;p.add(m,Il(0,0,-s/2),t,1,2.8);let _=Ei().makeRotationX(Math.PI/2);return p.add(new Wi((d+l)/2,e*.13,6,90),Il(0,0,s/2+e*.12),t,1,1.6).add($i([[0,0],[u*.74,0],[u*.7,e*.5],[u*.42,e*.62],[u*.38,e*.95],[0,e*.95]],40),Il(0,0,s/2).multiply(_),wd[2],1,1.8).add(new xn(1,24,14),Il(0,0,s/2+e*.85).multiply(Ei().makeScale(u*.24,u*.24,u*.16)),[.6,.008,.03],0,.8),p.geo()}function Td(i,e,t,n,s){let r=new Ot,a=[],l={uTm:{value:0},uAs:{value:1.6},uIn:{value:0},uTx:{value:new pt(1,0,.5,.14)}};t.add(r);let o=new Ut(new vn(2,2),i.mat("void main(){ gl_Position=vec4(position.xy,.5,1.); }",`uniform vec2 uRz; uniform float uAs,uIn; void main(){ if(!IRIS) discard; gl_FragDepth=.99995; vec2 s=(gl_FragCoord.xy-uIris.xy)/uRz.y*2.; float r=length(s), a=atan(s.y,s.x); vec3 c=mix(vec3(.235,.012,.030),vec3(.026,.002,.010),smoothstep(.1,2.1,r)); c+=vec3(.42,.12,.025)*exp(-r*r*1.1)*.75;
    float ry=.5+.5*sin(a*16.+uTime*.06); ry*=.5+.5*sin(a*9.-uTime*.04+1.); c+=vec3(.30,.075,.02)*pow(ry,2.)*exp(-abs(r-.9)*.95)*.55; O=vec4(c*(.55+.45*uIn),1.); }`,{depthFunc:ir},{...l,uRz:s.uRes}));o.frustumCulled=!1,o.renderOrder=29.5,r.add(o);let c=(p,_)=>i.mat(ps(!1),Sr(i.ENV).replace("void main(){","uniform vec3 uFg; uniform vec2 uFk; uniform vec2 uRz; uniform vec4 uTx; void main(){ if(!IRIS) discard;").replace("O=vec4(o+em,1.)","float sx=dot(gl_FragCoord.xy/uRz,uTx.xy); O=vec4(mix(uFg,o*uFk.y,uFk.x*mix(1.,uTx.w,smoothstep(uTx.z-.22,uTx.z+.10,sx))),1.)"),{side:It},{bt:{value:null},uGlow:{value:1},uKey:{value:0},uMid:{value:new pt(0,0,0,0)},uFg:{value:new N(.06,.005,.014)},uFk:{value:new ge(p,_)},uRz:s.uRes,uTx:l.uTx}),u=(p,_,g,v)=>{let y=new Ot;y.userData.z=p,r.add(y);let T=[];for(let[S,R,A,x,E,C,P]of v){let D=new Ut(Bv(S,_,wd[R],A,_*1.5),g);D.frustumCulled=!1,D.renderOrder=30,y.add(D);let k=S*_/2,U={n:S,R:k,o:D,par:-1};if(x>=0){let V=T[x],H=E/360*ya;U.par=x,U.t=H,U.x=V.x+Math.cos(H)*(V.R+k),U.y=V.y+Math.sin(H)*(V.R+k)}else U.x=C,U.y=P;D.position.set(U.x,U.y,T.length%2*_*0),T.push(U)}return a.push({g:y,G:T,m:_}),T},d=c(.92,.8),f=c(.4,.5),m=c(.6,.6);return u(-2.7,.026,d,[[62,0,6,-1,0,-.52,-.03],[24,1,4,0,47],[40,2,5,1,12],[20,3,3,0,128],[30,1,5,0,205],[22,2,4,0,-52],[34,0,5,5,-14],[18,3,3,6,40],[26,1,4,2,-38],[44,0,6,8,-4]]),u(-4.6,.062,f,[[56,0,7,-1,0,1.15,.62],[30,1,5,0,196],[40,2,6,0,-98]]),u(-1.9,.034,m,[[34,1,5,-1,0,1.12,-.8],[18,2,4,0,150]]),{root:r,L:a,u:l,turn(p){for(let{G:_,m:g}of a){let v=Math.PI*g;_.forEach(y=>{if(y.par<0)y.f=p*(62/y.n)*(g>.05?-.4:g>.03?-1.2:1);else{let T=_[y.par];y.f=y.t+Math.PI+(v/2-T.R*(T.f-y.t))/y.R}y.o.rotation.z=y.f})}}}}var Pi=i=>document.querySelector(i),wr=i=>[...document.querySelectorAll(i)],rn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),gt=(i,e,t)=>{let n=rn((t-i)/(e-i));return n*n*(3-2*n)},Xt=(i,e,t)=>i+(e-i)*t,Lt=matchMedia("(prefers-reduced-motion: reduce)").matches,Un=Math.PI/180,zv=i=>{let e=atob(i),t=e.length,n=new Uint8Array(t);for(let s=0;s<t;s++)n[s]=e.charCodeAt(s);return n},Ma=i=>new Promise((e,t)=>{let n=new Image;n.onload=()=>e(n),n.onerror=t,n.src=i}),uu=(i,e)=>{let t=new _n(i);return t.flipY=!1,t.generateMipmaps=!0,t.minFilter=wn,t.anisotropy=e,t.needsUpdate=!0,t};function kv(i){let e=i.width,t=i.height,n=document.createElement("canvas");n.width=e,n.height=t;let s=n.getContext("2d",{willReadFrequently:!0});s.drawImage(i,0,0);let r=s.getImageData(0,0,e,t).data,a=new Uint16Array(256),l=new Uint16Array(e*t*4);for(let u=0;u<256;u++)a[u]=pr.toHalfFloat(Math.pow(2,u/255*13-7));let o=pr.toHalfFloat(1);for(let u=0;u<t;u++)for(let d=0;d<e;d++){let f=(u*e+d)*4,m=((t-1-u)*e+d)*4;l[m]=a[r[f]],l[m+1]=a[r[f+1]],l[m+2]=a[r[f+2]],l[m+3]=o}let c=new yi(l,e,t,un,Tn);return c.wrapS=Kn,c.generateMipmaps=!0,c.minFilter=wn,c.magFilter=Kt,c.needsUpdate=!0,c}var Vv=.88,Sa=[["hero",60,150],["red",270,80],["watch",420,150],["earth",470,150],["box",220,160],["sputnik",200,90],["record",200,150],["bell",160,80],["sun",330,190],["star",160,230],["fin",120,0]],ms=0,ht={};for(let[i,e,t]of Sa)ht[i]={a:ms,b:ms+e},ms+=e+t;for(let i in ht)ht[i].a/=ms,ht[i].b/=ms;var Vt=1/ms,Ht=Object.fromEntries(window.NY.meta.stops.map(i=>[i.n,i])),Qn=window.NY.meta.heroCam,ui=window.NY.meta.box,Ii=window.NY.meta.starY,Ed=-999,Rd=(i,e)=>{let t=Math.atan2(i,e)/Un;for(;t<Ed-120;)t+=360;return{az:t,R:Math.hypot(i,e)}},Ln=[],Nn=(i,e,t,n)=>{Ln.push({p:i,az:e.az,R:e.R,y:e.y,tx:t[0],ty:t[1],tz:t[2],sh:0,A:.3,fd:0,...n}),Ed=e.az},Ad=(i,e,t,n,s,r={})=>{let a=Ht[i],l=Math.atan2(a.p[0],a.p[2])+a.side*t*Un,o=a.p[0]+Math.sin(l)*n,c=a.p[2]+Math.cos(l)*n;Nn(e,{...Rd(o,c),y:a.p[1]+s},[a.p[0],a.p[1]+(r.up||0),a.p[2]],{sh:a.side*(r.s||.2),A:.85,fd:n-a.r*.8})},zs={red:[64,82,1.26,1.24],watch:[58,66,1.34,1.42,.07],earth:[60,78,1.46,1.4,.02,.212],sputnik:[58,74,1.54,1.46,.05],record:[58,74,1.54,1.46,.03,.228],bell:[60,76,1.5,1.42],sun:[58,74,1.72,1.62,0,.235]};Nn(0,{az:Qn.az,R:Qn.R,y:Qn.y},[0,Qn.ty,0],{sh:.2,A:.16,fd:Qn.R-1.3});Nn(ht.hero.b,{az:Qn.az+3,R:Qn.R-.9,y:Qn.y},[0,Qn.ty,0],{sh:.2,A:.16,fd:Qn.R-2.2});var hu=Object.keys(zs),Bs="hero";for(let[i]of Sa.slice(1)){let e=(ht[Bs].b+ht[i].a)/2;if(zs[i]){let[t,n,s,r,a=0,l]=zs[i],o=Ht[i];if(zs[Bs]&&Ht[Bs].side===1&&o.side===-1){let u=Ln[Ln.length-1],d=Ht[Bs].p,f=o.p;Nn(e,{az:Math.atan2(d[0]+f[0],d[2]+f[2])/Un+360*Math.round((u.az-Math.atan2(d[0]+f[0],d[2]+f[2])/Un)/360),R:u.R+1.3,y:(d[1]+f[1])/2+.1},[(d[0]+f[0])*.3,(d[1]+f[1])/2,(d[2]+f[2])*.3],{A:.55,fd:1.9})}else{let u=Ln[Ln.length-1],f=Math.atan2(o.p[0],o.p[2])/Un;for(;f<u.az-120;)f+=360;Bs!=="hero"?Nn(e,{az:Xt(u.az,f,.55),R:7.2,y:Xt(u.y,o.p[1],.5)+.8},[0,Xt(u.y,o.p[1],.5)+.1,0],{A:.35,fd:5}):Nn(e,{az:22,R:8.4,y:3.3},[0,3.3,0],{sh:.12,A:.35,fd:6.2})}Ad(i,ht[i].a,t,s,.12,{up:a,s:l}),Ad(i,ht[i].b,n,r,-.02,{up:a,s:l})}else if(i==="box"){let t=Math.atan2(ui.x,ui.z),n=[ui.x,ui.y+.8,ui.z],s=Ln[Ln.length-1],r=(a,l,o)=>{let c=t-a*Un;return{...Rd(ui.x+Math.sin(c)*l,ui.z+Math.cos(c)*l),y:o}};Nn(e,{az:s.az+14,R:6.6,y:2.5},[0,1.8,0],{A:.35,fd:4.6}),Nn(ht.box.a,r(62,3.75,1.55),n,{sh:-.235,A:.55,fd:3.4}),Nn(ht.box.b,r(74,3.5,1.3),n,{sh:-.255,A:.55,fd:3.15})}else if(i==="star"){let t=Ln[Ln.length-1];Nn(e,{az:t.az+26,R:6.4,y:6.6},[0,6.2,0],{A:.35,fd:4.6}),Nn(ht.star.a,{az:t.az+52,R:3.35,y:Ii-.52},[0,Ii-.16,0],{sh:.2,A:.75,fd:3.3}),Nn(ht.star.b,{az:t.az+72,R:3.05,y:Ii-.62},[0,Ii-.16,0],{sh:.2,A:.75,fd:3})}else{let t=Qn.az+360*Math.round((Ln[Ln.length-1].az-Qn.az)/360);Nn(Xt(ht[Bs].b,ht.fin.a,.42),{az:Xt(Ln[Ln.length-1].az,t,.5),R:13,y:5.2},[0,5.2,0],{A:.22,fd:11}),Nn(ht.fin.a,{az:t,R:30.5,y:2.3},[0,7.5,0],{A:.12,fd:29}),Nn(1,{az:t+2,R:31,y:2.3},[0,7.6,0],{A:.12,fd:29.4})}Bs=i}var Gv=i=>{let e=Ln.map(a=>a.p),t=Ln.map(a=>a[i]),n=e.length,s=[],r=[];for(let a=0;a<n-1;a++)s.push((t[a+1]-t[a])/(e[a+1]-e[a]));for(let a=0;a<n;a++)r.push(a===0?s[0]*.6:a===n-1?s[n-2]*.35:s[a-1]*s[a]<=0?0:2*s[a-1]*s[a]/(s[a-1]+s[a]));return a=>{a=rn(a);let l=0;for(;l<n-2&&a>e[l+1];)l++;let o=e[l+1]-e[l],c=(a-e[l])/o,u=c*c,d=u*c;return(2*d-3*u+1)*t[l]+(d-2*u+c)*o*r[l]+(3*u-2*d)*t[l+1]+(d-u)*o*r[l+1]}},jt=Object.fromEntries(["az","R","y","tx","ty","tz","sh","A","fd"].map(i=>[i,Gv(i)])),Hv=(i,e)=>{let t=i%100,n=i%10;return t>10&&t<20?e[2]:n===1?e[0]:n>1&&n<5?e[1]:e[2]},Wv={d:["\u0434\u0435\u043D\u044C","\u0434\u043D\u044F","\u0434\u043D\u0435\u0439"],h:["\u0447\u0430\u0441","\u0447\u0430\u0441\u0430","\u0447\u0430\u0441\u043E\u0432"],m:["\u043C\u0438\u043D\u0443\u0442\u0430","\u043C\u0438\u043D\u0443\u0442\u044B","\u043C\u0438\u043D\u0443\u0442"],s:["\u0441\u0435\u043A\u0443\u043D\u0434\u0430","\u0441\u0435\u043A\u0443\u043D\u0434\u044B","\u0441\u0435\u043A\u0443\u043D\u0434"]},br=i=>String(i).padStart(2,"0");function Cd(){let i=new Date,e=Math.max(0,Math.ceil((new Date(2027,0,1)-i)/1e3)),t={d:e/86400|0,h:(e/3600|0)%24,m:(e/60|0)%60,s:e%60},n=e===0;document.body.classList.toggle("past",n);for(let a of wr("[data-t]")){let l=a.dataset.t,o=n?"2027"["dhms".indexOf(l)]:l==="d"?String(t.d):br(t[l]);a.dataset.v!==o&&(a.dataset.v=o,a.innerHTML=[...o].map(c=>`<i>${c}</i>`).join(""))}for(let a of wr("[data-w]")){let l=Hv(t[a.dataset.w],Wv[a.dataset.w]);a.textContent!==l&&(a.textContent=l)}let s=Pi("#now"),r=`${br(i.getHours())}:${br(i.getMinutes())}:${br(i.getSeconds())}`;s.dataset.v!==r&&(s.dataset.v=r,s.innerHTML=[...r].map(a=>a===":"?"<u>:</u>":`<i>${a}</i>`).join("")),setTimeout(Cd,1e3-i.getMilliseconds()%1e3+5)}{let i=new Intl.DateTimeFormat("ru",{day:"numeric",month:"long"});for(let e of wr("[data-utc]")){let t=new Date(e.dataset.utc);e.innerHTML=`${br(t.getHours())}:${br(t.getMinutes())}`,e.nextElementSibling.textContent=i.format(t)}}Cd();document.body.style.height=ms*Vv+100+"vh";async function Xv(){let i=Pi("#gl");if(!window.WebGL2RenderingContext)throw new Error("\u043D\u0435\u0442 WebGL 2");let e=new El({canvas:i,antialias:!1,powerPreference:"high-performance",depth:!1,stencil:!1});e.outputColorSpace=ws,e.info.autoReset=!1;let t=Math.min(8,e.capabilities.getMaxAnisotropy()),n=window.NY,s=zv(n.bin);n.bin=null;let[r,a,l,o,c]=await Promise.all([Ma(n.twA),Ma(n.twB),Ma(n.env),Ma(n.fir),Ma(n.gift),document.fonts.load("900 100px Rubik","6 \u0444\u0435\u0432\u0440\u0430\u043B\u044F 118"),document.fonts.load("800 100px Rubik","0"),document.fonts.load("500 20px Golos","\u0430")]),u=new ns,d=new Cn(30,1,.1,140),f=new N(1,1,1),m=new St(1.13,1.15,1.18),p=new St(.034,.062,.165),_=new St(.01,.021,.085),g=new St(.9,.6,.56),v=new St,y={uTime:{value:0},uGar:{value:new N(1,1,1)},uLit:{value:Lt?1:0},uNear:{value:0},uStop:{value:1},uFar_:{value:0},uBack:{value:0},uBg:{value:m.clone()},uSky:{value:f.clone()},uSun:{value:1},uDk:{value:0},uFlash:{value:new N},uIris:{value:new pt(0,0,0,0)}},T=cd({meta:n.meta,buf:s.buffer},{twA:uu(r,t),twB:uu(a,t),env:kv(l)},y,u,e),S=pd(e),R=dd(e),A=new ns;gd(T,y,S);let x=vd(T,y,S,u,bd(T,y,Sd(c,t),u));x.red=hd(T,ud(n.goat,e),y,u,x.cord);let E=xd(T,y,uu(o,4),u,Lt),C=_d(T,y,u,A,R,Lt),P=Td(T,y,u,A,C.uZ),D=new N(0,Ii,0);T.add(new xn(100,48,24),T.mat("out vec3 d; void main(){ d=position; gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.); }","in vec3 d; void main(){ vec3 q=normalize(d); float h=q.y; vec3 c=mix(uBg,mix(vec3(.80,.93,1.10),vec3(.006,.012,.050),uDk),smoothstep(.0,mix(.6,.5,uDk),h)*mix(.8,.92,uDk)); c+=vec3(.07,.045,.0)*pow(max(dot(q,normalize(vec3(SUN.x,.28,-.7))),0.),3.)*uSun; c+=vec3(.20,.075,.045)*uDk*exp(-abs(h-.02)*9.)*.55; c+=uFlash*.05*smoothstep(-.1,.5,h); O=vec4(c,1.); }",{side:yn,depthWrite:!1}),-5);let k=(O,$)=>{try{return $===void 0?localStorage.getItem(O):localStorage.setItem(O,$)}catch{return null}},U=e.getContext(),V=U.getExtension("WEBGL_debug_renderer_info"),H=/swiftshader|llvmpipe|software|basic render/i.test(V?U.getParameter(V.UNMASKED_RENDERER_WEBGL):"");if(H&&!/[?#]3d/.test(location.href))return ba("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u0431\u0435\u0437 \u0432\u0438\u0434\u0435\u043E\u043A\u0430\u0440\u0442\u044B, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u043C \u0441\u043D\u0438\u043C\u043A\u0438");let Y=0,B=0,se=1,G=!1,ee=k("ny-lite")==="1"||H&&k("ny-lite")!=="0"||/[?#]lite/.test(location.href),oe={h:1,o:new N},Te=T.twigs,Je=Te.instanceCount;function ne(){Y=innerWidth,B=innerHeight,G=Y/B<.9;let O=devicePixelRatio||1,$=Math.min(O,ee?1.25:2,Math.sqrt((ee?15e5:44e5)/(Y*B))),Ve=Math.min($,Math.sqrt((ee?62e4:138e4)/(Y*B))),Me=Ye=>Math.round(Ye/2)*2,it=Me(Y*Ve),tt=Me(B*Ve);e.setPixelRatio(1),e.setSize(Math.round(Y*$),Math.round(B*$),!1),R.lite(ee),R.size(it,tt,Math.round(Y*$),Math.round(B*$)),C.uZ.uRes.value.set(it,tt),Te.instanceCount=ee?Math.round(Je*.6):Je;for(let[Ye,Fe]of[[C.snow,1300],[C.dust,2600]])Ye.geometry.instanceCount=Lt&&Ye===C.snow?0:ee?Fe*.35|0:Fe;(Math.abs(d.aspect-Y/B)>.001||!oe.b||oe.l!==ee)&&(d.aspect=Y/B,oe.l=ee,Pe()),Ta()}let Ee=Pi("#mode"),Ne=Pi("#note"),qe=0,be=O=>{Ne.textContent=O,Ne.classList.add("on"),clearTimeout(qe),qe=setTimeout(()=>Ne.classList.remove("on"),6e3)};function Re(O,$){ee=O,se=1,nt=0,Ee.setAttribute("aria-pressed",O),k("ny-lite",O?"1":"0"),ne(),be(O?$?"\u0412\u043A\u043B\u044E\u0447\u0438\u043B\u0438 \u043B\u0451\u0433\u043A\u0438\u0439 \u0440\u0435\u0436\u0438\u043C, \u0447\u0442\u043E\u0431\u044B \u0432\u0441\u0451 \u0448\u043B\u043E \u043F\u043B\u0430\u0432\u043D\u043E":"\u041B\u0451\u0433\u043A\u0438\u0439 \u0440\u0435\u0436\u0438\u043C \u0432\u043A\u043B\u044E\u0447\u0451\u043D":"\u041F\u043E\u043B\u043D\u0430\u044F \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0430 \u0432\u0435\u0440\u043D\u0443\u043B\u0430\u0441\u044C")}let nt=0;Ee.setAttribute("aria-pressed",ee),Ee.addEventListener("click",()=>Re(!ee));let Ce=new N,Ae=new N,Xe=Object.fromEntries(hu.map(O=>[O,new N(...Ht[O].p)])),q=0,ae=0,he=0,Le=0,le=0;function Oe(O,$){let Ve=rn((8-jt.R(O))/5),Me=(jt.az(O)+(Lt?0:(q*1.6+Math.sin($*.21)*.35)*(1-Ve*.3)))*Un,it=jt.R(O),tt=jt.y(O);if(Ce.set(jt.tx(O),jt.ty(O),jt.tz(O)),d.position.set(Math.sin(Me)*it,tt-ae*.1*(1-Ve*.8),Math.cos(Me)*it),G){let Fe=Xt(1.46,O<ht.red.a?1.64:1.42,gt(9,14,it));le=(Fe-1)*d.position.distanceTo(Ce),d.position.sub(Ce).multiplyScalar(Fe).add(Ce),it>14&&(d.position.y=Math.max(d.position.y,1.6))}d.lookAt(Ce),d.updateProjectionMatrix();let Ye=d.projectionMatrix.elements;Ye[8]=G?0:-jt.sh(O)*2*Math.min(1,Y/B/1.6),Ye[9]=G&&O<ht.fin.a-40*Vt?-.36*gt(ht.fin.a-40*Vt,ht.star.b,O)-(O<1e-9,0):0,G&&O<=ht.star.b&&(Ye[9]=-.36+(O<ht.red.a?.1*gt(9,15,jt.R(O)):0)),d.projectionMatrixInverse.copy(d.projectionMatrix).invert(),d.updateMatrixWorld()}function Pe(){let O=[q,ae];q=ae=0,Oe(1,0),[q,ae]=O;let $=new N,Ve=new N,Me=new N;d.matrixWorld.extractBasis(Ve,Me,$),$.negate();let it=d.position.distanceTo(Ae.set(0,7.6,0)),tt=it*Math.tan(15*Un),Ye=tt*d.aspect,Fe=d.position.clone().addScaledVector($,it);oe.o.copy(Fe),oe.r=Ve,oe.u=Me,oe.hh=tt,oe.hw=Ye,oe.b=Math.min(tt,Ye*1.15);let ut=Ft=>Ft*tt;C.layout(G?[["\u0421 \u041D\u043E\u0432\u044B\u043C",0,ut(.66),tt*.145,Ye*1.8],["\u0433\u043E\u0434\u043E\u043C",0,ut(.46),tt*.145,Ye*1.8],["2027",0,ut(.15),tt*.24,Ye*1.8]]:[["\u0421 \u041D\u043E\u0432\u044B\u043C \u0433\u043E\u0434\u043E\u043C",0,ut(.52),tt*.32,Ye*1.74],["20",-Ye*.52,ut(-.22),tt*.62,Ye*.76],["27",Ye*.52,ut(-.22),tt*.62,Ye*.76]],Fe,Ve,Me,ee?6e3:13e3),C.uSz.value=tt*(G?.0056:.0074)*(ee?1.4:1),C.uO.value.copy(Fe).addScaledVector(Me,tt*.55)}let We=0,Ge=0,st=0,L=0,bt=0,lt=0,K=-9,X=0,pe=0,ce=0,we=0,b=null,M=0,z=null,re=0,J={bell:0,bellV:0,shake:0,lit:1,litT:1,star:-9,ping:0,box:-9},me=(O,$,Ve)=>Ae.set(O/Y*2-1,1-$/B*2,.5).unproject(d).sub(d.position).normalize().multiplyScalar(Ve).add(d.position).clone();addEventListener("pointermove",O=>{if(he=O.clientX/Y*2-1,Le=O.clientY/B*2-1,bt=O.clientX,lt=O.clientY,O.pointerType==="mouse"&&(K=re),We){let $=O.clientX-L;M+=Math.abs($),st=$*.0085,Ge+=st,L=O.clientX}},{passive:!0});let ue=Pi("#grab");ue.addEventListener("pointerdown",O=>{We=1,M=0,L=O.clientX,ue.setPointerCapture(O.pointerId),ue.classList.add("on")});let Q=()=>{We=0,ue.classList.remove("on")};ue.addEventListener("pointerup",Q),ue.addEventListener("pointercancel",Q),addEventListener("pointerdown",O=>{z=[O.clientX,O.clientY]}),addEventListener("click",O=>{if(O.target.closest("button,a,summary,details")||!z||Math.hypot(O.clientX-z[0],O.clientY-z[1])>9||Lt&&!1)return;let $=y.uTime.value,Ve=O.clientX,Me=O.clientY;if(b&&O.target===ue&&te(b,$),hn>ht.fin.a-60*Vt){let Ye=me(Ve,Me,26);C.burst(Ye,$+.02,C.PAL[Math.random()*8|0],{R:3+Math.random()*1.6,life:2.4,sz:.05}),_e(1);return}let it=null;for(let Ye of E.items){if(Ae.copy(Ye.c).project(d),Ae.z>1)continue;let Fe=Ye.r/d.position.distanceTo(Ye.c)/Math.tan(15*Un)*B/2,ut=Math.hypot((Ae.x+1)/2*Y-Ve,(1-Ae.y)/2*B-Me);ut<Fe*.9&&(!it||ut<it[0])&&(it=[ut,Ye])}it&&jt.R(hn)>4.5&&E.hop(it[1],$);let tt=b?d.position.distanceTo(Xe[b]||D)*.92:jt.R(hn)>9?jt.R(hn)-3:jt.fd(hn);Lt||C.burst(me(Ve,Me,tt),$,[1.5,.85,.25],{R:tt*.12,life:1.1,sz:tt*.0015,type:0})});function te(O,$){if(O==="bell")J.bellV+=5.2*(Math.random()<.5?1:-1),C.gong.uS.value.y=0,J.gong=$;else if(O==="star"){if(J.star=$,!Lt)for(let Ve=0;Ve<3;Ve++)C.burst(D,$+Ve*.12,Ve%2?[1.9,1.4,.6]:[1.7,.8,.2],{R:.62+Ve*.28,life:1.7,sz:.0052,type:0})}else st+=.16}let de={v:0,c:new N(1,.8,.6)},_e=O=>{de.v=Math.min(1.2,de.v+O*.5)},I=wr(".cap").map(O=>{let $=ht[O.dataset.s],Ve=$.b-$.a,Me=$.a+Ve*+(O.dataset.a||0),it=$.a+Ve*+(O.dataset.b||1);return{el:O,a:Me,b:it,r:O.classList.contains("r"),first:O.dataset.s==="hero",last:O.dataset.s==="fin"}}),ie=wr(".step"),fe=Pi("#nav"),ye={hero:"\u041D\u0430\u0447\u0430\u043B\u043E",red:"\u0413\u043E\u0434 \u041A\u043E\u0437\u044B",watch:"\u0427\u0430\u0441\u044B",earth:"\u041F\u043E\u043B\u043D\u043E\u0447\u044C",box:"\u0412\u044B\u0445\u043E\u0434\u043D\u044B\u0435",sputnik:"\u0421\u043F\u0443\u0442\u043D\u0438\u043A",record:"\u0412\u043E\u044F\u0434\u0436\u0435\u0440\u044B",bell:"\u041A\u043E\u043B\u043E\u043A\u043E\u043B",sun:"\u0417\u0430\u0442\u043C\u0435\u043D\u0438\u0435",star:"\u0417\u0432\u0435\u0437\u0434\u0430",fin:"\u0421\u0430\u043B\u044E\u0442"},Ue=O=>scrollTo({top:O*(document.documentElement.scrollHeight-innerHeight),behavior:Lt?"auto":"smooth"}),ze=Sa.map(([O])=>{let $=document.createElement("button");return $.innerHTML=`<span>${ye[O]}</span>`,$.setAttribute("aria-label",ye[O]),$.addEventListener("click",()=>Ue(O==="fin"?1:O==="hero"?0:Xt(ht[O].a,ht[O].b,O==="earth"||O==="red"||O==="sun"?.08:O==="watch"?.55:.3))),fe.append($),$});Pi("#again").addEventListener("click",()=>Ue(0));let ct=-1,xe=-1,_t=null,Qe=-1,Be=0,vt=Pi("#timer"),en=O=>{vt.classList.add("up"),clearTimeout(Be),Be=setTimeout(()=>{vt.classList.toggle("small",Qe!==2),vt.classList.toggle("rr",Qe===1),Qe!==3&&vt.classList.remove("up")},Lt?0:420)},Fn={red:1.05,earth:1.07,sputnik:1.75,record:1.07,bell:1.12,sun:1.55},Tr={sputnik:1.12,sun:1.36},Li=new N,wa=O=>2.95*Math.pow(Math.max(0,1-(O-.4)/8.3),.85)+.14,Ji=(O,$,Ve)=>{Li.copy(O).applyMatrix4(d.matrixWorldInverse);let Me=d.projectionMatrix.elements;return Ve===0?(1-(Me[5]*(Li.y-$)/-Li.z-Me[9]))/2*B:(Me[0]*(Li.x+Ve*$)/-Li.z-Me[8]+1)/2*Y};function Ta(){let O=[q,ae];q=ae=0,document.body.classList.add("meas");let $=Math.min(Y/100,B*.0162),Ve=G?Y*.056:$*4,Me=(Ye,Fe)=>{for(let ut in Fe)Ye.style.setProperty(ut,Fe[ut])},it=Ye=>Ye.toFixed(1)+"px",tt=new N;for(let Ye of I){let Fe=Ye.el,ut=Fe.dataset.s;if(Ye.last)continue;let Ft=Ve,Ie=Y-Ve-(Ye.r&&!G?$*2.2:0),$e=(G?Y*(Ye.first?.19:.164):$*(Ye.first?12:8.6))*1.7+$,At=B-(G?Math.max(50,B*.07):Ye.first?$*2.6:Ye.r?$*5:$*3.4),Jt=Ye.r?1:-1,Rn=Ye.r?0:Y,ve=0,ot=(an,sn)=>{Rn=Jt>0?Math.max(Rn,Ji(an,sn,1)):Math.min(Rn,Ji(an,sn,-1)),ve=Math.max(ve,Ji(an,sn,0))};for(let an of[.12,.5,.92])if(Oe(Ye.first?0:Xt(Ye.a,Ye.b,an),0),ut==="watch"){let sn=G?.415*Y*1.08:.83*Math.min(1,Y/B/1.5)*B/2*1.08;Rn=.2125*Y+sn,ve=.3*B+sn}else if(ut==="box"){let sn=x.box.g;sn.updateMatrixWorld(!0),ot(sn.localToWorld(tt.set(1.1,1.17,.72)),0),ot(tt.set(.75,ui.y+.19,-4.35),.24),ve=Ji(sn.localToWorld(tt.set(0,0,.5)),0,0)}else ut==="star"?(ot(tt.set(0,Ii,0),.46),G||ot(tt.set(0,Ii-.5,0),wa(Ii-.5))):Ye.first?(ot(tt.set(0,3.6,0),wa(3.6)),ve=B*.58):(ot(Xe[ut],Ht[ut].r*Fn[ut]),G&&Tr[ut]&&(ve=Ji(Xe[ut],Ht[ut].r*Tr[ut],0)));G?$e=Math.min(ve+12,B*.64):Ye.r?Ft=Rn+$*2.6:Ie=Rn-$*(Ye.first?1.2:2.2);let Mt=Ie-Ft,qt=At-$e;Me(Fe,G||Ye.first?{left:it(Ft),right:"auto",width:it(Mt),top:"auto",bottom:it(B-At)}:{left:it(Ft),right:"auto",width:it(Mt),top:it(($e+At)/2),bottom:"auto"});let zt;if(Ye.first){Me(Fe,{"--h1":"100px","--h2":"100px"});let[an,sn]=[...Fe.querySelectorAll("h1 *")].map(Vs=>Vs.offsetWidth/100);zt=Vs=>{let Gs=Mt*Vs;return Me(Fe,{"--h1":it(Gs/an),"--h2":it(Gs/sn*1.02)}),Fe.offsetHeight<=qt}}else zt=an=>{let sn=Xt(G?Y*.062:$*4.2,G?Y*.15:$*12.6,an);return Me(Fe,{"--h":it(sn),"--t":it(rn(sn*.27,G?16.5:Math.max(17,$*2),G?18.5:$*2.55))}),Fe.scrollWidth<=Mt+2&&Fe.offsetHeight<=qt};let Zt=Ye.first?.3:0,nn=1;if(!zt(1)){for(let an=0;an<9;an++){let sn=(Zt+nn)/2;zt(sn)?Zt=sn:nn=sn}zt(Zt)}}document.body.classList.remove("meas"),[q,ae]=O}let hi=()=>rn(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)),On=(O,$)=>($-ht[O].a)/(ht[O].b-ht[O].a),hn=hi(),Ni=0,Di=0,gs=0,ks=0,Ui=0,Ar=0,vs=0,tn=0,mn=0,di=0,Aa=new N(0,1,0),Er=new ln,w=new ln,F=new ln,j=new Jn,W=new N(...Ht.watch.p),Z=new N,Se={x:0,y:0,r:0},je=2;for(let O of[x.watch.root,P.root])O.traverse($=>$.layers.enable(1));u.traverse(O=>{O.renderOrder===33&&O.layers.enable(1)}),A.traverse(O=>{O.isMesh&&O!==C.snow&&!O.userData.world&&O.layers.enable(1)});function De(O){di=On("watch",O),mn=gt(.13,.4,di)*(1-gt(.8,1,di)),tn=gt(.17,.42,di)*(1-gt(.79,.97,di));let $=d.projectionMatrix.elements,Ve=Ht.watch.r,Me=d.aspect,it=G?Ve/(.415*Me*2*Math.tan(15*Un)):Ve/(.83*Math.min(1,Me/1.5)*Math.tan(15*Un)),tt=G?0:-.575,Ye=G?.4:-.05;Z.set((tt+$[8])*it/$[0],(Ye+$[9])*it/$[5],-it).applyQuaternion(d.quaternion).add(d.position),W.set(...Ht.watch.p),mn>0&&(W.lerp(Z,mn),W.y+=Math.sin(mn*Math.PI)*.1),Xe.watch.copy(W),P.root.visible=tn>0,d.layers.set(tn>.9995?1:0),(tn>0||mn>0)&&(Ae.copy(W).project(d),Se.x=Ae.x,Se.y=Ae.y);let Fe=Math.hypot(Me*(1+Math.abs(Se.x)),1+Math.abs(Se.y))+.08;if(Se.r=Fe*(.04*gt(0,.05,tn)+.96*tn*tn*(1.6-.6*tn)),C.rim.uR.value.set(Se.x,Se.y,Se.r,Lt?0:gt(0,.04,tn)*(1-gt(.9,1,tn))),C.rim.uRD.value=d.position.distanceTo(W)+.22,C.rim.uAs.value=P.u.uAs.value=Me,C.rim.uMo.value=Lt?0:gt(.3,.9,tn),P.u.uIn.value=gt(.2,1,tn),G?P.u.uTx.value.set(0,-1,-.42,.1):P.u.uTx.value.set(1,0,.55,.14),tn>0){P.root.position.copy(d.position),P.root.quaternion.copy(d.quaternion);let ut=.869/it;P.L.forEach(({g:Ft},Ie)=>{let $e=-Ft.userData.z,At=Lt?0:q*(Ie===1?.1:Ie===2?-.1:.035),Jt=Lt?0:ae*(Ie===1?-.06:Ie===2?.06:-.02);Ft.scale.setScalar(Ie===0?ut:G?.5:1),Ie===0?Ft.position.set((tt+$[8])*$e/$[0]+.52*ut+At,(Ye+$[9])*$e/$[5]+.03*ut+Jt,-$e):Ft.position.set($[8]*$e/$[0]+At,$[9]*$e/$[5]+Jt,-$e)})}mn>0&&(R.cu.uF.value=Xt(R.cu.uF.value,it-.03,mn),R.cu.uA.value=Xt(R.cu.uA.value,.17,Math.max(tn,mn*.5)))}function ke(O,$){Oe(O,$),R.cu.uF.value=jt.fd(O)+(G?le:0),R.cu.uA.value=jt.A(O)*1.35;let Ve=d.position,Me=null,it=9;for(let ve of hu){let ot=Ve.distanceTo(Xe[ve]);ot<it&&(it=ot,Me=ve)}let tt=null;for(let[ve]of Sa)O>ht[ve].a-45*Vt&&O<ht[ve].b+38*Vt&&(tt=ve);zs[tt]&&(Me=tt,it=Me==="watch"?Ve.distanceTo(Ae.set(...Ht.watch.p)):Ve.distanceTo(Xe[Me]));let Ye=T.stops.findIndex(ve=>ve.n===Me);y.uStop.value=Ye+1,y.uNear.value=gt(G?4.6:3.3,G?3.3:2.4,it),T.nearG.forEach((ve,ot)=>{ve.visible=ot===Ye&&y.uNear.value>.02}),y.uFar_.value=G||O>.12?1:0,y.uBack.value=Math.hypot(Ve.x,Ve.z)>4.2?1:0,De(O);let Fe=On("sun",O),ut=gt(.24,.5,Fe)*(1-gt(.86,1.1,Fe)),Ft=gt(ht.box.b+16*Vt,ht.sputnik.a-26*Vt,O)*(1-gt(ht.record.b+26*Vt,ht.bell.a-14*Vt,O)),Ie=Math.max(ut*.86,Ft*.94,gt(ht.sun.b+70*Vt,ht.star.a+60*Vt,O)*.42+gt(ht.star.b,ht.fin.a-60*Vt,O)*.58);y.uDk.value=Ie,R.dusk(Ie);let $e=Ie*Ie*(3-2*Ie);y.uSky.value.set(Xt(1,.06,$e),Xt(1,.088,$e),Xt(1,.215,$e)),y.uSun.value=Xt(1,.004,gt(0,.8,Ie)),y.uBg.value.copy(m).lerp(g,Math.min(1,Ie*2.2)*.8).lerp(v.copy(p).lerp(_,Ft),gt(.42,.97,Ie)),x.key.value=Ft*.92;let At=Ie>.5||tn>.55;At!==_t&&(_t=At,document.body.classList.toggle("dark",At));for(let ve of hu){let ot=x[ve],Mt=Math.atan2(Ve.x-Ht[ve].p[0],Ve.z-Ht[ve].p[2]),qt=On(ve,O),zt=ve===b?Ge:0,Zt=(1-gt(-.45,.02,qt*(ht[ve].b-ht[ve].a)/Vt/200))*-1.7*Ht[ve].side,nn=Mt+zt+Zt;ve==="red"?nn+=(gt(.36,.62,qt)*.93+rn(qt)*.07-.035)*Math.PI:ve==="watch"?nn+=.16-rn(qt)*.3:ve==="record"?(nn+=gt(.42,.72,qt)*Math.PI+.22-rn(qt)*.3,ot.disc.rotation.z=-(Lt?0:$*.1)*0-rn(qt)*.35):ve==="sputnik"?nn+=-1.35+rn(qt)*.7+Math.sin($*.3)*.12:ve==="bell"?nn+=Math.PI/2+.12-rn(qt)*.2:ve==="sun"?nn+=.1*Math.sin($*.4)*(1-gt(.1,.3,qt)):ve==="earth"&&(nn=Mt+Zt),ot.spin.rotation.y=nn;let an=ve==="red"||ve==="earth"?.8:.45;ot.root.rotation.set(ve===b?ce*an:0,0,ve===b?X*an:0),ot.cord.rotation.copy(ot.root.rotation)}if(mn>0){let ve=x.watch,ot=ve.spin.rotation.y;Er.setFromAxisAngle(Aa,ot-Ge),w.copy(d.quaternion).multiply(F.setFromEuler(j.set((Lt?0:ae*.1)+.03,(Lt?0:q*.15)+.16-di*.3,0))),ve.root.quaternion.copy(Er).slerp(w,mn).multiply(F.setFromAxisAngle(Aa,gt(0,1,mn)*6.2832*(di<.6?1:-1)+Ge)),ve.spin.rotation.y=0,ve.root.position.copy(W).sub(Ae.set(0,-Ht.watch.th,0).applyQuaternion(ve.root.quaternion)),ve.cord.rotation.set(ce*.5+Math.sin($*1.7)*.04*mn,0,X*.5+Math.sin($*2.1)*.06*mn)}else x.watch.root.position.set(Ht.watch.p[0],Ht.watch.p[1]+Ht.watch.th,Ht.watch.p[2]);{let ve=new Date,ot=ve.getSeconds()+(Lt?0:ve.getMilliseconds()/1e3),Mt=ve.getMinutes()+ot/60,qt=ve.getHours()%12+Mt/60,zt=x.watch,Zt=Lt?ot:Math.floor(ot)+gt(0,.12,ot%1)-0;zt.ss.rotation.z=-(Zt-(Lt?0:1)+0)/60*2*Math.PI,zt.mm.rotation.z=-Mt/60*2*Math.PI,zt.hh.rotation.z=-qt/12*2*Math.PI;for(let nn of["ss","mm","hh"])zt["s"+nn].rotation.z=zt[nn].rotation.z;tn>0&&P.turn((Lt?0:(Math.floor(ve.getTime()/1e3%3600)+gt(0,.22,ve.getMilliseconds()/1e3))*.1013)+di*2.6)}{let ve=x.earth,ot=rn(On("earth",O)),Mt=_a.length,qt=ot*Mt-.5,zt=rn(Math.floor(qt),0,Mt-2),Zt=gt(.12,.88,qt-zt),nn=jn=>jn.l>0?jn.l-360:jn.l-(jn.l<-100?360:0)+(jn.l<-100?0:-360),an=jn=>jn.l>-100?jn.l+0:jn.l+360,sn=_a[zt],Vs=_a[zt+1];ve.gl.rotation.y=-(Xt(an(sn),an(Vs),rn(Zt))+90)*Un+(b==="earth"?Ge:0)+(G?0:.1),ve.tilt.rotation.x=Xt(sn.b,Vs.b,rn(Zt))*Un*.62;let Gs=[10,74,189,217,217,229,257];ve.mid.value.y=On("earth",O)<0?Xt(-4,Gs[0],gt(-.12,0,On("earth",O))):Xt(Gs[zt],Gs[zt+1],rn(Zt));let Ll=rn(Math.floor(ot*Mt),0,Mt-1);Ll!==xe&&(xe=Ll,ie.forEach((jn,Pd)=>jn.classList.toggle("on",Pd===Ll)))}{let ve=x.bell;ve.sw.rotation.z=J.bell,ve.cl.rotation.z=-J.bell*1.6-J.bellV*.05,C.gong.uP.value.set(...Ht.bell.p,b==="bell"?1:0),C.gong.uP.value.y-=.1,C.gong.uS.value.x=.5}{let ve=x.sun,ot=Xe.sun,Mt=Ae.copy(Ve).sub(ot),qt=Mt.length();Mt.normalize();let zt=new N().crossVectors(new N(0,1,0),Mt).normalize(),Zt=Xt(.78,0,gt(.12,.5,Fe))+gt(.88,1.35,Fe)*.85,nn=.36;ve.moon.position.copy(ot).addScaledVector(Mt,nn).addScaledVector(zt,Zt*-.16),ve.moon.position.y+=Zt;let an=.9*Ht.sun.r;ve.moon.scale.setScalar(an*1.045*(qt-nn)/qt),ve.moon.rotation.y=Math.atan2(Mt.x,Mt.z)+Fe*.5,ve.moon.visible=it<5&&Me==="sun",ve.glow.value=Xt(1.05,1.5,ut),C.cor.uP.value.set(ot.x-Mt.x*.05,ot.y-Mt.y*.05,ot.z-Mt.z*.05,gt(.46,.56,Fe)*(1-gt(.84,.92,Fe))),C.cor.uS.value.x=an*4.6*1,ve.limb.value=C.cor.uP.value.w}{let ve=Xe.sputnik;C.sig.uP.value.set(ve.x,ve.y,ve.z,Me==="sputnik"?gt(-.25,.1,On("sputnik",O))*(1-gt(1,1.2,On("sputnik",O))):0),C.sig.uS.value.x=Ht.sputnik.r*2.1}C.halo.uP.value.set(0,Ii,0,Xt(.09,.3,gt(4,12,jt.R(O)))+.9*Ie+1.6*Math.exp(-Math.max(0,$-J.star)*1.3)*(J.star>0?1:0)),C.halo.uS.value.x=Xt(.95,1.7,gt(4,20,jt.R(O)));{let ve=x.box,ot=On("box",O),Mt=gt(-.05,.26,ot);ve.lid.position.set(-.34*Mt,.79+1.18*Mt-.42*Mt*Mt,-.7*Mt),ve.lid.rotation.set(-1.05*Mt,.3*Mt,.32*Mt),ve.glow.value=Mt*2.2,ve.open.value=gt(.05,.55,Mt),ve.tags.forEach((qt,zt)=>{let Zt=gt(.08+zt*.09,.36+zt*.1,ot),nn=[[-.71,1.16],[0,1.02],[.71,1.17],[-.37,1.6],[.37,1.61]][zt];qt.visible=Zt>.001,qt.position.set(Xt(0,nn[0]*(G?.8:1),Zt),Xt(.4,nn[1],Zt)+.22*Math.sin(Zt*Math.PI)+(Lt?0:.022*Math.sin($*.9+zt*1.7))*Zt,Xt(0,.72-(zt>2?.3:0),Zt)),qt.rotation.set(-.06,(1-Zt)*4.2+-nn[0]*.1+(Lt?0:.1*Math.sin($*.6+zt*2.1))-.02,(Lt?0:.05*Math.sin($*.8+zt))+(1-Zt)),qt.scale.setScalar(.25+(G?.33:.42)*Zt)})}{let ve=zs[tt]&&x[tt];R.obj.o=ve?tt==="earth"?ve.gl:tt==="record"?ve.disc:tt==="bell"?ve.sw:ve.spin:null,R.obj.r=ve?Ht[tt].r*(tt==="sputnik"?2.9:1.72):0}for(let ve of I){let ot=Math.min(ve.first?1:gt(ve.a-24*Vt,ve.a+6*Vt,O),ve.last?1:1-gt(ve.b-8*Vt,ve.b+20*Vt,O));ve.el.style.opacity=ot,ve.el.style.visibility=ot>.01?"visible":"hidden",ve.el.style.setProperty("--y",((1-ot)*(O<(ve.a+ve.b)/2?34:-34)).toFixed(1)+"px")}{let ve=O>ht.hero.b+22*Vt,ot=0;for(let Mt of I)(Mt.r&&O>Mt.a-40*Vt&&O<Mt.b+40*Vt||O>ht.watch.a-40*Vt&&O<ht.watch.b+40*Vt)&&(ot=1);O>ht.fin.a-70*Vt?ot=3:ve||(ot=2),ot!==Qe&&(Qe=ot,en(ot))}let Jt=0;Sa.forEach(([ve],ot)=>{O>ht[ve].a-60*Vt&&(Jt=ot)}),Jt!==ct&&(ze.forEach((ve,ot)=>{ve.classList.toggle("on",ot===Jt),ve.classList.toggle("lit",ot<=Jt)}),ct=Jt);let Rn=zs[tt]||tt==="star"?tt:null;if(Rn!==b&&(b=Rn,Ge=st=0,J.shake=0,ue.style.display=b?"block":"none",ue.dataset.k=b||""),b){let ve=b==="star"?D:Xe[b],ot=b==="star"?.42:Ht[b].r*1.25;Ae.copy(ve).project(d),ue.style.transform=`translate(${((Ae.x+1)/2*Y).toFixed(0)}px,${((1-Ae.y)/2*B).toFixed(0)}px) translate(-50%,-50%)`;let Mt=Math.min(B*.9,ot/Ve.distanceTo(ve)/Math.tan(15*Un)*B);ue.style.width=ue.style.height=Mt.toFixed(0)+"px"}}let Ze=new N,rt={v:2.4},xt=-1,et=0,yt=O=>2.95*Math.pow(Math.max(0,1-(O-.4)/8.3),.85)+.42;function Yt(O,$,Ve){let Me=C.comet,it=2.5,tt=3.2,Ye=Ve>ht.fin.a-85*Vt;if(Ye&&xt<0){xt=O,et=O+6.6,C.uT0.value=O+4.55;for(let Ie=0;Ie<6;Ie++){let $e=Ie/6*6.28,At=oe.o.clone().addScaledVector(oe.u,oe.hh*(.52+.16*Math.sin($e*2))).addScaledVector(oe.r,oe.hw*.62*Math.cos($e));C.burst(At,O+4.45+Ie*.23,C.PAL[Ie],{R:oe.b*.34,life:2.5,sz:oe.b*.0055,type:Ie%3===2?3:1})}C.burst(new N(0,13.2,0),O+4.4,[1.9,1.25,.45],{R:oe.b*.6,life:2.8,sz:oe.b*.0062,type:0})}if(!Ye&&xt>=0&&Ve<ht.fin.a-110*Vt){xt=-1,C.uT0.value=-99;for(let Ie of[0,1,2,3,4,5,6,7,8,9,10,11,12,13])C.burst(D,-99,[0,0,0]);Me.on=1}if(xt>=0){let Ie=O-xt;if(it=3,Ie<3.5){let $e=gt(-.15,1.05,Ie/3.5),At=.5+8.1*$e,Jt=-2+$e*5*6.2832,Rn=yt(At)+.25;Ze.set(Math.sin(Jt)*Rn,At,Math.cos(Jt)*Rn),Me.p.lerp(Ze,Ie<.25?1-Math.exp(-$*20):1),Ie<.06?Me.on=0:Me.on=1}else if(Ie<4.4){let $e=(Ie-3.5)/.9;Ze.set(Math.sin($e*5)*.5*(1-$e),8.7+4.5*(1-Math.pow(1-$e,1.7)),Math.cos($e*5)*.5*(1-$e)),Me.p.lerp(Ze,1-Math.exp(-$*30))}else if(Ie<9)Me.on=Math.max(0,Me.on-$*5);else{Me.on=Math.min(1,Me.on+$);let $e=O*.9,At=3.2+2.6*Math.sin(O*.33);Ze.set(Math.sin($e)*(yt(At)+.6),At,Math.cos($e)*(yt(At)+.6)),Me.p.lerp(Ze,1-Math.exp(-$*3))}if(O>et&&!Lt){et=O+(Ie<16?.62:1.25)*(.6+Math.random()*.8);let $e=Math.random()*8|0,At=Math.random()<.5?-1:1,Jt=oe.o.clone().addScaledVector(oe.r,At*oe.hw*($e%3?.74+.22*Math.random():.1+.6*Math.random())).addScaledVector(oe.u,oe.hh*($e%3?.1+.75*Math.random():.76+.16*Math.random()));C.burst(Jt,O+1.05,C.PAL[$e],{R:oe.b*(.2+.18*Math.random()),life:2+Math.random()*.8,sz:oe.b*.0048,type:[1,1,3,2][Math.random()*4|0]}),Nt.push(O+1.07)}rt.v+=(it-rt.v)*(1-Math.exp(-$*3)),Me.u.uW.value=rt.v;return}if(Me.on=Math.min(1,Me.on+$*2),b==="watch"&&mn>.02){let Ie=tn>.001&&tn<.97,$e=Ie?O*5.2:O*.9,At=d.position.distanceTo(W)+.16,Jt=d.projectionMatrix.elements,Rn=Ie?Math.min(Se.r,1.5):1.12+.1*Math.sin(O*.7);Ze.set((Se.x+Math.cos($e)*Rn/d.aspect+Jt[8])*At/Jt[0],(Se.y+Math.sin($e)*Rn+Jt[9])*At/Jt[5],-At+(Ie?0:.3*Math.sin($e+1))).applyQuaternion(d.quaternion).add(d.position),it=Ie?.34:.16,tt=Ie?11:5}else if(b&&b!=="star"){let Ie=Xe[b],$e=Ht[b].r*(b==="sputnik"?2.4:2),At=O*1.35;Ze.set(Ie.x+Math.sin(At)*$e,Ie.y+Math.sin(O*.83)*Ht[b].r*1.1,Ie.z+Math.cos(At)*$e),it=.22,tt=4.5,Ze.addScaledVector(Ae.setFromMatrixColumn(d.matrixWorld,0),Math.sign(jt.sh(Ve))*Ht[b].r*.9)}else if(b==="star"){let Ie=O*1.5;Ze.set(Math.sin(Ie)*.8,Ii-.05+.4*Math.sin(O*.9),Math.cos(Ie)*.85),it=.55}else if(x.box&&Ve>ht.box.a-45*Vt&&Ve<ht.box.b+38*Vt){let Ie=O*1.1;Ze.set(ui.x+Math.sin(Ie)*1.05,ui.y+1+.55*Math.sin(O*.8),ui.z+Math.cos(Ie)*1.05),it=.8}else{let Ie=O*.85,$e=3.4+2.7*Math.sin(O*.31);Ze.set(Math.sin(Ie)*(yt($e)+.7),$e,Math.cos(Ie)*(yt($e)+.7)),it=rn(jt.R(Ve)/7,.6,2.4)}let Fe=rn(1-(O-K-1.6)/1.2)*(K>0?1:0);if(Fe>0&&!G){let Ie=b?d.position.distanceTo(b==="star"?D:Xe[b])-(b==="star"?0:Ht[b].r*1.4):jt.R(Ve)>9?jt.R(Ve)-2.6:jt.fd(Ve),$e=me(bt,lt,Ie);$e.x+=Math.sin(O*2.3)*Ie*.018,$e.y+=Math.cos(O*1.9)*Ie*.018,Ze.lerp($e,(b?.72:.92)*Fe),tt=Xt(tt,6.5,Fe)}let ut=tt*tt;Me.v.addScaledVector(Ae.copy(Ze).sub(Me.p),ut*$).multiplyScalar(Math.exp(-$*tt*1.55));let Ft=Math.max(3,jt.R(Ve)*1.2)*3;Me.v.length()>Ft&&Me.v.setLength(Ft),Me.p.addScaledVector(Me.v,$),rt.v+=(it-rt.v)*(1-Math.exp(-$*3)),Me.u.uW.value=rt.v}let Nt=[],Dt=0;i.addEventListener("webglcontextlost",O=>{O.preventDefault(),Dt=1,ba("\u0412\u0438\u0434\u0435\u043E\u043A\u0430\u0440\u0442\u0430 \u043E\u0442\u043A\u043B\u044E\u0447\u0438\u043B\u0430\u0441\u044C, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u043C \u0441\u043D\u0438\u043C\u043A\u0438")});function dn(O){if(Dt)return;if(requestAnimationFrame(dn),document.hidden){Di=O;return}let $=Math.min(.05,(O-Di)/1e3||.016),Ve=O-Di;Di=O;let Me=O/1e3%3600;re=Me,gs||(gs=Me);let it=hi(),tt=hn;hn+=(it-hn)*(1-Math.exp(-$/(Lt?.02:.16))),Math.abs(it-hn)<1e-6&&(hn=it),Ni=(hn-tt)/$*(ms/950),q+=(he-q)*(1-Math.exp(-$/.45)),ae+=(Le-ae)*(1-Math.exp(-$/.45)),Lt||(pe+=(-26*X-1.5*pe-Ni*5.5+(We?st*2.5:0))*$,X+=pe*$,we+=(-22*ce-1.3*we+Ni*3.2)*$,ce+=we*$,X=rn(X,-.3,.3),ce=rn(ce,-.3,.3),J.bellV+=(-30*J.bell-.9*J.bellV)*$,J.bell+=J.bellV*$),We||(Ge+=st,st*=Math.exp(-$*3.2),Ge*=Math.exp(-$*.55)),J.shake*=Math.exp(-$*.7),J.lit+=(J.litT-J.lit)*(1-Math.exp(-$*6)),C.gong.uS.value.y+=$,We&&Math.abs(st)>.05&&(J.shake=Math.min(1,J.shake+$*2)),C.uFl.value+=Math.abs(Ni)*$*14,y.uTime.value=Lt?3:Me,y.uLit.value=Lt?1:gt(.5,4.2,Me-gs);let Ye=Lt?0:.22;if(y.uGar.value.set(1+Ye*Math.sin(Me*.9),1+Ye*Math.sin(Me*1.17+2),1+Ye*Math.sin(Me*.73+4)),xt>=0){let Fe=Me-xt;Fe>4.4&&Fe<6&&Math.random()<$*6&&_e(.6)}for(;Nt.length&&Nt[0]<Me;)Nt.shift(),_e(.45),de.c.set(...C.PAL[Math.random()*8|0]);if(de.v*=Math.exp(-$*3.4),y.uFlash.value.copy(de.c).multiplyScalar(de.v*.11*y.uDk.value),ke(hn,Me),Lt?(C.comet.on=0,C.uT0.value=hn>ht.fin.a-60*Vt?-20:-99):Yt(Me,$,hn),C.comet.push(Me),E.tick(Me),Ke(Me),vs+=Ve,++Ar===45||vs>1600){let Fe=vs/Ar;vs=Ar=0,Me-gs>3&&(Fe>18.6&&se>.58?(se*=Fe>30?.82:.92,ks=Me):Fe<17.2&&se<1&&Me-ks>9&&(se=Math.min(1,se*1.04),ks=Me-5),se<.62&&Fe>25?++nt>2&&(!ee&&k("ny-lite")!=="0"?Re(!0,!0):ee&&Fe>110&&(Dt=1,ba("\u041A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u0443 \u0442\u044F\u0436\u0435\u043B\u043E \u0441\u0447\u0438\u0442\u0430\u0442\u044C 3D, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u043C \u0441\u043D\u0438\u043C\u043A\u0438"))):nt=0)}}function Ke(O){Ui+=(gt(.01,.1,Math.abs(Ni))-Ui)*.12,R.scale(se*(1-.16*Ui));let $=R.iw,Ve=R.ih;y.uIris.value.set((Se.x+1)/2*$,(Se.y+1)/2*Ve,Se.r*Ve/2,tn>0?1:0),e.info.reset();let Me=R.jitter(d);e.setRenderTarget(R.main),e.render(u,d),Me(),e.setRenderTarget(R.over),e.setClearColor(0,0),e.clear(),e.render(A,d),R.draw(O,rn(Math.abs(Ni)*1.5+(mn>0&&mn<1?.4:0)))}addEventListener("resize",ne),ne();{let O=[];for(let $ of[u,A])$.traverse(Ve=>{O.push([Ve,Ve.visible,Ve.frustumCulled]),Ve.visible=!0,Ve.frustumCulled=!1});ke(.5,0);for(let $ of[u,A])$.traverse(Ve=>{Ve.visible=!0});C.comet.push(0),Ke(0),e.getContext().readPixels(0,0,1,1,6408,5121,new Uint8Array(4));for(let[$,Ve,Me]of O)$.visible=Ve,$.frustumCulled=Me}ke(hn,0),Yt(0,.016,hn),C.comet.push(0),Ke(0),document.body.classList.add("ready"),requestAnimationFrame(dn)}function ba(i){if(document.body.classList.contains("still"))return;let e=document.body,t=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight);e.classList.remove("dark"),e.classList.add("ready","still"),e.style.height="";let n={};for(let r of wr(".cap")){let a=r.dataset.s,l=n[a]=(n[a]||0)+1;r.removeAttribute("style"),r.style.setProperty("--pic",`url(foto/${a}${l>1?l:""}.webp)`)}let s=Pi("#note");s.textContent=i||"\u0412 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0430 3D-\u0433\u0440\u0430\u0444\u0438\u043A\u0430, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u043C \u0441\u043D\u0438\u043C\u043A\u0438",s.classList.add("on"),setTimeout(()=>s.classList.remove("on"),7e3),Pi("#timer").className="small",scrollTo(0,t*(document.documentElement.scrollHeight-innerHeight))}/[?#]foto/.test(location.href)?ba("\u0420\u0435\u0436\u0438\u043C \u0441\u043D\u0438\u043C\u043A\u043E\u0432"):Xv().catch(i=>{console.warn(i),ba()});})();
