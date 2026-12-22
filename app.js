(()=>{var ju=0,Ec=1,eh=2;var va=1,th=2,Rr=3,vs=0,En=1,Nt=2,Di=0,Cr=1,Rc=2,Cc=3,Pc=4,_i=5;var Xs=100,nh=101,ih=102,sh=103,rh=104,ah=200,ti=201,oh=202,lh=203,Ic=204,xs=205,ch=206,uh=207,hh=208,dh=209,fh=210,ph=211,mh=212,gh=213,vh=214,mo=0,mr=1,go=2,gr=3,vo=4,xo=5,_o=6,yo=7,Lc=0,xh=1,_h=2,Ui=0,Nc=1,Dc=2,Uc=3,Fc=4,Oc=5,Bc=6,zc=7;var kc=300,ts=301,_s=302,xa=303,_a=304,oi=1e3,Ei=1001,Mo=1002,en=1003,Zo=1004;var Vc=1005;var Wt=1006,yh=1007;var Pn=1008;var On=1009,Gc=1010,Hc=1011,Pr=1012,Ko=1013,Bn=1014,Wn=1015,In=1016,Jo=1017,Qo=1018,qs=1020,Wc=35902,Xc=35899,qc=1021,Yc=1022,gn=1023,Ci=1026,Fi=1027,$c=1028,jo=1029,ys=1030,el=1031;var tl=1033,ya=33776,Ma=33777,Sa=33778,ba=33779,nl=35840,il=35841,sl=35842,rl=35843,al=36196,ol=37492,ll=37496,cl=37488,ul=37489,wa=37490,hl=37491,dl=37808,fl=37809,pl=37810,ml=37811,gl=37812,vl=37813,xl=37814,_l=37815,yl=37816,Ml=37817,Sl=37818,bl=37819,wl=37820,Tl=37821,Al=36492,El=36494,Rl=36495,Cl=36283,Pl=36284,Ta=36285,Il=36286;var Zr=2300,So=2301,fo=2302,xc=2303,_c=2400,yc=2401,Mc=2402;var Mh=3200;var Zc=0,Sh=1,ns="",Jn="srgb",Us="srgb-linear",Kr="linear",Ft="srgb";var po=7680;var bh=519,wh=512,Th=513,Ah=514,Aa=515,Eh=516,Rh=517,Kc=518,Jc=519,Ch=35044;var Ms="300 es",ai=2e3,Jr=2001;function Hd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Wd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Wd.Float16Array=Float16Array);function Xd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ph(){let i=Qr("canvas");return i.style.display="block",i}var bu={},vr=null;function Qc(...i){let e="THREE."+i.shift();vr?vr("log",e,...i):console.log(e,...i)}function Ih(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ut(...i){i=Ih(i);let e="THREE."+i.shift();if(vr)vr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ct(...i){i=Ih(i);let e="THREE."+i.shift();if(vr)vr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ri(...i){let e=i.join(" ");e in bu||(bu[e]=!0,ut(...i))}function Lh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Nh={[mo]:mo,[go]:_o,[vo]:vo,[gr]:xo,[mr]:mr,[_o]:go,[yo]:yo,[xo]:gr},Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ql=Math.PI/180,bo=180/Math.PI;function Ir(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function wt(i,e,t){return Math.max(e,Math.min(t,i))}function qd(i,e){return(i%e+e)%e}function Yl(i,e,t){return(1-t)*i+t*e}function Ll(i){return Math.pow(2,Math.floor(Math.log2(i)))}function jc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=jc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function $d(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=jc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ru=class ru{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ru.prototype.isVector2=!0;var xe=ru,pn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let o=n[s+0],c=n[s+1],d=n[s+2],u=n[s+3],f=r[a+0],p=r[a+1],x=r[a+2],y=r[a+3];if(u!==y||o!==f||c!==p||d!==x){let g=o*f+c*p+d*x+u*y;g<0&&(f=-f,p=-p,x=-x,y=-y,g=-g);let v=1-l;if(g<.9995){let S=Math.acos(g),R=Math.sin(S);v=Math.sin(v*S)/R,l=Math.sin(l*S)/R,o=o*v+f*l,c=c*v+p*l,d=d*v+x*l,u=u*v+y*l}else{o=o*v+f*l,c=c*v+p*l,d=d*v+x*l,u=u*v+y*l;let S=1/Math.sqrt(o*o+c*c+d*d+u*u);o*=S,c*=S,d*=S,u*=S}}e[t]=o,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],d=n[s+3],u=r[a],f=r[a+1],p=r[a+2],x=r[a+3];return e[t]=l*x+d*u+o*p-c*f,e[t+1]=o*x+d*f+c*u-l*p,e[t+2]=c*x+d*p+l*f-o*u,e[t+3]=d*x-l*u-o*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(n/2),d=l(s/2),u=l(r/2),f=o(n/2),p=o(s/2),x=o(r/2);switch(a){case"XYZ":this._x=f*d*u+c*p*x,this._y=c*p*u-f*d*x,this._z=c*d*x+f*p*u,this._w=c*d*u-f*p*x;break;case"YXZ":this._x=f*d*u+c*p*x,this._y=c*p*u-f*d*x,this._z=c*d*x-f*p*u,this._w=c*d*u+f*p*x;break;case"ZXY":this._x=f*d*u-c*p*x,this._y=c*p*u+f*d*x,this._z=c*d*x+f*p*u,this._w=c*d*u-f*p*x;break;case"ZYX":this._x=f*d*u-c*p*x,this._y=c*p*u+f*d*x,this._z=c*d*x-f*p*u,this._w=c*d*u+f*p*x;break;case"YZX":this._x=f*d*u+c*p*x,this._y=c*p*u+f*d*x,this._z=c*d*x-f*p*u,this._w=c*d*u-f*p*x;break;case"XZY":this._x=f*d*u-c*p*x,this._y=c*p*u-f*d*x,this._z=c*d*x+f*p*u,this._w=c*d*u+f*p*x;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],o=t[9],c=t[2],d=t[6],u=t[10],f=n+l+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(d-o)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>l&&n>u){let p=2*Math.sqrt(1+n-l-u);this._w=(d-o)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(l>u){let p=2*Math.sqrt(1+l-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(o+d)/p}else{let p=2*Math.sqrt(1+u-n-l);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(o+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,o=t._y,c=t._z,d=t._w;return this._x=n*d+a*l+s*c-r*o,this._y=s*d+a*o+r*l-n*c,this._z=r*d+a*c+n*o-s*l,this._w=a*d-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),d=Math.sin(c);o=Math.sin(o*c)/d,t=Math.sin(t*c)/d,this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},au=class au{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*s-l*n),d=2*(l*t-r*s),u=2*(r*n-a*t);return this.x=t+o*c+a*u-l*d,this.y=n+o*d+l*c-r*u,this.z=s+o*u+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $l.copy(this).projectOnVector(e),this.sub($l)}reflect(e){return this.sub($l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};au.prototype.isVector3=!0;var N=au,$l=new N,wu=new pn,ou=class ou{constructor(e,t,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c)}set(e,t,n,s,r,a,l,o,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=l,d[3]=t,d[4]=r,d[5]=o,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],d=n[4],u=n[7],f=n[2],p=n[5],x=n[8],y=s[0],g=s[3],v=s[6],S=s[1],R=s[4],_=s[7],E=s[2],w=s[5],m=s[8];return r[0]=a*y+l*S+o*E,r[3]=a*g+l*R+o*w,r[6]=a*v+l*_+o*m,r[1]=c*y+d*S+u*E,r[4]=c*g+d*R+u*w,r[7]=c*v+d*_+u*m,r[2]=f*y+p*S+x*E,r[5]=f*g+p*R+x*w,r[8]=f*v+p*_+x*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],d=e[8];return t*a*d-t*l*c-n*r*d+n*l*o+s*r*c-s*a*o}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],d=e[8],u=d*a-l*c,f=l*o-d*r,p=c*r-a*o,x=t*u+n*f+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=u*y,e[1]=(s*c-d*n)*y,e[2]=(l*n-s*a)*y,e[3]=f*y,e[4]=(d*t-s*o)*y,e[5]=(s*r-l*t)*y,e[6]=p*y,e[7]=(n*o-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+e,-s*c,s*o,-s*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return Ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zl.makeScale(e,t)),this}rotate(e){return Ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zl.makeRotation(-e)),this}translate(e,t){return Ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ou.prototype.isMatrix3=!0;var pt=ou,Zl=new pt,Tu=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Au=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zd(){let i={enabled:!0,workingColorSpace:Us,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ft&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ft&&(s.r=pr(s.r),s.g=pr(s.g),s.b=pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?Kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Us]:{primaries:e,whitePoint:n,transfer:Kr,toXYZ:Tu,fromXYZ:Au,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jn},outputColorSpaceConfig:{drawingBufferColorSpace:Jn}},[Jn]:{primaries:e,whitePoint:n,transfer:Ft,toXYZ:Tu,fromXYZ:Au,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jn}}}),i}var Ct=Zd();function Qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var tr,wo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{tr===void 0&&(tr=Qr("canvas")),tr.width=e.width,tr.height=e.height;let s=tr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=tr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Qi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qi(t[n]/255)*255):t[n]=Qi(t[n]);return{data:t,width:e.width,height:e.height}}else return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kd=0,xr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Ir(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Kl(s[a].image)):r.push(Kl(s[a]))}else r=Kl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Kl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ut("Texture: Unable to serialize Texture."),{})}var Jd=0,Jl=new N,An=class i extends Pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ei,s=Ei,r=Wt,a=Pn,l=gn,o=On,c=i.DEFAULT_ANISOTROPY,d=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Ir(),this.name="",this.source=new xr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jl).x}get height(){return this.source.getSize(Jl).y}get depth(){return this.source.getSize(Jl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ut(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ut(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oi:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case Mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case oi:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case Mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=kc;An.DEFAULT_ANISOTROPY=1;var lu=class lu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=wt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,o=e.elements,c=o[0],d=o[4],u=o[8],f=o[1],p=o[5],x=o[9],y=o[2],g=o[6],v=o[10];if(Math.abs(d-f)<.01&&Math.abs(u-y)<.01&&Math.abs(x-g)<.01){if(Math.abs(d+f)<.1&&Math.abs(u+y)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(c+1)/2,_=(p+1)/2,E=(v+1)/2,w=(d+f)/4,m=(u+y)/4,b=(x+g)/4;return R>_&&R>E?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=w/n,r=m/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=m/r,s=b/r),this.set(n,s,r,t),this}let S=Math.sqrt((g-x)*(g-x)+(u-y)*(u-y)+(f-d)*(f-d));return Math.abs(S)<.001&&(S=1),this.x=(g-x)/S,this.y=(u-y)/S,this.z=(f-d)/S,this.w=Math.acos((c+p+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this.w=wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this.w=wt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lu.prototype.isVector4=!0;var dt=lu,To=class extends Pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new xr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends To{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fs=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _r=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var $o=class $o{constructor(e,t,n,s,r,a,l,o,c,d,u,f,p,x,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c,d,u,f,p,x,y,g)}set(e,t,n,s,r,a,l,o,c,d,u,f,p,x,y,g){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=s,v[1]=r,v[5]=a,v[9]=l,v[13]=o,v[2]=c,v[6]=d,v[10]=u,v[14]=f,v[3]=p,v[7]=x,v[11]=y,v[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $o().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/nr.setFromMatrixColumn(e,0).length(),r=1/nr.setFromMatrixColumn(e,1).length(),a=1/nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*d,p=a*u,x=l*d,y=l*u;t[0]=o*d,t[4]=-o*u,t[8]=c,t[1]=p+x*c,t[5]=f-y*c,t[9]=-l*o,t[2]=y-f*c,t[6]=x+p*c,t[10]=a*o}else if(e.order==="YXZ"){let f=o*d,p=o*u,x=c*d,y=c*u;t[0]=f+y*l,t[4]=x*l-p,t[8]=a*c,t[1]=a*u,t[5]=a*d,t[9]=-l,t[2]=p*l-x,t[6]=y+f*l,t[10]=a*o}else if(e.order==="ZXY"){let f=o*d,p=o*u,x=c*d,y=c*u;t[0]=f-y*l,t[4]=-a*u,t[8]=x+p*l,t[1]=p+x*l,t[5]=a*d,t[9]=y-f*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let f=a*d,p=a*u,x=l*d,y=l*u;t[0]=o*d,t[4]=x*c-p,t[8]=f*c+y,t[1]=o*u,t[5]=y*c+f,t[9]=p*c-x,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let f=a*o,p=a*c,x=l*o,y=l*c;t[0]=o*d,t[4]=y-f*u,t[8]=x*u+p,t[1]=u,t[5]=a*d,t[9]=-l*d,t[2]=-c*d,t[6]=p*u+x,t[10]=f-y*u}else if(e.order==="XZY"){let f=a*o,p=a*c,x=l*o,y=l*c;t[0]=o*d,t[4]=-u,t[8]=c*d,t[1]=f*u+y,t[5]=a*d,t[9]=p*u-x,t[2]=x*u-p,t[6]=l*d,t[10]=y*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qd,e,jd)}lookAt(e,t,n){let s=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),ls.crossVectors(n,Zn),ls.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),ls.crossVectors(n,Zn)),ls.normalize(),za.crossVectors(Zn,ls),s[0]=ls.x,s[4]=za.x,s[8]=Zn.x,s[1]=ls.y,s[5]=za.y,s[9]=Zn.y,s[2]=ls.z,s[6]=za.z,s[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],d=n[1],u=n[5],f=n[9],p=n[13],x=n[2],y=n[6],g=n[10],v=n[14],S=n[3],R=n[7],_=n[11],E=n[15],w=s[0],m=s[4],b=s[8],P=s[12],C=s[1],L=s[5],z=s[9],U=s[13],k=s[2],H=s[6],W=s[10],B=s[14],Q=s[3],G=s[7],j=s[11],ce=s[15];return r[0]=a*w+l*C+o*k+c*Q,r[4]=a*m+l*L+o*H+c*G,r[8]=a*b+l*z+o*W+c*j,r[12]=a*P+l*U+o*B+c*ce,r[1]=d*w+u*C+f*k+p*Q,r[5]=d*m+u*L+f*H+p*G,r[9]=d*b+u*z+f*W+p*j,r[13]=d*P+u*U+f*B+p*ce,r[2]=x*w+y*C+g*k+v*Q,r[6]=x*m+y*L+g*H+v*G,r[10]=x*b+y*z+g*W+v*j,r[14]=x*P+y*U+g*B+v*ce,r[3]=S*w+R*C+_*k+E*Q,r[7]=S*m+R*L+_*H+E*G,r[11]=S*b+R*z+_*W+E*j,r[15]=S*P+R*U+_*B+E*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],d=e[2],u=e[6],f=e[10],p=e[14],x=e[3],y=e[7],g=e[11],v=e[15],S=o*p-c*f,R=l*p-c*u,_=l*f-o*u,E=a*p-c*d,w=a*f-o*d,m=a*u-l*d;return t*(y*S-g*R+v*_)-n*(x*S-g*E+v*w)+s*(x*R-y*E+v*m)-r*(x*_-y*w+g*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],o=e[2],c=e[6],d=e[10];return t*(a*d-l*c)-n*(r*d-l*o)+s*(r*c-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],d=e[8],u=e[9],f=e[10],p=e[11],x=e[12],y=e[13],g=e[14],v=e[15],S=t*l-n*a,R=t*o-s*a,_=t*c-r*a,E=n*o-s*l,w=n*c-r*l,m=s*c-r*o,b=d*y-u*x,P=d*g-f*x,C=d*v-p*x,L=u*g-f*y,z=u*v-p*y,U=f*v-p*g,k=S*U-R*z+_*L+E*C-w*P+m*b;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/k;return e[0]=(l*U-o*z+c*L)*H,e[1]=(s*z-n*U-r*L)*H,e[2]=(y*m-g*w+v*E)*H,e[3]=(f*w-u*m-p*E)*H,e[4]=(o*C-a*U-c*P)*H,e[5]=(t*U-s*C+r*P)*H,e[6]=(g*_-x*m-v*R)*H,e[7]=(d*m-f*_+p*R)*H,e[8]=(a*z-l*C+c*b)*H,e[9]=(n*C-t*z-r*b)*H,e[10]=(x*w-y*_+v*S)*H,e[11]=(u*_-d*w-p*S)*H,e[12]=(l*P-a*L-o*b)*H,e[13]=(t*L-n*P+s*b)*H,e[14]=(y*R-x*E-g*S)*H,e[15]=(d*E-u*R+f*S)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,o=e.z,c=r*a,d=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,d*l+n,d*o-s*a,0,c*o-s*l,d*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,c=r+r,d=a+a,u=l+l,f=r*c,p=r*d,x=r*u,y=a*d,g=a*u,v=l*u,S=o*c,R=o*d,_=o*u,E=n.x,w=n.y,m=n.z;return s[0]=(1-(y+v))*E,s[1]=(p+_)*E,s[2]=(x-R)*E,s[3]=0,s[4]=(p-_)*w,s[5]=(1-(f+v))*w,s[6]=(g+S)*w,s[7]=0,s[8]=(x+R)*m,s[9]=(g-S)*m,s[10]=(1-(f+y))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=nr.set(s[0],s[1],s[2]).length(),l=nr.set(s[4],s[5],s[6]).length(),o=nr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fi.copy(this);let c=1/a,d=1/l,u=1/o;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=d,fi.elements[5]*=d,fi.elements[6]*=d,fi.elements[8]*=u,fi.elements[9]*=u,fi.elements[10]*=u,t.setFromRotationMatrix(fi),n.x=a,n.y=l,n.z=o,this}makePerspective(e,t,n,s,r,a,l=ai,o=!1){let c=this.elements,d=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),x,y;if(o)x=r/(a-r),y=a*r/(a-r);else if(l===ai)x=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(l===Jr)x=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=d,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=ai,o=!1){let c=this.elements,d=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),x,y;if(o)x=1/(a-r),y=a/(a-r);else if(l===ai)x=-2/(a-r),y=-(a+r)/(a-r);else if(l===Jr)x=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=d,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};$o.prototype.isMatrix4=!0;var Et=$o,nr=new N,fi=new Et,Qd=new N(0,0,0),jd=new N(1,1,1),ls=new N,za=new N,Zn=new N,Eu=new Et,Ru=new pn,li=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],d=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(wt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Eu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Eu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ru.setFromEuler(this),this.setFromQuaternion(Ru,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ef=0,Cu=new N,ir=new pn,qi=new Et,ka=new N,Gr=new N,tf=new N,nf=new pn,Pu=new N(1,0,0),Iu=new N(0,1,0),Lu=new N(0,0,1),Nu={type:"added"},sf={type:"removed"},sr={type:"childadded",child:null},Ql={type:"childremoved",child:null},jl=!0,ec=!0,Ii=class i extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new li,n=new pn,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new pt}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=jl,this.matrixWorldAutoUpdate=ec,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.multiply(ir),this}rotateOnWorldAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.premultiply(ir),this}rotateX(e){return this.rotateOnAxis(Pu,e)}rotateY(e){return this.rotateOnAxis(Iu,e)}rotateZ(e){return this.rotateOnAxis(Lu,e)}translateOnAxis(e,t){return Cu.copy(e).applyQuaternion(this.quaternion),this.position.add(Cu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pu,e)}translateY(e){return this.translateOnAxis(Iu,e)}translateZ(e){return this.translateOnAxis(Lu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ka.copy(e):ka.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Gr,ka,this.up):qi.lookAt(ka,Gr,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),ir.setFromRotationMatrix(qi),this.quaternion.premultiply(ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nu),sr.child=e,this.dispatchEvent(sr),sr.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sf),Ql.child=e,this.dispatchEvent(Ql),Ql.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nu),sr.child=e,this.dispatchEvent(sr),sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,tf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,nf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,d=o.length;c<d;c++){let u=o[c];r(e.shapes,u)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),d=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),x=a(e.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(l){let o=[];for(let c in l){let d=l[c];delete d.metadata,o.push(d)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ec}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ec=e}};Ii.DEFAULT_UP=new N(0,1,0);var Dt=class extends Ii{constructor(){super(),this.isGroup=!0,this.type="Group"}},rf={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),v=this._getHandJoint(c,y);g!==null&&(v.matrix.fromArray(g.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=g.radius),v.visible=g!==null}let d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=d.position.distanceTo(u.position),p=.02,x=.005;c.inputState.pinching&&f>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(rf)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},Cs={h:0,s:0,l:0};function tc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var St=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ct.workingColorSpace){if(e=qd(e,1),t=wt(t,0,1),n=wt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=tc(a,r,e+1/3),this.g=tc(a,r,e),this.b=tc(a,r,e-1/3)}return Ct.colorSpaceToWorking(this,s),this}setStyle(e,t=Jn){function n(r){r!==void 0&&parseFloat(r)<1&&ut("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ut("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ut("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jn){let n=Dh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ut("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jn){return Ct.workingToColorSpace(Cn.copy(this),e),Math.round(wt(Cn.r*255,0,255))*65536+Math.round(wt(Cn.g*255,0,255))*256+Math.round(wt(Cn.b*255,0,255))}getHexString(e=Jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace(Cn.copy(this),t);let n=Cn.r,s=Cn.g,r=Cn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,d=(l+a)/2;if(l===a)o=0,c=0;else{let u=a-l;switch(c=d<=.5?u/(a+l):u/(2-a-l),a){case n:o=(s-r)/u+(s<r?6:0);break;case s:o=(r-n)/u+2;break;case r:o=(n-s)/u+4;break}o/=6}return e.h=o,e.s=c,e.l=d,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=Jn){Ct.workingToColorSpace(Cn.copy(this),e);let t=Cn.r,n=Cn.g,s=Cn.b;return e!==Jn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(Cs),pi.s===0&&(pi.h=Cs.h),Cs.s===0&&(Cs.h=pi.h);let n=Yl(pi.h,Cs.h,t),s=Yl(pi.s,Cs.s,t),r=Yl(pi.l,Cs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new St;St.NAMES=Dh;var ds=class extends Ii{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=new N,Yi=new N,nc=new N,$i=new N,rr=new N,ar=new N,Du=new N,ic=new N,sc=new N,rc=new N,ac=new dt,oc=new dt,lc=new dt,ea=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mi.subVectors(e,t),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){mi.subVectors(s,t),Yi.subVectors(n,t),nc.subVectors(e,t);let a=mi.dot(mi),l=mi.dot(Yi),o=mi.dot(nc),c=Yi.dot(Yi),d=Yi.dot(nc),u=a*c-l*l;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*o-l*d)*f,x=(a*d-l*o)*f;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,n,s,r,a,l,o){return this.getBarycoord(e,t,n,s,$i)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,$i.x),o.addScaledVector(a,$i.y),o.addScaledVector(l,$i.z),o)}static getInterpolatedAttribute(e,t,n,s,r,a){return ac.setScalar(0),oc.setScalar(0),lc.setScalar(0),ac.fromBufferAttribute(e,t),oc.fromBufferAttribute(e,n),lc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ac,r.x),a.addScaledVector(oc,r.y),a.addScaledVector(lc,r.z),a}static isFrontFacing(e,t,n,s){return mi.subVectors(n,t),Yi.subVectors(e,t),mi.cross(Yi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),mi.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;rr.subVectors(s,n),ar.subVectors(r,n),ic.subVectors(e,n);let o=rr.dot(ic),c=ar.dot(ic);if(o<=0&&c<=0)return t.copy(n);sc.subVectors(e,s);let d=rr.dot(sc),u=ar.dot(sc);if(d>=0&&u<=d)return t.copy(s);let f=o*u-d*c;if(f<=0&&o>=0&&d<=0&&o-d>0)return a=o/(o-d),t.copy(n).addScaledVector(rr,a);rc.subVectors(e,r);let p=rr.dot(rc),x=ar.dot(rc);if(x>=0&&p<=x)return t.copy(r);let y=p*c-o*x;if(y<=0&&c>=0&&x<=0)return l=c/(c-x),t.copy(n).addScaledVector(ar,l);let g=d*x-p*u;if(g<=0&&u-d>=0&&p-x>=0)return Du.subVectors(r,s),l=(u-d)/(u-d+(p-x)),t.copy(s).addScaledVector(Du,l);let v=1/(g+y+f);return a=y*v,l=f*v,t.copy(n).addScaledVector(rr,a).addScaledVector(ar,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fs=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,gi):gi.fromBufferAttribute(r,a),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Va.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Va.copy(n.boundingBox)),Va.applyMatrix4(e.matrixWorld),this.union(Va)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Hr),Ga.subVectors(this.max,Hr),or.subVectors(e.a,Hr),lr.subVectors(e.b,Hr),cr.subVectors(e.c,Hr),!cc(af,or,lr,cr,Ga)))return!1;cs.subVectors(lr,or),us.subVectors(cr,lr),Ps.subVectors(or,cr);let t=[0,-cs.z,cs.y,0,-us.z,us.y,0,-Ps.z,Ps.y,cs.z,0,-cs.x,us.z,0,-us.x,Ps.z,0,-Ps.x,-cs.y,cs.x,0,-us.y,us.x,0,-Ps.y,Ps.x,0];return cc(t,or,lr,cr,Ga)?(Ha.crossVectors(cs,us),t=[Ha.x,Ha.y,Ha.z],cc(t,or,lr,cr,Ga)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zi=[new N,new N,new N,new N,new N,new N,new N,new N],gi=new N,Va=new fs,or=new N,lr=new N,cr=new N,cs=new N,us=new N,Ps=new N,Hr=new N,Ga=new N,Ha=new N,Is=new N,af=[1,0,0,0,1,0,0,0,1];function cc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Is.fromArray(i,r);let l=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),o=e.dot(Is),c=t.dot(Is),d=n.dot(Is);if(Math.max(-Math.max(o,c,d),Math.min(o,c,d))>l)return!1}return!0}var fn=new N,Wa=new xe,of=0,Sn=class extends Pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:of++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ch,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=e!==void 0?jc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wa.fromBufferAttribute(this,t),Wa.applyMatrix3(e),this.setXY(t,Wa.x,Wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$d(e,this.array)}};var ta=class extends Sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var na=class extends Sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Lt=class extends Sn{constructor(e,t,n){super(new Float32Array(e),t,n)}},lf=new fs,Wr=new N,uc=new N,Mr=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):lf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wr.subVectors(e,this.center);let t=Wr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Wr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wr.copy(e.center).add(uc)),this.expandByPoint(Wr.copy(e.center).sub(uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cf=0,ri=new Et,hc=new Ii,ur=new N,Kn=new fs,Xr=new fs,Ti=new N,Xa=new N,qa=new N,kt=class i extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hd(e)?na:ta)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,n){return ri.makeTranslation(e,t,n),this.applyMatrix4(ri),this}scale(e,t,n){return ri.makeScale(e,t,n),this.applyMatrix4(ri),this}lookAt(e){return hc.lookAt(e),hc.updateMatrix(),this.applyMatrix4(hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Lt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xa.addVectors(this.boundingBox.min,Kn.min),qa.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(Xa),this.boundingBox.expandByPoint(qa)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];Xr.setFromBufferAttribute(l),this.morphTargetsRelative?(Xa.addVectors(Kn.min,Xr.min),qa.addVectors(Kn.max,Xr.max),Kn.expandByPoint(Xa),Kn.expandByPoint(qa)):(Kn.expandByPoint(Xr.min),Kn.expandByPoint(Xr.max))}Kn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ti.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ti));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],o=this.morphTargetsRelative;for(let c=0,d=l.count;c<d;c++)Ti.fromBufferAttribute(l,c),o&&(ur.fromBufferAttribute(e,c),Ti.add(ur)),s=Math.max(s,n.distanceToSquared(Ti))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)l[P]=new N,o[P]=new N;let d=new N,u=new N,f=new N,p=new xe,x=new xe,y=new xe,g=new N,v=new N;function S(P,C,L){c[P]=c[C]=c[L]=1,d.fromBufferAttribute(n,P),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,L),p.fromBufferAttribute(r,P),x.fromBufferAttribute(r,C),y.fromBufferAttribute(r,L),u.sub(d),f.sub(d),x.sub(p),y.sub(p);let z=1/(x.x*y.y-y.x*x.y);isFinite(z)&&(g.copy(u).multiplyScalar(y.y).addScaledVector(f,-x.y).multiplyScalar(z),v.copy(f).multiplyScalar(x.x).addScaledVector(u,-y.x).multiplyScalar(z),l[P].add(g),l[C].add(g),l[L].add(g),o[P].add(v),o[C].add(v),o[L].add(v))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let P=0,C=R.length;P<C;++P){let L=R[P],z=L.start,U=L.count;for(let k=z,H=Math.min(e.count,z+U);k<H;k+=3)S(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let _=new N,E=new N,w=new N,m=new N;function b(P){w.fromBufferAttribute(s,P),m.copy(w);let C=l[P];_.copy(C),_.sub(w.multiplyScalar(w.dot(C))).normalize(),_.lengthSq()===0&&(Math.abs(m.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(m,_).normalize()),E.crossVectors(m,C);let z=E.dot(o[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,z)}for(let P=0,C=n.count;P<C;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,a=new N,l=new N,o=new N,c=new N,d=new N,u=new N;if(e)for(let f=0,p=e.count;f<p;f+=3){let x=e.getX(f+0),y=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),l.fromBufferAttribute(n,x),o.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),l.add(d),o.add(d),c.add(d),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ti.fromBufferAttribute(e,t),Ti.normalize(),e.setXYZ(t,Ti.x,Ti.y,Ti.z)}toNonIndexed(){function e(l,o){let c=l.array,d=l.itemSize,u=l.normalized,f=new c.constructor(o.length*d),p=0,x=0;for(let y=0,g=o.length;y<g;y++){l.isInterleavedBufferAttribute?p=o[y]*l.data.stride+l.offset:p=o[y]*d;for(let v=0;v<d;v++)f[x++]=c[p++]}return new Sn(f,d,u)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=e(o,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let d=0,u=c.length;d<u;d++){let f=c[d],p=e(f,n);o.push(p)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],d=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];d.push(p.toJSON(e.data))}d.length>0&&(s[o]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],u=r[c];for(let f=0,p=u.length;f<p;f++)d.push(u[f].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,d=a.length;c<d;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var dc=new N,uf=new N,hf=new pt,vi=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=dc.subVectors(n,t).cross(uf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(dc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hf.getNormalMatrix(e),s=this.coplanarPoint(dc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},df=0,Os=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=Ir(),this.name="",this.type="Material",this.blending=Cr,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ic,this.blendDst=xs,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=po,this.stencilZFail=po,this.stencilZPass=po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ut(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ut(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new St().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new vi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ki=new N,fc=new N,Ya=new N,$a=new N,Ao=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,t),Ki.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){fc.copy(e).add(t).multiplyScalar(.5),Ya.copy(t).sub(e).normalize(),$a.copy(this.origin).sub(fc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ya),l=$a.dot(this.direction),o=-$a.dot(Ya),c=$a.lengthSq(),d=Math.abs(1-a*a),u,f,p,x;if(d>0)if(u=a*o-l,f=a*l-o,x=r*d,u>=0)if(f>=-x)if(f<=x){let y=1/d;u*=y,f*=y,p=u*(u+a*f+2*l)+f*(a*u+f+2*o)+c}else f=r,u=Math.max(0,-(a*f+l)),p=-u*u+f*(f+2*o)+c;else f=-r,u=Math.max(0,-(a*f+l)),p=-u*u+f*(f+2*o)+c;else f<=-x?(u=Math.max(0,-(-a*r+l)),f=u>0?-r:Math.min(Math.max(-r,-o),r),p=-u*u+f*(f+2*o)+c):f<=x?(u=0,f=Math.min(Math.max(-r,-o),r),p=f*(f+2*o)+c):(u=Math.max(0,-(a*r+l)),f=u>0?r:Math.min(Math.max(-r,-o),r),p=-u*u+f*(f+2*o)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+l)),p=-u*u+f*(f+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(fc).addScaledVector(Ya,f),p}intersectSphere(e,t){if(e.radius<0)return null;Ki.subVectors(e.center,this.origin);let n=Ki.dot(this.direction),s=Ki.dot(Ki)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,o,c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),d>=0?(r=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(l=(e.min.z-f.z)*u,o=(e.max.z-f.z)*u):(l=(e.max.z-f.z)*u,o=(e.min.z-f.z)*u),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,d=l.z,u=e.x-a.x,f=e.y-a.y,p=e.z-a.z,x=t.x-a.x,y=t.y-a.y,g=t.z-a.z,v=n.x-a.x,S=n.y-a.y,R=n.z-a.z,_=Math.abs(o),E=Math.abs(c),w=Math.abs(d),m,b,P,C,L,z,U,k,H,W,B,Q;if(_>=E&&_>=w?(P=o,z=u,H=x,Q=v,o>=0?(m=c,b=d,C=f,L=p,U=y,k=g,W=S,B=R):(m=d,b=c,C=p,L=f,U=g,k=y,W=R,B=S)):E>=w?(P=c,z=f,H=y,Q=S,c>=0?(m=d,b=o,C=p,L=u,U=g,k=x,W=R,B=v):(m=o,b=d,C=u,L=p,U=x,k=g,W=v,B=R)):(P=d,z=p,H=g,Q=R,d>=0?(m=o,b=c,C=u,L=f,U=x,k=y,W=v,B=S):(m=c,b=o,C=f,L=u,U=y,k=x,W=S,B=v)),P===0)return null;let G=m/P,j=b/P,ce=1/P,be=C-G*z,qe=L-j*z,te=U-G*H,we=k-j*H,Le=W-G*Q,We=B-j*Q,Te=Le*we-We*te,Ye=be*We-qe*Le,Xe=te*qe-we*be;if(s){if(Te<0||Ye<0||Xe<0)return null}else if((Te<0||Ye<0||Xe<0)&&(Te>0||Ye>0||Xe>0))return null;let Ee=Te+Ye+Xe;if(Ee===0)return null;let Ae=ce*(Te*z+Ye*H+Xe*Q);return(Ee>0?Ae<0:Ae>0)?null:this.at(Ae/Ee,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Eo=class extends Os{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Uu=new Et,Ls=new Ao,Za=new Mr,Fu=new N,Ka=new N,Ja=new N,Qa=new N,Ou=new N,Bu=new N,zu=new N,ja=new xe,eo=new xe,to=new xe,pc=new dt,no=new dt,ku=new N,io=new N,Ut=class extends Ii{constructor(e=new kt,t=new Eo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){no.setScalar(0);for(let c=0,d=a.length;c<d;c++){let u=o[c];u!==0&&(pc.fromBufferAttribute(a[c],t),l?no.addScaledVector(pc,u):no.addScaledVector(pc.sub(n),u))}n.add(no)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(r),Ls.copy(e.ray).recast(e.near),!(Za.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(Za,Fu)===null||Ls.origin.distanceToSquared(Fu)>(e.far-e.near)**2))&&(Uu.copy(r).invert(),Ls.copy(e.ray).applyMatrix4(Uu),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ls)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(a))for(let x=0,y=f.length;x<y;x++){let g=f[x],v=a[g.materialIndex],S=Math.max(g.start,p.start),R=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let _=S,E=R;_<E;_+=3){let w=l.getX(_),m=l.getX(_+1),b=l.getX(_+2);s=so(this,v,e,n,c,d,u,w,m,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=x,v=y;g<v;g+=3){let S=l.getX(g),R=l.getX(g+1),_=l.getX(g+2);s=so(this,a,e,n,c,d,u,S,R,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let x=0,y=f.length;x<y;x++){let g=f[x],v=a[g.materialIndex],S=Math.max(g.start,p.start),R=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let _=S,E=R;_<E;_+=3){let w=_,m=_+1,b=_+2;s=so(this,v,e,n,c,d,u,w,m,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let g=x,v=y;g<v;g+=3){let S=g,R=g+1,_=g+2;s=so(this,a,e,n,c,d,u,S,R,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function ff(i,e,t,n,s,r,a,l){let o;if(e.side===En?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,e.side===vs,l),o===null)return null;io.copy(l),io.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(io);return c<t.near||c>t.far?null:{distance:c,point:io.clone(),object:i}}function so(i,e,t,n,s,r,a,l,o,c){i.getVertexAttribute("position",l,Ka),i.getVertexAttribute("position",o,Ja),i.getVertexAttribute("position",c,Qa);let d=ff(i,e,t,n,Ka,Ja,Qa,ku);if(d){let u=new N;ea.getBarycoord(ku,Ka,Ja,Qa,u),s&&(i.getVertexAttribute("uv",l,ja),i.getVertexAttribute("uv",o,eo),i.getVertexAttribute("uv",c,to),d.uv=new xe().addScaledVector(ja,u.x).addScaledVector(eo,u.y).addScaledVector(to,u.z)),r&&(i.getVertexAttribute("uv1",l,ja),i.getVertexAttribute("uv1",o,eo),i.getVertexAttribute("uv1",c,to),d.uv1=new xe().addScaledVector(ja,u.x).addScaledVector(eo,u.y).addScaledVector(to,u.z)),a&&(i.getVertexAttribute("normal",l,Ou),i.getVertexAttribute("normal",o,Bu),i.getVertexAttribute("normal",c,zu),d.normal=new N().addScaledVector(Ou,u.x).addScaledVector(Bu,u.y).addScaledVector(zu,u.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let f={a:l,b:o,c,normal:new N,materialIndex:0};ea.getNormal(Ka,Ja,Qa,f.normal),d.face=f,d.barycoord=u}return d}var Li=class extends An{constructor(e=null,t=1,n=1,s,r,a,l,o,c=en,d=en,u,f){super(null,a,l,o,c,d,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ia=class extends Sn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Ns=new Mr,pf=new xe(.5,.5),ro=new N,Bs=class{constructor(e=new vi,t=new vi,n=new vi,s=new vi,r=new vi,a=new vi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ai,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],c=r[3],d=r[4],u=r[5],f=r[6],p=r[7],x=r[8],y=r[9],g=r[10],v=r[11],S=r[12],R=r[13],_=r[14],E=r[15];if(s[0].setComponents(c-a,p-d,v-x,E-S).normalize(),s[1].setComponents(c+a,p+d,v+x,E+S).normalize(),s[2].setComponents(c+l,p+u,v+y,E+R).normalize(),s[3].setComponents(c-l,p-u,v-y,E-R).normalize(),n)s[4].setComponents(o,f,g,_).normalize(),s[5].setComponents(c-o,p-f,v-g,E-_).normalize();else if(s[4].setComponents(c-o,p-f,v-g,E-_).normalize(),t===ai)s[5].setComponents(c+o,p+f,v+g,E+_).normalize();else if(t===Jr)s[5].setComponents(o,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(e){Ns.center.set(0,0,0);let t=pf.distanceTo(e.center);return Ns.radius=.7071067811865476+t,Ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ro.x=s.normal.x>0?e.max.x:e.min.x,ro.y=s.normal.y>0?e.max.y:e.min.y,ro.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ro)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vu=new Et,Ro=class i{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Vu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bs),n[s].setFromProjectionMatrix(Vu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Bs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var sa=class extends An{constructor(e=[],t=ts,n,s,r,a,l,o,c,d){super(e,t,n,s,r,a,l,o,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zs=class extends An{constructor(e,t,n,s,r,a,l,o,c){super(e,t,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qn=class extends An{constructor(e,t,n=Bn,s,r,a,l=en,o=en,c,d=Ci,u=1){if(d!==Ci&&d!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,l,o,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ra=class extends Qn{constructor(e,t=Bn,n=ts,s,r,a=en,l=en,o,c=Ci){let d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,l,o,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},aa=class extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ks=class i extends kt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],d=[],u=[],f=0,p=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(d,3)),this.setAttribute("uv",new Lt(u,2));function x(y,g,v,S,R,_,E,w,m,b,P){let C=_/m,L=E/b,z=_/2,U=E/2,k=w/2,H=m+1,W=b+1,B=0,Q=0,G=new N;for(let j=0;j<W;j++){let ce=j*L-U;for(let be=0;be<H;be++){let qe=be*C-z;G[y]=qe*S,G[g]=ce*R,G[v]=k,c.push(G.x,G.y,G.z),G[y]=0,G[g]=0,G[v]=w>0?1:-1,d.push(G.x,G.y,G.z),u.push(be/m),u.push(1-j/b),B+=1}}for(let j=0;j<b;j++)for(let ce=0;ce<m;ce++){let be=f+ce+H*j,qe=f+ce+H*(j+1),te=f+(ce+1)+H*(j+1),we=f+(ce+1)+H*j;o.push(be,qe,we),o.push(qe,te,we),Q+=6}l.addGroup(p,Q,P),p+=Q,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Sr=class i extends kt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],l=[],o=[],c=new N,d=new xe;a.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=n+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),l.push(0,0,1),d.x=(a[f]/e+1)/2,d.y=(a[f+1]/e+1)/2,o.push(d.x,d.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Lt(a,3)),this.setAttribute("normal",new Lt(l,3)),this.setAttribute("uv",new Lt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},oa=class i extends kt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],u=[],f=[],p=[],x=0,y=[],g=n/2,v=0;S(),a===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(d),this.setAttribute("position",new Lt(u,3)),this.setAttribute("normal",new Lt(f,3)),this.setAttribute("uv",new Lt(p,2));function S(){let _=new N,E=new N,w=0,m=(t-e)/n;for(let b=0;b<=r;b++){let P=[],C=b/r,L=C*(t-e)+e;for(let z=0;z<=s;z++){let U=z/s,k=U*o+l,H=Math.sin(k),W=Math.cos(k);E.x=L*H,E.y=-C*n+g,E.z=L*W,u.push(E.x,E.y,E.z),_.set(H,m,W).normalize(),f.push(_.x,_.y,_.z),p.push(U,1-C),P.push(x++)}y.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){let C=y[P][b],L=y[P+1][b],z=y[P+1][b+1],U=y[P][b+1];(e>0||P!==0)&&(d.push(C,L,U),w+=3),(t>0||P!==r-1)&&(d.push(L,z,U),w+=3)}c.addGroup(v,w,0),v+=w}function R(_){let E=x,w=new xe,m=new N,b=0,P=_===!0?e:t,C=_===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,g*C,0),f.push(0,C,0),p.push(.5,.5),x++;let L=x;for(let z=0;z<=s;z++){let k=z/s*o+l,H=Math.cos(k),W=Math.sin(k);m.x=P*W,m.y=g*C,m.z=P*H,u.push(m.x,m.y,m.z),f.push(0,C,0),w.x=H*.5+.5,w.y=W*.5*C+.5,p.push(w.x,w.y),x++}for(let z=0;z<s;z++){let U=E+z,k=L+z;_===!0?d.push(k,k+1,U):d.push(k+1,k,U),b+=3}c.addGroup(v,b,_===!0?1:2),v+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ut("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=n[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,n[s]===a)return s/(r-1);let d=n[s],f=n[s+1]-d,p=(a-d)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=t||(a.isVector2?new xe:new N);return o.copy(l).sub(a).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],a=[],l=new N,o=new Et;for(let p=0;p<=e;p++){let x=p/e;s[p]=this.getTangentAt(x,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),l.crossVectors(s[p-1],s[p]),l.length()>Number.EPSILON){l.normalize();let x=Math.acos(wt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(o.makeRotationAxis(l,x))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(wt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(p=-p);for(let x=1;x<=e;x++)r[x].applyMatrix4(o.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},br=class extends jn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(e,t=new xe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=o-this.aX,p=c-this.aY;o=f*d-p*u+this.aX,c=f*u+p*d+this.aY}return n.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Co=class extends br{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function eu(){let i=0,e=0,t=0,n=0;function s(r,a,l,o){i=r,e=l,t=-3*r+3*a-2*l-o,n=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,d,u){let f=(a-r)/c-(l-r)/(c+d)+(l-a)/d,p=(l-a)/d-(o-a)/(d+u)+(o-l)/u;f*=d,p*=d,s(a,l,f,p)},calc:function(r){let a=r*r,l=a*r;return i+e*r+t*a+n*l}}}var Gu=new N,Hu=new N,mc=new eu,gc=new eu,vc=new eu,ci=class extends jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,d;this.closed||l>0?c=s[(l-1)%r]:(Hu.subVectors(s[0],s[1]).add(s[0]),c=Hu);let u=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?d=s[(l+2)%r]:(Gu.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Gu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(d),p);y<1e-4&&(y=1),x<1e-4&&(x=y),g<1e-4&&(g=y),mc.initNonuniformCatmullRom(c.x,u.x,f.x,d.x,x,y,g),gc.initNonuniformCatmullRom(c.y,u.y,f.y,d.y,x,y,g),vc.initNonuniformCatmullRom(c.z,u.z,f.z,d.z,x,y,g)}else this.curveType==="catmullrom"&&(mc.initCatmullRom(c.x,u.x,f.x,d.x,this.tension),gc.initCatmullRom(c.y,u.y,f.y,d.y,this.tension),vc.initCatmullRom(c.z,u.z,f.z,d.z,this.tension));return n.set(mc.calc(o),gc.calc(o),vc.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Wu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,l=i*i,o=i*l;return(2*t-2*n+r+a)*o+(-3*t+3*n-2*r-a)*l+r*i+t}function mf(i,e){let t=1-i;return t*t*e}function gf(i,e){return 2*(1-i)*i*e}function vf(i,e){return i*i*e}function Yr(i,e,t,n){return mf(i,e)+gf(i,t)+vf(i,n)}function xf(i,e){let t=1-i;return t*t*t*e}function _f(i,e){let t=1-i;return 3*t*t*i*e}function yf(i,e){return 3*(1-i)*i*i*e}function Mf(i,e){return i*i*i*e}function $r(i,e,t,n,s){return xf(i,e)+_f(i,t)+yf(i,n)+Mf(i,s)}var la=class extends jn{constructor(e=new xe,t=new xe,n=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set($r(e,s.x,r.x,a.x,l.x),$r(e,s.y,r.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Po=class extends jn{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set($r(e,s.x,r.x,a.x,l.x),$r(e,s.y,r.y,a.y,l.y),$r(e,s.z,r.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ca=class extends jn{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Io=class extends jn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends jn{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Yr(e,s.x,r.x,a.x),Yr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends jn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Yr(e,s.x,r.x,a.x),Yr(e,s.y,r.y,a.y),Yr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Wu(l,o.x,c.x,d.x,u.x),Wu(l,o.y,c.y,d.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},Lo=Object.freeze({__proto__:null,ArcCurve:Co,CatmullRomCurve3:ci,CubicBezierCurve:la,CubicBezierCurve3:Po,EllipseCurve:br,LineCurve:ca,LineCurve3:Io,QuadraticBezierCurve:ua,QuadraticBezierCurve3:ha,SplineCurve:da}),No=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],o=l.getLength(),c=o===0?0:1-a/o;return l.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,o=a.getPoints(l);for(let c=0;c<o.length;c++){let d=o[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Lo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Vs=class extends No{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ca(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ua(this.currentPoint.clone(),new xe(e,t),new xe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let l=new la(this.currentPoint.clone(),new xe(e,t),new xe(n,s),new xe(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new da(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+l,t+o,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,l,o){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,s,r,a,l,o),this}absellipse(e,t,n,s,r,a,l,o){let c=new br(e,t,n,s,r,a,l,o);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xi=class extends Vs{constructor(e){super(e),this.uuid=Ir(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Vs().fromJSON(s))}return this}};function Sf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Uh(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let l,o,c;if(n&&(r=Ef(i,e,r,t)),i.length>80*t){l=i[0],o=i[1];let d=l,u=o;for(let f=t;f<s;f+=t){let p=i[f],x=i[f+1];p<l&&(l=p),x<o&&(o=x),p>d&&(d=p),x>u&&(u=x)}c=Math.max(d-l,u-o),c=c!==0?32767/c:0}return fa(r,a,t,l,o,c,0),a}function Uh(i,e,t,n,s){let r;if(s===Bf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Xu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Xu(a/n|0,i[a],i[a+1],r);return r&&wr(r,r.next)&&(ma(r),r=r.next),r}function Gs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(wr(t,t.next)||rn(t.prev,t,t.next)===0)){if(ma(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function fa(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Lf(i,n,s,r);let l=i;for(;i.prev!==i.next;){let o=i.prev,c=i.next;if(r?wf(i,n,s,r):bf(i)){e.push(o.i,i.i,c.i),ma(i),i=c.next,l=c.next;continue}if(i=c,i===l){a?a===1?(i=Tf(Gs(i),e),fa(i,e,t,n,s,r,2)):a===2&&Af(i,e,t,n,s,r):fa(Gs(i),e,t,n,s,r,1);break}}}function bf(i){let e=i.prev,t=i,n=i.next;if(rn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,l=e.y,o=t.y,c=n.y,d=Math.min(s,r,a),u=Math.min(l,o,c),f=Math.max(s,r,a),p=Math.max(l,o,c),x=n.next;for(;x!==e;){if(x.x>=d&&x.x<=f&&x.y>=u&&x.y<=p&&qr(s,l,r,o,a,c,x.x,x.y)&&rn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function wf(i,e,t,n){let s=i.prev,r=i,a=i.next;if(rn(s,r,a)>=0)return!1;let l=s.x,o=r.x,c=a.x,d=s.y,u=r.y,f=a.y,p=Math.min(l,o,c),x=Math.min(d,u,f),y=Math.max(l,o,c),g=Math.max(d,u,f),v=Sc(p,x,e,t,n),S=Sc(y,g,e,t,n),R=i.prevZ,_=i.nextZ;for(;R&&R.z>=v&&_&&_.z<=S;){if(R.x>=p&&R.x<=y&&R.y>=x&&R.y<=g&&R!==s&&R!==a&&qr(l,d,o,u,c,f,R.x,R.y)&&rn(R.prev,R,R.next)>=0||(R=R.prevZ,_.x>=p&&_.x<=y&&_.y>=x&&_.y<=g&&_!==s&&_!==a&&qr(l,d,o,u,c,f,_.x,_.y)&&rn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;R&&R.z>=v;){if(R.x>=p&&R.x<=y&&R.y>=x&&R.y<=g&&R!==s&&R!==a&&qr(l,d,o,u,c,f,R.x,R.y)&&rn(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;_&&_.z<=S;){if(_.x>=p&&_.x<=y&&_.y>=x&&_.y<=g&&_!==s&&_!==a&&qr(l,d,o,u,c,f,_.x,_.y)&&rn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Tf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!wr(n,s)&&Oh(n,t,t.next,s)&&pa(n,s)&&pa(s,n)&&(e.push(n.i,t.i,s.i),ma(t),ma(t.next),t=i=s),t=t.next}while(t!==i);return Gs(t)}function Af(i,e,t,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&Uf(a,l)){let o=Bh(a,l);a=Gs(a,a.next),o=Gs(o,o.next),fa(a,e,t,n,s,r,0),fa(o,e,t,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function Ef(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let l=e[r]*n,o=r<a-1?e[r+1]*n:i.length,c=Uh(i,l,o,n,!1);c===c.next&&(c.steiner=!0),s.push(Df(c))}s.sort(Rf);for(let r=0;r<s.length;r++)t=Cf(s[r],t);return t}function Rf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Cf(i,e){let t=Pf(i,e);if(!t)return e;let n=Bh(t,i);return Gs(n,n.next),Gs(t,t.next)}function Pf(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(wr(i,t))return t;do{if(wr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,o=a.x,c=a.y,d=1/0;t=a;do{if(n>=t.x&&t.x>=o&&n!==t.x&&Fh(s<c?n:r,s,o,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);pa(t,i)&&(u<d||u===d&&(t.x>a.x||t.x===a.x&&If(a,t)))&&(a=t,d=u)}t=t.next}while(t!==l);return a}function If(i,e){return rn(i.prev,i,e.prev)<0&&rn(e.next,i,i.next)<0}function Lf(i,e,t,n){let s=i;do s.z===0&&(s.z=Sc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Nf(s)}function Nf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,l=0;for(let c=0;c<t&&(l++,a=a.nextZ,!!a);c++);let o=t;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,o--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Sc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Df(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Fh(i,e,t,n,s,r,a,l){return(s-a)*(e-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(t-a)*(e-l)&&(t-a)*(r-l)>=(s-a)*(n-l)}function qr(i,e,t,n,s,r,a,l){return!(i===a&&e===l)&&Fh(i,e,t,n,s,r,a,l)}function Uf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ff(i,e)&&(pa(i,e)&&pa(e,i)&&Of(i,e)&&(rn(i.prev,i,e.prev)||rn(i,e.prev,e))||wr(i,e)&&rn(i.prev,i,i.next)>0&&rn(e.prev,e,e.next)>0)}function rn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function wr(i,e){return i.x===e.x&&i.y===e.y}function Oh(i,e,t,n){let s=oo(rn(i,e,t)),r=oo(rn(i,e,n)),a=oo(rn(t,n,i)),l=oo(rn(t,n,e));return!!(s!==r&&a!==l||s===0&&ao(i,t,e)||r===0&&ao(i,n,e)||a===0&&ao(t,i,n)||l===0&&ao(t,e,n))}function ao(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function oo(i){return i>0?1:i<0?-1:0}function Ff(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Oh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function pa(i,e){return rn(i.prev,i,i.next)<0?rn(i,e,i.next)>=0&&rn(i,i.prev,e)>=0:rn(i,e,i.prev)<0||rn(i,i.next,e)<0}function Of(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Bh(i,e){let t=bc(i.i,i.x,i.y),n=bc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Xu(i,e,t,n){let s=bc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ma(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var wc=class{static triangulate(e,t,n=2){return Sf(e,t,n)}},Ds=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];qu(e),Yu(n,e);let a=e.length;t.forEach(qu);for(let o=0;o<t.length;o++)s.push(a),a+=t[o].length,Yu(n,t[o]);let l=wc.triangulate(n,s);for(let o=0;o<l.length;o+=3)r.push(l.slice(o,o+3));return r}};function qu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Yu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ji=class i extends kt{constructor(e=new xi([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let l=0,o=e.length;l<o;l++){let c=e[l];a(c)}this.setAttribute("position",new Lt(s,3)),this.setAttribute("uv",new Lt(r,2)),this.computeVertexNormals();function a(l){let o=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:zf,R,_=!1,E,w,m,b;if(v){R=v.getSpacedPoints(d),_=!0,f=!1;let $=v.isCatmullRomCurve3?v.closed:!1;E=v.computeFrenetFrames(d,$),w=new N,m=new N,b=new N}f||(g=0,p=0,x=0,y=0);let P=l.extractPoints(c),C=P.shape,L=P.holes;!Ds.isClockWise(C)&&(C=C.reverse());for(let $=0,le=L.length;$<le;$++){let ue=L[$];Ds.isClockWise(ue)&&(L[$]=ue.reverse())}function U($){let ue=10000000000000001e-36,Me=$[0];for(let oe=1;oe<=$.length;oe++){let Ne=oe%$.length,Ce=$[Ne],Be=Ce.x-Me.x,ke=Ce.y-Me.y,et=Be*Be+ke*ke,D=Math.max(Math.abs(Ce.x),Math.abs(Ce.y),Math.abs(Me.x),Math.abs(Me.y)),_t=ue*D*D;if(et<=_t){$.splice(Ne,1),oe--;continue}Me=Ce}}U(C),L.forEach(U);let k=L.length,H=C;for(let $=0;$<k;$++){let le=L[$];C=C.concat(le)}function W($,le,ue){return le||ct("ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(le,ue)}let B=C.length;function Q($,le,ue){let Me,oe,Ne,Ce=$.x-le.x,Be=$.y-le.y,ke=ue.x-$.x,et=ue.y-$.y,D=Ce*Ce+Be*Be,_t=Ce*et-Be*ke;if(Math.abs(_t)>Number.EPSILON){let tt=Math.sqrt(D),J=Math.sqrt(ke*ke+et*et),q=le.x-Be/tt,pe=le.y+Ce/tt,he=ue.x-et/J,fe=ue.y+ke/J,T=((he-q)*et-(fe-pe)*ke)/(Ce*et-Be*ke);Me=q+Ce*T-$.x,oe=pe+Be*T-$.y;let M=Me*Me+oe*oe;if(M<=2)return new xe(Me,oe);Ne=Math.sqrt(M/2)}else{let tt=!1;Ce>Number.EPSILON?ke>Number.EPSILON&&(tt=!0):Ce<-Number.EPSILON?ke<-Number.EPSILON&&(tt=!0):Math.sign(Be)===Math.sign(et)&&(tt=!0),tt?(Me=-Be,oe=Ce,Ne=Math.sqrt(D)):(Me=Ce,oe=Be,Ne=Math.sqrt(D/2))}return new xe(Me/Ne,oe/Ne)}let G=[];for(let $=0,le=H.length,ue=le-1,Me=$+1;$<le;$++,ue++,Me++)ue===le&&(ue=0),Me===le&&(Me=0),G[$]=Q(H[$],H[ue],H[Me]);let j=[],ce,be=G.concat();for(let $=0,le=k;$<le;$++){let ue=L[$];ce=[];for(let Me=0,oe=ue.length,Ne=oe-1,Ce=Me+1;Me<oe;Me++,Ne++,Ce++)Ne===oe&&(Ne=0),Ce===oe&&(Ce=0),ce[Me]=Q(ue[Me],ue[Ne],ue[Ce]);j.push(ce),be=be.concat(ce)}let qe;if(g===0)qe=Ds.triangulateShape(H,L);else{let $=[],le=[];for(let ue=0;ue<g;ue++){let Me=ue/g,oe=p*Math.cos(Me*Math.PI/2),Ne=x*Math.sin(Me*Math.PI/2)+y;for(let Ce=0,Be=H.length;Ce<Be;Ce++){let ke=W(H[Ce],G[Ce],Ne);Ye(ke.x,ke.y,-oe),Me===0&&$.push(ke)}for(let Ce=0,Be=k;Ce<Be;Ce++){let ke=L[Ce];ce=j[Ce];let et=[];for(let D=0,_t=ke.length;D<_t;D++){let tt=W(ke[D],ce[D],Ne);Ye(tt.x,tt.y,-oe),Me===0&&et.push(tt)}Me===0&&le.push(et)}}qe=Ds.triangulateShape($,le)}let te=qe.length,we=x+y;for(let $=0;$<B;$++){let le=f?W(C[$],be[$],we):C[$];_?(m.copy(E.normals[0]).multiplyScalar(le.x),w.copy(E.binormals[0]).multiplyScalar(le.y),b.copy(R[0]).add(m).add(w),Ye(b.x,b.y,b.z)):Ye(le.x,le.y,0)}for(let $=1;$<=d;$++)for(let le=0;le<B;le++){let ue=f?W(C[le],be[le],we):C[le];_?(m.copy(E.normals[$]).multiplyScalar(ue.x),w.copy(E.binormals[$]).multiplyScalar(ue.y),b.copy(R[$]).add(m).add(w),Ye(b.x,b.y,b.z)):Ye(ue.x,ue.y,u/d*$)}for(let $=g-1;$>=0;$--){let le=$/g,ue=p*Math.cos(le*Math.PI/2),Me=x*Math.sin(le*Math.PI/2)+y;for(let oe=0,Ne=H.length;oe<Ne;oe++){let Ce=W(H[oe],G[oe],Me);Ye(Ce.x,Ce.y,u+ue)}for(let oe=0,Ne=L.length;oe<Ne;oe++){let Ce=L[oe];ce=j[oe];for(let Be=0,ke=Ce.length;Be<ke;Be++){let et=W(Ce[Be],ce[Be],Me);_?Ye(et.x,et.y+R[d-1].y,R[d-1].x+ue):Ye(et.x,et.y,u+ue)}}}Le(),We();function Le(){let $=s.length/3;if(f){let le=0,ue=B*le;for(let Me=0;Me<te;Me++){let oe=qe[Me];Xe(oe[2]+ue,oe[1]+ue,oe[0]+ue)}le=d+g*2,ue=B*le;for(let Me=0;Me<te;Me++){let oe=qe[Me];Xe(oe[0]+ue,oe[1]+ue,oe[2]+ue)}}else{for(let le=0;le<te;le++){let ue=qe[le];Xe(ue[2],ue[1],ue[0])}for(let le=0;le<te;le++){let ue=qe[le];Xe(ue[0]+B*d,ue[1]+B*d,ue[2]+B*d)}}n.addGroup($,s.length/3-$,0)}function We(){let $=s.length/3,le=0;Te(H,le),le+=H.length;for(let ue=0,Me=L.length;ue<Me;ue++){let oe=L[ue];Te(oe,le),le+=oe.length}n.addGroup($,s.length/3-$,1)}function Te($,le){let ue=$.length;for(;--ue>=0;){let Me=ue,oe=ue-1;oe<0&&(oe=$.length-1);for(let Ne=0,Ce=d+g*2;Ne<Ce;Ne++){let Be=B*Ne,ke=B*(Ne+1),et=le+Me+Be,D=le+oe+Be,_t=le+oe+ke,tt=le+Me+ke;Ee(et,D,_t,tt)}}}function Ye($,le,ue){o.push($),o.push(le),o.push(ue)}function Xe($,le,ue){Ae($),Ae(le),Ae(ue);let Me=s.length/3,oe=S.generateTopUV(n,s,Me-3,Me-2,Me-1);Re(oe[0]),Re(oe[1]),Re(oe[2])}function Ee($,le,ue,Me){Ae($),Ae(le),Ae(Me),Ae(le),Ae(ue),Ae(Me);let oe=s.length/3,Ne=S.generateSideWallUV(n,s,oe-6,oe-3,oe-2,oe-1);Re(Ne[0]),Re(Ne[1]),Re(Ne[3]),Re(Ne[1]),Re(Ne[2]),Re(Ne[3])}function Ae($){s.push(o[$*3+0]),s.push(o[$*3+1]),s.push(o[$*3+2])}function Re($){r.push($.x),r.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return kf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let l=t[e.shapes[r]];n.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Lo[s.type]().fromJSON(s)),new i(n,e.options)}},zf={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],l=e[n*3],o=e[n*3+1],c=e[s*3],d=e[s*3+1];return[new xe(r,a),new xe(l,o),new xe(c,d)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],l=e[t*3+1],o=e[t*3+2],c=e[n*3],d=e[n*3+1],u=e[n*3+2],f=e[s*3],p=e[s*3+1],x=e[s*3+2],y=e[r*3],g=e[r*3+1],v=e[r*3+2];return Math.abs(l-d)<Math.abs(a-c)?[new xe(a,1-o),new xe(c,1-u),new xe(f,1-x),new xe(y,1-v)]:[new xe(l,1-o),new xe(d,1-u),new xe(p,1-x),new xe(g,1-v)]}};function kf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Hs=class i extends kt{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=wt(s,0,Math.PI*2);let r=[],a=[],l=[],o=[],c=[],d=1/t,u=new N,f=new xe,p=new N,x=new N,y=new N,g=0,v=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:g=e[S+1].x-e[S].x,v=e[S+1].y-e[S].y,p.x=v*1,p.y=-g,p.z=v*0,y.copy(p),p.normalize(),o.push(p.x,p.y,p.z);break;case e.length-1:y.normalize(),o.push(y.x,y.y,y.z);break;default:g=e[S+1].x-e[S].x,v=e[S+1].y-e[S].y,p.x=v*1,p.y=-g,p.z=v*0,x.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),o.push(p.x,p.y,p.z),y.copy(x)}for(let S=0;S<=t;S++){let R=n+S*d*s,_=Math.sin(R),E=Math.cos(R);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*_,u.y=e[w].y,u.z=e[w].x*E,a.push(u.x,u.y,u.z),f.x=S/t,f.y=w/(e.length-1),l.push(f.x,f.y);let m=o[3*w+0]*_,b=o[3*w+1],P=o[3*w+0]*E;c.push(m,b,P)}}for(let S=0;S<t;S++)for(let R=0;R<e.length-1;R++){let _=R+S*e.length,E=_,w=_+e.length,m=_+e.length+1,b=_+1;r.push(E,w,b),r.push(m,b,w)}this.setIndex(r),this.setAttribute("position",new Lt(a,3)),this.setAttribute("uv",new Lt(l,2)),this.setAttribute("normal",new Lt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var wn=class i extends kt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),o=Math.floor(s),c=l+1,d=o+1,u=e/l,f=t/o,p=[],x=[],y=[],g=[];for(let v=0;v<d;v++){let S=v*f-a;for(let R=0;R<c;R++){let _=R*u-r;x.push(_,-S,0),y.push(0,0,1),g.push(R/l),g.push(1-v/o)}}for(let v=0;v<o;v++)for(let S=0;S<l;S++){let R=S+c*v,_=S+c*(v+1),E=S+1+c*(v+1),w=S+1+c*v;p.push(R,_,w),p.push(_,E,w)}this.setIndex(p),this.setAttribute("position",new Lt(x,3)),this.setAttribute("normal",new Lt(y,3)),this.setAttribute("uv",new Lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Tn=class i extends kt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,d=[],u=new N,f=new N,p=[],x=[],y=[],g=[];for(let v=0;v<=n;v++){let S=[],R=v/n,_=a+R*l,E=e*Math.cos(_),w=Math.sqrt(e*e-E*E),m=0;v===0&&a===0?m=.5/t:v===n&&o===Math.PI&&(m=-.5/t);for(let b=0;b<=t;b++){let P=b/t,C=s+P*r;u.x=-w*Math.cos(C),u.y=E,u.z=w*Math.sin(C),x.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),g.push(P+m,1-R),S.push(c++)}d.push(S)}for(let v=0;v<n;v++)for(let S=0;S<t;S++){let R=d[v][S+1],_=d[v][S],E=d[v+1][S],w=d[v+1][S+1];(v!==0||a>0)&&p.push(R,_,w),(v!==n-1||o<Math.PI)&&p.push(_,E,w)}this.setIndex(p),this.setAttribute("position",new Lt(x,3)),this.setAttribute("normal",new Lt(y,3)),this.setAttribute("uv",new Lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var es=class i extends kt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let o=[],c=[],d=[],u=[],f=new N,p=new N,x=new N;for(let y=0;y<=n;y++){let g=a+y/n*l;for(let v=0;v<=s;v++){let S=v/s*r;p.x=(e+t*Math.cos(g))*Math.cos(S),p.y=(e+t*Math.cos(g))*Math.sin(S),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),f.x=e*Math.cos(S),f.y=e*Math.sin(S),x.subVectors(p,f).normalize(),d.push(x.x,x.y,x.z),u.push(v/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){let v=(s+1)*y+g-1,S=(s+1)*(y-1)+g-1,R=(s+1)*(y-1)+g,_=(s+1)*y+g;o.push(v,S,_),o.push(S,R,_)}this.setIndex(o),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(d,3)),this.setAttribute("uv",new Lt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ni=class i extends kt{constructor(e=new ha(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new N,o=new N,c=new xe,d=new N,u=[],f=[],p=[],x=[];y(),this.setIndex(x),this.setAttribute("position",new Lt(u,3)),this.setAttribute("normal",new Lt(f,3)),this.setAttribute("uv",new Lt(p,2));function y(){for(let R=0;R<t;R++)g(R);g(r===!1?t:0),S(),v()}function g(R){d=e.getPointAt(R/t,d);let _=a.normals[R],E=a.binormals[R];for(let w=0;w<=s;w++){let m=w/s*Math.PI*2,b=Math.sin(m),P=-Math.cos(m);o.x=P*_.x+b*E.x,o.y=P*_.y+b*E.y,o.z=P*_.z+b*E.z,o.normalize(),f.push(o.x,o.y,o.z),l.x=d.x+n*o.x,l.y=d.y+n*o.y,l.z=d.z+n*o.z,u.push(l.x,l.y,l.z)}}function v(){for(let R=1;R<=t;R++)for(let _=1;_<=s;_++){let E=(s+1)*(R-1)+(_-1),w=(s+1)*R+(_-1),m=(s+1)*R+_,b=(s+1)*(R-1)+_;x.push(E,w,b),x.push(w,m,b)}}function S(){for(let R=0;R<=t;R++)for(let _=0;_<=s;_++)c.x=R/t,c.y=_/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Lo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ys(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if($u(s))s.isRenderTargetTexture?(ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if($u(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ln(i){let e={};for(let t=0;t<i.length;t++){let n=Ys(i[t]);for(let s in n)e[s]=n[s]}return e}function $u(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Vf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function tu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}var zh={clone:Ys,merge:Ln},Gf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends Os{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gf,this.fragmentShader=Hf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ys(e.uniforms),this.uniformsGroups=Vf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new St().setHex(s.value);break;case"v2":this.uniforms[n].value=new xe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new dt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Et().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Do=class extends Fn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Uo=class extends Os{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fo=class extends Os{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function lo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ps=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Oo=class extends ps{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_c,endingEnd:_c}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case yc:r=e,l=2*t-n;break;case Mc:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case yc:a=e,o=2*n-t;break;case Mc:a=1,o=n+s[1]-s[0];break;default:a=e-1,o=t}let c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,d=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),y=x*x,g=y*x,v=-f*g+2*f*y-f*x,S=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*x+1,R=(-1-p)*g+(1.5+p)*y+.5*x,_=p*g-p*y;for(let E=0;E!==l;++E)r[E]=v*a[d+E]+S*a[c+E]+R*a[o+E]+_*a[u+E];return r}},Bo=class extends ps{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,d=(n-t)/(s-t),u=1-d;for(let f=0;f!==l;++f)r[f]=a[c+f]*u+a[o+f]*d;return r}},zo=class extends ps{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ko=class extends ps{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,d=this.inTangents,u=this.outTangents;if(!d||!u){let x=(n-t)/(s-t),y=1-x;for(let g=0;g!==l;++g)r[g]=a[c+g]*y+a[o+g]*x;return r}let f=l*2,p=e-1;for(let x=0;x!==l;++x){let y=a[c+x],g=a[o+x],v=p*f+x*2,S=u[v],R=u[v+1],_=e*f+x*2,E=d[_],w=d[_+1],m=Xf(n,t,S,E,s);r[x]=kh(m,y,R,w,g)}return r}};function kh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Wf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Xf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=kh(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let o=Wf(r,e,t,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var ei=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hr(t,this.TimeBufferType),this.values=hr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hr(e.times,Array),values:hr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),lo(e.settings)&&(n.settings={inTangents:hr(e.settings.inTangents,Array),outTangents:hr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ko(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Zr:t=this.InterpolantFactoryMethodDiscrete;break;case So:t=this.InterpolantFactoryMethodLinear;break;case fo:t=this.InterpolantFactoryMethodSmooth;break;case xc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ut("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zr;case this.InterpolantFactoryMethodLinear:return So;case this.InterpolantFactoryMethodSmooth:return fo;case this.InterpolantFactoryMethodBezier:return xc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;lo(this.settings)&&(Zu(this.settings.inTangents,e),Zu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;lo(this.settings)&&(Ku(this.settings.inTangents,e),Ku(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ct("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){ct("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){ct("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(s!==void 0&&Xd(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){ct("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fo,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=e[l],d=e[l+1];if(c!==d&&(l!==1||c!==e[0]))if(s)o=!0;else{let u=l*n,f=u-n,p=u+n;for(let x=0;x!==n;++x){let y=t[u+x];if(y!==t[f+x]||y!==t[p+x]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let u=l*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)t[o+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,lo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Zu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ku(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=So;var ms=class extends ei{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Zr;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};Vo.prototype.ValueTypeName="color";var Go=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};Go.prototype.ValueTypeName="number";var Ho=class extends ps{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-t)/(s-t),c=e*l;for(let d=c+l;c!==d;c+=4)pn.slerpFlat(r,0,a,c-l,a,c,o);return r}},ga=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ho(this.times,this.values,this.getValueSize(),e)}};ga.prototype.ValueTypeName="quaternion";ga.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends ei{constructor(e,t,n){super(e,t,n)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Zr;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};Wo.prototype.ValueTypeName="vector";var Xo=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){l++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,l),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),o?o(d):d},this.setURLModifier=function(d){return o=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){let u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],x=c[u+1];if(p.global&&(p.lastIndex=0),p.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vh=new Xo,qo=class{constructor(e){this.manager=e!==void 0?e:Vh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};qo.DEFAULT_MATERIAL_NAME="__DEFAULT";var co=new N,uo=new pn,Ai=new N,Ws=class extends Ii{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(co,uo,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(co,uo,Ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(co,uo,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(co,uo,Ai.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},hs=new N,Ju=new xe,Qu=new xe,Un=class extends Ws{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ql*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bo*2*Math.atan(Math.tan(ql*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,Ju,Qu),t.subVectors(Qu,Ju)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ql*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Tr=class extends Ws{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=d*this.view.offsetY,o=l-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var mn=class extends kt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var dr=-90,fr=1,Ar=class extends Ii{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Un(dr,fr,e,t);s.layers=this.layers,this.add(s);let r=new Un(dr,fr,e,t);r.layers=this.layers,this.add(r);let a=new Un(dr,fr,e,t);a.layers=this.layers,this.add(a);let l=new Un(dr,fr,e,t);l.layers=this.layers,this.add(l);let o=new Un(dr,fr,e,t);o.layers=this.layers,this.add(o);let c=new Un(dr,fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,o]=t;for(let c of t)this.remove(c);if(e===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,d]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(u,f,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Yo=class extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var nu="\\[\\]\\.:\\/",qf=new RegExp("["+nu+"]","g"),iu="[^"+nu+"]",Yf="[^"+nu.replace("\\.","")+"]",$f=/((?:WC+[\/:])*)/.source.replace("WC",iu),Zf=/(WCOD+)?/.source.replace("WCOD",Yf),Kf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iu),Jf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iu),Qf=new RegExp("^"+$f+Zf+Kf+Jf+"$"),jf=["material","materials","bones","map"],ho=["__proto__","constructor","prototype"],Tc=class{constructor(e,t,n){let s=n||jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},jt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qf,"")}static parseTrackName(e){let t=Qf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let o=n(l.children);if(o)return o}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(ho.includes(n)||ho.includes(t.objectIndex)||ho.includes(s)||ho.includes(r)){ct("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ct("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ct("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jt.Composite=Tc;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rx=new Float32Array(1);var cu=class cu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};cu.prototype.isMatrix2=!0;var Ac=cu;var Ji=ep();function ep(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(n[o]=0,n[o|256]=32768,s[o]=24,s[o|256]=24):c<-14?(n[o]=1024>>-c-14,n[o|256]=1024>>-c-14|32768,s[o]=-c-1,s[o|256]=-c-1):c<=15?(n[o]=c+15<<10,n[o|256]=c+15<<10|32768,s[o]=13,s[o|256]=13):c<128?(n[o]=31744,n[o|256]=64512,s[o]=24,s[o|256]=24):(n[o]=31744,n[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,d=0;for(;(c&8388608)===0;)c<<=1,d-=8388608;c&=-8388609,d+=947912704,r[o]=c|d}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function tp(i){Math.abs(i)>65504&&ut("DataUtils.toHalfFloat(): Value out of range."),i=wt(i,-65504,65504),Ji.floatView[0]=i;let e=Ji.uint32View[0],t=e>>23&511;return Ji.baseTable[t]+((e&8388607)>>Ji.shiftTable[t])}function np(i){let e=i>>10;return Ji.uint32View[0]=Ji.mantissaTable[Ji.offsetTable[e]+(i&1023)]+Ji.exponentTable[e],Ji.floatView[0]}var Er=class{static toHalfFloat(e){return tp(e)}static fromHalfFloat(e){return np(e)}};function su(i,e,t,n){let s=ip(n);switch(t){case qc:return i*e;case $c:return i*e/s.components*s.byteLength;case jo:return i*e/s.components*s.byteLength;case ys:return i*e*2/s.components*s.byteLength;case el:return i*e*2/s.components*s.byteLength;case Yc:return i*e*3/s.components*s.byteLength;case gn:return i*e*4/s.components*s.byteLength;case tl:return i*e*4/s.components*s.byteLength;case ya:case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sa:case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case il:case rl:return Math.max(i,16)*Math.max(e,8)/4;case nl:case sl:return Math.max(i,8)*Math.max(e,8)/2;case al:case ol:case cl:case ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ll:case wa:case hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case gl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Al:case El:case Rl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Cl:case Pl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ta:case Il:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ip(i){switch(i){case On:case Gc:return{byteLength:1,components:1};case Pr:case Hc:case In:return{byteLength:2,components:1};case Jo:case Qo:return{byteLength:2,components:4};case Bn:case Ko:case Wn:return{byteLength:4,components:1};case Wc:case Xc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function cd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function rp(i){let e=new WeakMap;function t(o,c){let d=o.array,u=o.usage,f=d.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,d,u),o.onUploadCallback();let x;if(d instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)x=i.HALF_FLOAT;else if(d instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=i.SHORT;else if(d instanceof Uint32Array)x=i.UNSIGNED_INT;else if(d instanceof Int32Array)x=i.INT;else if(d instanceof Int8Array)x=i.BYTE;else if(d instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,d){let u=c.array,f=c.updateRanges;if(i.bindBuffer(d,o),f.length===0)i.bufferSubData(d,0,u);else{f.sort(s);let p=0;for(let x=1;x<f.length;x++){let y=f[p],g=f[x];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++p,f[p]=g)}f.length=p+1;for(let x=0,y=f.length;x<y;x++){let g=f[x];i.bufferSubData(d,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let d=e.get(o);if(d===void 0)e.set(o,t(o,c));else if(d.version<o.version){if(d.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,o,c),d.version=o.version}}return{get:r,remove:a,update:l}}var ap=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,op=`#ifdef USE_ALPHAHASH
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
#endif`,lp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,up=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dp=`#ifdef USE_AOMAP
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
#endif`,fp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pp=`#ifdef USE_BATCHING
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
#endif`,mp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_p=`#ifdef USE_IRIDESCENCE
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
#endif`,yp=`#ifdef USE_BUMPMAP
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
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cp=`#define PI 3.141592653589793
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
} // validated`,Pp=`vec3 transformedNormal = objectNormal;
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
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Np=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Up="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Op=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qp=`#ifdef USE_GRADIENTMAP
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
}`,Yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jp=`#ifdef USE_ANISOTROPY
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
#endif`,Qp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,em=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nm=`PhysicalMaterial material;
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
#endif`,im=`uniform sampler2D dfgLUT;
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
}`,sm=`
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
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
#endif`,am=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,om=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mm=`#if defined( USE_POINTS_UV )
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
#endif`,gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_m=`#if defined( USE_MORPHCOLORS )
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
#endif`,ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mm=`#ifdef USE_MORPHTARGETS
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
#endif`,Sm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rm=`#ifdef USE_NORMALMAP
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
#endif`,Cm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Im=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Om=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,km=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wm=`float getShadowMask() {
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
}`,Xm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,Ym=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$m=`#ifdef USE_SKINNING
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
#endif`,Zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Km=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,e0=`#ifdef USE_TRANSMISSION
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a0=`uniform sampler2D t2D;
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
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l0=`uniform float backgroundBlurriness;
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
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h0=`#include <common>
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
}`,d0=`#if DEPTH_PACKING == 3200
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
}`,f0=`#define DISTANCE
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
}`,p0=`#define DISTANCE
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`uniform float scale;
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
}`,x0=`uniform vec3 diffuse;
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
}`,_0=`#include <common>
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
}`,y0=`uniform vec3 diffuse;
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
}`,M0=`#define LAMBERT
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
}`,S0=`#define LAMBERT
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
}`,b0=`#define MATCAP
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
}`,w0=`#define MATCAP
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
}`,T0=`#define NORMAL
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
}`,A0=`#define NORMAL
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
}`,E0=`#define PHONG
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
}`,R0=`#define PHONG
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
}`,C0=`#define STANDARD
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
}`,P0=`#define STANDARD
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
}`,I0=`#define TOON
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
}`,L0=`#define TOON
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
}`,N0=`uniform float size;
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
}`,D0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,F0=`uniform vec3 color;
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
}`,O0=`uniform float rotation;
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
}`,B0=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:ap,alphahash_pars_fragment:op,alphamap_fragment:lp,alphamap_pars_fragment:cp,alphatest_fragment:up,alphatest_pars_fragment:hp,aomap_fragment:dp,aomap_pars_fragment:fp,batching_pars_vertex:pp,batching_vertex:mp,begin_vertex:gp,beginnormal_vertex:vp,bsdfs:xp,iridescence_fragment:_p,bumpmap_pars_fragment:yp,clipping_planes_fragment:Mp,clipping_planes_pars_fragment:Sp,clipping_planes_pars_vertex:bp,clipping_planes_vertex:wp,color_fragment:Tp,color_pars_fragment:Ap,color_pars_vertex:Ep,color_vertex:Rp,common:Cp,defaultnormal_vertex:Pp,displacementmap_pars_vertex:Ip,displacementmap_vertex:Lp,emissivemap_fragment:Np,emissivemap_pars_fragment:Dp,colorspace_fragment:Up,colorspace_pars_fragment:Fp,envmap_fragment:Op,envmap_common_pars_fragment:Bp,envmap_pars_fragment:zp,envmap_pars_vertex:kp,envmap_physical_pars_fragment:Jp,envmap_vertex:Vp,fog_vertex:Gp,fog_pars_vertex:Hp,fog_fragment:Wp,fog_pars_fragment:Xp,gradientmap_pars_fragment:qp,lightmap_pars_fragment:Yp,lights_lambert_fragment:$p,lights_lambert_pars_fragment:Zp,lights_pars_begin:Kp,lights_toon_fragment:Qp,lights_toon_pars_fragment:jp,lights_phong_fragment:em,lights_phong_pars_fragment:tm,lights_physical_fragment:nm,lights_physical_pars_fragment:im,lights_fragment_begin:sm,lights_fragment_maps:rm,lights_fragment_end:am,lightprobes_pars_fragment:om,logdepthbuf_fragment:lm,logdepthbuf_pars_fragment:cm,logdepthbuf_pars_vertex:um,logdepthbuf_vertex:hm,map_fragment:dm,map_pars_fragment:fm,map_particle_fragment:pm,map_particle_pars_fragment:mm,metalnessmap_fragment:gm,metalnessmap_pars_fragment:vm,morphinstance_vertex:xm,morphcolor_vertex:_m,morphnormal_vertex:ym,morphtarget_pars_vertex:Mm,morphtarget_vertex:Sm,normal_fragment_begin:bm,normal_fragment_maps:wm,normal_pars_fragment:Tm,normal_pars_vertex:Am,normal_vertex:Em,normalmap_pars_fragment:Rm,clearcoat_normal_fragment_begin:Cm,clearcoat_normal_fragment_maps:Pm,clearcoat_pars_fragment:Im,iridescence_pars_fragment:Lm,opaque_fragment:Nm,packing:Dm,premultiplied_alpha_fragment:Um,project_vertex:Fm,dithering_fragment:Om,dithering_pars_fragment:Bm,roughnessmap_fragment:zm,roughnessmap_pars_fragment:km,shadowmap_pars_fragment:Vm,shadowmap_pars_vertex:Gm,shadowmap_vertex:Hm,shadowmask_pars_fragment:Wm,skinbase_vertex:Xm,skinning_pars_vertex:qm,skinning_vertex:Ym,skinnormal_vertex:$m,specularmap_fragment:Zm,specularmap_pars_fragment:Km,tonemapping_fragment:Jm,tonemapping_pars_fragment:Qm,transmission_fragment:jm,transmission_pars_fragment:e0,uv_pars_fragment:t0,uv_pars_vertex:n0,uv_vertex:i0,worldpos_vertex:s0,background_vert:r0,background_frag:a0,backgroundCube_vert:o0,backgroundCube_frag:l0,cube_vert:c0,cube_frag:u0,depth_vert:h0,depth_frag:d0,distance_vert:f0,distance_frag:p0,equirect_vert:m0,equirect_frag:g0,linedashed_vert:v0,linedashed_frag:x0,meshbasic_vert:_0,meshbasic_frag:y0,meshlambert_vert:M0,meshlambert_frag:S0,meshmatcap_vert:b0,meshmatcap_frag:w0,meshnormal_vert:T0,meshnormal_frag:A0,meshphong_vert:E0,meshphong_frag:R0,meshphysical_vert:C0,meshphysical_frag:P0,meshtoon_vert:I0,meshtoon_frag:L0,points_vert:N0,points_frag:D0,shadow_vert:U0,shadow_frag:F0,sprite_vert:O0,sprite_frag:B0},Ca=class extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new sa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ks(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:Di});r.uniforms.tEquirect.value=t;let a=new Ut(s,r),l=t.minFilter;return t.minFilter===Pn&&(t.minFilter=Wt),new Ar(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ul=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ar(1,10,null),this._boxMesh=new Ut(new ks(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ts||e.mapping===_s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fl(i,e,t){return new Ca(i,{minFilter:Pn,generateMipmaps:e,type:In,colorSpace:Us,depthBuffer:t})}function Nr(i,e,t){return new Fn({name:i,uniforms:e,vertexShader:Tt.cube_vert,fragmentShader:t,side:En,blending:Di,depthTest:!1,depthWrite:!1})}function Gh(i){return Nr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hh(i){return Nr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var z0=256,Wh=256,k0=512,du=class{constructor(e){this._cubeMapGenerator=new Ul(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ll(6/r),16),z0),l=Math.min(2*a,Wh),o=2/l,c=2/a,d=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Fl(a,!1,!1),n.texture.minFilter=Wt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=V0());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(d*d),f.level.value=Math.log2(u.width/l),f.sourceSize.value=l,f.radius.value=a>16?Math.ceil(4*d/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ts||e.mapping===_s?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ll(s),Wh),k0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function V0(){return Nr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var He={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},Bi={basic:{uniforms:Ln([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:Ln([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new St(0)},envMapIntensity:{value:1}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:Ln([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:Ln([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:Ln([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new St(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:Ln([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:Ln([He.points,He.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:Ln([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:Ln([He.common,He.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:Ln([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:Ln([He.sprite,He.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distance:{uniforms:Ln([He.common,He.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distance_vert,fragmentShader:Tt.distance_frag},shadow:{uniforms:Ln([He.lights,He.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};Bi.physical={uniforms:Ln([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var Nl={r:0,b:0,g:0},G0=new Et,ud=new pt;ud.set(-1,0,0,0,1,0,0,0,1);function H0(i,e,t,n,s,r){let a=new St(0),l=s===!0?0:1,o,c,d=null,u=0,f=null,p=new WeakMap,x=null;function y(E){let w=E.isScene===!0?E.background:null;if(w&&w.isTexture){let m=w.mapping;(m===ts||m===_s||m===xa||m===_a)&&E.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(E):w=e.get(w)}return w}function g(E){let w=E.background,m=p.get(E);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},p.set(E,m));let b=E.backgroundBlurriness;if(m.texture!==w||m.version!==w.pmremVersion||m.blurriness!==b){let P=w.image;if(!(P&&(w.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;x===null&&(x=new du(i)),m.renderTarget=x.fromTexture(w,b,m.renderTarget),m.texture!==w&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),w.addEventListener("dispose",m.onTextureDispose),m.texture=w),m.version=w.pmremVersion,m.blurriness=b}return m.renderTarget.texture}function v(E){let w=!1,m=y(E);m===null?R(a,l):m&&m.isColor&&(R(m,1),w=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(E,w){let m=y(w);m&&m.isCubeTexture?(c===void 0&&(c=new Ut(new ks(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:Ys(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(G0.makeRotationFromEuler(w.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ud),c.material.toneMapped=Ct.getTransfer(m.colorSpace)!==Ft,(d!==m||u!==m.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=m,u=m.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(o===void 0&&(o=new Ut(new wn(2,2),new Fn({name:"BackgroundMaterial",uniforms:Ys(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=m,o.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,o.material.toneMapped=Ct.getTransfer(m.colorSpace)!==Ft,m.matrixAutoUpdate===!0&&m.updateMatrix(),o.material.uniforms.uvTransform.value.copy(m.matrix),(d!==m||u!==m.version||f!==i.toneMapping)&&(o.material.needsUpdate=!0,d=m,u=m.version,f=i.toneMapping),o.layers.enableAll(),E.unshift(o,o.geometry,o.material,0,0,null))}function R(E,w){E.getRGB(Nl,tu(i)),t.buffers.color.setClear(Nl.r,Nl.g,Nl.b,w,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),p=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(E,w=1){a.set(E),l=w,R(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,R(a,l)},render:v,addToRenderList:S,dispose:_}}function W0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function l(L,z,U,k,H){let W=!1,B=u(L,k,U,z);r!==B&&(r=B,c(r.object)),W=p(L,k,U,H),W&&x(L,k,U,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,_(L,z,U,k),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function o(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function d(L){return i.deleteVertexArray(L)}function u(L,z,U,k){let H=k.wireframe===!0,W=n[z.id];W===void 0&&(W={},n[z.id]=W);let B=L.isInstancedMesh===!0?L.id:0,Q=W[B];Q===void 0&&(Q={},W[B]=Q);let G=Q[U.id];G===void 0&&(G={},Q[U.id]=G);let j=G[H];return j===void 0&&(j=f(o()),G[H]=j),j}function f(L){let z=[],U=[],k=[];for(let H=0;H<t;H++)z[H]=0,U[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:U,attributeDivisors:k,object:L,attributes:{},index:null}}function p(L,z,U,k){let H=r.attributes,W=z.attributes,B=0,Q=U.getAttributes();for(let G in Q)if(Q[G].location>=0){let ce=H[G],be=W[G];if(be===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(be=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(be=L.instanceColor)),ce===void 0||ce.attribute!==be||be&&ce.data!==be.data)return!0;B++}return r.attributesNum!==B||r.index!==k}function x(L,z,U,k){let H={},W=z.attributes,B=0,Q=U.getAttributes();for(let G in Q)if(Q[G].location>=0){let ce=W[G];ce===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(ce=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(ce=L.instanceColor));let be={};be.attribute=ce,ce&&ce.data&&(be.data=ce.data),H[G]=be,B++}r.attributes=H,r.attributesNum=B,r.index=k}function y(){let L=r.newAttributes;for(let z=0,U=L.length;z<U;z++)L[z]=0}function g(L){v(L,0)}function v(L,z){let U=r.newAttributes,k=r.enabledAttributes,H=r.attributeDivisors;U[L]=1,k[L]===0&&(i.enableVertexAttribArray(L),k[L]=1),H[L]!==z&&(i.vertexAttribDivisor(L,z),H[L]=z)}function S(){let L=r.newAttributes,z=r.enabledAttributes;for(let U=0,k=z.length;U<k;U++)z[U]!==L[U]&&(i.disableVertexAttribArray(U),z[U]=0)}function R(L,z,U,k,H,W,B){B===!0?i.vertexAttribIPointer(L,z,U,H,W):i.vertexAttribPointer(L,z,U,k,H,W)}function _(L,z,U,k){y();let H=k.attributes,W=U.getAttributes(),B=z.defaultAttributeValues;for(let Q in W){let G=W[Q];if(G.location>=0){let j=H[Q];if(j===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(j=L.instanceColor)),j!==void 0){let ce=j.normalized,be=j.itemSize,qe=e.get(j);if(qe===void 0)continue;let te=qe.buffer,we=qe.type,Le=qe.bytesPerElement,We=we===i.INT||we===i.UNSIGNED_INT||j.gpuType===Ko;if(j.isInterleavedBufferAttribute){let Te=j.data,Ye=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,Xe=j.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let Ee=0;Ee<G.locationSize;Ee++)v(G.location+Ee,Te.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let Ee=0;Ee<G.locationSize;Ee++)g(G.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Ee=0;Ee<G.locationSize;Ee++)R(G.location+Ee,be/G.locationSize,we,ce,Ye*Le,(Xe+be/G.locationSize*Ee)*Le,We)}else{if(j.isInstancedBufferAttribute){for(let Te=0;Te<G.locationSize;Te++)v(G.location+Te,j.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Te=0;Te<G.locationSize;Te++)g(G.location+Te);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Te=0;Te<G.locationSize;Te++)R(G.location+Te,be/G.locationSize,we,ce,be*Le,be/G.locationSize*Te*Le,We)}}else if(B!==void 0){let ce=B[Q];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(G.location,ce);break;case 3:i.vertexAttrib3fv(G.location,ce);break;case 4:i.vertexAttrib4fv(G.location,ce);break;default:i.vertexAttrib1fv(G.location,ce)}}}}S()}function E(){P();for(let L in n){let z=n[L];for(let U in z){let k=z[U];for(let H in k){let W=k[H];for(let B in W)d(W[B].object),delete W[B];delete k[H]}}delete n[L]}}function w(L){if(n[L.id]===void 0)return;let z=n[L.id];for(let U in z){let k=z[U];for(let H in k){let W=k[H];for(let B in W)d(W[B].object),delete W[B];delete k[H]}}delete n[L.id]}function m(L){for(let z in n){let U=n[z];for(let k in U){let H=U[k];if(H[L.id]===void 0)continue;let W=H[L.id];for(let B in W)d(W[B].object),delete W[B];delete H[L.id]}}}function b(L){for(let z in n){let U=n[z],k=L.isInstancedMesh===!0?L.id:0,H=U[k];if(H!==void 0){for(let W in H){let B=H[W];for(let Q in B)d(B[Q].object),delete B[Q];delete H[W]}delete U[k],Object.keys(U).length===0&&delete n[z]}}}function P(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:P,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:g,disableUnusedAttributes:S}}function X0(i,e,t){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),t.update(c,n,1)}function a(o,c,d){d!==0&&(i.drawArraysInstanced(n,o,c,d),t.update(c,n,d))}function l(o,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,d);let f=0;for(let p=0;p<d;p++)f+=c[p];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function q0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==gn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(m){let b=m===In&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==On&&m!==Wn&&!b&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=o(c);d!==c&&(ut("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:S,maxVaryings:R,maxFragmentUniforms:_,maxSamples:E,samples:w}}function Y0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new vi,l=new pt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=d(u,f,0)},this.setState=function(u,f,p){let x=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,v=i.get(u);if(!s||x===null||x.length===0||r&&!g)r?d(null):c();else{let S=r?0:n,R=S*4,_=v.clippingState||null;o.value=_,_=d(x,f,R,p);for(let E=0;E!==R;++E)_[E]=t[E];v.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,f,p,x){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=o.value,x!==!0||g===null){let v=p+y*4,S=f.matrixWorldInverse;l.getNormalMatrix(S),(g===null||g.length<v)&&(g=new Float32Array(v));for(let R=0,_=p;R!==y;++R,_+=4)a.copy(u[R]).applyMatrix4(S,l),a.normal.toArray(g,_),g[_+3]=a.constant}o.value=g,o.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var Xh=256,$0=3,Z0=20,hd=256,dd=16,K0=3,J0=new N,Q0=new St,Ol=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ul(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=J0}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let u=o.autoClear,f=o.autoClearColor,p=o.autoClearDepth,x=o.autoClearStencil,y=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,y===null&&(e.background=o.getClearColor(Q0));let g=new Ar(n,s,d);return g.position.copy(l),g.update(o,e),o.autoClear=u,o.autoClearColor=f,o.autoClearDepth=p,o.autoClearStencil=x,e.background=y,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xh,Ll(e))}_fromTexture(e,t){e.mapping===ts||e.mapping===_s?this._setSize(e.image.length===0?Xh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Fl(e,!1,!1),n=Math.log2(e)-$0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=j0(),this._integrationMaterial=eg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/dd);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-K0)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(hd*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=tg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function j0(){return Nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hd}u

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
	`)}function eg(){return Nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dd}},`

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
	`)}function tg(){return Nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Z0}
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
	`)}function ng(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===xa||p===_a)if(e.has(f)){let x=e.get(f).texture;return l(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let y=new Ca(x.height);return y.fromEquirectangularTexture(i,f),e.set(f,y),f.addEventListener("dispose",c),l(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,x=p===xa||p===_a,y=p===ts||p===_s;if(x||y){let g=t.get(f),v=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==v)return n===null&&(n=new Ol(i)),g=x?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let S=f.image;return x&&S&&S.height>0||y&&S&&o(S)?(n===null&&(n=new Ol(i)),g=x?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",d),g.texture):null}}}return f}function l(f,p){return p===xa?f.mapping=ts:p===_a&&(f.mapping=_s),f}function o(f){let p=0,x=6;for(let y=0;y<x;y++)f[y]!==void 0&&p++;return p===x}function c(f){let p=f.target;p.removeEventListener("dispose",c);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function d(f){let p=f.target;p.removeEventListener("dispose",d);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function ig(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ri("WebGLRenderer: "+n+" extension not supported."),s}}}function sg(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function l(x){o(x.target)}function o(x){x.index!==null&&e.remove(x.index);for(let g in x.attributes)e.remove(x.attributes[g]);x.removeEventListener("dispose",l),delete s[x.id],a.unregister(x);let y=r.get(x);y&&(e.remove(y),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,y){return s[y.id]!==void 0||(y.addEventListener("dispose",l),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function d(x){let y=x.attributes;for(let g in y)e.update(y[g],i.ARRAY_BUFFER)}function u(x){let y=x.index,g=x.attributes.position,v=0;if(g===void 0)return;let S=y!==null?y.count:g.count-1,R=g.count>=65535?na:ta,_=new R(Math.ceil(S/3)*6,1),E=_.array;if(y!==null){let m=y.array;v=y.version;for(let b=0,P=0;b<S;b+=3){let C=m[b+0],L=m[b+1],z=m[b+2];E[P++]=C,E[P++]=L,E[P++]=L,E[P++]=z,E[P++]=z,E[P++]=C}}else{v=g.version;for(let m=0,b=0;m<S;m+=3){let P=m+0,C=m+1,L=m+2;E[b++]=P,E[b++]=C,E[b++]=C,E[b++]=L,E[b++]=L,E[b++]=P}}_.version=v;let w=r.get(x);w&&e.remove(w),r.set(x,_)}function f(x){let y=r.get(x);if(y){let g=x.index;g!==null&&y.version<g.version&&u(x)}else u(x);return r.get(x)}function p(){for(let x in s){let y=s[x].deref();y!==void 0&&o(y)}}return{get:c,update:d,getWireframeAttribute:f,dispose:p}}function rg(i,e,t){let n;function s(u){n=u}let r,a;function l(u){r=u.type,a=u.bytesPerElement}function o(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,u*a,p),t.update(f,n,p))}function d(u,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let y=0;for(let g=0;g<p;g++)y+=f[g];t.update(y,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=d}function ag(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:ct("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function og(i,e,t){let n=new WeakMap,s=new dt;function r(a,l,o){let c=a.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=d!==void 0?d.length:0,f=n.get(l);if(f===void 0||f.count!==u){let P=function(){m.dispose(),n.delete(l),l.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let p=l.morphAttributes.position!==void 0,x=l.morphAttributes.normal!==void 0,y=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],v=l.morphAttributes.normal||[],S=l.morphAttributes.color||[],R=0;p===!0&&(R=1),x===!0&&(R=2),y===!0&&(R=3);let _=l.attributes.position.count*R,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*E*4*u),m=new Fs(w,_,E,u);m.type=Wn,m.needsUpdate=!0;let b=R*4;for(let C=0;C<u;C++){let L=g[C],z=v[C],U=S[C],k=_*E*4*C;for(let H=0;H<L.count;H++){let W=H*b;p===!0&&(s.fromBufferAttribute(L,H),w[k+W+0]=s.x,w[k+W+1]=s.y,w[k+W+2]=s.z,w[k+W+3]=0),x===!0&&(s.fromBufferAttribute(z,H),w[k+W+4]=s.x,w[k+W+5]=s.y,w[k+W+6]=s.z,w[k+W+7]=0),y===!0&&(s.fromBufferAttribute(U,H),w[k+W+8]=s.x,w[k+W+9]=s.y,w[k+W+10]=s.z,w[k+W+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:m,size:new xe(_,E)},n.set(l,f),l.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let x=l.morphTargetsRelative?1:1-p;o.getUniforms().setValue(i,"morphTargetBaseInfluence",x),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function lg(i,e,t,n,s){let r=new WeakMap;function a(c){let d=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==d&&(e.update(f),r.set(f,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return f}function l(){r=new WeakMap}function o(c){let d=c.target;d.removeEventListener("dispose",o),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:l}}var cg={[Nc]:"LINEAR_TONE_MAPPING",[Dc]:"REINHARD_TONE_MAPPING",[Uc]:"CINEON_TONE_MAPPING",[Fc]:"ACES_FILMIC_TONE_MAPPING",[Bc]:"AGX_TONE_MAPPING",[zc]:"NEUTRAL_TONE_MAPPING",[Oc]:"CUSTOM_TONE_MAPPING"};function ug(i,e,t,n,s,r){let a=new bn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,d=new kt;d.setAttribute("position",new Lt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Lt([0,2,0,0,2,0],2));let u=new Do({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ut(d,u),p=new Tr(-1,1,1,-1,0,1),x=null,y=null,g=!1,v,S=null,R=[],_=!1,E=performance.now();this.setSize=function(w,m){a.setSize(w,m),l!==null&&l.setSize(w,m),o!==null&&o.setSize(w,m);for(let b=0;b<R.length;b++){let P=R[b];P.setSize&&P.setSize(w,m)}},this.setEffects=function(w){R=w,_=R.length>0&&R[0].isRenderPass===!0;let m=a.width,b=a.height;R.length>0&&l===null&&(l=new bn(m,b,{type:In,depthBuffer:!1,stencilBuffer:!1}),o=new bn(m,b,{type:In,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&R.some(C=>C.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Qn(m,b),r===!0&&(c.format=Fi,c.type=qs)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let C=0;C<R.length;C++){let L=R[C];L.setSize&&L.setSize(m,b),P&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(w,m){if(g||w.toneMapping===Ui&&R.length===0)return!1;if(S=m,m!==null){let b=m.width,P=m.height;(a.width!==b||a.height!==P)&&this.setSize(b,P)}return _===!1&&w.setRenderTarget(a),v=w.toneMapping,w.toneMapping=Ui,!0},this.hasRenderPass=function(){return _},this.end=function(w){w.toneMapping=v,g=!0;let m=performance.now(),b=(m-E)/1e3;E=m;let P=a,C=l;for(let L=0;L<R.length;L++){let z=R[L];z.enabled!==!1&&(z.render(w,C,P,b),z.needsSwap!==!1&&(P=C,C=C===l?o:l))}if(x!==w.outputColorSpace||y!==w.toneMapping){x=w.outputColorSpace,y=w.toneMapping,u.defines={},Ct.getTransfer(x)===Ft&&(u.defines.SRGB_TRANSFER="");let L=cg[y];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,w.setRenderTarget(S),w.render(f,p),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),d.dispose(),u.dispose()}}var fd=new An,pd=new Qn(1,1),md=new ra(1),gd=new Fs,vd=new _r,xd=new sa,qh=[],Yh=[],$h=new Float32Array(16),Zh=new Float32Array(9),Kh=new Float32Array(4);function Dr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=qh[s];if(r===void 0&&(r=new Float32Array(s),qh[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function _n(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function yn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function zl(i,e){let t=Yh[e];t===void 0&&(t=new Int32Array(e),Yh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function hg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2fv(this.addr,e),yn(t,e)}}function fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_n(t,e))return;i.uniform3fv(this.addr,e),yn(t,e)}}function pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4fv(this.addr,e),yn(t,e)}}function mg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),yn(t,e)}else{if(_n(t,n))return;Kh.set(n),i.uniformMatrix2fv(this.addr,!1,Kh),yn(t,n)}}function gg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),yn(t,e)}else{if(_n(t,n))return;Zh.set(n),i.uniformMatrix3fv(this.addr,!1,Zh),yn(t,n)}}function vg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),yn(t,e)}else{if(_n(t,n))return;$h.set(n),i.uniformMatrix4fv(this.addr,!1,$h),yn(t,n)}}function xg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2iv(this.addr,e),yn(t,e)}}function yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3iv(this.addr,e),yn(t,e)}}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4iv(this.addr,e),yn(t,e)}}function Sg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2uiv(this.addr,e),yn(t,e)}}function wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3uiv(this.addr,e),yn(t,e)}}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4uiv(this.addr,e),yn(t,e)}}function kl(i){return i.version===0&&(i.compareFunction=Jc,i.needsUpdate=!0),i}function Ag(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=kl(pd):r=fd,t.setTexture2D(e||r,s)}function Eg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||vd,s)}function Rg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=kl(md):r=xd,t.setTextureCube(e||r,s)}function Cg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||gd,s)}function Pg(i){switch(i){case 5126:return hg;case 35664:return dg;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return vg;case 5124:case 35670:return xg;case 35667:case 35671:return _g;case 35668:case 35672:return yg;case 35669:case 35673:return Mg;case 5125:return Sg;case 36294:return bg;case 36295:return wg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ag;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Cg}}function Ig(i,e){i.uniform1fv(this.addr,e)}function Lg(i,e){let t=Dr(e,this.size,2);i.uniform2fv(this.addr,t)}function Ng(i,e){let t=Dr(e,this.size,3);i.uniform3fv(this.addr,t)}function Dg(i,e){let t=Dr(e,this.size,4);i.uniform4fv(this.addr,t)}function Ug(i,e){let t=Dr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Fg(i,e){let t=Dr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Og(i,e){let t=Dr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Bg(i,e){i.uniform1iv(this.addr,e)}function zg(i,e){i.uniform2iv(this.addr,e)}function kg(i,e){i.uniform3iv(this.addr,e)}function Vg(i,e){i.uniform4iv(this.addr,e)}function Gg(i,e){i.uniform1uiv(this.addr,e)}function Hg(i,e){i.uniform2uiv(this.addr,e)}function Wg(i,e){i.uniform3uiv(this.addr,e)}function Xg(i,e){i.uniform4uiv(this.addr,e)}function qg(i,e,t){let n=this.cache,s=e.length,r=zl(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=kl(pd):a=fd;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function Yg(i,e,t){let n=this.cache,s=e.length,r=zl(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||vd,r[a])}function $g(i,e,t){let n=this.cache,s=e.length,r=zl(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=kl(md):a=xd;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function Zg(i,e,t){let n=this.cache,s=e.length,r=zl(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||gd,r[a])}function Kg(i){switch(i){case 5126:return Ig;case 35664:return Lg;case 35665:return Ng;case 35666:return Dg;case 35674:return Ug;case 35675:return Fg;case 35676:return Og;case 5124:case 35670:return Bg;case 35667:case 35671:return zg;case 35668:case 35672:return kg;case 35669:case 35673:return Vg;case 5125:return Gg;case 36294:return Hg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return Zg}}var fu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Pg(t.type)}},pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kg(t.type)}},mu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},uu=/(\w+)(\])?(\[|\.)?/g;function Jh(i,e){i.seq.push(e),i.map[e.id]=e}function Jg(i,e,t){let n=i.name,s=n.length;for(uu.lastIndex=0;;){let r=uu.exec(n),a=uu.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){Jh(t,c===void 0?new fu(l,i,e):new pu(l,i,e));break}else{let u=t.map[l];u===void 0&&(u=new mu(l),Jh(t,u)),t=u}}}var Lr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),o=e.getUniformLocation(t,l.name);Jg(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Qh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Qg=37297,jg=0;function ev(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var jh=new pt;function tv(i){Ct._getMatrix(jh,Ct.workingColorSpace,i);let e=`mat3( ${jh.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(i)){case Kr:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ed(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ev(i.getShaderSource(e),l)}else return r}function nv(i,e){let t=tv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var iv={[Nc]:"Linear",[Dc]:"Reinhard",[Uc]:"Cineon",[Fc]:"ACESFilmic",[Bc]:"AgX",[zc]:"Neutral",[Oc]:"Custom"};function sv(i,e){let t=iv[e];return t===void 0?(ut("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dl=new N;function rv(){Ct.getLuminanceCoefficients(Dl);let i=Dl.x.toFixed(4),e=Dl.y.toFixed(4),t=Dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function av(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function ov(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function lv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function Ra(i){return i!==""}function td(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function nd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function gu(i){return i.replace(cv,uv)}function uv(i,e){let t=Tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gu(t)}var hv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function id(i){return i.replace(hv,dv)}function dv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var fv={[va]:"SHADOWMAP_TYPE_PCF",[Rr]:"SHADOWMAP_TYPE_VSM"};function pv(i){return fv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mv={[_s]:"ENVMAP_MODE_REFRACTION"};function gv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":mv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vv={[Lc]:"ENVMAP_BLENDING_MULTIPLY",[xh]:"ENVMAP_BLENDING_MIX",[_h]:"ENVMAP_BLENDING_ADD"};function xv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":vv[i.combine]||"ENVMAP_BLENDING_NONE"}function _v(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,o=pv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=gv(t),u=xv(t),f=av(t),p=ov(r),x=s.createProgram(),y,g,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ra).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ra).join(`
`),g.length>0&&(g+=`
`)):(y=[sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),g=[sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?Tt.tonemapping_pars_fragment:"",t.toneMapping!==Ui?sv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,nv("linearToOutputTexel",t.outputColorSpace),rv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ra).join(`
`)),a=gu(a),a=td(a,t),a=nd(a,t),l=gu(l),l=td(l,t),l=nd(l,t),a=id(a),l=id(l),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Ms?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ms?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=v+y+a,R=v+g+l,_=Qh(s,s.VERTEX_SHADER,S),E=Qh(s,s.FRAGMENT_SHADER,R);s.attachShader(x,_),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(C){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",z=s.getShaderInfoLog(_)||"",U=s.getShaderInfoLog(E)||"",k=L.trim(),H=z.trim(),W=U.trim(),B=!0,Q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,_,E);else{let G=ed(s,_,"vertex"),j=ed(s,E,"fragment");ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+G+`
`+j)}else k!==""?ut("WebGLProgram: Program Info Log:",k):(H===""||W==="")&&(Q=!1);Q&&(C.diagnostics={runnable:B,programLog:k,vertexShader:{log:H,prefix:y},fragmentShader:{log:W,prefix:g}})}s.deleteShader(_),s.deleteShader(E),m=new Lr(s,x),b=lv(s,x)}let m;this.getUniforms=function(){return m===void 0&&w(this),m};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(x,Qg)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=E,this}var yv=0,vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xu(e),t.set(e,n)),n}},xu=class{constructor(e){this.id=yv++,this.code=e,this.usedTimes=0}};function Mv(i){return i===ys||i===wa||i===Ta}function Sv(i,e,t,n,s,r){let a=new jr,l=new vu,o=new Set,c=[],d=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return o.add(m),m===0?"uv":`uv${m}`}function x(m,b,P,C,L,z){let U=C.fog,k=L.geometry,H=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?C.environment:null,W=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,B=e.get(m.envMap||H,W),Q=f[m.type],G=n.precision;m.precision!==null&&(G=n.getMaxPrecision(m.precision),G!==m.precision&&ut("WebGLProgram.getParameters:",m.precision,"not supported, using",G,"instead."));let j=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ce=j!==void 0?j.length:0,be=0;k.morphAttributes.position!==void 0&&(be=1),k.morphAttributes.normal!==void 0&&(be=2),k.morphAttributes.color!==void 0&&(be=3);let qe,te,we,Le;if(Q){let Ue=Bi[Q];qe=Ue.vertexShader,te=Ue.fragmentShader}else{qe=m.vertexShader,te=m.fragmentShader;let Ue=l.getVertexShaderStage(m),xt=l.getFragmentShaderStage(m);l.update(m,Ue,xt),we=Ue.id,Le=xt.id}let We=i.getRenderTarget(),Te=i.state.buffers.depth.getReversed(),Ye=L.isInstancedMesh===!0,Xe=L.isBatchedMesh===!0,Ee=!!m.map,Ae=!!m.matcap,Re=!!B,$=Re&&B.isPMREMTexture===!0,le=!!m.aoMap,ue=!!m.lightMap,Me=!!m.bumpMap&&m.wireframe===!1,oe=!!m.normalMap,Ne=!!m.displacementMap,Ce=!!m.emissiveMap,Be=!!m.metalnessMap,ke=!!m.roughnessMap,et=m.anisotropy>0,D=m.clearcoat>0,_t=m.diffuseRoughness>0,tt=m.dispersion>0,J=m.retroreflectivity>0,q=m.iridescence>0,pe=m.sheen>0,he=m.transmission>0,fe=et&&!!m.anisotropyMap,T=D&&!!m.clearcoatMap,M=D&&!!m.clearcoatNormalMap,V=D&&!!m.clearcoatRoughnessMap,ne=_t&&!!m.diffuseRoughnessMap,re=q&&!!m.iridescenceMap,ae=q&&!!m.iridescenceThicknessMap,me=pe&&!!m.sheenColorMap,Z=pe&&!!m.sheenRoughnessMap,ie=!!m.specularMap,ve=!!m.specularColorMap,ye=!!m.specularIntensityMap,I=he&&!!m.transmissionMap,se=he&&!!m.thicknessMap,ge=!!m.gradientMap,Se=!!m.alphaMap,De=m.alphaTest>0,ze=!!m.alphaHash,lt=!!m.extensions,_e=Ui;m.toneMapped&&(We===null||We.isXRRenderTarget===!0)&&(_e=i.toneMapping);let vt=$?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Je={shaderID:Q,shaderType:m.type,shaderName:m.name,vertexShader:qe,fragmentShader:te,defines:m.defines,customVertexShaderID:we,customFragmentShaderID:Le,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:G,batching:Xe,batchingColor:Xe&&L._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&L.instanceColor!==null,instancingMorph:Ye&&L.morphTexture!==null,outputColorSpace:We===null?i.outputColorSpace:We.isXRRenderTarget===!0?We.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ee,matcap:Ae,envMap:Re,envMapMode:Re&&B.mapping,envMapPMREM:$,envMapMaxLod:$?vt.length-1:null,envMapSize:$?vt[0].width:null,aoMap:le,lightMap:ue,bumpMap:Me,normalMap:oe,displacementMap:Ne,emissiveMap:Ce,normalMapObjectSpace:oe&&m.normalMapType===Sh,normalMapTangentSpace:oe&&m.normalMapType===Zc,packedNormalMap:oe&&m.normalMapType===Zc&&Mv(m.normalMap.format),metalnessMap:Be,roughnessMap:ke,anisotropy:et,anisotropyMap:fe,clearcoat:D,clearcoatMap:T,clearcoatNormalMap:M,clearcoatRoughnessMap:V,diffuseRoughness:_t,diffuseRoughnessMap:ne,dispersion:tt,retroreflection:J,iridescence:q,iridescenceMap:re,iridescenceThicknessMap:ae,sheen:pe,sheenColorMap:me,sheenRoughnessMap:Z,specularMap:ie,specularColorMap:ve,specularIntensityMap:ye,transmission:he,transmissionMap:I,thicknessMap:se,gradientMap:ge,opaque:m.transparent===!1&&m.blending===Cr&&m.alphaToCoverage===!1,alphaMap:Se,alphaTest:De,alphaHash:ze,combine:m.combine,mapUv:Ee&&p(m.map.channel),aoMapUv:le&&p(m.aoMap.channel),lightMapUv:ue&&p(m.lightMap.channel),bumpMapUv:Me&&p(m.bumpMap.channel),normalMapUv:oe&&p(m.normalMap.channel),displacementMapUv:Ne&&p(m.displacementMap.channel),emissiveMapUv:Ce&&p(m.emissiveMap.channel),metalnessMapUv:Be&&p(m.metalnessMap.channel),roughnessMapUv:ke&&p(m.roughnessMap.channel),anisotropyMapUv:fe&&p(m.anisotropyMap.channel),clearcoatMapUv:T&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:re&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:me&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(m.sheenRoughnessMap.channel),specularMapUv:ie&&p(m.specularMap.channel),specularColorMapUv:ve&&p(m.specularColorMap.channel),specularIntensityMapUv:ye&&p(m.specularIntensityMap.channel),transmissionMapUv:I&&p(m.transmissionMap.channel),thicknessMapUv:se&&p(m.thicknessMap.channel),alphaMapUv:Se&&p(m.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(oe||et),vertexNormals:!!k.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(Ee||Se),fog:!!U,useFog:m.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||k.attributes.normal===void 0&&oe===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Te,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:be,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(Ue=>Ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:Ee&&m.map.isVideoTexture===!0&&Ct.getTransfer(m.map.colorSpace)===Ft,decodeVideoTextureEmissive:Ce&&m.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(m.emissiveMap.colorSpace)===Ft,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Nt,flipSided:m.side===En,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:lt&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&m.extensions.multiDraw===!0||Xe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Je.vertexUv1s=o.has(1),Je.vertexUv2s=o.has(2),Je.vertexUv3s=o.has(3),o.clear(),Je}function y(m){let b=[];if(m.shaderID?b.push(m.shaderID):(b.push(m.customVertexShaderID),b.push(m.customFragmentShaderID)),m.defines!==void 0)for(let P in m.defines)b.push(P),b.push(m.defines[P]);return m.isRawShaderMaterial===!1&&(g(b,m),v(b,m)),b.push(m.customProgramCacheKey),b.join()}function g(m,b){m.push(b.precision),m.push(b.outputColorSpace),m.push(b.envMapMode),m.push(b.envMapPMREM),m.push(b.envMapMaxLod),m.push(b.envMapSize),m.push(b.mapUv),m.push(b.alphaMapUv),m.push(b.lightMapUv),m.push(b.aoMapUv),m.push(b.bumpMapUv),m.push(b.normalMapUv),m.push(b.displacementMapUv),m.push(b.emissiveMapUv),m.push(b.metalnessMapUv),m.push(b.roughnessMapUv),m.push(b.anisotropyMapUv),m.push(b.clearcoatMapUv),m.push(b.clearcoatNormalMapUv),m.push(b.clearcoatRoughnessMapUv),m.push(b.diffuseRoughnessMapUv),m.push(b.iridescenceMapUv),m.push(b.iridescenceThicknessMapUv),m.push(b.sheenColorMapUv),m.push(b.sheenRoughnessMapUv),m.push(b.specularMapUv),m.push(b.specularColorMapUv),m.push(b.specularIntensityMapUv),m.push(b.transmissionMapUv),m.push(b.thicknessMapUv),m.push(b.combine),m.push(b.fogExp2),m.push(b.sizeAttenuation),m.push(b.morphTargetsCount),m.push(b.numSunLights),m.push(b.numDirLights),m.push(b.numPointLights),m.push(b.numSpotLights),m.push(b.numSpotLightMaps),m.push(b.numHemiLights),m.push(b.numRectAreaLights),m.push(b.numSunLightShadows),m.push(b.numDirLightShadows),m.push(b.numPointLightShadows),m.push(b.numSpotLightShadows),m.push(b.numSpotLightShadowsWithMaps),m.push(b.numLightProbeGrids),m.push(b.shadowMapType),m.push(b.toneMapping),m.push(b.numClippingPlanes),m.push(b.numClipIntersection),m.push(b.depthPacking)}function v(m,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function S(m){let b=f[m.type],P;if(b){let C=Bi[b];P=zh.clone(C.uniforms)}else P=m.uniforms;return P}function R(m,b){let P=d.get(b);return P!==void 0?++P.usedTimes:(P=new _v(i,b,m,s),c.push(P),d.set(b,P)),P}function _(m){if(--m.usedTimes===0){let b=c.indexOf(m);c[b]=c[c.length-1],c.pop(),d.delete(m.cacheKey),m.destroy()}}function E(m){l.remove(m)}function w(){l.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:S,acquireProgram:R,releaseProgram:_,releaseShaderCache:E,programs:c,dispose:w}}function bv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function wv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function rd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ad(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function l(f,p,x,y,g,v){let S=i[e];return S===void 0?(S={id:f.id,object:f,geometry:p,material:x,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:g,group:v},i[e]=S):(S.id=f.id,S.object=f,S.geometry=p,S.material=x,S.materialVariant=a(f),S.groupOrder=y,S.renderOrder=f.renderOrder,S.z=g,S.group=v),e++,S}function o(f,p,x,y,g,v,S){S.reversedDepth===!0&&(g=-g);let R=l(f,p,x,y,g,v);x.transmission>0?n.push(R):x.transparent===!0?s.push(R):t.push(R)}function c(f,p,x,y,g,v){let S=l(f,p,x,y,g,v);x.transmission>0?n.unshift(S):x.transparent===!0?s.unshift(S):t.unshift(S)}function d(f,p){t.length>1&&t.sort(f||wv),n.length>1&&n.sort(p||rd),s.length>1&&s.sort(p||rd)}function u(){for(let f=e,p=i.length;f<p;f++){let x=i[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:d}}function Tv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new ad,i.set(n,[a])):s>=r.length?(a=new ad,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Av(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new St};break;case"SpotLight":t={position:new N,direction:new N,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new St,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new St,groundColor:new St};break;case"RectAreaLight":t={color:new St,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function Ev(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Rv=0;function Cv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Pv(i){let e=new Av,t=Ev(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new Et,a=new Et;function l(c){let d=0,u=0,f=0,p=0,x=0,y=0,g=0,v=0,S=0,R=0,_=0,E=0,w=0,m=0,b=0,P=0;c.sort(Cv);for(let L=0,z=c.length;L<z;L++){let U=c[L],k=U.color,H=U.intensity,W=U.distance,B=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===ys?B=U.shadow.map.texture:B=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)d+=k.r*H,u+=k.g*H,f+=k.b*H;else if(U.isSunLight){let Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let G=U.shadow,j=t.get(U);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[x]=j,n.sunShadowMap[x]=B;let ce=G.getViewportCount();for(let be=0;be<ce;be++)n.sunShadowMatrix[y+be]=G.getMatrix(be),n.sunShadowCascade[y+be]=G._cascadeData[be];y+=ce,x++}n.sun[p]=Q,p++}else if(U.isDirectionalLight){let Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let G=U.shadow,j=t.get(U);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,n.directionalShadow[g]=j,n.directionalShadowMap[g]=B,n.directionalShadowMatrix[g]=U.shadow.matrix,E++}n.directional[g]=Q,g++}else if(U.isSpotLight){let Q=e.get(U);Q.position.setFromMatrixPosition(U.matrixWorld),Q.color.copy(k).multiplyScalar(H),Q.distance=W,Q.coneCos=Math.cos(U.angle),Q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Q.decay=U.decay,n.spot[S]=Q;let G=U.shadow;if(U.map&&(n.spotLightMap[b]=U.map,b++,G.updateMatrices(U),U.castShadow&&P++),n.spotLightMatrix[S]=G.matrix,U.castShadow){let j=t.get(U);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,n.spotShadow[S]=j,n.spotShadowMap[S]=B,m++}S++}else if(U.isRectAreaLight){let Q=e.get(U);Q.color.copy(k).multiplyScalar(H),Q.halfWidth.set(U.width*.5,0,0),Q.halfHeight.set(0,U.height*.5,0),n.rectArea[R]=Q,R++}else if(U.isPointLight){let Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),Q.distance=U.distance,Q.decay=U.decay,U.castShadow){let G=U.shadow,j=t.get(U);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,j.shadowCameraNear=G.camera.near,j.shadowCameraFar=G.camera.far,n.pointShadow[v]=j,n.pointShadowMap[v]=B,n.pointShadowMatrix[v]=U.shadow.matrix,w++}n.point[v]=Q,v++}else if(U.isHemisphereLight){let Q=e.get(U);Q.skyColor.copy(U.color).multiplyScalar(H),Q.groundColor.copy(U.groundColor).multiplyScalar(H),n.hemi[_]=Q,_++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.sunLength!==p||C.directionalLength!==g||C.pointLength!==v||C.spotLength!==S||C.rectAreaLength!==R||C.hemiLength!==_||C.numSunShadows!==x||C.numDirectionalShadows!==E||C.numPointShadows!==w||C.numSpotShadows!==m||C.numSpotMaps!==b)&&(n.sun.length=p,n.directional.length=g,n.spot.length=S,n.rectArea.length=R,n.point.length=v,n.hemi.length=_,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,C.sunLength=p,C.directionalLength=g,C.pointLength=v,C.spotLength=S,C.rectAreaLength=R,C.hemiLength=_,C.numSunShadows=x,C.numDirectionalShadows=E,C.numPointShadows=w,C.numSpotShadows=m,C.numSpotMaps=b,n.version=Rv++)}function o(c,d){let u=0,f=0,p=0,x=0,y=0,g=0,v=d.matrixWorldInverse;for(let S=0,R=c.length;S<R;S++){let _=c[S];if(_.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(v),u++}else if(_.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(v),f++}else if(_.isSpotLight){let E=n.spot[x];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(v),E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(v),x++}else if(_.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(v),a.identity(),r.copy(_.matrixWorld),r.premultiply(v),a.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(_.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(v),p++}else if(_.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(v),g++}}}return{setup:l,setupView:o,state:n}}function od(i){let e=new Pv(i),t=[],n=[],s=[];function r(u){d.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function l(u){n.push(u)}function o(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function Iv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new od(i),e.set(s,[l])):r>=a.length?(l=new od(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var Lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nv=`uniform sampler2D shadow_pass;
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
}`,Dv=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Uv=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],ld=new Et,Ea=new N,hu=new N;function Fv(i,e,t){let n=new Bs,s=new xe,r=new xe,a=new dt,l=new Uo,o=new Fo,c={},d=t.maxTextureSize,u={[vs]:En,[En]:vs,[Nt]:Nt},f=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:Lv,fragmentShader:Nv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let x=new kt;x.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ut(x,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=va;let v=this.type;this.render=function(w,m,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===th&&(ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=va);let P=i.getRenderTarget(),C=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Di),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let U=v!==this.type;U&&m.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(H=>H.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,H=w.length;k<H;k++){let W=w[k],B=W.shadow;if(B===void 0){ut("WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let Q=B.getFrameExtents();s.multiply(Q),r.copy(B.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Q.x),s.x=r.x*Q.x,B.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Q.y),s.y=r.y*Q.y,B.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=G,B.map===null||U===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Rr){if(W.isPointLight){ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new bn(s.x,s.y,{format:ys,type:In,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),B.map.texture.name=W.name+".shadowMap",B.map.depthTexture=new Qn(s.x,s.y,Wn),B.map.depthTexture.name=W.name+".shadowMapDepth",B.map.depthTexture.format=Ci,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=en,B.map.depthTexture.magFilter=en}else W.isPointLight?(B.map=new Ca(s.x),B.map.depthTexture=new ra(s.x,Bn)):(B.map=new bn(s.x,s.y),B.map.depthTexture=new Qn(s.x,s.y,Bn)),B.map.depthTexture.name=W.name+".shadowMap",B.map.depthTexture.format=Ci,this.type===va?(B.map.depthTexture.compareFunction=G?Kc:Aa,B.map.depthTexture.minFilter=Wt,B.map.depthTexture.magFilter=Wt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=en,B.map.depthTexture.magFilter=en);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let j=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();W.isPointLight!==!0&&B.updateMatrices(W,b);let ce=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let be=0;be<j;be++){let qe=B.getCamera(be);if(W.isPointLight){let te=B.camera,we=B.matrix,Le=W.distance||te.far;Le!==te.far&&(te.far=Le,te.updateProjectionMatrix()),Ea.setFromMatrixPosition(W.matrixWorld),te.position.copy(Ea),hu.copy(te.position),hu.add(Dv[be]),te.up.copy(Uv[be]),te.lookAt(hu),te.updateMatrixWorld(),we.makeTranslation(-Ea.x,-Ea.y,-Ea.z),ld.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),B._frustum.setFromProjectionMatrix(ld,te.coordinateSystem,te.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,be),i.clear();else{be===0&&(i.setRenderTarget(B.map),i.clear());let te=B.getViewport(be);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),z.viewport(a)}n=B.getFrustum(be),_(m,b,qe,W,ce,this.type)}B.isPointLightShadow!==!0&&this.type===Rr&&S(B,b),B.needsUpdate=!1}v=this.type,g.needsUpdate=!1,i.setRenderTarget(P,C,L)};function S(w,m){let b=e.update(y);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new bn(s.x,s.y,{format:ys,type:In}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(m,null,b,f,y,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(m,null,b,p,y,null)}function R(w,m,b,P){let C=null,L=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)C=L;else if(C=b.isPointLight===!0?o:l,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let z=C.uuid,U=m.uuid,k=c[z];k===void 0&&(k={},c[z]=k);let H=k[U];H===void 0&&(H=C.clone(),k[U]=H,m.addEventListener("dispose",E)),C=H}if(C.visible=m.visible,C.wireframe=m.wireframe,P===Rr?C.side=m.shadowSide!==null?m.shadowSide:m.side:C.side=m.shadowSide!==null?m.shadowSide:u[m.side],C.alphaMap=m.alphaMap,C.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,C.map=m.map,C.clipShadows=m.clipShadows,C.clippingPlanes=m.clippingPlanes,C.clipIntersection=m.clipIntersection,C.displacementMap=m.displacementMap,C.displacementScale=m.displacementScale,C.displacementBias=m.displacementBias,C.wireframeLinewidth=m.wireframeLinewidth,C.linewidth=m.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let z=i.properties.get(C);z.light=b}return C}function _(w,m,b,P,C,L){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===Rr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let k=e.update(w),H=w.material;if(Array.isArray(H)){let W=k.groups;for(let B=0,Q=W.length;B<Q;B++){let G=W[B],j=H[G.materialIndex];if(j&&j.visible){let ce=R(w,j,P,L);w.onBeforeShadow(i,w,m,b,k,ce,G),i.renderBufferDirect(b,null,k,ce,w,G),w.onAfterShadow(i,w,m,b,k,ce,G)}}}else if(H.visible){let W=R(w,H,P,L);w.onBeforeShadow(i,w,m,b,k,W,null),i.renderBufferDirect(b,null,k,W,w,null),w.onAfterShadow(i,w,m,b,k,W,null)}}let U=w.children;for(let k=0,H=U.length;k<H;k++)_(U[k],m,b,P,C,L)}function E(w){w.target.removeEventListener("dispose",E);for(let b in c){let P=c[b],C=w.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function Ov(i,e){function t(){let I=!1,se=new dt,ge=null,Se=new dt(0,0,0,0);return{setMask:function(De){ge!==De&&!I&&(i.colorMask(De,De,De,De),ge=De)},setLocked:function(De){I=De},setClear:function(De,ze,lt,_e,vt){vt===!0&&(De*=_e,ze*=_e,lt*=_e),se.set(De,ze,lt,_e),Se.equals(se)===!1&&(i.clearColor(De,ze,lt,_e),Se.copy(se))},reset:function(){I=!1,ge=null,Se.set(-1,0,0,0)}}}function n(){let I=!1,se=!1,ge=null,Se=null,De=null;return{setReversed:function(ze){if(se!==ze){let lt=e.get("EXT_clip_control");ze?lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.ZERO_TO_ONE_EXT):lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.NEGATIVE_ONE_TO_ONE_EXT),se=ze;let _e=De;De=null,this.setClear(_e)}},getReversed:function(){return se},setTest:function(ze){ze?Te(i.DEPTH_TEST):Ye(i.DEPTH_TEST)},setMask:function(ze){ge!==ze&&!I&&(i.depthMask(ze),ge=ze)},setFunc:function(ze){if(se&&(ze=Nh[ze]),Se!==ze){switch(ze){case mo:i.depthFunc(i.NEVER);break;case mr:i.depthFunc(i.ALWAYS);break;case go:i.depthFunc(i.LESS);break;case gr:i.depthFunc(i.LEQUAL);break;case vo:i.depthFunc(i.EQUAL);break;case xo:i.depthFunc(i.GEQUAL);break;case _o:i.depthFunc(i.GREATER);break;case yo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=ze}},setLocked:function(ze){I=ze},setClear:function(ze){De!==ze&&(De=ze,se&&(ze=1-ze),i.clearDepth(ze))},reset:function(){I=!1,ge=null,Se=null,De=null,se=!1}}}function s(){let I=!1,se=null,ge=null,Se=null,De=null,ze=null,lt=null,_e=null,vt=null;return{setTest:function(Je){I||(Je?Te(i.STENCIL_TEST):Ye(i.STENCIL_TEST))},setMask:function(Je){se!==Je&&!I&&(i.stencilMask(Je),se=Je)},setFunc:function(Je,Ue,xt){(ge!==Je||Se!==Ue||De!==xt)&&(i.stencilFunc(Je,Ue,xt),ge=Je,Se=Ue,De=xt)},setOp:function(Je,Ue,xt){(ze!==Je||lt!==Ue||_e!==xt)&&(i.stencilOp(Je,Ue,xt),ze=Je,lt=Ue,_e=xt)},setLocked:function(Je){I=Je},setClear:function(Je){vt!==Je&&(i.clearStencil(Je),vt=Je)},reset:function(){I=!1,se=null,ge=null,Se=null,De=null,ze=null,lt=null,_e=null,vt=null}}}let r=new t,a=new n,l=new s,o={},c=new WeakMap,d={},u={},f={},p=new WeakMap,x=[],y=null,g=!1,v=null,S=null,R=null,_=null,E=null,w=null,m=null,b=new St(0,0,0),P=0,C=!1,L=null,z=null,U=null,k=null,H=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Q=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=Q>=2);let j=null,ce={},be=i.getParameter(i.SCISSOR_BOX),qe=i.getParameter(i.VIEWPORT),te=new dt().fromArray(be),we=new dt().fromArray(qe);function Le(I,se,ge,Se){let De=new Uint8Array(4),ze=i.createTexture();i.bindTexture(I,ze),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let lt=0;lt<ge;lt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,De):i.texImage2D(se+lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,De);return ze}let We={};We[i.TEXTURE_2D]=Le(i.TEXTURE_2D,i.TEXTURE_2D,1),We[i.TEXTURE_CUBE_MAP]=Le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),We[i.TEXTURE_2D_ARRAY]=Le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),We[i.TEXTURE_3D]=Le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Te(i.DEPTH_TEST),a.setFunc(gr),oe(!1),Ne(Ec),Te(i.CULL_FACE),ue(Di);function Te(I){d[I]!==!0&&(i.enable(I),d[I]=!0)}function Ye(I){d[I]!==!1&&(i.disable(I),d[I]=!1)}function Xe(I,se){return I===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===se&&f[i.READ_FRAMEBUFFER]===se?!1:(i.bindFramebuffer(i.FRAMEBUFFER,se),f[i.DRAW_FRAMEBUFFER]=se,f[i.READ_FRAMEBUFFER]=se,!0):f[I]===se?!1:(i.bindFramebuffer(I,se),f[I]=se,!0)}function Ee(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),f[I]||null}function Ae(I,se){let ge=x,Se=!1;if(I){ge=p.get(se),ge===void 0&&(ge=[],p.set(se,ge));let De=I.textures;if(ge.length!==De.length||ge[0]!==i.COLOR_ATTACHMENT0){for(let ze=0,lt=De.length;ze<lt;ze++)ge[ze]=i.COLOR_ATTACHMENT0+ze;ge.length=De.length,Se=!0}}else ge[0]!==i.BACK&&(ge[0]=i.BACK,Se=!0);Se&&i.drawBuffers(ge)}function Re(I){return y!==I?(i.useProgram(I),y=I,!0):!1}let $={[Xs]:i.FUNC_ADD,[nh]:i.FUNC_SUBTRACT,[ih]:i.FUNC_REVERSE_SUBTRACT};$[sh]=i.MIN,$[rh]=i.MAX;let le={[ah]:i.ZERO,[ti]:i.ONE,[oh]:i.SRC_COLOR,[Ic]:i.SRC_ALPHA,[fh]:i.SRC_ALPHA_SATURATE,[hh]:i.DST_COLOR,[ch]:i.DST_ALPHA,[lh]:i.ONE_MINUS_SRC_COLOR,[xs]:i.ONE_MINUS_SRC_ALPHA,[dh]:i.ONE_MINUS_DST_COLOR,[uh]:i.ONE_MINUS_DST_ALPHA,[ph]:i.CONSTANT_COLOR,[mh]:i.ONE_MINUS_CONSTANT_COLOR,[gh]:i.CONSTANT_ALPHA,[vh]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(I,se,ge,Se,De,ze,lt,_e,vt,Je){if(I===Di){g===!0&&(Ye(i.BLEND),g=!1);return}if(g===!1&&(Te(i.BLEND),g=!0),I!==_i){if(I!==v||Je!==C){if((S!==Xs||E!==Xs)&&(i.blendEquation(i.FUNC_ADD),S=Xs,E=Xs),Je)switch(I){case Cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rc:i.blendFunc(i.ONE,i.ONE);break;case Cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ct("WebGLState: Invalid blending: ",I);break}else switch(I){case Cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cc:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pc:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",I);break}R=null,_=null,w=null,m=null,b.set(0,0,0),P=0,v=I,C=Je}return}De=De||se,ze=ze||ge,lt=lt||Se,(se!==S||De!==E)&&(i.blendEquationSeparate($[se],$[De]),S=se,E=De),(ge!==R||Se!==_||ze!==w||lt!==m)&&(i.blendFuncSeparate(le[ge],le[Se],le[ze],le[lt]),R=ge,_=Se,w=ze,m=lt),(_e.equals(b)===!1||vt!==P)&&(i.blendColor(_e.r,_e.g,_e.b,vt),b.copy(_e),P=vt),v=I,C=!1}function Me(I,se){I.side===Nt?Ye(i.CULL_FACE):Te(i.CULL_FACE);let ge=I.side===En;se&&(ge=!ge),oe(ge),I.blending===Cr&&I.transparent===!1?ue(Di):ue(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let Se=I.stencilWrite;l.setTest(Se),Se&&(l.setMask(I.stencilWriteMask),l.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),l.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Be(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Te(i.SAMPLE_ALPHA_TO_COVERAGE):Ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function oe(I){L!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),L=I)}function Ne(I){I!==ju?(Te(i.CULL_FACE),I!==z&&(I===Ec?i.cullFace(i.BACK):I===eh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ye(i.CULL_FACE),z=I}function Ce(I){I!==U&&(B&&i.lineWidth(I),U=I)}function Be(I,se,ge){I?(Te(i.POLYGON_OFFSET_FILL),(k!==se||H!==ge)&&(k=se,H=ge,a.getReversed()&&(se=-se,ge=-ge),i.polygonOffset(se,ge))):Ye(i.POLYGON_OFFSET_FILL)}function ke(I){I?Te(i.SCISSOR_TEST):Ye(i.SCISSOR_TEST)}function et(I){I===void 0&&(I=i.TEXTURE0+W-1),j!==I&&(i.activeTexture(I),j=I)}function D(I,se,ge){ge===void 0&&(j===null?ge=i.TEXTURE0+W-1:ge=j);let Se=ce[ge];Se===void 0&&(Se={type:void 0,texture:void 0},ce[ge]=Se),(Se.type!==I||Se.texture!==se)&&(j!==ge&&(i.activeTexture(ge),j=ge),i.bindTexture(I,se||We[I]),Se.type=I,Se.texture=se)}function _t(){let I=ce[j];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function tt(){try{i.compressedTexImage2D(...arguments)}catch(I){ct("WebGLState:",I)}}function J(){try{i.compressedTexImage3D(...arguments)}catch(I){ct("WebGLState:",I)}}function q(){try{i.texSubImage2D(...arguments)}catch(I){ct("WebGLState:",I)}}function pe(){try{i.texSubImage3D(...arguments)}catch(I){ct("WebGLState:",I)}}function he(){try{i.compressedTexSubImage2D(...arguments)}catch(I){ct("WebGLState:",I)}}function fe(){try{i.compressedTexSubImage3D(...arguments)}catch(I){ct("WebGLState:",I)}}function T(){try{i.texStorage2D(...arguments)}catch(I){ct("WebGLState:",I)}}function M(){try{i.texStorage3D(...arguments)}catch(I){ct("WebGLState:",I)}}function V(){try{i.texImage2D(...arguments)}catch(I){ct("WebGLState:",I)}}function ne(){try{i.texImage3D(...arguments)}catch(I){ct("WebGLState:",I)}}function re(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function ae(I,se){u[I]!==se&&(i.pixelStorei(I,se),u[I]=se)}function me(I){te.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),te.copy(I))}function Z(I){we.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),we.copy(I))}function ie(I,se){let ge=c.get(se);ge===void 0&&(ge=new WeakMap,c.set(se,ge));let Se=ge.get(I);Se===void 0&&(Se=i.getUniformBlockIndex(se,I.name),i.uniformBlockBinding(se,Se,Se),ge.set(I,Se))}function ve(I,se,ge){let De=c.get(se).get(I);o[De]!==ge&&(i.bindBufferBase(i.UNIFORM_BUFFER,De,ge),o[De]=ge)}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},u={},j=null,ce={},f={},o={},p=new WeakMap,x=[],y=null,g=!1,v=null,S=null,R=null,_=null,E=null,w=null,m=null,b=new St(0,0,0),P=0,C=!1,L=null,z=null,U=null,k=null,H=null,te.set(0,0,i.canvas.width,i.canvas.height),we.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:Te,disable:Ye,bindFramebuffer:Xe,getBoundFramebuffer:Ee,drawBuffers:Ae,useProgram:Re,setBlending:ue,setMaterial:Me,setFlipSided:oe,setCullFace:Ne,setLineWidth:Ce,setPolygonOffset:Be,setScissorTest:ke,activeTexture:et,bindTexture:D,unbindTexture:_t,compressedTexImage2D:tt,compressedTexImage3D:J,texImage2D:V,texImage3D:ne,pixelStorei:ae,getParameter:re,updateUBOMapping:ie,uniformBlockBinding:ve,texStorage2D:T,texStorage3D:M,texSubImage2D:q,texSubImage3D:pe,compressedTexSubImage2D:he,compressedTexSubImage3D:fe,scissor:me,viewport:Z,reset:ye}}function Bv(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xe,d=new WeakMap,u=new Set,f,p=new WeakMap,x=new Set,y=new FinalizationRegistry(T=>x.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(T,M){return g?new OffscreenCanvas(T,M):Qr("canvas")}function S(T,M,V){let ne=1,re=fe(T);if((re.width>V||re.height>V)&&(ne=V/Math.max(re.width,re.height)),ne<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ae=Math.floor(ne*re.width),me=Math.floor(ne*re.height);f===void 0&&(f=v(ae,me));let Z=M?v(ae,me):f;return Z.width=ae,Z.height=me,Z.getContext("2d").drawImage(T,0,0,ae,me),ut("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ae+"x"+me+")."),Z}else return"data"in T&&ut("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),T;return T}function R(T){return T.type===Wn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function _(T){i.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(T,M,V,ne,re,ae=!1){if(T!==null){if(i[T]!==void 0)return i[T];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let me;ne&&(me=e.get("EXT_texture_norm16"),me||ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=M;if(M===i.RED&&(V===i.FLOAT&&(Z=i.R32F),V===i.HALF_FLOAT&&(Z=i.R16F),V===i.UNSIGNED_BYTE&&(Z=i.R8),V===i.UNSIGNED_SHORT&&me&&(Z=me.R16_EXT),V===i.SHORT&&me&&(Z=me.R16_SNORM_EXT)),M===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.R8UI),V===i.UNSIGNED_SHORT&&(Z=i.R16UI),V===i.UNSIGNED_INT&&(Z=i.R32UI),V===i.BYTE&&(Z=i.R8I),V===i.SHORT&&(Z=i.R16I),V===i.INT&&(Z=i.R32I)),M===i.RG&&(V===i.FLOAT&&(Z=i.RG32F),V===i.HALF_FLOAT&&(Z=i.RG16F),V===i.UNSIGNED_BYTE&&(Z=i.RG8),V===i.UNSIGNED_SHORT&&me&&(Z=me.RG16_EXT),V===i.SHORT&&me&&(Z=me.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RG8UI),V===i.UNSIGNED_SHORT&&(Z=i.RG16UI),V===i.UNSIGNED_INT&&(Z=i.RG32UI),V===i.BYTE&&(Z=i.RG8I),V===i.SHORT&&(Z=i.RG16I),V===i.INT&&(Z=i.RG32I)),M===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),V===i.UNSIGNED_INT&&(Z=i.RGB32UI),V===i.BYTE&&(Z=i.RGB8I),V===i.SHORT&&(Z=i.RGB16I),V===i.INT&&(Z=i.RGB32I)),M===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),V===i.UNSIGNED_INT&&(Z=i.RGBA32UI),V===i.BYTE&&(Z=i.RGBA8I),V===i.SHORT&&(Z=i.RGBA16I),V===i.INT&&(Z=i.RGBA32I)),M===i.RGB&&(V===i.UNSIGNED_SHORT&&me&&(Z=me.RGB16_EXT),V===i.SHORT&&me&&(Z=me.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),M===i.RGBA){let ie=ae?Kr:Ct.getTransfer(re);V===i.FLOAT&&(Z=i.RGBA32F),V===i.HALF_FLOAT&&(Z=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Z=ie===Ft?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&me&&(Z=me.RGBA16_EXT),V===i.SHORT&&me&&(Z=me.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function m(T,M){let V;return T?M===null||M===Bn||M===qs?V=i.DEPTH24_STENCIL8:M===Wn?V=i.DEPTH32F_STENCIL8:M===Pr&&(V=i.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Bn||M===qs?V=i.DEPTH_COMPONENT24:M===Wn?V=i.DEPTH_COMPONENT32F:M===Pr&&(V=i.DEPTH_COMPONENT16),V}function b(T,M){return R(T)===!0||T.isFramebufferTexture&&T.minFilter!==en&&T.minFilter!==Wt?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function P(T){let M=new WeakRef(T);n.get(T).__ref=M,x.add(M),y.register(T,M,M)}function C(T){let M=n.get(T).__ref;M!==void 0&&(x.delete(M),y.unregister(M))}function L(T){U(T.target)}function z(T){k(T.target)}function U(T){T.removeEventListener("dispose",L),C(T),W(T),T.isVideoTexture&&d.delete(T),T.isHTMLTexture&&u.delete(T)}function k(T){T.removeEventListener("dispose",z),C(T),Q(T)}function H(){for(let T of x){let M=T.deref();M!==void 0&&(M.isRenderTarget===!0?k(M):U(M))}x.clear(),u.clear()}function W(T){let M=n.get(T);if(M.__webglInit===void 0)return;let V=T.source,ne=p.get(V);if(ne){let re=ne[M.__cacheKey];re.usedTimes--,re.usedTimes===0&&B(T),Object.keys(ne).length===0&&p.delete(V)}n.remove(T)}function B(T){let M=n.get(T);i.deleteTexture(M.__webglTexture);let V=T.source,ne=p.get(V);delete ne[M.__cacheKey],a.memory.textures--}function Q(T){let M=n.get(T);M.__depthDisposeCallback&&M.__depthDisposeCallback();let V=T.depthTexture;if(V&&V.renderTarget===T&&U(V),T.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(M.__webglFramebuffer[re]))for(let ae=0;ae<M.__webglFramebuffer[re].length;ae++)i.deleteFramebuffer(M.__webglFramebuffer[re][ae]);else i.deleteFramebuffer(M.__webglFramebuffer[re]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[re])}else{if(Array.isArray(M.__webglFramebuffer))for(let re=0;re<M.__webglFramebuffer.length;re++)i.deleteFramebuffer(M.__webglFramebuffer[re]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let re=0;re<M.__webglColorRenderbuffer.length;re++)M.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[re]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ne=T.textures;for(let re=0,ae=ne.length;re<ae;re++){let me=n.get(ne[re]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),a.memory.textures--),n.remove(ne[re])}n.remove(T)}let G=0;function j(){G=0}function ce(){return G}function be(T){G=T}function qe(){let T=G;return T>=s.maxTextures&&ut("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,T}function te(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.mipmapsAutoUpdate),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function we(T,M){let V=n.get(T);if(T.isVideoTexture&&pe(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&V.__version!==T.version){let ne=T.image;if(ne===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)ut("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(V,T,M);return}}else T.isExternalTexture&&(V.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+M)}function Le(T,M){let V=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){ue(V,T,M);return}else T.isExternalTexture&&(V.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+M)}function We(T,M){let V=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){ue(V,T,M);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+M)}function Te(T,M){let V=n.get(T);if(T.version>0&&V.__version!==T.version){Me(V,T,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+M)}let Ye={[oi]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[Mo]:i.MIRRORED_REPEAT},Xe={[en]:i.NEAREST,[Zo]:i.NEAREST_MIPMAP_NEAREST,[Vc]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[yh]:i.LINEAR_MIPMAP_NEAREST,[Pn]:i.LINEAR_MIPMAP_LINEAR},Ee={[wh]:i.NEVER,[Jc]:i.ALWAYS,[Th]:i.LESS,[Aa]:i.LEQUAL,[Ah]:i.EQUAL,[Kc]:i.GEQUAL,[Eh]:i.GREATER,[Rh]:i.NOTEQUAL};function Ae(T,M){let V=M.magFilter,ne=M.minFilter;if(M.type===Wn&&M.format!==Ci&&M.format!==Fi&&e.has("OES_texture_float_linear")===!1&&((V!==en||ne!==en&&ne!==Zo)&&Ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=en,ne=ne!==en&&ne!==Wt&&M.mipmaps.length>0?Zo:en),i.texParameteri(T,i.TEXTURE_WRAP_S,Ye[M.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Ye[M.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Ye[M.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Xe[V]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Xe[ne]),M.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Ee[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===en||M.minFilter!==Vc&&M.minFilter!==Pn||M.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Re(T,M){let V=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",L),P(M));let ne=M.source,re=p.get(ne);re===void 0&&(re={},p.set(ne,re));let ae=te(M);if(ae!==T.__cacheKey){re[ae]===void 0&&(re[ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),re[ae].usedTimes++;let me=re[T.__cacheKey];me!==void 0&&(re[T.__cacheKey].usedTimes--,me.usedTimes===0&&B(M)),T.__cacheKey=ae,T.__webglTexture=re[ae].texture}return V}function $(T,M,V){return Math.floor(Math.floor(T/V)/M)}function le(T,M,V,ne){let ae=T.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,V,ne,M.data);else{ae.sort((ye,I)=>ye.start-I.start);let me=0;for(let ye=1;ye<ae.length;ye++){let I=ae[me],se=ae[ye],ge=I.start+I.count,Se=$(se.start,M.width,4),De=$(I.start,M.width,4);se.start<=ge+1&&Se===De&&$(se.start+se.count-1,M.width,4)===Se?I.count=Math.max(I.count,se.start+se.count-I.start):(++me,ae[me]=se)}ae.length=me+1;let Z=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let ye=0,I=ae.length;ye<I;ye++){let se=ae[ye],ge=Math.floor(se.start/4),Se=Math.ceil(se.count/4),De=ge%M.width,ze=Math.floor(ge/M.width),lt=Se,_e=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,De),t.pixelStorei(i.UNPACK_SKIP_ROWS,ze),t.texSubImage2D(i.TEXTURE_2D,0,De,ze,lt,_e,V,ne,M.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function ue(T,M,V){let ne=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ne=i.TEXTURE_3D);let re=Re(T,M),ae=M.source;t.bindTexture(ne,T.__webglTexture,i.TEXTURE0+V);let me=n.get(ae);if(ae.version!==me.__version||re===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let _e=Ct.getPrimaries(Ct.workingColorSpace),vt=M.colorSpace===ns?null:Ct.getPrimaries(M.colorSpace),Je=M.colorSpace===ns||_e===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let ie=S(M.image,!1,s.maxTextureSize);ie=he(M,ie);let ve=r.convert(M.format,M.colorSpace),ye=r.convert(M.type),I=w(M.internalFormat,ve,ye,M.normalized,M.colorSpace,M.isVideoTexture);Ae(ne,M);let se,ge=M.mipmaps,Se=M.isVideoTexture!==!0,De=me.__version===void 0||re===!0,ze=ae.dataReady,lt=b(M,ie);if(M.isDepthTexture)I=m(M.format===Fi,M.type),De&&(Se?t.texStorage2D(i.TEXTURE_2D,1,I,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,I,ie.width,ie.height,0,ve,ye,null));else if(M.isDataTexture)if(ge.length>0){Se&&De&&t.texStorage2D(i.TEXTURE_2D,lt,I,ge[0].width,ge[0].height);for(let _e=0,vt=ge.length;_e<vt;_e++)se=ge[_e],Se?ze&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,se.width,se.height,ve,ye,se.data):t.texImage2D(i.TEXTURE_2D,_e,I,se.width,se.height,0,ve,ye,se.data);M.generateMipmaps=!1}else Se?(De&&t.texStorage2D(i.TEXTURE_2D,lt,I,ie.width,ie.height),ze&&le(M,ie,ve,ye)):t.texImage2D(i.TEXTURE_2D,0,I,ie.width,ie.height,0,ve,ye,ie.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Se&&De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,I,ge[0].width,ge[0].height,ie.depth);for(let _e=0,vt=ge.length;_e<vt;_e++)if(se=ge[_e],M.format!==gn)if(ve!==null)if(Se){if(ze)if(M.layerUpdates.size>0){let Je=su(se.width,se.height,M.format,M.type);for(let Ue of M.layerUpdates){let xt=se.data.subarray(Ue*Je/se.data.BYTES_PER_ELEMENT,(Ue+1)*Je/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,Ue,se.width,se.height,1,ve,xt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,se.width,se.height,ie.depth,ve,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,I,se.width,se.height,ie.depth,0,se.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,se.width,se.height,ie.depth,ve,ye,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,I,se.width,se.height,ie.depth,0,ve,ye,se.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Se&&De&&t.texStorage2D(i.TEXTURE_2D,lt,I,ge[0].width,ge[0].height);for(let _e=0,vt=ge.length;_e<vt;_e++)se=ge[_e],M.format!==gn?ve!==null?Se?ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,se.width,se.height,ve,se.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,I,se.width,se.height,0,se.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?ze&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,se.width,se.height,ve,ye,se.data):t.texImage2D(i.TEXTURE_2D,_e,I,se.width,se.height,0,ve,ye,se.data)}else if(M.isDataArrayTexture)if(Se){if(De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,I,ie.width,ie.height,ie.depth),ze)if(M.layerUpdates.size>0){let _e=su(ie.width,ie.height,M.format,M.type);for(let vt of M.layerUpdates){let Je=ie.data.subarray(vt*_e/ie.data.BYTES_PER_ELEMENT,(vt+1)*_e/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,vt,ie.width,ie.height,1,ve,ye,Je)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ve,ye,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,ie.width,ie.height,ie.depth,0,ve,ye,ie.data);else if(M.isData3DTexture)Se?(De&&t.texStorage3D(i.TEXTURE_3D,lt,I,ie.width,ie.height,ie.depth),ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ve,ye,ie.data)):t.texImage3D(i.TEXTURE_3D,0,I,ie.width,ie.height,ie.depth,0,ve,ye,ie.data);else if(M.isFramebufferTexture){if(De)if(Se)t.texStorage2D(i.TEXTURE_2D,lt,I,ie.width,ie.height);else{let _e=ie.width,vt=ie.height;for(let Je=0;Je<lt;Je++)t.texImage2D(i.TEXTURE_2D,Je,I,_e,vt,0,ve,ye,null),_e>>=1,vt>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let _e=i.canvas;if(_e.getAttribute("content")!=="drawable"&&_e.setAttribute("content","drawable"),ie.hasAttribute("drawable")||ie.setAttribute("drawable",""),ie.parentNode!==_e){_e.appendChild(ie),u.add(M),_e.onpaint=xt=>{let Zt=xt.changedElements;for(let $n of u)Zt.includes($n.image)&&($n.needsUpdate=!0)},_e.requestPaint();return}let vt;try{vt=_e.getElementImageDefaultSize(ie)}catch(xt){if(xt.name!=="InvalidStateError")throw xt;_e.requestPaint();return}let Je=Math.ceil(vt.width),Ue=Math.ceil(vt.height);if(Je===0||Ue===0)return;(De||T.__width!==Je||T.__height!==Ue)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Je,Ue,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=Je,T.__height=Ue),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ie,{width:Je,height:Ue}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ge.length>0){if(Se&&De){let _e=fe(ge[0]);t.texStorage2D(i.TEXTURE_2D,lt,I,_e.width,_e.height)}for(let _e=0,vt=ge.length;_e<vt;_e++)se=ge[_e],Se?ze&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,ve,ye,se):t.texImage2D(i.TEXTURE_2D,_e,I,ve,ye,se);M.generateMipmaps=!1}else if(Se){if(De){let _e=fe(ie);t.texStorage2D(i.TEXTURE_2D,lt,I,_e.width,_e.height)}ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,ye,ie)}else t.texImage2D(i.TEXTURE_2D,0,I,ve,ye,ie);R(M)&&M.mipmapsAutoUpdate===!0&&_(ne),me.__version=ae.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Me(T,M,V){if(M.image.length!==6)return;let ne=Re(T,M),re=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+V);let ae=n.get(re);if(re.version!==ae.__version||ne===!0){t.activeTexture(i.TEXTURE0+V);let me=Ct.getPrimaries(Ct.workingColorSpace),Z=M.colorSpace===ns?null:Ct.getPrimaries(M.colorSpace),ie=M.colorSpace===ns||me===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let ve=M.isCompressedTexture||M.image[0].isCompressedTexture,ye=M.image[0]&&M.image[0].isDataTexture,I=[];for(let Ue=0;Ue<6;Ue++)!ve&&!ye?I[Ue]=S(M.image[Ue],!0,s.maxCubemapSize):I[Ue]=ye?M.image[Ue].image:M.image[Ue],I[Ue]=he(M,I[Ue]);let se=I[0],ge=r.convert(M.format,M.colorSpace),Se=r.convert(M.type),De=w(M.internalFormat,ge,Se,M.normalized,M.colorSpace),ze=M.isVideoTexture!==!0,lt=ae.__version===void 0||ne===!0,_e=re.dataReady,vt=b(M,se);Ae(i.TEXTURE_CUBE_MAP,M);let Je;if(M.isDepthTexture){if(De=m(M.format===Fi,M.type),lt)if(ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,De,se.width,se.height);else for(let Ue=0;Ue<6;Ue++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,De,se.width,se.height,0,ge,Se,null)}else if(ve){ze&&lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,vt,De,se.width,se.height);for(let Ue=0;Ue<6;Ue++){Je=I[Ue].mipmaps;for(let xt=0;xt<Je.length;xt++){let Zt=Je[xt];M.format!==gn?ge!==null?ze?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,xt,0,0,Zt.width,Zt.height,ge,Zt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,xt,De,Zt.width,Zt.height,0,Zt.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,xt,0,0,Zt.width,Zt.height,ge,Se,Zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,xt,De,Zt.width,Zt.height,0,ge,Se,Zt.data)}}}else{if(Je=M.mipmaps,ze&&lt){Je.length>0&&vt++;let Ue=fe(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,vt,De,Ue.width,Ue.height)}for(let Ue=0;Ue<6;Ue++)if(ye){ze?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,I[Ue].width,I[Ue].height,ge,Se,I[Ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,De,I[Ue].width,I[Ue].height,0,ge,Se,I[Ue].data);for(let xt=0;xt<Je.length;xt++){let $n=Je[xt].image[Ue].image;ze?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,xt+1,0,0,$n.width,$n.height,ge,Se,$n.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,xt+1,De,$n.width,$n.height,0,ge,Se,$n.data)}}else{ze?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,ge,Se,I[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,De,ge,Se,I[Ue]);for(let xt=0;xt<Je.length;xt++){let Zt=Je[xt];ze?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,xt+1,0,0,ge,Se,Zt.image[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,xt+1,De,ge,Se,Zt.image[Ue])}}}R(M)&&M.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),ae.__version=re.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function oe(T,M,V,ne,re,ae){let me=r.convert(V.format,V.colorSpace),Z=r.convert(V.type),ie=w(V.internalFormat,me,Z,V.normalized,V.colorSpace),ve=n.get(M),ye=n.get(V);if(ye.__renderTarget=M,!ve.__hasExternalTextures){let I=Math.max(1,M.width>>ae),se=Math.max(1,M.height>>ae);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,ae,ie,I,se,M.depth,0,me,Z,null):t.texImage2D(re,ae,ie,I,se,0,me,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),q(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,re,ye.__webglTexture,0,J(M)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,re,ye.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(T,M,V){if(i.bindRenderbuffer(i.RENDERBUFFER,T),M.depthBuffer){let ne=M.depthTexture,re=ne&&ne.isDepthTexture?ne.type:null,ae=m(M.stencilBuffer,re),me=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;q(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,J(M),ae,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,J(M),ae,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ae,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,T)}else{let ne=M.textures;for(let re=0;re<ne.length;re++){let ae=ne[re],me=r.convert(ae.format,ae.colorSpace),Z=r.convert(ae.type),ie=w(ae.internalFormat,me,Z,ae.normalized,ae.colorSpace);q(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,J(M),ie,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,J(M),ie,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ie,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(T,M,V){let ne=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(M.depthTexture);re.__renderTarget=M;let ae=ne?M.depthTexture.image[0]:M.depthTexture.image;(!re.__webglTexture||ae.width!==M.width||ae.height!==M.height)&&(ae.width=M.width,ae.height=M.height,M.depthTexture.needsUpdate=!0),ne?Te(M.depthTexture,0):we(M.depthTexture,0);let me=re.__webglTexture,Z=J(M),ie=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,ve=M.depthTexture.format===Fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ci)q(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ie,me,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ve,ie,me,0);else if(M.depthTexture.format===Fi)q(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ie,me,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ve,ie,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Be(T){let M=n.get(T),V=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){let ne=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ne){let re=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ne.removeEventListener("dispose",re)};ne.addEventListener("dispose",re),M.__depthDisposeCallback=re}M.__boundDepthTexture=ne}if(T.depthTexture&&!M.__autoAllocateDepthBuffer)if(V)for(let ne=0;ne<6;ne++)Ce(M.__webglFramebuffer[ne],T,ne);else T.texture.mipmaps.length>0?Ce(M.__webglFramebuffer[0],T,0):Ce(M.__webglFramebuffer,T,0);else if(V){M.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ne]),M.__webglDepthbuffer[ne]===void 0)M.__webglDepthbuffer[ne]=i.createRenderbuffer(),Ne(M.__webglDepthbuffer[ne],T,!1);else{let re=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=M.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ae)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Ne(M.__webglDepthbuffer,T,!1);else{let re=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(T,M,V){let ne=n.get(T);M!==void 0&&oe(ne.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Be(T)}function et(T){let M=T.texture,V=n.get(T),ne=n.get(M);T.addEventListener("dispose",z),P(T);let re=T.textures,ae=T.isWebGLCubeRenderTarget===!0,me=re.length>1;if(me||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=M.version,a.memory.textures++),ae){V.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0){V.__webglFramebuffer[Z]=[];for(let ie=0;ie<M.mipmaps.length;ie++)V.__webglFramebuffer[Z][ie]=i.createFramebuffer()}else V.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(M.mipmaps.length>0){V.__webglFramebuffer=[];for(let Z=0;Z<M.mipmaps.length;Z++)V.__webglFramebuffer[Z]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(me)for(let Z=0,ie=re.length;Z<ie;Z++){let ve=n.get(re[Z]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&q(T)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Z=0;Z<re.length;Z++){let ie=re[Z];V.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Z]);let ve=r.convert(ie.format,ie.colorSpace),ye=r.convert(ie.type),I=w(ie.internalFormat,ve,ye,ie.normalized,ie.colorSpace,T.isXRRenderTarget===!0),se=J(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,I,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,V.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ne(V.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),Ae(i.TEXTURE_CUBE_MAP,M);for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0)for(let ie=0;ie<M.mipmaps.length;ie++)oe(V.__webglFramebuffer[Z][ie],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ie);else oe(V.__webglFramebuffer[Z],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);R(M)?_(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(me){for(let Z=0,ie=re.length;Z<ie;Z++){let ve=re[Z],ye=n.get(ve),I=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(I=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,ye.__webglTexture),Ae(I,ve),oe(V.__webglFramebuffer,T,ve,i.COLOR_ATTACHMENT0+Z,I,0),R(ve)&&_(I)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Z=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,ne.__webglTexture),Ae(Z,M),M.mipmaps.length>0)for(let ie=0;ie<M.mipmaps.length;ie++)oe(V.__webglFramebuffer[ie],T,M,i.COLOR_ATTACHMENT0,Z,ie);else oe(V.__webglFramebuffer,T,M,i.COLOR_ATTACHMENT0,Z,0);R(M)?_(Z):M.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Be(T)}function D(T){let M=T.textures;for(let V=0,ne=M.length;V<ne;V++){let re=M[V];if(R(re)&&re.mipmapsAutoUpdate===!0){let ae=E(T),me=n.get(re).__webglTexture;t.bindTexture(ae,me),_(ae),t.unbindTexture()}}}let _t=[];function tt(T){if(T.samples>0){if(q(T)===!1){let M=T.textures,V=T.width,ne=T.height,re=i.COLOR_BUFFER_BIT,ae=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(T),Z=M.length>1;if(Z)for(let ve=0;ve<M.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let ve=0;ve<M.length;ve++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[ve]);let ye=n.get(M[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ye,0)}i.blitFramebuffer(0,0,V,ne,0,0,V,ne,re,i.NEAREST),o===!0&&(_t.length=0,_t.push(i.COLOR_ATTACHMENT0+ve),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&_t.push(ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_t))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ve=0;ve<M.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,me.__webglColorRenderbuffer[ve]);let ye=n.get(M[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&o){let M=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function J(T){return Math.min(s.maxSamples,T.samples)}function q(T){let M=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function pe(T){let M=a.render.frame;d.get(T)!==M&&(d.set(T,M),T.update())}function he(T,M){let V=T.colorSpace,ne=T.format,re=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||V!==Us&&V!==ns&&(Ct.getTransfer(V)===Ft?(ne!==gn||re!==On)&&ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",V)),M}function fe(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=qe,this.resetTextureUnits=j,this.getTextureUnits=ce,this.setTextureUnits=be,this.setTexture2D=we,this.setTexture2DArray=Le,this.setTexture3D=We,this.setTextureCube=Te,this.rebindTextures=ke,this.setupRenderTarget=et,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=q,this.dispose=H}function zv(i,e){function t(n,s=ns){let r,a=Ct.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===Jo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gc)return i.BYTE;if(n===Hc)return i.SHORT;if(n===Pr)return i.UNSIGNED_SHORT;if(n===Ko)return i.INT;if(n===Bn)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===qc)return i.ALPHA;if(n===Yc)return i.RGB;if(n===gn)return i.RGBA;if(n===Ci)return i.DEPTH_COMPONENT;if(n===Fi)return i.DEPTH_STENCIL;if(n===$c)return i.RED;if(n===jo)return i.RED_INTEGER;if(n===ys)return i.RG;if(n===el)return i.RG_INTEGER;if(n===tl)return i.RGBA_INTEGER;if(n===ya||n===Ma||n===Sa||n===ba)if(a===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nl||n===il||n===sl||n===rl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===al||n===ol||n===ll||n===cl||n===ul||n===wa||n===hl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===al||n===ol)return a===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ll)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===cl)return r.COMPRESSED_R11_EAC;if(n===ul)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wa)return r.COMPRESSED_RG11_EAC;if(n===hl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===dl||n===fl||n===pl||n===ml||n===gl||n===vl||n===xl||n===_l||n===yl||n===Ml||n===Sl||n===bl||n===wl||n===Tl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ml)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_l)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ml)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tl)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Al||n===El||n===Rl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Al)return a===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===El)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cl||n===Pl||n===Ta||n===Il)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vv=`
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

}`,_u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new aa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Fn({vertexShader:kv,fragmentShader:Vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yu=class extends Pi{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,d=null,u=null,f=null,p=null,x=null,y=typeof XRWebGLBinding<"u",g=new _u,v={},S=t.getContextAttributes(),R=null,_=null,E=[],w=[],m=new xe,b=null,P=null,C=new Un;C.viewport=new dt;let L=new Un;L.viewport=new dt;let z=[C,L],U=new Yo,k=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let we=E[te];return we===void 0&&(we=new yr,E[te]=we),we.getTargetRaySpace()},this.getControllerGrip=function(te){let we=E[te];return we===void 0&&(we=new yr,E[te]=we),we.getGripSpace()},this.getHand=function(te){let we=E[te];return we===void 0&&(we=new yr,E[te]=we),we.getHandSpace()};function W(te){let we=w.indexOf(te.inputSource);if(we===-1)return;let Le=E[we];Le!==void 0&&(Le.update(te.inputSource,te.frame,c||a),Le.dispatchEvent({type:te.type,data:te.inputSource}))}function B(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Q);for(let te=0;te<E.length;te++){let we=w[te];we!==null&&(w[te]=null,E[te].disconnect(we))}k=null,H=null,g.reset();for(let te in v)delete v[te];if(e.setRenderTarget(R),p=null,f=null,u=null,s=null,_=null,qe.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(m.width,m.height,!1),P!==null){let te=P.camera;te.fov=P.fov,te.zoom=P.zoom,te.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){l=te,n.isPresenting===!0&&ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Q),S.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,We=null,Te=null;S.depth&&(Te=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=S.stencil?Fi:Ci,We=S.stencil?qs:Bn);let Ye={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ye),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new bn(f.textureWidth,f.textureHeight,{format:gn,type:On,depthTexture:new Qn(f.textureWidth,f.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Le={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Le),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new bn(p.framebufferWidth,p.framebufferHeight,{format:gn,type:On,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),qe.setContext(s),qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(te){for(let we=0;we<te.removed.length;we++){let Le=te.removed[we],We=w.indexOf(Le);We>=0&&(w[We]=null,E[We].disconnect(Le))}for(let we=0;we<te.added.length;we++){let Le=te.added[we],We=w.indexOf(Le);if(We===-1){for(let Ye=0;Ye<E.length;Ye++)if(Ye>=w.length){w.push(Le),We=Ye;break}else if(w[Ye]===null){w[Ye]=Le,We=Ye;break}if(We===-1)break}let Te=E[We];Te&&Te.connect(Le)}}function G(te,we){we===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(we.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let we=te.near,Le=te.far;g.texture!==null&&(g.depthNear>0&&(we=g.depthNear),g.depthFar>0&&(Le=g.depthFar)),U.near=L.near=C.near=we,U.far=L.far=C.far=Le,(k!==U.near||H!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),k=U.near,H=U.far),U.layers.mask=te.layers.mask|6,C.layers.mask=U.layers.mask&-5,L.layers.mask=U.layers.mask&-3;let We=te.parent,Te=U.cameras;G(U,We);for(let Ye=0;Ye<Te.length;Ye++)G(Te[Ye],We);U.projectionMatrix.copy(C.projectionMatrix),U.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&te.isPerspectiveCamera&&(P={camera:te,fov:te.fov,zoom:te.zoom}),j(te,U,We)};function j(te,we,Le){Le===null?te.matrix.copy(we.matrixWorld):(te.matrix.copy(Le.matrixWorld),te.matrix.invert(),te.matrix.multiply(we.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(we.projectionMatrix),te.projectionMatrixInverse.copy(we.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=bo*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&p===null))return o},this.setFoveation=function(te){o=te,f!==null&&(f.fixedFoveation=te),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=te)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(te){return v[te]};let ce=null;function be(te,we){if(d=we.getViewerPose(c||a),x=we,d!==null){let Le=d.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let We=!1;Le.length!==U.cameras.length&&(U.cameras.length=0,We=!0);for(let Ee=0;Ee<Le.length;Ee++){let Ae=Le[Ee],Re=null;if(p!==null)Re=p.getViewport(Ae);else{let le=u.getViewSubImage(f,Ae);Re=le.viewport,Ee===0&&(e.setRenderTargetTextures(_,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(_))}let $=z[Ee];$===void 0&&($=new Un,$.layers.enable(Ee),$.viewport=new dt,z[Ee]=$),$.matrix.fromArray(Ae.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Ae.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Re.x,Re.y,Re.width,Re.height),Ee===0&&(U.matrix.copy($.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),We===!0&&U.cameras.push($)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let Ee=u.getDepthInformation(Le[0]);Ee&&Ee.isValid&&Ee.texture&&g.init(Ee,s.renderState)}if(Te&&Te.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let Ee=0;Ee<Le.length;Ee++){let Ae=Le[Ee].camera;if(Ae){let Re=v[Ae];Re||(Re=new aa,v[Ae]=Re);let $=u.getCameraImage(Ae);Re.sourceTexture=$}}}}for(let Le=0;Le<E.length;Le++){let We=w[Le],Te=E[Le];We!==null&&Te!==void 0&&Te.update(We,we,c||a)}ce&&ce(te,we),we.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:we}),x=null}let qe=new cd;qe.setAnimationLoop(be),this.setAnimationLoop=function(te){ce=te},this.dispose=function(){}}},Gv=new Et,_d=new pt;_d.set(-1,0,0,0,1,0,0,0,1);function Hv(i,e){function t(g,v){g.matrixAutoUpdate===!0&&g.updateMatrix(),v.value.copy(g.matrix)}function n(g,v){v.color.getRGB(g.fogColor.value,tu(i)),v.isFog?(g.fogNear.value=v.near,g.fogFar.value=v.far):v.isFogExp2&&(g.fogDensity.value=v.density)}function s(g,v,S,R,_){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(g,v):v.isMeshLambertMaterial?(r(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(g,v),u(g,v)):v.isMeshPhongMaterial?(r(g,v),d(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(g,v),f(g,v),v.isMeshPhysicalMaterial&&p(g,v,_)):v.isMeshMatcapMaterial?(r(g,v),x(g,v)):v.isMeshDepthMaterial?r(g,v):v.isMeshDistanceMaterial?(r(g,v),y(g,v)):v.isMeshNormalMaterial?r(g,v):v.isLineBasicMaterial?(a(g,v),v.isLineDashedMaterial&&l(g,v)):v.isPointsMaterial?o(g,v,S,R):v.isSpriteMaterial?c(g,v):v.isShadowMaterial?(g.color.value.copy(v.color),g.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(g,v){g.opacity.value=v.opacity,v.color&&g.diffuse.value.copy(v.color),v.emissive&&g.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(g.map.value=v.map,t(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,t(v.alphaMap,g.alphaMapTransform)),v.bumpMap&&(g.bumpMap.value=v.bumpMap,t(v.bumpMap,g.bumpMapTransform),g.bumpScale.value=v.bumpScale,v.side===En&&(g.bumpScale.value*=-1)),v.normalMap&&(g.normalMap.value=v.normalMap,t(v.normalMap,g.normalMapTransform),g.normalScale.value.copy(v.normalScale),v.side===En&&g.normalScale.value.negate()),v.displacementMap&&(g.displacementMap.value=v.displacementMap,t(v.displacementMap,g.displacementMapTransform),g.displacementScale.value=v.displacementScale,g.displacementBias.value=v.displacementBias),v.emissiveMap&&(g.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,g.emissiveMapTransform)),v.specularMap&&(g.specularMap.value=v.specularMap,t(v.specularMap,g.specularMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest);let S=e.get(v),R=S.envMap,_=S.envMapRotation;R&&(g.envMap.value=R,g.envMapRotation.value.setFromMatrix4(Gv.makeRotationFromEuler(_)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(_d),g.reflectivity.value=v.reflectivity,g.ior.value=v.ior,g.refractionRatio.value=v.refractionRatio),v.lightMap&&(g.lightMap.value=v.lightMap,g.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,g.lightMapTransform)),v.aoMap&&(g.aoMap.value=v.aoMap,g.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,g.aoMapTransform))}function a(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,v.map&&(g.map.value=v.map,t(v.map,g.mapTransform))}function l(g,v){g.dashSize.value=v.dashSize,g.totalSize.value=v.dashSize+v.gapSize,g.scale.value=v.scale}function o(g,v,S,R){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.size.value=v.size*S,g.scale.value=R*.5,v.map&&(g.map.value=v.map,t(v.map,g.uvTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,t(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function c(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.rotation.value=v.rotation,v.map&&(g.map.value=v.map,t(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,t(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function d(g,v){g.specular.value.copy(v.specular),g.shininess.value=Math.max(v.shininess,1e-4)}function u(g,v){v.gradientMap&&(g.gradientMap.value=v.gradientMap)}function f(g,v){g.metalness.value=v.metalness,v.metalnessMap&&(g.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,g.metalnessMapTransform)),g.roughness.value=v.roughness,v.roughnessMap&&(g.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,g.roughnessMapTransform)),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)}function p(g,v,S){g.ior.value=v.ior,v.diffuseRoughness>0&&(g.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),v.sheen>0&&(g.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),g.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(g.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,g.sheenColorMapTransform)),v.sheenRoughnessMap&&(g.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,g.sheenRoughnessMapTransform))),v.clearcoat>0&&(g.clearcoat.value=v.clearcoat,g.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(g.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,g.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(g.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===En&&g.clearcoatNormalScale.value.negate())),v.dispersion>0&&(g.dispersion.value=v.dispersion),v.retroreflectivity>0&&(g.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(g.iridescence.value=v.iridescence,g.iridescenceIOR.value=v.iridescenceIOR,g.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(g.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,g.iridescenceMapTransform)),v.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),v.transmission>0&&(g.transmission.value=v.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),v.transmissionMap&&(g.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,g.transmissionMapTransform)),g.thickness.value=v.thickness,v.thicknessMap&&(g.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=v.attenuationDistance,g.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(g.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(g.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=v.specularIntensity,g.specularColor.value.copy(v.specularColor),v.specularColorMap&&(g.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,g.specularColorMapTransform)),v.specularIntensityMap&&(g.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,v){v.matcap&&(g.matcap.value=v.matcap)}function y(g,v){let S=e.get(v).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wv(i,e,t,n){let s={},r={};function a(S,R){let _=R.program;n.uniformBlockBinding(S,_,s[S.id])}function l(S,R){let _=s[S.id];_===void 0&&(x(S),_=o(S),s[S.id]=_,S.addEventListener("dispose",g));let E=R.program;n.updateUBOMapping(S,E);let w=e.render.frame;r[S.id]!==w&&(c(S),r[S.id]=w)}function o(S){let R=i.createBuffer(),_=S.__size,E=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,_,E),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(S){let R=s[S.id],_=S.uniforms,E=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let w=0,m=_.length;w<m;w++){let b=_[w];if(Array.isArray(b))for(let P=0,C=b.length;P<C;P++)d(b[P],w,P,E);else d(b,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,R,_,E){if(f(S,R,_,E)===!0){let w=S.__offset,m=S.value;if(Array.isArray(m)){let b=0;for(let P=0;P<m.length;P++){let C=m[P],L=y(C,!0);u(C,S.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,S.__data)}}function u(S,R,_){typeof S=="number"||typeof S=="boolean"?R[_]=S:S.isMatrix3?(R[_]=S.elements[0],R[_+1]=S.elements[1],R[_+2]=S.elements[2],R[_+3]=0,R[_+4]=S.elements[3],R[_+5]=S.elements[4],R[_+6]=S.elements[5],R[_+7]=0,R[_+8]=S.elements[6],R[_+9]=S.elements[7],R[_+10]=S.elements[8],R[_+11]=0):ArrayBuffer.isView(S)?R.set(S.subarray(0,R.length-_),_):S.toArray(R,_)}function f(S,R,_,E){let w=S.value,m=R+"_"+_;if(Array.isArray(w)){E[m]===void 0&&(E[m]=[]);let b=E[m],P=!1;for(let C=0;C<w.length;C++)p(w[C],b,C)===!0&&(P=!0);return P}return p(w,E,m)}function p(S,R,_){if(R[_]===void 0)return typeof S=="number"||typeof S=="boolean"?R[_]=S:ArrayBuffer.isView(S)?R[_]=S.slice():R[_]=S.clone(),!0;{let E=R[_];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return R[_]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(E.equals(S)===!1)return E.copy(S),!0}}return!1}function x(S){let R=S.uniforms,_=0,E=16;for(let m=0,b=R.length;m<b;m++){let P=Array.isArray(R[m])?R[m]:[R[m]];for(let C=0,L=P.length;C<L;C++){let z=P[C],U=Array.isArray(z.value)?z.value:[z.value],k=Array.isArray(R[m])||Array.isArray(z.value),H=_;for(let B=0,Q=U.length;B<Q;B++){let G=U[B],j=y(G,k),ce=_%E,be=ce%j.boundary,qe=ce+be;_+=be,qe!==0&&E-qe<j.storage&&(_+=E-qe),B===0&&(H=_),_+=j.storage}let W=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new W((_-H)/Float32Array.BYTES_PER_ELEMENT),z.__offset=H}}let w=_%E;return w>0&&(_+=E-w),S.__size=_,S.__cache={},this}function y(S,R){let _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=16,_.storage=48):S.isMatrix4?(_.boundary=16,_.storage=64):S.isTexture?ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(_.boundary=16,_.storage=S.byteLength):ut("WebGLRenderer: Unsupported uniform value type.",S),R===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(S){let R=S.target;R.removeEventListener("dispose",g),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function v(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:l,dispose:v}}var Xv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function qv(){return Oi===null&&(Oi=new Li(Xv,16,16,ys,In),Oi.name="DFG_LUT",Oi.minFilter=Wt,Oi.magFilter=Wt,Oi.wrapS=Ei,Oi.wrapT=Ei,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var Bl=class{constructor(e={}){let{canvas:t=Ph(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=On}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let y=p,g=new Set([tl,el,jo]),v=new Set([On,Bn,Pr,qs,Jo,Qo]),S=new Uint32Array(4),R=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,w=null,m=[],b=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,z=null,U=null,k=null,H=null;this._outputColorSpace=Jn;let W=0,B=0,Q=null,G=-1,j=null,ce=new dt,be=new dt,qe=null,te=new St(0),we=0,Le=t.width,We=t.height,Te=1,Ye=null,Xe=null,Ee=new dt(0,0,Le,We),Ae=new dt(0,0,Le,We),Re=!1,$=new Bs,le=new Ro,ue=!1,Me=!1,oe=new Et,Ne=new N,Ce=new dt,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function et(){return Q===null?Te:1}let D=n;function _t(A,O){return t.getContext(A,O)}let tt,J,q,pe,he,fe,T,M,V,ne,re,ae,me,Z,ie,ve,ye,I,se,ge,Se,De,ze;try{let A={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",vt,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),D===null){let O="webgl2";if(D=_t(O,A),D===null)throw _t(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(A){throw t.removeEventListener("webglcontextlost",vt,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),ct("WebGLRenderer: "+A.message),A}function lt(){tt=new ig(D),tt.init(),Se=new zv(D,tt),J=new q0(D,tt,e,Se),q=new Ov(D,tt),J.reversedDepthBuffer&&f&&q.buffers.depth.setReversed(!0),U=D.createFramebuffer(),k=D.createFramebuffer(),H=D.createFramebuffer(),pe=new ag(D),he=new bv,fe=new Bv(D,tt,q,he,J,Se,pe),T=new ng(C),M=new rp(D),De=new W0(D,M),V=new sg(D,M,pe,De),ne=new lg(D,V,M,De,pe),I=new og(D,J,fe),ie=new Y0(he),re=new Sv(C,T,tt,J,De,ie),ae=new Hv(C,he),me=new Tv,Z=new Iv(tt),ye=new H0(C,T,q,ne,x,o),ve=new Fv(C,ne,J),ze=new Wv(D,pe,J,q),se=new X0(D,tt,pe),ge=new rg(D,tt,pe),pe.programs=re.programs,C.capabilities=J,C.extensions=tt,C.properties=he,C.renderLists=me,C.shadowMap=ve,C.state=q,C.info=pe}y!==On&&(P=new ug(y,t.width,t.height,l,s,r));let _e=new yu(C,D);this.xr=_e,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let A=tt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=tt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(A){A===void 0||A===Te||(Te=A,this.setSize(Le,We,!1))},this.getSize=function(A){return A.set(Le,We)},this.setSize=function(A,O,ee=!0){if(_e.isPresenting){ut("WebGLRenderer: Can't change size while VR device is presenting.");return}Le=A,We=O,t.width=Math.floor(A*Te),t.height=Math.floor(O*Te),ee===!0&&(t.style.width=A+"px",t.style.height=O+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(Le*Te,We*Te).floor()},this.setDrawingBufferSize=function(A,O,ee){Le=A,We=O,Te=ee,t.width=Math.floor(A*ee),t.height=Math.floor(O*ee),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(y===On){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ce)},this.getViewport=function(A){return A.copy(Ee)},this.setViewport=function(A,O,ee,Y){A.isVector4?Ee.set(A.x,A.y,A.z,A.w):Ee.set(A,O,ee,Y),q.viewport(ce.copy(Ee).multiplyScalar(et()).round())},this.getScissor=function(A){return A.copy(Ae)},this.setScissor=function(A,O,ee,Y){A.isVector4?Ae.set(A.x,A.y,A.z,A.w):Ae.set(A,O,ee,Y),q.scissor(be.copy(Ae).multiplyScalar(et()).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(A){q.setScissorTest(Re=A)},this.setOpaqueSort=function(A){Ye=A},this.setTransparentSort=function(A){Xe=A},this.getClearColor=function(A){return A.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,ee=!0){let Y=0;if(A){let X=!1;if(Q!==null){let Pe=Q.texture.format;X=g.has(Pe)}if(X){let Pe=Q.texture.type,Ve=v.has(Pe),Fe=ye.getClearColor(),Ge=ye.getClearAlpha(),$e=Fe.r,rt=Fe.g,bt=Fe.b;Ve?(S[0]=$e,S[1]=rt,S[2]=bt,S[3]=Ge,D.clearBufferuiv(D.COLOR,0,S)):(R[0]=$e,R[1]=rt,R[2]=bt,R[3]=Ge,D.clearBufferiv(D.COLOR,0,R))}else Y|=D.COLOR_BUFFER_BIT}O&&(Y|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),z=A},this.dispose=function(){t.removeEventListener("webglcontextlost",vt,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),P!==null&&P.dispose(),ye.dispose(),me.dispose(),Z.dispose(),fe.dispose(),he.dispose(),T.dispose(),ne.dispose(),V.dispose(),De.dispose(),ze.dispose(),re.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",zr),_e.removeEventListener("sessionend",rs),Wi.stop()};function vt(A){A.preventDefault(),Qc("WebGLRenderer: Context Lost."),L=!0}function Je(){Qc("WebGLRenderer: Context Restored."),L=!1;let A=pe.autoReset,O=ve.enabled,ee=ve.autoUpdate,Y=ve.needsUpdate,X=ve.type;lt(),pe.autoReset=A,ve.enabled=O,ve.autoUpdate=ee,ve.needsUpdate=Y,ve.type=X}function Ue(A){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function xt(A){let O=A.target;O.removeEventListener("dispose",xt),Zt(O)}function Zt(A){$n(A),he.remove(A)}function $n(A){let O=he.get(A).programs;O!==void 0&&(O.forEach(function(ee){re.releaseProgram(ee)}),(A.isShaderMaterial||A.isNodeMaterial)&&re.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,ee,Y,X,Pe){O===null&&(O=Be);let Ve=X.isMesh&&X.matrixWorld.determinantAffine()<0,Fe=un(A,O,ee,Y,X);q.setMaterial(Y,Ve);let Ge=ee.index,$e=1;if(Y.wireframe===!0){if(Ge=V.getWireframeAttribute(ee),Ge===void 0)return;$e=2}let rt=ee.drawRange,bt=ee.attributes.position,Ke=rt.start*$e,yt=(rt.start+rt.count)*$e;Pe!==null&&(Ke=Math.max(Ke,Pe.start*$e),yt=Math.min(yt,(Pe.start+Pe.count)*$e)),Ge!==null?(Ke=Math.max(Ke,0),yt=Math.min(yt,Ge.count)):bt!=null&&(Ke=Math.max(Ke,0),yt=Math.min(yt,bt.count));let Kt=yt-Ke;if(Kt<0||Kt===1/0)return;De.setup(X,Y,Fe,ee,Ge);let Gt,Ot=se;if(Ge!==null&&(Gt=M.get(Ge),Ot=ge,Ot.setIndex(Gt)),X.isMesh)Y.wireframe===!0?(q.setLineWidth(Y.wireframeLinewidth*et()),Ot.setMode(D.LINES)):Ot.setMode(D.TRIANGLES);else if(X.isLine){let an=Y.linewidth;an===void 0&&(an=1),q.setLineWidth(an*et()),X.isLineSegments?Ot.setMode(D.LINES):X.isLineLoop?Ot.setMode(D.LINE_LOOP):Ot.setMode(D.LINE_STRIP)}else X.isPoints?Ot.setMode(D.POINTS):X.isSprite&&Ot.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))Ot.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let an=X._multiDrawStarts,Ze=X._multiDrawCounts,xn=X._multiDrawCount,gt=Ge?M.get(Ge).bytesPerElement:1,Vn=he.get(Y).currentProgram.getUniforms();for(let Jt=0;Jt<xn;Jt++)Vn.setValue(D,"_gl_DrawID",Jt),Ot.render(an[Jt]/gt,Ze[Jt])}else if(X.isInstancedMesh)Ot.renderInstances(Ke,Kt,X.count);else if(ee.isInstancedBufferGeometry){let an=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ze=Math.min(ee.instanceCount,an);Ot.renderInstances(Ke,Kt,Ze)}else Ot.render(Ke,Kt)};function Ba(A,O,ee,Y){z!==null&&A.isNodeMaterial&&z.setObject(Y,A),ue===!0&&ie.setState(A,ee,!1),A.transparent===!0&&A.side===Nt&&A.forceSinglePass===!1?(A.side=En,A.needsUpdate=!0,Xi(A,O,Y),A.side=vs,A.needsUpdate=!0,Xi(A,O,Y),A.side=Nt):Xi(A,O,Y)}this.compile=function(A,O,ee=null){ee===null&&(ee=A),z!==null&&z.renderStart(A,O,ee),w=Z.get(ee),w.init(O),b.push(w),ee.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),A!==ee&&A.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),w.setupLights(),z!==null&&z.updateLights(w.state.lightsArray),Me=this.localClippingEnabled,ue=ie.init(this.clippingPlanes,Me),ue===!0&&ie.setGlobalState(this.clippingPlanes,O),z!==null&&ve.render(w.state.shadowsArray,ee,O);let Y=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Pe=X.material;if(Pe)if(Array.isArray(Pe))for(let Ve=0;Ve<Pe.length;Ve++){let Fe=Pe[Ve];Ba(Fe,ee,O,X),Y.add(Fe)}else Ba(Pe,ee,O,X),Y.add(Pe)}),w=b.pop(),z!==null&&z.renderEnd(),Y},this.compileAsync=function(A,O,ee=null){let Y=this.compile(A,O,ee);return new Promise(X=>{function Pe(){if(Y.forEach(function(Ve){let Ge=he.get(Ve).currentProgram;(Ge===void 0||Ge.isReady())&&Y.delete(Ve)}),Y.size===0){X(A);return}setTimeout(Pe,10)}tt.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Ks=null;function As(A){Ks&&Ks(A)}function zr(){Wi.stop()}function rs(){Wi.start()}let Wi=new cd;Wi.setAnimationLoop(As),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(A){Ks=A,_e.setAnimationLoop(A),A===null?Wi.stop():Wi.start()},_e.addEventListener("sessionstart",zr),_e.addEventListener("sessionend",rs),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;z!==null&&z.renderStart(A,O);let ee=_e.enabled===!0&&_e.isPresenting===!0,Y=P!==null&&(Q===null||ee)&&P.begin(C,Q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(O),O=_e.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,O,Q),w=Z.get(A,b.length),w.init(O),w.state.textureUnits=fe.getTextureUnits(),b.push(w),oe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?le.setFromArrayCamera(O):$.setFromProjectionMatrix(oe,ai,O.reversedDepth),Me=this.localClippingEnabled,ue=ie.init(this.clippingPlanes,Me),E=me.get(A,m.length),E.init(),m.push(E),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){let Ve=C.xr.getDepthSensingMesh();Ve!==null&&Js(Ve,O,-1/0,C.sortObjects)}Js(A,O,0,C.sortObjects),E.finish(),z!==null&&z.updateLights(w.state.lightsArray),C.sortObjects===!0&&E.sort(Ye,Xe),ke=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,ke&&ye.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),ue===!0&&ie.beginShadows();let X=w.state.shadowsArray;if(ve.render(X,A,O),ue===!0&&ie.endShadows(),(Y&&P.hasRenderPass())===!1){let Ve=E.opaque,Fe=E.transmissive;if(w.setupLights(),O.isArrayCamera){let Ge=O.cameras;if(Fe.length>0)for(let $e=0,rt=Ge.length;$e<rt;$e++){let bt=Ge[$e];vn(Ve,Fe,A,bt)}ke&&ye.render(A);for(let $e=0,rt=Ge.length;$e<rt;$e++){let bt=Ge[$e];si(E,A,bt,bt.viewport)}}else Fe.length>0&&vn(Ve,Fe,A,O),ke&&ye.render(A),si(E,A,O)}Q!==null&&B===0&&(fe.updateMultisampleRenderTarget(Q),fe.updateRenderTargetMipmap(Q)),Y&&P.end(C),A.isScene===!0&&A.onAfterRender(C,A,O),De.resetDefaultState(),G=-1,j=null,b.pop(),b.length>0?(w=b[b.length-1],fe.setTextureUnits(w.state.textureUnits),ue===!0&&ie.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,m.pop(),m.length>0?E=m[m.length-1]:E=null,z!==null&&z.renderEnd()};function Js(A,O,ee,Y){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)ee=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){let Ve=O.isArrayCamera?le:$;if(!A.frustumCulled||A.intersectsFrustum(Ve)){Y&&Ce.setFromMatrixPosition(A.matrixWorld).applyMatrix4(oe);let Fe=ne.update(A),Ge=A.material;Ge.visible&&E.push(A,Fe,Ge,ee,Ce.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){let Ve=O.isArrayCamera?le:$;if(!A.frustumCulled||A.intersectsFrustum(Ve)){let Fe=ne.update(A),Ge=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ce.copy(A.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Ce.copy(Fe.boundingSphere.center)),Ce.applyMatrix4(A.matrixWorld).applyMatrix4(oe)),Array.isArray(Ge)){let $e=Fe.groups;for(let rt=0,bt=$e.length;rt<bt;rt++){let Ke=$e[rt],yt=Ge[Ke.materialIndex];yt&&yt.visible&&E.push(A,Fe,yt,ee,Ce.z,Ke,O)}}else Ge.visible&&E.push(A,Fe,Ge,ee,Ce.z,null,O)}}}let Pe=A.children;for(let Ve=0,Fe=Pe.length;Ve<Fe;Ve++)Js(Pe[Ve],O,ee,Y)}function si(A,O,ee,Y){let{opaque:X,transmissive:Pe,transparent:Ve}=A;w.setupLightsView(ee),ue===!0&&ie.setGlobalState(C.clippingPlanes,ee),Y&&q.viewport(ce.copy(Y)),X.length>0&&hi(X,O,ee),Pe.length>0&&hi(Pe,O,ee),Ve.length>0&&hi(Ve,O,ee),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function vn(A,O,ee,Y){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Y.id]===void 0){let Ke=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Y.id]=new bn(1,1,{generateMipmaps:!0,type:Ke?In:On,minFilter:Pn,samples:Math.max(4,J.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}let Pe=w.state.transmissionRenderTarget[Y.id],Ve=Y.viewport||ce;Pe.setSize(Ve.z*C.transmissionResolutionScale,Ve.w*C.transmissionResolutionScale);let Fe=C.getRenderTarget(),Ge=C.getActiveCubeFace(),$e=C.getActiveMipmapLevel();C.setRenderTarget(Pe),C.getClearColor(te),we=C.getClearAlpha(),we<1&&C.setClearColor(16777215,.5),C.clear(),ke&&ye.render(ee);let rt=C.toneMapping;C.toneMapping=Ui;let bt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),w.setupLightsView(Y),ue===!0&&ie.setGlobalState(C.clippingPlanes,Y),hi(A,ee,Y),fe.updateMultisampleRenderTarget(Pe),fe.updateRenderTargetMipmap(Pe),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let yt=0,Kt=O.length;yt<Kt;yt++){let Gt=O[yt],{object:Ot,geometry:an,material:Ze,group:xn}=Gt;if(Ze.side===Nt&&Ot.layers.test(Y.layers)){let gt=Ze.side;Ze.side=En,Ze.needsUpdate=!0,as(Ot,ee,Y,an,Ze,xn),Ze.side=gt,Ze.needsUpdate=!0,Ke=!0}}Ke===!0&&(fe.updateMultisampleRenderTarget(Pe),fe.updateRenderTargetMipmap(Pe))}C.setRenderTarget(Fe,Ge,$e),C.setClearColor(te,we),bt!==void 0&&(Y.viewport=bt),C.toneMapping=rt}function hi(A,O,ee){let Y=O.isScene===!0?O.overrideMaterial:null;for(let X=0,Pe=A.length;X<Pe;X++){let Ve=A[X],{object:Fe,geometry:Ge,group:$e}=Ve,rt=Ve.material;rt.allowOverride===!0&&Y!==null&&(rt=Y),Fe.layers.test(ee.layers)&&as(Fe,O,ee,Ge,rt,$e)}}function as(A,O,ee,Y,X,Pe){z!==null&&X.isNodeMaterial&&z.setObject(A,X),A.onBeforeRender(C,O,ee,Y,X,Pe),A.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(C,O,ee,Y,A,Pe),X.transparent===!0&&X.side===Nt&&X.forceSinglePass===!1?(X.side=En,X.needsUpdate=!0,C.renderBufferDirect(ee,O,Y,X,A,Pe),X.side=vs,X.needsUpdate=!0,C.renderBufferDirect(ee,O,Y,X,A,Pe),X.side=Nt):C.renderBufferDirect(ee,O,Y,X,A,Pe),A.onAfterRender(C,O,ee,Y,X,Pe)}function Es(A){let O=0;for(let ee of A)ee.texture!==null&&O++;return O}function Xi(A,O,ee){O.isScene!==!0&&(O=Be);let Y=he.get(A),X=w.state.lights,Pe=w.state.shadowsArray,Ve=X.state.version,Fe=re.getParameters(A,X.state,Pe,O,ee,w.state.lightProbeGridArray),Ge=re.getProgramCacheKey(Fe),$e=Y.programs;Y.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,Y.fog=O.fog;let rt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Y.envMap=T.get(A.envMap||Y.environment,rt),Y.envMapRotation=Y.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,$e===void 0&&(A.addEventListener("dispose",xt),$e=new Map,Y.programs=$e,Y.programVariants=new Map);let bt=$e.get(Ge);if(bt!==void 0){if(Y.currentProgram===bt&&Y.lightsStateVersion===Ve)return Rs(A,Fe),bt}else Fe.uniforms=re.getUniforms(A),z!==null&&A.isNodeMaterial&&z.build(A,ee,Fe),A.onBeforeCompile(Fe,C),bt=re.acquireProgram(Fe,Ge),$e.set(Ge,bt),Y.uniforms=Fe.uniforms;let Ke=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ke.clippingPlanes=ie.uniform),Rs(A,Fe),Y.needsLights=bi(A),Y.lightsStateVersion=Ve,Y.needsLights&&(Ke.ambientLightColor.value=X.state.ambient,Ke.sunLights.value=X.state.sun,Ke.sunLightShadows.value=X.state.sunShadow,Ke.directionalLights.value=X.state.directional,Ke.directionalLightShadows.value=X.state.directionalShadow,Ke.spotLights.value=X.state.spot,Ke.spotLightShadows.value=X.state.spotShadow,Ke.rectAreaLights.value=X.state.rectArea,Ke.ltc_1.value=X.state.rectAreaLTC1,Ke.ltc_2.value=X.state.rectAreaLTC2,Ke.pointLights.value=X.state.point,Ke.pointLightShadows.value=X.state.pointShadow,Ke.hemisphereLights.value=X.state.hemi,Ke.sunShadowMatrix.value=X.state.sunShadowMatrix,Ke.sunShadowCascade.value=X.state.sunShadowCascade,Ke.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ke.spotLightMatrix.value=X.state.spotLightMatrix,Ke.spotLightMap.value=X.state.spotLightMap,Ke.pointShadowMatrix.value=X.state.pointShadowMatrix),Y.numLightProbeGrids=Es(w.state.lightProbeGridArray),Y.currentProgram=bt,Y.uniformsList=null,bt}function kr(A,O,ee,Y,X){let Pe=he.get(A),Ve=Pe.currentProgram.id+","+Y+","+X,Fe=Pe.programVariants.get(Ve);return Fe===void 0?(Fe=Xi(A,O,ee),Pe.programVariants.set(Ve,Fe)):(Pe.currentProgram=Fe,Pe.uniformsList=null,Pe.outputColorSpace=Y,Pe.toneMapping=X),Fe}function Qs(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=Lr.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function Rs(A,O){let ee=he.get(A);ee.outputColorSpace=O.outputColorSpace,ee.batching=O.batching,ee.batchingColor=O.batchingColor,ee.instancing=O.instancing,ee.instancingColor=O.instancingColor,ee.instancingMorph=O.instancingMorph,ee.skinning=O.skinning,ee.morphTargets=O.morphTargets,ee.morphNormals=O.morphNormals,ee.morphColors=O.morphColors,ee.morphTargetsCount=O.morphTargetsCount,ee.numClippingPlanes=O.numClippingPlanes,ee.numIntersection=O.numClipIntersection,ee.vertexAlphas=O.vertexAlphas,ee.vertexTangents=O.vertexTangents,ee.toneMapping=O.toneMapping}function un(A,O,ee,Y,X){O.isScene!==!0&&(O=Be),fe.resetTextureUnits();let Pe=O.fog,Ve=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?O.environment:null,Fe=Q===null?C.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ct.workingColorSpace,Ge=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,$e=T.get(Y.envMap||Ve,Ge),rt=Y.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,bt=!!ee.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ke=!!ee.morphAttributes.position,yt=!!ee.morphAttributes.normal,Kt=!!ee.morphAttributes.color,Gt=Ui;Y.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Gt=C.toneMapping);let Ot=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,an=Ot!==void 0?Ot.length:0,Ze=he.get(Y),xn=w.state.lights;if(ue===!0&&(Me===!0||A!==j)){let Bt=A===j&&Y.id===G;ie.setState(Y,A,Bt)}let gt=!1,Vn=!1;Y.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==xn.state.version||X.isBatchedMesh&&Ze.batching===!1||!X.isBatchedMesh&&Ze.batching===!0||X.isBatchedMesh&&Ze.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ze.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ze.instancing===!1||!X.isInstancedMesh&&Ze.instancing===!0||X.isSkinnedMesh&&Ze.skinning===!1||!X.isSkinnedMesh&&Ze.skinning===!0||X.isInstancedMesh&&Ze.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ze.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ze.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ze.instancingMorph===!1&&X.morphTexture!==null||Ze.envMap!==$e||Y.fog===!0&&Ze.fog!==Pe||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==ie.numPlanes||Ze.numIntersection!==ie.numIntersection)||Ze.vertexAlphas!==rt||Ze.vertexTangents!==bt||Ze.morphTargets!==Ke||Ze.morphNormals!==yt||Ze.morphColors!==Kt||Ze.morphTargetsCount!==an||Ze.numLightProbeGrids!==Es(w.state.lightProbeGridArray)?gt=!0:(Ze.outputColorSpace!==Fe||Ze.toneMapping!==Gt)&&(Vn=!0):(gt=!0,Ze.__version=Y.version);let Jt=Ze.currentProgram;(gt===!0||Vn===!0)&&(Jt=Vn===!0?kr(Y,O,X,Fe,Gt):Xi(Y,O,X),z&&Y.isNodeMaterial&&z.onUpdateProgram(Y,Jt,Ze));let os=!1,Gn=!1,wi=!1,At=Jt.getUniforms(),on=Ze.uniforms;if(q.useProgram(Jt.program)&&(os=!0,Gn=!0,wi=!0),Y.id!==G&&(G=Y.id,Gn=!0),os||j!==A){q.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),At.setValue(D,"projectionMatrix",A.projectionMatrix),At.setValue(D,"viewMatrix",A.matrixWorldInverse);let F=At.map.cameraPosition;F!==void 0&&F.setValue(D,Ne.setFromMatrixPosition(A.matrixWorld)),J.logarithmicDepthBuffer&&At.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&At.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),j!==A&&(j=A,Gn=!0,wi=!0)}if(Ze.needsLights&&(xn.state.sunShadowMap.length>0&&At.setValue(D,"sunShadowMap",xn.state.sunShadowMap,fe),xn.state.directionalShadowMap.length>0&&At.setValue(D,"directionalShadowMap",xn.state.directionalShadowMap,fe),xn.state.spotShadowMap.length>0&&At.setValue(D,"spotShadowMap",xn.state.spotShadowMap,fe),xn.state.pointShadowMap.length>0&&At.setValue(D,"pointShadowMap",xn.state.pointShadowMap,fe)),X.isSkinnedMesh){At.setOptional(D,X,"bindMatrix"),At.setOptional(D,X,"bindMatrixInverse");let Bt=X.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),At.setValue(D,"boneTexture",Bt.boneTexture,fe))}X.isBatchedMesh&&(At.setOptional(D,X,"batchingTexture"),At.setValue(D,"batchingTexture",X._matricesTexture,fe),At.setOptional(D,X,"batchingIdTexture"),At.setValue(D,"batchingIdTexture",X._indirectTexture,fe),At.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&At.setValue(D,"batchingColorTexture",X._colorsTexture,fe));let Hn=ee.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&I.update(X,ee,Jt),(Gn||Ze.receiveShadow!==X.receiveShadow)&&(Ze.receiveShadow=X.receiveShadow,At.setValue(D,"receiveShadow",X.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&O.environment!==null&&(on.envMapIntensity.value=O.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=qv()),Gn){if(At.setValue(D,"toneMappingExposure",C.toneMappingExposure),Ze.needsLights&&sn(on,wi),Pe&&Y.fog===!0&&ae.refreshFogUniforms(on,Pe),ae.refreshMaterialUniforms(on,Y,Te,We,w.state.transmissionRenderTarget[A.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let Bt=_,F=0;for(let K of w.state.lightProbeGridArray)K.texture!==null&&(Bt.textures[F]=K.texture,Bt.min[F]=K.boundingBox.min,Bt.max[F]=K.boundingBox.max,Bt.resolution[F]=K.resolution,Bt.intensity[F]=K.intensity,F++);for(let K in Bt)Bt[K].length=F;on.probesSH.value=Bt.textures,on.probesMin.value=Bt.min,on.probesMax.value=Bt.max,on.probesResolution.value=Bt.resolution,on.probesIntensity.value=Bt.intensity}Lr.upload(D,Qs(Ze),on,fe)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Lr.upload(D,Qs(Ze),on,fe),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&At.setValue(D,"center",X.center),At.setValue(D,"modelViewMatrix",X.modelViewMatrix),At.setValue(D,"normalMatrix",X.normalMatrix),At.setValue(D,"modelMatrix",X.matrixWorld),Y.uniformsGroups!==void 0){let Bt=Y.uniformsGroups;for(let F=0,K=Bt.length;F<K;F++){let Oe=Bt[F];ze.update(Oe,Jt),ze.bind(Oe,Jt)}}return Jt}function sn(A,O){A.ambientLightColor.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function bi(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(A,O,ee){let Y=he.get(A);Y.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),he.get(A.texture).__webglTexture=O,he.get(A.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:ee,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let ee=he.get(A);ee.__webglFramebuffer=O,ee.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,ee=0){Q=A,W=O,B=ee;let Y=null,X=!1,Pe=!1;if(A){let Fe=he.get(A);if(Fe.__useDefaultFramebuffer!==void 0){q.bindFramebuffer(D.FRAMEBUFFER,Fe.__webglFramebuffer),ce.copy(A.viewport),be.copy(A.scissor),qe=A.scissorTest,q.viewport(ce),q.scissor(be),q.setScissorTest(qe),G=-1;return}else if(Fe.__webglFramebuffer===void 0)fe.setupRenderTarget(A);else if(Fe.__hasExternalTextures)fe.rebindTextures(A,he.get(A.texture).__webglTexture,he.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let rt=A.depthTexture;if(Fe.__boundDepthTexture!==rt){if(rt!==null&&he.has(rt)&&(A.width!==rt.image.width||A.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(A)}}let Ge=A.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Pe=!0);let $e=he.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($e[O])?Y=$e[O][ee]:Y=$e[O],X=!0):A.samples>0&&fe.useMultisampledRTT(A)===!1?Y=he.get(A).__webglMultisampledFramebuffer:Array.isArray($e)?Y=$e[ee]:Y=$e,ce.copy(A.viewport),be.copy(A.scissor),qe=A.scissorTest}else ce.copy(Ee).multiplyScalar(Te).round(),be.copy(Ae).multiplyScalar(Te).round(),qe=Re;if(ee!==0&&(Y=U),q.bindFramebuffer(D.FRAMEBUFFER,Y)&&q.drawBuffers(A,Y),q.viewport(ce),q.scissor(be),q.setScissorTest(qe),X){let Fe=he.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,Fe.__webglTexture,ee)}else if(Pe){let Fe=O;for(let Ge=0;Ge<A.textures.length;Ge++){let $e=he.get(A.textures[Ge]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ge,$e.__webglTexture,ee,Fe)}}else if(A!==null&&ee!==0){let Fe=he.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Fe.__webglTexture,ee)}G=-1};function Vr(A){let O=he.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=J.textureFormatReadable(A.format),O.__typeReadable=J.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,ee,Y,X,Pe,Ve,Fe=0){if(!(A&&A.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=he.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ge=Ge[Ve]),Array.isArray(Ge)&&(Ge=Ge[0]),Ge){let $e=q.getBoundFramebuffer(D.READ_FRAMEBUFFER);q.bindFramebuffer(D.READ_FRAMEBUFFER,Ge);try{let rt=A.textures[Fe],bt=rt.format,Ke=rt.type;A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Fe);let yt=Vr(rt);if(yt.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(yt.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-Y&&ee>=0&&ee<=A.height-X&&D.readPixels(O,ee,Y,X,Se.convert(bt),Se.convert(Ke),Pe)}finally{q.bindFramebuffer(D.READ_FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(A,O,ee,Y,X,Pe,Ve,Fe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=he.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ge=Ge[Ve]),Array.isArray(Ge)&&(Ge=Ge[0]),Ge)if(O>=0&&O<=A.width-Y&&ee>=0&&ee<=A.height-X){let $e=q.getBoundFramebuffer(D.READ_FRAMEBUFFER);q.bindFramebuffer(D.READ_FRAMEBUFFER,Ge);let rt=A.textures[Fe],bt=rt.format,Ke=rt.type;A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Fe);let yt=Vr(rt);if(yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Kt),D.bufferData(D.PIXEL_PACK_BUFFER,Pe.byteLength,D.STREAM_READ),D.readPixels(O,ee,Y,X,Se.convert(bt),Se.convert(Ke),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),q.bindFramebuffer(D.READ_FRAMEBUFFER,$e);let Gt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Lh(D,Gt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Kt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Pe),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Kt),D.deleteSync(Gt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,ee=0){let Y=Math.pow(2,-ee),X=Math.floor(A.image.width*Y),Pe=Math.floor(A.image.height*Y),Ve=O!==null?O.x:0,Fe=O!==null?O.y:0;fe.setTexture2D(A,0),q.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,ee,0,0,Ve,Fe,X,Pe),q.unbindTexture()},this.copyTextureToTexture=function(A,O,ee=null,Y=null,X=0,Pe=0){let Ve,Fe,Ge,$e,rt,bt,Ke,yt,Kt,Gt=A.isCompressedTexture?A.mipmaps[Pe]:A.image;if(ee!==null)Ve=ee.max.x-ee.min.x,Fe=ee.max.y-ee.min.y,Ge=ee.isBox3?ee.max.z-ee.min.z:1,$e=ee.min.x,rt=ee.min.y,bt=ee.isBox3?ee.min.z:0;else{let At=Math.pow(2,-X);Ve=Math.floor(A.width*At),Fe=Math.floor(A.height*At),A.isDataArrayTexture?Ge=Gt.depth:A.isData3DTexture?Ge=Math.floor(Gt.depth*At):Ge=1,$e=0,rt=0,bt=0}Y!==null?(Ke=Y.x,yt=Y.y,Kt=Y.z):(Ke=0,yt=0,Kt=0);let Ot=Se.convert(O.format),an=Se.convert(O.type),Ze;O.isData3DTexture?(fe.setTexture3D(O,0),Ze=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(fe.setTexture2DArray(O,0),Ze=D.TEXTURE_2D_ARRAY):(fe.setTexture2D(O,0),Ze=D.TEXTURE_2D),q.activeTexture(D.TEXTURE0),q.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),q.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),q.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);let xn=q.getParameter(D.UNPACK_ROW_LENGTH),gt=q.getParameter(D.UNPACK_IMAGE_HEIGHT),Vn=q.getParameter(D.UNPACK_SKIP_PIXELS),Jt=q.getParameter(D.UNPACK_SKIP_ROWS),os=q.getParameter(D.UNPACK_SKIP_IMAGES);q.pixelStorei(D.UNPACK_ROW_LENGTH,Gt.width),q.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Gt.height),q.pixelStorei(D.UNPACK_SKIP_PIXELS,$e),q.pixelStorei(D.UNPACK_SKIP_ROWS,rt),q.pixelStorei(D.UNPACK_SKIP_IMAGES,bt);let Gn=A.isDataArrayTexture||A.isData3DTexture,wi=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let At=he.get(A),on=he.get(O),Hn=he.get(At.__renderTarget),Bt=he.get(on.__renderTarget);q.bindFramebuffer(D.READ_FRAMEBUFFER,Hn.__webglFramebuffer),q.bindFramebuffer(D.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let F=0;F<Ge;F++)Gn&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,he.get(A).__webglTexture,X,bt+F),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,he.get(O).__webglTexture,Pe,Kt+F)),D.blitFramebuffer($e,rt,$e+Ve,rt+Fe,Ke,yt,Ke+Ve,yt+Fe,D.DEPTH_BUFFER_BIT,D.NEAREST);q.bindFramebuffer(D.READ_FRAMEBUFFER,null),q.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||he.has(A)){let At=he.get(A),on=he.get(O);q.bindFramebuffer(D.READ_FRAMEBUFFER,k),q.bindFramebuffer(D.DRAW_FRAMEBUFFER,H);for(let Hn=0;Hn<Ge;Hn++)Gn?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,At.__webglTexture,X,bt+Hn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,At.__webglTexture,X),wi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,on.__webglTexture,Pe,Kt+Hn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,on.__webglTexture,Pe),X!==0?D.blitFramebuffer($e,rt,$e+Ve,rt+Fe,Ke,yt,Ke+Ve,yt+Fe,D.COLOR_BUFFER_BIT,D.NEAREST):wi?D.copyTexSubImage3D(Ze,Pe,Ke,yt,Kt+Hn,$e,rt,Ve,Fe):D.copyTexSubImage2D(Ze,Pe,Ke,yt,$e,rt,Ve,Fe);q.bindFramebuffer(D.READ_FRAMEBUFFER,null),q.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else wi?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Ze,Pe,Ke,yt,Kt,Ve,Fe,Ge,Ot,an,Gt.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(Ze,Pe,Ke,yt,Kt,Gt.width,Gt.height,Ge,Ot,Gt.data):D.texSubImage3D(Ze,Pe,Ke,yt,Kt,Ve,Fe,Ge,Ot,an,Gt):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Pe,Ke,yt,Ve,Fe,Ot,an,Gt.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Pe,Ke,yt,Gt.width,Gt.height,Ot,Gt.data):D.texSubImage2D(D.TEXTURE_2D,Pe,Ke,yt,Ve,Fe,Ot,an,Gt);q.pixelStorei(D.UNPACK_ROW_LENGTH,xn),q.pixelStorei(D.UNPACK_IMAGE_HEIGHT,gt),q.pixelStorei(D.UNPACK_SKIP_PIXELS,Vn),q.pixelStorei(D.UNPACK_SKIP_ROWS,Jt),q.pixelStorei(D.UNPACK_SKIP_IMAGES,os),Pe===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&D.generateMipmap(Ze),q.unbindTexture()},this.initRenderTarget=function(A){he.get(A).__webglFramebuffer===void 0&&fe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?fe.setTextureCube(A,0):A.isData3DTexture?fe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?fe.setTexture2DArray(A,0):fe.setTexture2D(A,0),q.unbindTexture()},this.resetState=function(){W=0,B=0,Q=null,q.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}};var Mu=`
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
/* \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u043F\u043B\u0430\u043D (uHe): \u043D\u0430\u0441\u0442\u043E\u044F\u0449\u0430\u044F \u0442\u0435\u043D\u044C \u043E\u0442 \u0441\u043E\u043B\u043D\u0446\u0430, \u043E\u0431\u044A\u0451\u043C \u043A\u0440\u043E\u043D\u044B, \u0441\u0432\u0435\u0442 \u0433\u0438\u0440\u043B\u044F\u043D\u0434\u044B \u0441\u0438\u043B\u044C\u043D\u0435\u0435 */
uniform float uHe;
float cone(float y){ return 2.95*pow(max(0.,1.-(y-.4)/8.3),.85)+.14; }
float occ(vec3 s){ return s.x/(SKYC.x+uFlash.x); }
vec3 qrot(vec4 q, vec3 v){ return v + 2.*cross(q.xyz, cross(q.xyz,v)+q.w*v); }
float hash(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vnoise(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z); }
`,Pa=`
uniform sampler2D envT; float envA = 0., envL = 0.;
vec3 env(vec3 d, float lod){ float c=cos(envA), s=sin(envA); d=vec3(d.x*c-d.z*s,d.y,d.x*s+d.z*c); vec2 u = vec2(.5+atan(d.x,-d.z)/6.2831853, .5+asin(clamp(d.y,-1.,1.))/3.14159265); return textureLod(envT,u,lod).rgb*mix(uSky*.94+.06*uSun,vec3(.66,.74,.92),envL)+uFlash*.35*smoothstep(-.2,.9,d.y); }
`,yd=`uniform highp sampler2DShadow shT; uniform mat4 shM;
float shade(vec3 w){ vec3 u=(shM*vec4(w,1.)).xyz; if(any(greaterThan(abs(u-.5),vec3(.5)))) return 1.; float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+uTime*7.)*6.2831853; vec2 d=vec2(cos(a),sin(a))*vec2(1.6/1536.,1.6/2304.);
  return (texture(shT,vec3(u.xy+d,u.z))+texture(shT,vec3(u.xy-d,u.z))+texture(shT,vec3(u.xy+vec2(-d.y,d.x)*1.9,u.z)))/3.; }
`;var Ia=i=>new N(i[0],i[1],i[2]);function Md(i,e,t,n,s){let r=i.meta,a=J=>{let q=r[J],pe={float32:Float32Array,int16:Int16Array,uint16:Uint16Array,uint32:Uint32Array,uint8:Uint8Array,int8:Int8Array}[q.t];return new pe(i.buf,q.o,q.l)},[l,o,c]=r.vol.n,d=J=>{let q=new _r(a(J),l,o,c);return q.format=gn,q.minFilter=q.magFilter=Wt,q.unpackAlignment=1,q.needsUpdate=!0,q};Object.assign(t,{volL:{value:d("volL")},volD:{value:d("volD")},vLo:{value:Ia(r.vol.lo)},vHi:{value:Ia(r.vol.hi)},uIrr:{value:r.volL.max*.021},shT:{value:null},shM:{value:new Et},uHe:{value:0},envT:{value:e.env}});let u=(J,q,pe={},he={})=>new Fn({glslVersion:Ms,uniforms:Object.assign({},t,he),vertexShader:Mu+J,fragmentShader:Mu+(q.includes("shade(")?yd:"")+`out vec4 O;
`+q,...pe}),f=(J,q,pe=0)=>{let he=new Ut(J,q);return he.frustumCulled=!1,he.renderOrder=pe,n.add(he),he},p=(J,q,pe=!1)=>new Sn(J,q,pe),x=(J,q,pe=!1)=>new ia(J,q,pe),y=r.stops.map(J=>({...J,v:Ia(J.p)})),g=200,v,S=a("twP"),R=a("twQ"),_=a("twS"),E=a("twK"),w=_.length,m=new Uint8Array(w),b=y.map((J,q)=>{let pe=[];for(let he=0;he<w;he++){let fe=Math.hypot(S[he*3]-J.p[0],S[he*3+1]-J.p[1],S[he*3+2]-J.p[2]);fe<1.5&&!m[he]&&pe.push([fe,he])}return pe.sort((he,fe)=>he[0]-fe[0]),pe.slice(0,460).map(([,he])=>(m[he]=q+1,he))});for(let J=0;J<w;J++)Math.hypot(S[J*3],S[J*3+2])>6&&(m[J]=g);let P=(J,q)=>{let pe=q.length,he=new Float32Array(pe*4),fe=new Int16Array(pe*4),T=new Uint8Array(pe*4);return q.forEach((M,V)=>{he.set([S[M*3],S[M*3+1],S[M*3+2],_[M]],V*4),fe.set(R.subarray(M*4,M*4+4),V*4),T.set([E[M*3],E[M*3+1],E[M*3+2],m[M]],V*4)}),J.setAttribute("iP",x(he,4)),J.setAttribute("iQ",x(fe,4,!0)),J.setAttribute("iK",x(T,4)),J.instanceCount=pe,J},C=`
  vec3 leaf(vec3 alb, vec3 N, vec3 V, vec3 sky, vec3 sun, vec3 warm, vec3 wd, float tip){
    alb *= mix(1., 1.25, tip); float nl = dot(N,SUN), wr = clamp(nl*.6+.4,0.,1.), bk = pow(clamp(dot(-V,SUN),0.,1.),3.);
    vec3 c = alb*(sky*(.62+.38*N.y)*1.02 + sun*(wr*1.25 + bk*.8*vec3(.9,1.1,.5)) + warm*(.62+.5*dot(N,wd)));
    vec3 H = normalize(SUN+V); c += sun*pow(max(dot(N,H),0.),26.)*.10 + sky*pow(clamp(1.-abs(dot(N,V)),0.,1.),4.)*.05; return c; }
  vec3 far(vec3 al, vec3 N, vec3 w, vec3 V, vec3 sky, float sv, vec3 warm, vec3 wd, float tip){ float r=length(w.xz)+1e-4, ro=clamp(r/cone(w.y),0.,1.2); vec3 M=normalize(vec3(w.x/r,.45,w.z/r)); float md=dot(M,normalize(vec3(-.80,.42,.43))), ao=mix(.16,1.,smoothstep(.42,1.,ro))*(.62+.38*smoothstep(-.55,.75,md)), sh=shade(w+N*.03)*(.30+.70*sv); float nl=clamp(dot(N,SUN)*.55+.45,0.,1.);
    al*=vec3(.50,.88,1.12)*mix(.76,1.36,tip); vec3 c=al*(sky*vec3(.42,.66,.90)*(.62+.38*N.y)*ao+SUNC*vec3(1.26,1.06,.74)*sh*nl*2.25*smoothstep(-.75,.45,md)+warm*1.75*(.65+.5*dot(N,wd)));
    c+=SUNC*sh*pow(clamp(dot(-V,SUN),0.,1.),2.)*al*.6; return c; }`;{let J=new mn,q=[],pe=[],he=[],fe=[],T=.55,M=(ne,re,ae,me,Z)=>{let ie=q.length/3;for(let ve=0;ve<=Z;ve++)for(let ye=0;ye<2;ye++){let I=ve/Z;q.push(...ne(I,ye));let[se,ge]=re===1?[I,ye]:[ye,I];pe.push(se*.25,(ae+(1-ge)*me)/2048),he.push(re)}for(let ve=0;ve<Z;ve++){let ye=ie+ve*2;fe.push(ye,ye+1,ye+3,ye,ye+3,ye+2)}};M((ne,re)=>[(re*2-1)*T,ne*1.1-.04,0],0,0,512,2),M((ne,re)=>[0,ne*1.1-.04,(re-.5)*T],1,512,256,2),M((ne,re)=>[(re*2-1)*T,.5,(ne-.5)*T],2,768,256,1),J.setAttribute("position",p(new Float32Array(q),3)),J.setAttribute("uv",p(new Float32Array(pe),2)),J.setAttribute("pl",p(new Float32Array(he),1)),J.setIndex(fe);{let ne=ae=>Math.hypot(S[ae*3],S[ae*3+2])/(2.95*Math.pow(Math.max(.02,1-(S[ae*3+1]-.4)/8.3),.85)+.3)+(S[ae*3+1]>6.3&&Math.hypot(S[ae*3],S[ae*3+2])<3?3:0),re=Float32Array.from({length:w},(ae,me)=>ne(me));P(J,[...Array(w).keys()].sort((ae,me)=>re[me]-re[ae]))}let V=u(`in float pl; in vec4 iP; in vec4 iQ; in vec4 iK; out vec2 vUv; out vec3 vX,vY,vZ,vV,vS,vW,vD; out float vSun,vVar,vF,vTip; uniform float uNear,uStop,uFar_,uBack;
      void main(){ vec4 q=normalize(iQ); vec3 l=position; l.z -= .10*l.y*l.y*step(pl,1.5); vec3 w=iP.xyz+qrot(q,l)*iP.w; float k=iK.x; vUv=uv+vec2(mod(k,4.)*.25, floor(k/4.)*.5);
        vec3 X=qrot(q,vec3(1,0,0)),Y=qrot(q,vec3(0,1,0)),Z=qrot(q,vec3(0,0,1)); if(pl<.5){vX=X;vY=Y;vZ=Z;}else if(pl<1.5){vX=Y;vY=Z;vZ=X;}else{vX=X;vY=Z;vZ=-Y;}
        vV=cameraPosition-w; vec3 V=normalize(cameraPosition-(iP.xyz+qrot(q,vec3(0.,.5,0.))*iP.w)); float e=abs(dot(V,vZ)); vF=smoothstep(.10,.42,e)*(1.-uNear*step(abs(iK.w-uStop),.5))*(1.-uFar_*step(150.,iK.w)); if(dot(V,vZ)<0.) vZ=-vZ;
        Li L=lightAt(w); vS=L.sky; vW=L.warm; vSun=L.sun.x/SUNC.x; vD=L.wdir; vVar=iK.y/255.; vTip=l.y; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); if(vF<.02||(uBack>.5&&dot(iP.xz,normalize(cameraPosition.xz))<-.55&&length(iP.xz)<6.)) gl_Position=vec4(3.,3.,3.,1.); }`,C+`in vec2 vUv; in vec3 vX,vY,vZ,vV,vS,vW,vD; in float vSun,vVar,vF,vTip; uniform sampler2D twA,twB;
      void main(){ vec3 b=texture(twB,vUv).xyz; vec2 px=fwidth(vUv)*2048.; float mip=max(0.,log2(max(px.x,px.y))); float a=b.z*(1.+mip*.32); a=clamp((a-.42)/max(fwidth(a),.08)+.5,0.,1.)*vF; if(a<.06) discard;
        vec2 n2=(b.xy*2.-1.)*exp2(-mip*.12); vec3 N=normalize(vX*n2.x+vY*n2.y+vZ*(sqrt(max(0.,1.-dot(n2,n2)))+.15)); vec3 al=pow(texture(twA,vUv).rgb,vec3(2.2))*1.30*mix(vec3(.66,.95,1.10),vec3(.92,1.02,.90),vVar);
        vec3 V=normalize(vV), wp=cameraPosition-vV; float he=uHe*step(length(wp.xz),4.6); vec3 c=he<.999?leaf(al,N,V,vS,SUNC*vSun,vW,vD,vTip*vTip*.6):vec3(0.); if(he>.001) c=mix(c,far(al,N,wp,V,vS,vSun,vW,vD,vTip*vTip),he); O=vec4(c,a); }`,{side:Nt,alphaToCoverage:!0},{twA:{value:e.twA},twB:{value:e.twB}});f(J,V,3),v=J}let L=y.map(()=>{let J=new Dt;return J.visible=!1,n.add(J),J}),z=[];for(let J=0;J<5;J++)z.push(null);y.forEach((J,q)=>{for(let pe=0;pe<5;pe++){let he=b[q].filter(V=>E[V*3]===pe);if(!he.length)continue;let fe=new mn;fe.setAttribute("position",p(a(`cn${pe}v`),3)),fe.setAttribute("nn",p(a(`cn${pe}n`),3,!0)),fe.setAttribute("cc",p(a(`cn${pe}c`),4,!0)),fe.setIndex(p(a(`cn${pe}t`),1)),P(fe,he);let T=z[pe]||(z[pe]=u(`in vec3 nn; in vec4 cc; in vec4 iP; in vec4 iQ; in vec4 iK; out vec3 vN,vV,vS,vW,vD,vC; out float vSun,vTip;
      void main(){ vec4 q=normalize(iQ); vec3 l=position/16000.; vec3 w=iP.xyz+qrot(q,l)*iP.w; vN=qrot(q,nn); vV=cameraPosition-w; Li L=lightAt(w); vS=L.sky; vW=L.warm; vSun=L.sun.x/SUNC.x; vD=L.wdir; vTip=cc.a; float r=length(l.xz); vC=pow(cc.rgb,vec3(2.2))*1.55*mix(vec3(.66,.95,1.10),vec3(.92,1.02,.90),iK.y/255.)*(.72+.5*smoothstep(.0,.12,r)); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,C+"in vec3 vN,vV,vS,vW,vD,vC; in float vSun,vTip; uniform float uNear; void main(){ vec3 V=normalize(vV),N=normalize(vN); if(dot(N,V)<0.) N=-N; O=vec4(leaf(vC,N,V,vS,SUNC*vSun,vW,vD,vTip*vTip*.6),uNear); }",{side:Nt,alphaToCoverage:!0})),M=new Ut(fe,T);M.frustumCulled=!1,M.renderOrder=2,L[q].add(M)}});let U=a("brP"),k=a("brQ"),H=a("brS"),W=a("brT"),B=(J,q="")=>`in vec3 nn; in vec4 iP; in vec4 iQ; in float iS; uniform float uNear,uStop,uFar_,uBack; out vec3 vN,vV,vP,vS,vW,vD; out float vSun; void main(){ vec4 q=normalize(iQ); vec3 w=iP.xyz+qrot(q,position/${J})*iP.w; vN=qrot(q,dot(nn,nn)<.2?vec3(0.,0.,1.):nn); vV=cameraPosition-w; vP=w; Li L=lightAt(w+vN*.05); vS=L.sky; vW=L.warm; vSun=L.sun.x/SUNC.x; vD=L.wdir; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); if((iS>150.&&uFar_>.5)||(uBack>.5&&iS<150.&&dot(w.xz,normalize(cameraPosition.xz))<-.9)) gl_Position=vec4(3.,3.,3.,1.); ${q} }`,Q="in vec3 nn; out vec3 vN,vV,vP,vS,vW,vD; out float vSun; void main(){ vec3 w=position; vN=nn; vV=cameraPosition-w; vP=w; Li L=lightAt(w+vN*.05); vS=L.sky; vW=L.warm; vSun=L.sun.x/SUNC.x; vD=L.wdir; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",G=`in vec3 vN,vV,vP,vS,vW,vD; in float vSun;
`,j=G+`void main(){ vec3 N=normalize(vN),V=normalize(vV); float d=length(vV); float fine=exp(-d*.35); N=normalize(N+(vec3(vnoise(vP*62.),vnoise(vP*62.+7.),vnoise(vP*62.+13.))-.5)*.42*fine);
    float nl=dot(N,SUN); vec3 c=vec3(.93,.95,.985)*(vS*(.60+.36*N.y)+SUNC*vSun*(smoothstep(-.35,1.,nl)*.72)+vW*vec3(.62,.70,.80)*(.35+.45*dot(N,vD)))+vec3(.02,.05,.10)*vS*uSky; if(uHe>.001&&length(vP.xz)<4.2){ float r=length(vP.xz)+1e-4, ro=clamp(r/cone(vP.y),0.,1.2), md=dot(normalize(vec3(vP.x/r,.45,vP.z/r)),normalize(vec3(-.80,.42,.43))), sh=shade(vP+N*.04)*(.25+.75*vSun); c=mix(c,vec3(.93,.95,.985)*(vS*vec3(.50,.68,1.)*(.55+.30*N.y)*mix(.35,.92,smoothstep(.4,1.,ro))+SUNC*vec3(1.10,1.,.84)*sh*smoothstep(-.35,1.,nl)*1.02*smoothstep(-.8,.4,md)+vW*vec3(1.05,.98,.90)*(.45+.45*dot(N,vD))),uHe); }
    float g=pow(hash(floor(vP*420.)),70.); c+=g*pow(max(dot(N,normalize(SUN+V)),0.),6.)*fine*2.; O=vec4(c,1.); }`,ce=G+"void main(){ vec3 N=normalize(vN); float n=vnoise(vP*vec3(38.,9.,38.)); vec3 al=mix(vec3(.050,.030,.019),vec3(.13,.085,.055),n); O=vec4(al*(vS*(.6+.4*N.y)+SUNC*vSun*clamp(dot(N,SUN),0.,1.)+vW*(.6+.5*dot(N,vD))),1.); }",be=u(B("10000."),j),qe=u(B("10000.","if(uNear>.02&&abs(iS-uStop)<.5) gl_Position=vec4(3.,3.,3.,1.);"),j),te=u(B("10000."),ce,{side:Nt});for(let J=0;J<14;J++){let q=[],pe={},he=y.map(()=>[]);for(let T=0;T<W.length;T++)if(W[T]===J){q.push(T);let M=new N(0,1,0).applyQuaternion(new pn(k[T*4],k[T*4+1],k[T*4+2],k[T*4+3]).normalize()).multiplyScalar(H[T]*[.34,.55,.8,1.1,1.45,1.85,2.3][J>>1]*.85).add(Ia(U.subarray(T*3)));Math.hypot(M.x,M.z)>6?pe[T]=g:y.forEach((V,ne)=>{!pe[T]&&M.distanceTo(V.v)<.95&&(pe[T]=ne+1,he[ne].push(T))})}let fe=(T,M,V,ne,re,ae=n)=>{if(!T.length)return;let me=new mn,Z=new Float32Array(T.length*4),ie=new Int16Array(T.length*4),ve=new Float32Array(T.length);T.forEach((ye,I)=>{ve[I]=pe[ye]||0,Z.set([U[ye*3],U[ye*3+1],U[ye*3+2],H[ye]],I*4),ie.set(k.subarray(ye*4,ye*4+4),I*4)}),me.setAttribute("position",p(a(M),3)),me.setAttribute("nn",p(a(ne),3,!0)),me.setIndex(p(a(V),1)),me.setAttribute("iP",x(Z,4)),me.setAttribute("iQ",x(ie,4,!0)),me.setAttribute("iS",x(ve,1)),me.instanceCount=T.length,ae.add(f(me,re,1))};fe(q,`st${J}v`,`st${J}t`,`st${J}n`,te),fe(q,`sn${J}0v`,`sn${J}0t`,`sn${J}0n`,qe),he.forEach((T,M)=>fe(T,`sn${J}1v`,`sn${J}1t`,`sn${J}1n`,be,L[M]))}let we=(J,q)=>{let pe=new kt;return pe.setAttribute("position",p(a(J+"V"),3)),pe.setAttribute("nn",p(a(J+"N"),3,!0)),pe.setIndex(p(a(J+"T"),1)),f(pe,q,1)};we("trunk",u(Q,ce));let Le=Pa+G+"uniform vec3 uC; uniform float uL,uE; void main(){ vec3 N=normalize(vN),V=normalize(vV),R=reflect(-V,N); float f=pow(clamp(1.-dot(N,V),0.,1.),5.); O=vec4(mix(uC,vec3(1.),f)*(env(R,uL)*(.35+.65*occ(vS))+vW*.4)+uC*uE,1.); }",We=(J,q,pe=0)=>u(Q,Le,{side:Nt},{uC:{value:new St(...J)},uL:{value:q},uE:{value:pe}});we("star",u(Q,Le.replace("O=vec4(mix(uC","vec3 E=env(R,uL); float lu=dot(E,vec3(.33))/max(uSky.y,.05); vec3 g=mix(uC*uC*.55,uC*1.08,smoothstep(.25,1.35,lu)); O=vec4(mix(g").replace("(env(R,uL)*","(E*"),{side:Nt},{uC:{value:new St(1,.6,.16)},uL:{value:2.6},uE:{value:.1}}));{let J=[[.1,7.36],[.104,7.375],[.098,7.39],[.074,7.43],[.057,7.5],[.047,7.6],[.041,7.7],[.04,7.8],[.03,7.9]].map(fe=>new xe(...fe)),q=new Hs(J,40),pe=[];for(let fe=0;fe<=420;fe++){let T=fe/420,M=7.4+T*.4,V=.04+.052*Math.pow(1-T,2.4)+.006,ne=T*2*Math.PI*9;pe.push(new N(Math.cos(ne)*V,M,Math.sin(ne)*V))}let he=We([1,.64,.25],2.6,.1);for(let fe of[q,new Ni(new ci(pe),900,.0085,7),...[[7.378,.104,.01],[7.795,.044,.01]].map(([T,M,V])=>{let ne=new es(M,V,10,48);return ne.rotateX(Math.PI/2),ne.translate(0,T,0),ne})])fe.setAttribute("nn",fe.attributes.normal),f(fe,he,1)}let Te=a("baP"),Ye=a("baR"),Xe=a("baM"),Ee=Ye.length,Ae=new Tn(1,34,24),Re=new kt;Re.setAttribute("position",p(a("dropV"),3)),Re.setAttribute("normal",p(a("dropN"),3,!0)),Re.setIndex(p(a("dropT"),1));let $="in vec4 iP; in float iM; out vec3 vN,vV,vL,vS,vW; out float vM,vSun,vA; void main(){ vA=atan(iP.x,iP.z)-.234; vec3 p=position; if(iM<0.) p.y=min(p.y,1.26); vec3 w=iP.xyz+(p*(1.+.42*uHe)+normalize(vec3(iP.x,0.,iP.z)+1e-4)*.9*uHe)*iP.w; vN=normalize(normal); vL=position; vV=cameraPosition-w; vM=iM<0.?-1.-iM:iM; Li L=lightAt(w+normalize(vec3(iP.x,0.,iP.z))*.12); vS=L.sky; vSun=L.sun.x/SUNC.x; vW=L.warm; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",le=u($,Pa+`in vec3 vN,vV,vL,vS,vW; in float vM,vSun,vA; void main(){ envA=vA; vec3 N=normalize(vN),V=normalize(vV); int m=int(vM+.5); vec3 c=vec3(.9,.56,.2); float rl=1.2; vec3 L=normalize(vL);
      if(m==1||m==7||m==9) c=vec3(.60,.016,.022); else if(m==3) {c=vec3(.60,.02,.025); rl=4.6;} else if(m==5) c=vec3(.33,.008,.02); else if(m==2) rl=4.4; else if(m==4){rl=2.6;} else if(m==6){c=vec3(.95,.76,.54); rl=4.4;} else if(m==8){c=vec3(.93,.90,.86); rl=4.;} else if(m==10){rl=2.;}
      float a=atan(L.z,L.x); if(m==9||m==8){ float b=abs(fract((L.y+.05*sin(a*4.+L.y*9.))*4.5)-.5); float w=fwidth(b)+.02; float k=1.-smoothstep(.07,.07+w,b); c=mix(c,vec3(.95,.62,.22),k); rl=mix(rl,3.,k);} if(m==7){ float b=vnoise(L*7.); float k=smoothstep(.70,.74,b); c=mix(c,vec3(.93,.93,.95),k*.9); rl=mix(rl,4.5,k);} 
      if(m==4){ vec3 h=vec3(hash(floor(L*70.)),hash(floor(L*70.)+3.),hash(floor(L*70.)+9.))-.5; N=normalize(N+h*.7);} if(m==10){ vec3 q=floor(L*5.+.5)/5.; N=normalize(mix(N,normalize(q),.55)); }
      vec3 R=reflect(-V,N); float f=pow(clamp(1.-dot(N,V),0.,1.),5.), oc=.30+.70*occ(vS); vec3 col=c*env(R,rl+1.2)*oc; col=mix(col,env(reflect(-V,normalize(vN)),1.6)*oc,.045+.75*f*step(rl,3.)+.15*f); col+=c*(vS*.22+vW*.35+SUNC*vSun*.25*max(dot(N,SUN),0.)); col*=1.+.30*uHe; O=vec4(col,1.); }`),ue=(J,q)=>{let pe=new mn;pe.index=J.index,pe.setAttribute("position",J.attributes.position),pe.setAttribute("normal",J.attributes.normal);let he=[...Array(Ee).keys()].filter(q),fe=new Float32Array(he.length*4),T=new Float32Array(he.length);return he.forEach((M,V)=>{fe.set([Te[M*3],Te[M*3+1],Te[M*3+2],Ye[M]],V*4),T[V]=M>=Ee-r.nSB?-1-Xe[M*2]:Xe[M*2]}),pe.setAttribute("iP",x(fe,4)),pe.setAttribute("iM",x(T,1)),pe.instanceCount=he.length,pe},Me=[];for(let J=0,q=0;J<Ee;J++)!Xe[J*2+1]&&Ye[J]>.055&&Ye[J]<.155&&Te[J*3+1]<7.4&&q++%5<2&&Me.push(J);let oe=new Set(Me);f(ue(Ae,J=>!Xe[J*2+1]&&!oe.has(J)),le,1),f(ue(Re,J=>Xe[J*2+1]),le,1);let Ne=new kt;Ne.setAttribute("position",p(a("capV"),3)),Ne.setAttribute("normal",p(a("capN"),3,!0)),Ne.setIndex(p(a("capT"),1));let Ce=u($,Pa+"in vec3 vN,vV,vL,vS,vW; in float vM,vSun,vA; void main(){ envA=vA; vec3 N=normalize(vN),V=normalize(vV); vec3 c=vec3(1.,.68,.32); O=vec4(c*env(reflect(-V,N),3.)*(.3+.7*occ(vS))+c*vW*.2,1.); }",{side:Nt});f(ue(Ne,J=>!oe.has(J)),Ce,1);let Be=Me.map(J=>[Te[J*3],Te[J*3+1],Te[J*3+2],Ye[J]]),ke=a("bulbs"),et=ke.length/3;{let J=a("wire"),q=[];for(let fe=0;fe<J.length;fe+=3)q.push(Ia(J.subarray(fe)));let pe=new Ni(new ci(q),2600,.0042,4),he=new kt;he.setAttribute("position",pe.attributes.position),he.setAttribute("nn",pe.attributes.normal),he.index=pe.index,f(he,u(Q,G+"void main(){ O=vec4(vec3(.018,.040,.024)*(vS+SUNC*vSun*.6+vW*.3),1.); }"),1)}let D="float tw(float i){ float g=mod(i,3.); float s=sin(uTime*(.8+fract(i*.618)*1.7)+i*2.4); return litAt(iP.y)*(g<.5?uGar.x:g<1.5?uGar.y:uGar.z)*(.72+.5*s*s*s); }",_t=new Float32Array(et*4);for(let J=0;J<et;J++)_t.set([ke[J*3],ke[J*3+1],ke[J*3+2],J],J*4);{let J=new Tn(1,12,9),q=new mn;q.index=J.index,q.setAttribute("position",J.attributes.position),q.setAttribute("normal",J.attributes.normal),q.setAttribute("iP",x(_t,4)),q.instanceCount=et,f(q,u(`in vec4 iP; out vec3 vN,vV; out float vT; ${D} void main(){ vec3 w=iP.xyz+position*vec3(.0165,.022,.0165)*(1.+.9*uHe); vN=normal; vV=cameraPosition-w; vT=tw(iP.w); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,"in vec3 vN,vV; in float vT; void main(){ float f=max(dot(normalize(vN),normalize(vV)),0.); O=vec4(mix(vec3(.75,.55,.35)*.6, mix(vec3(1.,.42,.10)*3.2,vec3(1.,.80,.46)*7.,f*f),clamp(vT,0.,1.3)),1.); }"),1);let pe=new wn(1,1),he=new mn;he.index=pe.index,he.setAttribute("position",pe.attributes.position),he.setAttribute("uv",pe.attributes.uv),he.setAttribute("iP",q.attributes.iP),he.instanceCount=et,f(he,u(`in vec4 iP; out vec2 vU; out float vT; ${D} void main(){ vU=uv*2.-1.; vT=tw(iP.w); vec4 p=viewMatrix*vec4(iP.xyz,1.); float d=-p.z; p.xy+=position.xy*(.20+.012*d)*(1.+.35*uHe); p.xyz*=1.-.05/d; gl_Position=projectionMatrix*p; }`,"in vec2 vU; in float vT; void main(){ float r=length(vU); if(r>1.||IRIS) discard; float g=pow(1.-r,3.); O=vec4(vec3(1.,.50,.15)*g*(.9+1.3*uDk+.45*uHe*(1.-uDk))*vT,0.); }",{transparent:!0,depthWrite:!1,blending:_i,blendSrc:ti,blendDst:ti}),20)}let tt;{let J=a("groundAx"),q=a("ground"),pe=J.length,he=tt=(me,Z)=>{let ie=ge=>{let Se=0;for(;Se<pe-2&&J[Se+1]<ge;)Se++;return[Se,Math.min(1,Math.max(0,(ge-J[Se])/(J[Se+1]-J[Se])))]},[ve,ye]=ie(me),[I,se]=ie(Z);return(q[ve*pe+I]*(1-ye)+q[(ve+1)*pe+I]*ye)*(1-se)+(q[ve*pe+I+1]*(1-ye)+q[(ve+1)*pe+I+1]*ye)*se},fe=130,T=200,M=[],V=[];for(let me=0;me<=fe;me++){let Z=.02+78*Math.pow(me/fe,2.2);for(let ie=0;ie<T;ie++){let ve=ie/T*6.2831853,ye=Z*Math.cos(ve),I=Z*Math.sin(ve);M.push(ye,he(ye,-I),I)}}for(let me=0;me<fe;me++)for(let Z=0;Z<T;Z++){let ie=(Z+1)%T,ve=me*T+Z,ye=me*T+ie,I=ve+T,se=ye+T;V.push(ve,ye,se,ve,se,I)}let ne=new kt;ne.setAttribute("position",p(new Float32Array(M),3)),ne.setIndex(V),ne.computeVertexNormals(),ne.setAttribute("nn",ne.attributes.normal);let re=r.gmap.size,ae=new Li(a("gmap"),re,re,gn);ae.minFilter=ae.magFilter=Wt,ae.needsUpdate=!0,f(ne,u("in vec3 nn; out vec3 vN,vP,vV; void main(){ vN=nn; vP=position; vV=cameraPosition-position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",`in vec3 vN,vP,vV; uniform sampler2D gm; void main(){ vec3 N=normalize(vN),V=normalize(vV); float r=length(vP.xz), d=length(vV), fi=exp(-d*.16); N=normalize(N*vec3(1.,1.,1.)+(vec3(vnoise(vP*34.),.5,vnoise(vP*34.+9.))-.5)*.34*fi); vec2 u=vP.xz/${(2*r.gmap.r).toFixed(1)}+.5; vec4 g=texture(gm,u); float e=smoothstep(.5,.40,max(abs(u.x-.5),abs(u.y-.5))); g=mix(vec4(1.,1.,0.,1.),g,e);
      float nl=max(dot(N,SUN),0.); vec3 c=vec3(.96,.97,.99)*((SKYC+uFlash)*.52*(.12+.88*g.r)+SUNC*nl*.72*g.g+WARM*g.b*g.b*(.55+1.3*uDk)*uLit*dot(uGar,vec3(.333)))+vec3(.02,.05,.10)*(1.-g.r)*.5*uSky; c*=mix(vec3(.50,.58,.72),vec3(1.),g.r)*mix(vec3(.80,.86,.94),vec3(1.),g.g); c=mix(c,c*mix(vec3(.62,.76,1.08),vec3(1.03,1.,.965),g.r*g.g)+WARM*g.b*g.b*.55*uLit,uHe*(1.-uDk)); float s=pow(hash(floor(vP*240.)),90.); c+=s*fi*2.2*g.g;
      c=mix(c,uBg,smoothstep(7.5,25.,r)); O=vec4(c,1.); }`,{},{gm:{value:ae}}),0)}{let pe=new Qn(1536,2304,Bn);pe.compareFunction=Aa,pe.minFilter=pe.magFilter=Wt;let he=new bn(1536,2304,{depthTexture:pe}),fe=new Tr(-3.7,3.7,5.6,-5.6,1,40),T=new N(-.457,.669,.585).normalize();fe.position.set(0,4.1,0).addScaledVector(T,20),fe.lookAt(0,4.1,0),fe.updateMatrixWorld();let M=n.children.filter(ne=>ne.visible&&(ne.renderOrder===0||ne.material&&ne.material.transparent)),V=[t.uFar_.value,t.uBack.value,t.uNear.value];M.forEach(ne=>ne.visible=!1),t.uFar_.value=1,t.uBack.value=0,t.uNear.value=0,s.setRenderTarget(he),s.clear(),s.render(n,fe),s.setRenderTarget(null),M.forEach(ne=>ne.visible=!0),[t.uFar_.value,t.uBack.value,t.uNear.value]=V,t.shM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5-.0012,0,0,0,1).multiply(fe.projectionMatrix).multiply(fe.matrixWorldInverse),t.shT.value=pe}return{twigs:v,stops:y,nearG:L,figs:Be,meta:r,box:r.box,VW:Q,IN:G,SNOW:j,H:tt,mat:u,add:f,bulbs:ke,sphere:Ae,capG:Ne,capM:()=>Ce,ENV:Pa,IA:x,A:p,raw:a,METAL:Le}}function Sd(i,e){let s=document.createElement("canvas");s.width=4096,s.height=2048;let r=s.getContext("2d"),a="#f00",l="#0f0";r.fillStyle="#000",r.fillRect(0,0,4096,2048),r.globalCompositeOperation="lighter",r.textAlign="center",r.lineCap="round";let o=(y,g,v,S,R=0)=>{r.font=`900 ${S}px Rubik`,r.letterSpacing=R+"px",r.fillStyle=a,r.fillText(y,g+R/2,v)},c=(y,g,v=a)=>{r.fillStyle=v,r.fillRect(0,y-g/2,4096,g)},d=(y,g,v,S,R)=>{r.save(),r.translate(y,g),r.strokeStyle=S,r.lineWidth=R;for(let _=0;_<6;_++){r.rotate(Math.PI/3),r.beginPath(),r.moveTo(0,0),r.lineTo(0,-v);for(let[E,w]of[[.45,.26],[.7,.2]])r.moveTo(0,-v*E),r.lineTo(v*w,-v*(E+w*.8)),r.moveTo(0,-v*E),r.lineTo(-v*w,-v*(E+w*.8));r.stroke()}r.restore()};for(let y of[-1,1]){let g=v=>1024+y*v;c(g(505),7),c(g(528),3),c(g(640),3),c(g(663),7);for(let v=0;v<40;v++){let S=(v+.5)/40*4096;v%2?d(S,g(584),40,a,5.5):(r.fillStyle=a,r.save(),r.translate(S,g(584)),r.rotate(Math.PI/4),r.fillRect(-11,-11,22,22),r.restore())}for(let v=0;v<64;v++){r.fillStyle=a;let S=(v+.5)/64*4096;r.beginPath(),r.ellipse(S,g(705),11,8,0,0,7),r.fill(),r.beginPath(),r.moveTo(S-26,g(740)),r.quadraticCurveTo(S,g(840),S+26,g(740)),r.lineWidth=4,r.strokeStyle=a,r.stroke()}}for(let y of[0,.5,1])d(y*4096,2048/2,150,a,9),d(y*4096,2048/2-260,62,a,6),d(y*4096,2048/2+260,62,a,6);let u=4096*.25;{let y=new Path2D(i);r.save(),r.translate(u,2048/2-235),r.scale(.47,.47),r.translate(-505,-470),r.fillStyle=a,r.fill(y,"evenodd"),r.restore()}o("6 \u0444\u0435\u0432\u0440\u0430\u043B\u044F",u,2048/2+172,196,-4),o("\u0433\u043E\u0434 \u041E\u0433\u043D\u0435\u043D\u043D\u043E\u0439 \u041A\u043E\u0437\u044B",u,2048/2+322,92),u=4096*.75,o("118",u,2048/2+72,520,-14),o("\u0432\u044B\u0445\u043E\u0434\u043D\u044B\u0445 \u0434\u043D\u0435\u0439",u,2048/2+240,122),o("\u0432 2027 \u0433\u043E\u0434\u0443",u,2048/2+372,94);let f=7,p=()=>(f=f*16807%2147483647)/2147483647;r.fillStyle=l;for(let y=0;y<9e3;y++){let g=Math.pow(p(),2.6)*.42,v=p()<.75?g:1-g*.7,S=1+p()*3.2;r.globalAlpha=.35+p()*.65,r.beginPath(),r.ellipse(p()*4096,v*2048,S/Math.max(.25,Math.sin(v*Math.PI)),S,0,0,7),r.fill()}r.globalAlpha=1;let x=new zs(s);return x.wrapS=oi,x.generateMipmaps=!0,x.minFilter=Pn,x.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),x}var Yv=[1.285,.018];function bd(i,e,t,n,{cord:s,hook:r}){let a=new Tn(1,128,96),l=new Dt;h=i.stops[0],l.position.copy(h.v).add(new N(0,h.th,0)),n.add(l);let o={bt:{value:e},uOc:{value:1}},d=i.mat("out vec3 vN,vV,vT,vP; out vec2 vU; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=mat3(modelMatrix)*normal; vT=mat3(modelMatrix)*vec3(position.z,0.,-position.x); vU=uv; vV=cameraPosition-w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",i.ENV+`in vec3 vN,vV,vT,vP; in vec2 vU; uniform sampler2D bt; void main(){ vec3 N0=normalize(vN),V=normalize(vV),T=normalize(vT+1e-5),B=cross(N0,T); vec2 px=vec2(1./4096.,1./2048.)*1.6; vec4 k=texture(bt,vU);
      float gx=texture(bt,vU+vec2(px.x,0.)).r-texture(bt,vU-vec2(px.x,0.)).r, gy=texture(bt,vU+vec2(0.,px.y)).r-texture(bt,vU-vec2(0.,px.y)).r; float au=smoothstep(.35,.65,k.r); vec3 N=normalize(N0-(T*-gx+B*-gy)*.42);
      float gr=vnoise(vec3(vU*vec2(900.,450.),1.)); vec3 Ng=normalize(N+(vec3(gr,vnoise(vec3(vU*vec2(900.,450.),5.)),.5)-.5)*.10);
      vec3 R=reflect(-V,N0), Rg=reflect(-V,Ng); float nv=max(dot(N0,V),0.), f=pow(clamp(1.-nv,0.,1.),5.);
      vec3 red=mix(vec3(.50,.006,.014),vec3(.20,.001,.008),pow(clamp(1.-nv,0.,1.),1.6)); vec3 cR=red*(env(R,1.)*.80+env(N0,6.5)*.38)+env(R,.4)*(.030+.75*f);
      vec3 gold=vec3(1.,.68,.29); vec3 cG=gold*(env(Rg,4.2)*.80+env(N0,6.5)*.45)+env(Rg,2.)*f*.5; cG=max(cG,gold*.30);
      vec3 c=mix(cR,cG,au); float fr=k.g*(.5+.5*smoothstep(-.2,.7,N0.y)); c=mix(c,vec3(.92,.95,1.)*(.55+.45*max(dot(N0,SUN),0.))*uSky,fr*.85);
      vec3 H=normalize(SUN+V); c+=SUNC*pow(max(dot(N0,H),0.),900.)*5.; O=vec4(c,1.); }`,{},o),u=new Ut(a,d);u.scale.setScalar(h.r),u.position.y=-h.th,u.renderOrder=1,u.frustumCulled=!1,l.add(u);let f=i.mat("out vec3 vN,vV; void main(){ vec4 w=modelMatrix*vec4(position.x,min(position.y,1.304),position.z,1.); vN=mat3(modelMatrix)*normal; vV=cameraPosition-w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",i.ENV+"in vec3 vN,vV; void main(){ vec3 N=normalize(vN),V=normalize(vV); vec3 c=vec3(1.,.70,.33); O=vec4(c*(env(reflect(-V,N),2.6)*.9+.05),1.); }",{side:Nt}),p=new Ut(i.capG,f);return p.frustumCulled=!1,p.renderOrder=1,u.add(p),{h,root:l,spin:u,cord:s(h,r(h,Yv,u))}}function wd(i){let e=new Ut(new wn(2,2)),t=new ds,n=new Ws;e.frustumCulled=!1,t.add(e);let s="out vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",r=`precision highp float; in vec2 u; out vec4 O;
`,a=(oe,Ne)=>new Fn({glslVersion:Ms,vertexShader:s,fragmentShader:r+oe,uniforms:Ne,depthTest:!1,depthWrite:!1,blending:Di}),l=(oe={})=>new bn(4,4,{type:In,depthBuffer:!1,minFilter:Wt,magFilter:Wt,...oe}),o=l({depthBuffer:!0,samples:2,depthTexture:new Qn(4,4,Bn)}),c=l(),d=l(),u=l(),f=[l(),l()],p=l(),x=l(),y=[l(),l(),l(),l()],g=y.map(()=>l()),v="uniform float uF,uA,uN,uFar; float lin(float z){ return uN*uFar/(uFar-z*(uFar-uN)); } float coc(float z){ float d=lin(z); return clamp((d-uF)/d*uA,-1.,1.); }",S={uF:{value:5},uA:{value:0},uN:{value:.1},uFar:{value:120}},R={value:1},_=a(`uniform sampler2D c,z; uniform vec2 px; uniform float uK; ${v} void main(){ vec3 s=vec3(0.); float w=0.,k=0.; for(int i=0;i<4;i++){ vec2 o=min(u*uK+(vec2(i%2,i/2)-.5)*px,uK-px*.5); vec3 q=texture(c,o).rgb; q=clamp(q,0.,9.); float t=1./(1.+max(q.r,max(q.g,q.b))*.35); s+=q*t; w+=t; k+=coc(texture(z,o).r)*.25; } O=vec4(s/w,k); }`,{c:{value:o.texture},z:{value:o.depthTexture},px:{value:new xe},uK:R,...S}),E=oe=>a(`uniform sampler2D c; uniform vec2 px; uniform float R,uRo; void main(){ vec4 m=texture(c,u); vec3 s=m.rgb; float w=1., mc=abs(m.a), nr=0.; float a=uRo; for(int i=1;i<${oe};i++){ a+=2.39996323; float r=sqrt(float(i)/${oe}.); vec4 q=texture(c,u+vec2(cos(a),sin(a))*r*R*px); float qc=q.a>m.a?min(abs(q.a),mc*1.15):abs(q.a); float k=smoothstep(r-.12,r+.06,qc); s+=q.rgb*k; w+=k; nr+=k*step(q.a,-.06)*step(q.a,m.a-.05); } O=vec4(s/w,mix(m.a,-1.,clamp(nr/w*1.6,0.,1.))); }`,{c:{value:null},px:{value:new xe},R:{value:16},uRo:{value:0}}),w=E(24),m=E(12),b=w,P=a("uniform sampler2D c; uniform vec2 px; void main(){ vec4 m=texture(c,u); vec4 s=m*2.; s+=texture(c,u+px*vec2(1.,.4)); s+=texture(c,u+px*vec2(-.4,1.)); s+=texture(c,u-px*vec2(1.,.4)); s+=texture(c,u-px*vec2(-.4,1.)); O=mix(m,s/6.,smoothstep(.03,.2,abs(m.a))); }",{c:{value:null},px:{value:new xe}}),C="vec4 ov4(sampler2D t, vec2 p){ vec4 q=texture(t,p); return vec4(clamp(q.rgb,0.,16.),clamp(q.a,0.,1.)); }",L=a(`${C} uniform sampler2D c; uniform vec2 px; uniform float th; uniform sampler2D ov; uniform float uDk,uK; void main(){ vec3 s=vec3(0.); for(int i=0;i<4;i++){ s+=min(texture(c,u+(vec2(i%2,i/2)-.5)*px*2.).rgb,vec3(12.))*.25; } if(th>0.){ float l=max(s.r,max(s.g,s.b)); s*=clamp((l-th)/max(l,1e-3),0.,1.); vec4 q=ov4(ov,u*uK); s=s*(1.-q.a)+max(q.rgb-.55,0.)*1.3*uDk; } O=vec4(s,1.); }`,{c:{value:null},px:{value:new xe},th:{value:0},ov:{value:d.texture},uDk:{value:0},uK:R}),z=a("uniform sampler2D c; uniform vec2 d; void main(){ vec3 s=texture(c,u).rgb*.227; s+=(texture(c,u+d*1.385).rgb+texture(c,u-d*1.385).rgb)*.316; s+=(texture(c,u+d*3.231).rgb+texture(c,u-d*3.231).rgb)*.0703; O=vec4(s,1.); }",{c:{value:null},d:{value:new xe}}),U=a(`uniform sampler2D c,z,b; uniform float uK; ${v} void main(){ vec2 m=min(u*uK,uK-1./vec2(textureSize(c,0))); vec3 a=texture(c,m).rgb; a=clamp(a,0.,40.); vec4 f=texture(b,u); vec2 px=1./vec2(textureSize(c,0)); float k=0.; for(int i=0;i<4;i++) k+=abs(coc(texture(z,min(u*uK+(vec2(i%2,i/2)-.5)*px*1.2,uK-px)).r))*.2; k+=abs(coc(texture(z,m).r))*.2; k=max(k,abs(f.a)*.9); k=smoothstep(.05,.22,k); O=vec4(mix(a,f.rgb,k),k); }`,{c:{value:o.texture},z:{value:o.depthTexture},b:{value:x.texture},uK:R,...S}),k="vec3 yc(vec3 v){ return vec3(dot(v,vec3(.25,.5,.25)),dot(v,vec3(.5,0.,-.5)),dot(v,vec3(-.25,.5,-.25))); } vec3 rgb(vec3 v){ return vec3(v.x+v.y-v.z,v.x+v.z,v.x-v.y-v.z); }",H=new bn(4,4,{count:2,type:In,depthBuffer:!1,minFilter:Wt,magFilter:Wt}),W=new Fn({glslVersion:Ms,vertexShader:s,fragmentShader:`precision highp float; layout(location=0) out vec4 A; layout(location=1) out vec4 Bb; uniform sampler2D c,z; uniform vec2 uIn; ${k} void main(){ ivec2 ic=ivec2(gl_FragCoord.xy), mx=ivec2(uIn)-1; vec3 m1=vec3(0.),m2=vec3(0.),lo=vec3(9.),hi=vec3(-9.); float zn=1.,k0=0.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ ivec2 k=clamp(ic+ivec2(x,y),ivec2(0),mx); vec4 v4=texelFetch(c,k,0); vec3 v=v4.rgb; v=yc(v/(1.+max(v.r,max(v.g,v.b)))); m1+=v; m2+=v*v; lo=min(lo,v); hi=max(hi,v); if(x==0&&y==0) k0=v4.a; if(((x+y)&1)==0) zn=min(zn,texelFetch(z,k,0).r); } m1/=9.; vec3 sd=sqrt(max(m2/9.-m1*m1,0.))*1.35; A=vec4(max(lo,m1-sd),14./(140.-zn*139.9)); Bb=vec4(min(hi,m1+sd),k0); }`,uniforms:{c:{value:u.texture},z:{value:o.depthTexture},uIn:{value:new xe}},depthTest:!1,depthWrite:!1,blending:Di}),B=a(`uniform sampler2D c,hs,b0,b1; uniform vec2 uIn,uJ,uOut; uniform mat4 uRe,uRb,uIv; uniform vec4 uOb; uniform float uHas,uMv; ${k}
    vec3 cub(vec2 p){ vec2 s=uOut, x=p*s, t=floor(x-.5)+.5, f=x-t; vec2 w0=f*(-.5+f*(1.-.5*f)), w1=1.+f*f*(-2.5+1.5*f), w2=f*(.5+f*(2.-1.5*f)), w3=f*f*(-.5+.5*f), w12=w1+w2; vec2 a=(t-1.)/s, b=(t+w2/w12)/s, e=(t+2.)/s; float n=w12.x*w0.y+w0.x*w12.y+w12.x*w12.y+w3.x*w12.y+w12.x*w3.y; return max((texture(hs,vec2(b.x,a.y)).rgb*w12.x*w0.y+texture(hs,vec2(a.x,b.y)).rgb*w0.x*w12.y+texture(hs,b).rgb*w12.x*w12.y+texture(hs,vec2(e.x,b.y)).rgb*w3.x*w12.y+texture(hs,vec2(b.x,e.y)).rgb*w12.x*w3.y)/n,0.); }
    void main(){ vec2 q=u*uIn+uJ; ivec2 mx=ivec2(uIn)-1, ic=clamp(ivec2(floor(q)),ivec2(0),mx), i0=ivec2(floor(q-.5)); vec2 d=vec2(ic)+.5-q; float rt=uOut.x/uIn.x; vec2 bu=clamp(q,vec2(.5),uIn-.5)/vec2(textureSize(b0,0)); vec4 A=vec4(texture(b0,bu).rgb,texelFetch(b0,ic,0).a), Bb=texture(b1,bu); float kb=Bb.a, ge=mix(2.6*mix(1.,rt,.5),1.,kb), w=0.; vec3 s=vec3(0.);
      for(int i=0;i<4;i++){ ivec2 k=i0+ivec2(i&1,i>>1); vec2 e=vec2(k)+.5-q; vec3 v=texelFetch(c,clamp(k,ivec2(0),mx),0).rgb; float g=exp(-dot(e,e)*ge)*max(0.,1.-abs(e.x)*.999)*max(0.,1.-abs(e.y)*.999)+1e-5; s+=v/(1.+max(v.r,max(v.g,v.b)))*g; w+=g; }
      s=yc(s/w); vec4 cp=vec4(u*2.-1.,1.0014296-.2001430/A.a,1.), p=uRe*cp; if(uOb.w>0.){ vec4 wp=uIv*cp; if(distance(wp.xyz/wp.w,uOb.xyz)<uOb.w) p=uRb*cp; } vec2 pu=p.xy/p.w*.5+.5; float mv=length((pu-u)*uOut); vec3 col=s;
      if(uHas>.5&&all(greaterThan(pu,vec2(0.)))&&all(lessThan(pu,vec2(1.)))){ vec3 h=yc(cub(pu)), L=min(A.rgb,s), Hh=max(Bb.rgb,s), cn=(L+Hh)*.5, ex=(Hh-L)*.5+1e-4, o=h-cn, a=abs(o/ex); float k=max(a.x,max(a.y,a.z)); if(k>1.) h=cn+o/k;
        float al=mix(.095*exp(-dot(d*rt,d*rt)*.55)+.012,.075,kb); al=mix(al,max(al,.17),clamp(mv*.10+uMv,0.,1.)); col=mix(h,s,al); }
      O=vec4(max(rgb(col),0.),kb); }`,{c:{value:u.texture},b0:{value:H.textures[0]},b1:{value:H.textures[1]},hs:{value:null},uIn:{value:new xe},uJ:{value:new xe},uOut:{value:new xe},uRe:{value:new Et},uRb:{value:new Et},uIv:{value:new Et},uOb:{value:new dt(0,0,0,0)},uHas:{value:0},uMv:{value:0}}),Q=l(),G=a("uniform sampler2D g0,g1,g2,g3; void main(){ O=vec4(texture(g0,u).rgb*.10+texture(g1,u).rgb*.10+texture(g2,u).rgb*.09+texture(g3,u).rgb*.08,1.); }",{g0:{value:y[0].texture},g1:{value:y[1].texture},g2:{value:y[2].texture},g3:{value:y[3].texture}}),j=a(`${C} uniform sampler2D c,gl,ov; uniform float uT,uDk,uK,uSh,uGr; uniform vec2 px;
    vec3 neutral(vec3 c){ float s=.8-.04,d=.15; float x=min(c.r,min(c.g,c.b)); float o=x<.08?x-6.25*x*x:.04; c-=o; float p=max(c.r,max(c.g,c.b)); if(p<s) return c; float e=1.-s; float n=1.-e*e/(p+e-s); c*=n/p; float g=1.-1./(d*(p-n)+1.); return mix(c,vec3(n),g); }
    void main(){ vec4 a4=texture(c,u); vec3 a=a4.rgb,n1=texture(c,u+vec2(px.x,px.y*.33)).rgb,n2=texture(c,u+vec2(-px.x*.8,px.y*.7)).rgb,n3=texture(c,u-vec2(px.x*.2,px.y)).rgb; vec3 lo=min(a,min(n1,min(n2,n3))), hi=max(a,max(n1,max(n2,n3))); vec3 am=sqrt(clamp(min(lo,1.-hi)/max(hi,1e-3),0.,1.)); float w=-uSh*(1.-a4.a)*min(am.r,min(am.g,am.b)); a=clamp((a+(n1+n2+n3)*w*1.333)/(1.+4.*w),0.,.995);
      vec3 col=a/(1.-max(a.r,max(a.g,a.b))); vec2 m=min(u*uK,uK-1./vec2(textureSize(ov,0))); vec4 q=ov4(ov,m); col=col*(1.-q.a)+q.rgb; float bk=1.+1.6*uDk; col+=bk*texture(gl,u).rgb;
      col=max(mix(vec3(dot(col,vec3(.25,.6,.15))),col,1.+.10*uGr),0.); col=neutral(col*1.03); col=pow(max(col,0.),vec3(1./2.2)); float n=fract(sin(dot(gl_FragCoord.xy+uT,vec2(12.9898,78.233)))*43758.5453); O=vec4(col+(n-.5)/255.*1.5,1.); }`,{ov:{value:d.texture},c:{value:null},gl:{value:Q.texture},uT:{value:0},uGr:{value:0},uSh:{value:.17},px:{value:new xe},uK:R,uDk:{value:0}}),ce=(oe,Ne)=>{e.material=oe,i.setRenderTarget(Ne),i.render(t,n)},be=0,qe=0,te=0,we=0,Le=0,We=0,Te=0,Ye=0,Xe=new Et,Ee=new Et,Ae=new Et,Re=new Et,$={o:null,was:null},le=new Et,ue=(oe,Ne)=>{let Ce=1,Be=0;for(;oe>0;)Ce/=Ne,Be+=Ce*(oe%Ne),oe=oe/Ne|0;return Be},Me=Array.from({length:24},(oe,Ne)=>[ue(Ne+1,2)-.5,ue(Ne+1,3)-.5]);return{main:o,over:d,cu:S,obj:$,get iw(){return Le},get ih(){return We},scale(oe){oe=Math.round(be*oe)/be,R.value=oe,Le=Math.round(be*oe),We=Math.round(qe*oe);for(let Ne of[o,d,u,H])Ne.viewport.set(0,0,Le,We)},grade(oe){j.uniforms.uGr.value=oe},dusk(oe){j.uniforms.uDk.value=L.uniforms.uDk.value=oe},lite(oe){b=oe?m:w,j.uniforms.uSh.value=oe?.2:.17},size(oe,Ne,Ce,Be){be=oe,qe=Ne,te=Ce,we=Be,Ye=0,o.setSize(be,qe),d.setSize(be,qe),u.setSize(be,qe),H.setSize(be,qe),f.forEach(D=>D.setSize(te,we));let ke=be>>1,et=qe>>1;[c,p,x].forEach(D=>D.setSize(ke,et)),Q.setSize(Math.max(2,be/4|0),Math.max(2,qe/4|0)),y.forEach((D,_t)=>{let tt=2<<_t;D.setSize(Math.max(2,be/tt/2|0),Math.max(2,qe/tt/2|0)),g[_t].setSize(D.width,D.height)})},jitter(oe){let[Ne,Ce]=Me[Te++%Me.length],Be=oe.projectionMatrix.elements;Xe.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse);let ke=[Be[8],Be[9]];return Be[8]-=Ne*2/Le,Be[9]-=Ce*2/We,B.uniforms.uJ.value.set(Ne,Ce),()=>{Be[8]=ke[0],Be[9]=ke[1]}},draw(oe,Ne=0){_.uniforms.px.value.set(1/be,1/qe),ce(_,c);let Ce=new xe(2/be,2/qe);S.uA.value>.02?(b.uniforms.c.value=c.texture,b.uniforms.px.value.copy(Ce),b.uniforms.R.value=qe/2*.03,ce(b,p),P.uniforms.c.value=p.texture,P.uniforms.px.value.copy(Ce),ce(P,x)):(P.uniforms.c.value=c.texture,ce(P,x));let Be=c;y.forEach((D,_t)=>{L.uniforms.c.value=Be.texture,L.uniforms.px.value.set(1/Be.width,1/Be.height),L.uniforms.th.value=_t?0:1.7,ce(L,D);for(let[tt,J,q]of[[D,g[_t],[1/D.width,0]],[g[_t],D,[0,1/D.height]]])z.uniforms.c.value=tt.texture,z.uniforms.d.value.set(...q),ce(z,J);Be=D}),ce(U,u),ce(G,Q),W.uniforms.uIn.value.set(Le,We),ce(W,H);let ke=B.uniforms,et=f[Te&1];if(ke.hs.value=f[1-(Te&1)].texture,ke.uIn.value.set(Le,We),ke.uOut.value.set(te,we),ke.uHas.value=Ye,ke.uMv.value=Ne,ke.uRe.value.multiplyMatrices(Ee,le.copy(Xe).invert()),ke.uIv.value.copy(le),$.o){let D=$.o.matrixWorld;$.was===$.o?(ke.uRb.value.copy(Re.copy(D).invert()).multiply(le).premultiply(Ae).premultiply(Ee),ke.uOb.value.set(D.elements[12],D.elements[13],D.elements[14],$.r)):ke.uOb.value.w=0,Ae.copy(D),$.was=$.o}else ke.uOb.value.w=0,$.was=null;ce(B,et),Ee.copy(Xe),Ye=1,j.uniforms.c.value=et.texture,j.uniforms.px.value.set(1/te,1/we),j.uniforms.uT.value=oe%10,ce(j,null)}}}var Vi=()=>new Et,ht=(i=0,e=0,t=0,n=0,s=0,r=0,a=1)=>Vi().compose(new N(i,e,t),new pn().setFromEuler(new li(n,s,r)),Array.isArray(a)?new N(...a):new N(a,a,a)),Yt=[1,.68,.29],ki=[.5,.01,.018],Gl=[.88,.84,.76],$v=[.012,.16,.075];var Vl=[.9,.92,.95];var Pt=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.k=[],this.i=[]}add(e,t,n,s=0,r=1.4){let a=e.attributes.position,l=e.attributes.normal,o=e.attributes.uv,c=this.p.length/3,d=new N,u=new pt().getNormalMatrix(t||Vi());for(let p=0;p<a.count;p++)d.fromBufferAttribute(a,p),t&&d.applyMatrix4(t),this.p.push(d.x,d.y,d.z),d.fromBufferAttribute(l,p).applyMatrix3(u).normalize(),this.n.push(d.x,d.y,d.z),this.u.push(o?o.getX(p):0,o?o.getY(p):0),this.c.push(...n),this.k.push(s,r);let f=t&&t.determinant()<0;if(e.index)for(let p=0;p<e.index.count;p+=3){let x=e.index.getX(p),y=e.index.getX(p+1),g=e.index.getX(p+2);this.i.push(c+x,c+(f?g:y),c+(f?y:g))}else for(let p=0;p<a.count;p++)this.i.push(c+p);return this}geo(){let e=new kt,t=(n,s,r)=>e.setAttribute(n,new Sn(new Float32Array(r),s));return t("position",3,this.p),t("normal",3,this.n),t("uv",2,this.u),t("cc",3,this.c),t("kk",2,this.k),e.setIndex(this.i),e}},ss=(i,e=64)=>new Hs(i.map(t=>new xe(...t)),e),qn=(i=24)=>new Tn(1,i,Math.round(i*.7)),ni=(i,e,t,n=24,s=!1)=>new oa(i,e,t,n,1,s),Xn=(i,e,t=40,n=10)=>new es(i,e,n,t);var Zv=(i,e,t,n=.02)=>{let s=new xi,r=i/2-n,a=e/2-n;s.moveTo(-r,-e/2),s.lineTo(r,-e/2),s.absarc(r,-a,n,-Math.PI/2,0),s.absarc(r,a,n,0,Math.PI/2),s.absarc(-r,a,n,Math.PI/2,Math.PI),s.absarc(-r,-a,n,Math.PI,Math.PI*1.5);let l=new ji(s,{depth:t-.012,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2,curveSegments:5});return l.translate(0,0,-t/2+.006),l},Td=(i,e,t,n)=>{let s=new xi;for(let c=0;c<i*2;c++){let d=c/i*Math.PI+Math.PI/2,u=c%2?t:e;s[c?"lineTo":"moveTo"](Math.cos(d)*u,Math.sin(d)*u)}let r=new kt,a=[],l=i*2,o=c=>{let d=c/i*Math.PI+Math.PI/2,u=c%2?t:e;return[Math.cos(d)*u,Math.sin(d)*u,0]};for(let c of[n,-n])for(let d=0;d<l;d++){let u=o(d),f=o((d+1)%l);c>0?a.push(0,0,c,...u,...f):a.push(0,0,c,...f,...u)}return r.setAttribute("position",new Sn(new Float32Array(a),3)),r.computeVertexNormals(),r},zi=(i,e,t=1)=>i.add(ni(.1*t,.12*t,.14*t,20),ht(0,e,0),Yt,1,2.4).add(Xn(.075*t,.016*t,24,8),ht(0,e+.13*t,0),Yt,1,2),La=(i,e,t)=>{let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");return s.fillStyle="#000",s.fillRect(0,0,i,e),s.textAlign="center",s.textBaseline="middle",s.lineCap="round",t(s,i,e),n},Ss=(i,e,t,n,s,r="#f00",a=0)=>{i.font=`900 ${s}px Rubik`,i.letterSpacing=a+"px",i.fillStyle=r,i.fillText(e,t+a/2,n)};function Ad(i){let e=Math.min(8,i.capabilities.getMaxAnisotropy()),t=o=>{let c=new zs(o);return c.wrapS=oi,c.generateMipmaps=!0,c.minFilter=Pn,c.anisotropy=e,c},n=La(2048,2048,(o,c)=>{o.fillStyle="#0f0",o.fillRect(0,0,c,c),o.translate(c/2,c/2);let d=980,u=(f,p,x="#f00")=>{o.strokeStyle=x,o.lineWidth=p,o.beginPath(),o.arc(0,0,f,0,7),o.stroke()};u(d-14,20),u(d-44,5),u(d-62,3,"#00f"),u(d-104,3,"#00f"),u(d-128,5),u(420,6),u(404,3),u(150,5);for(let f=0;f<240;f++)o.save(),o.rotate(f*Math.PI/120),f%4?(o.fillStyle="#00f",o.fillRect(-1.5,-d+62,3,18)):f%20?(o.fillStyle="#00f",o.fillRect(-4,-d+62,8,42)):(o.fillStyle="#f00",o.beginPath(),o.moveTo(-17,-d+54),o.lineTo(17,-d+54),o.lineTo(0,-d+122),o.fill()),o.restore();for(let f=1;f<=12;f++){let p=f*Math.PI/6;Ss(o,String(f),Math.sin(p)*658+(f===10||f===11?8:0),-Math.cos(p)*658+14,208,"#00f",f>9?-10:0)}o.strokeStyle="#f00",o.globalAlpha=.55,o.lineWidth=2.4;for(let f=0;f<48;f++)o.save(),o.rotate(f*Math.PI/24),o.beginPath(),o.moveTo(0,-156),o.quadraticCurveTo(110,-270,0,-398),o.quadraticCurveTo(-110,-270,0,-156),o.stroke(),o.restore();o.globalAlpha=1,o.fillStyle="#0f0",o.beginPath(),o.roundRect(-190,218,380,136,68),o.fill(),o.strokeStyle="#f00",o.lineWidth=5,o.stroke(),Ss(o,"2027",0,292,112,"#00f")}),s=La(4096,2048,(o,c,d)=>{let u=x=>(x+180)/360*c,f=x=>(90-x)/180*d;o.strokeStyle="rgba(255,0,0,.34)",o.lineWidth=3;for(let x=-180;x<=180;x+=15)o.beginPath(),o.moveTo(u(x),f(84)),o.lineTo(u(x),f(-84)),o.stroke();for(let x=-75;x<=75;x+=15)o.lineWidth=x?3:7,o.beginPath(),o.moveTo(0,f(x)),o.lineTo(c,f(x)),o.stroke();let p=window.NY.land;o.beginPath();for(let x of p){for(let y=0;y<x.length;y+=2)o[y?"lineTo":"moveTo"](u(x[y]/20),f(x[y+1]/20));o.closePath()}o.fillStyle="#000",o.fill("evenodd"),o.fillStyle="#f00",o.globalAlpha=.96,o.fill("evenodd"),o.globalAlpha=1,o.strokeStyle="#f00",o.lineWidth=5,o.lineJoin="round",o.stroke();for(let x of Na)o.fillStyle="#0f0",o.beginPath(),o.ellipse(u(x.l),f(x.b),17/Math.cos(x.b/57.3),17,0,0,7),o.fill(),o.strokeStyle="#00f",o.lineWidth=5,o.stroke()}),r=La(2048,1024,o=>{for(let c of[0,1]){if(o.save(),o.translate(512+1024*c,512),o.strokeStyle="#00f",o.fillStyle="#00f",c)o.lineWidth=5,o.beginPath(),o.arc(0,0,470,0,7),o.stroke(),[410,300,385,250,420,330,280,400,230,360,300,415,270,350].forEach((u,f)=>{let p=f*2.399963;o.lineWidth=5,o.beginPath(),o.moveTo(0,0),o.lineTo(Math.cos(p)*u,Math.sin(p)*u),o.stroke();for(let x=0;x<7;x++){let y=u*(.52+x*.065),g=(x*7+f*5)%3?9:20;o.lineWidth=3.4,o.beginPath(),o.moveTo(Math.cos(p)*y-Math.sin(p)*g,Math.sin(p)*y+Math.cos(p)*g),o.lineTo(Math.cos(p)*y+Math.sin(p)*g,Math.sin(p)*y-Math.cos(p)*g),o.stroke()}}),o.beginPath(),o.arc(0,0,20,0,7),o.fill();else{for(let d=210;d<478;d+=6.2)o.lineWidth=d%40<7?4:2.2,o.globalAlpha=.55,o.beginPath(),o.arc(0,0,d,0,7),o.stroke();o.globalAlpha=1,o.beginPath(),o.arc(0,0,188,0,7),o.fill(),Ss(o,"50 \u043B\u0435\u0442",0,-46,84),Ss(o,"\u0432 \u043F\u0443\u0442\u0438",0,38,56),Ss(o,"1977",0,112,46),o.fillStyle="#000",o.beginPath(),o.arc(0,158,0,0,7),o.fill()}o.restore()}}),a=La(2048,1024,(o,c,d)=>{let u=(f,p)=>{o.fillStyle="#00f",o.fillRect(0,f,c,p)};u(120,6),u(138,3),u(700,3),u(712,8),u(860,8),u(880,3);for(let f=0;f<32;f++){o.save(),o.translate((f+.5)*c/32,786),o.strokeStyle="#00f",o.lineWidth=5;for(let p=0;p<6;p++)o.rotate(Math.PI/3),o.beginPath(),o.moveTo(0,0),o.lineTo(0,-30),o.stroke();o.restore()}for(let f of[.25,.75])Ss(o,"108",f*c,420,310,"#00f",4)}),l=([o,c])=>t(La(1024,512,(d,u,f)=>{d.strokeStyle="#f00",d.lineWidth=7,d.strokeRect(26,26,u-52,f-52),d.lineWidth=3,d.strokeRect(42,42,u-84,f-84),Ss(d,o,u/2,212,226,"#00f",-4),Ss(d,c,u/2,396,116,"#b00020".replace("#b00020","#00f"))}));return{dial:t(n),earth:t(s),disc:t(r),bell:t(a),tags:[["21\u201323","\u0444\u0435\u0432\u0440\u0430\u043B\u044F"],["6\u20138","\u043C\u0430\u0440\u0442\u0430"],["1\u20133","\u043C\u0430\u044F"],["8\u201310","\u043C\u0430\u044F"],["12\u201314","\u0438\u044E\u043D\u044F"]].map(l)}}var Na=[{l:-157.4,b:1.9},{l:139.7,b:35.7},{l:23.7,b:38},{l:-3.7,b:40.4},{l:12.6,b:55.7},{l:-3.2,b:55.9},{l:-43.2,b:-22.9}],bs=i=>`in vec3 cc; in vec2 kk; ${i?"in vec4 iP; in float iA;":""} out vec3 vN,vV,vC,vP,vS,vW; out vec2 vU,vK; out float vSun,vA; void main(){
  ${i?"float c=cos(iA),s=sin(iA); mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c); vec3 w=iP.xyz+(R*position*(1.+.42*uHe)+normalize(vec3(iP.x,0.,iP.z))*.6*uHe)*iP.w; vN=R*normal; vA=atan(iP.x,iP.z)-.234; Li L=lightAt(w+normalize(vec3(iP.x,0.,iP.z))*.12);":"vec4 q=modelMatrix*vec4(position,1.); vec3 w=q.xyz; vN=mat3(modelMatrix)*normal; vA=atan(w.x,w.z)-.234; Li L=lightAt(w+normalize(vec3(w.x,0.,w.z)+1e-4)*.10);"}
  vS=L.sky; vW=L.warm; vSun=L.sun.x/SUNC.x; vC=cc; vK=kk; vU=uv; vP=position; vV=cameraPosition-w; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,Ur=i=>i+`in vec3 vN,vV,vC,vP,vS,vW; in vec2 vU,vK; in float vSun,vA; uniform sampler2D bt; uniform float uGlow,uKey; uniform vec4 uMid;
  void main(){ envA=vA; envL=uKey; vec3 S_=mix(vS,vec3(.40,.47,.62),uKey), D_=SUNC*vSun+vec3(.55,.52,.50)*uKey, X_=mix(uSky,vec3(.62),uKey); vec3 N=normalize(vN),V=normalize(vV); if(dot(N,V)<0.) N=-N; int k=int(vK.x+.5); vec3 c=vC; float me=k==1?1.:0., ro=vK.y, oc=.45+.55*occ(vS); vec3 em=vec3(0.);
    if(k==4){ vec3 t=texture(bt,vU).rgb; vec2 px=1.5/vec2(textureSize(bt,0)); vec3 dx=vec3(texture(bt,vU+vec2(px.x,0.)).rgb-texture(bt,vU-vec2(px.x,0.)).rgb), dy=vec3(texture(bt,vU+vec2(0.,px.y)).rgb-texture(bt,vU-vec2(0.,px.y)).rgb); float g=smoothstep(.3,.7,t.r);
      if(ro>5.){ me=1.; ro-=5.; c*=1.-.72*smoothstep(.2,.7,t.b); c=mix(c,vec3(1.,.74,.36),g); vec3 X=dFdx(vV),Y=dFdy(vV); N=normalize(N+(dFdx(t.b)*X+dFdy(t.b)*Y)*0.); }         // \u0433\u0440\u0430\u0432\u0438\u0440\u043E\u0432\u043A\u0430 \u043F\u043E \u043C\u0435\u0442\u0430\u043B\u043B\u0443
      else { c=mix(c,vec3(.89,.86,.79),smoothstep(.3,.7,t.g)); c=mix(c,vec3(.018,.028,.06),smoothstep(.2,.7,t.b)); c=mix(c,vec3(1.,.66,.27),g); me=g; ro=mix(ro,3.4,g); }
      if(uMid.w>0.){ float lon=(vU.x-.5)*360.; float d=mod(uMid.x-lon+720.,360.); float on=1.-smoothstep(uMid.y-2.,uMid.y,d); float ln=exp(-pow((d-uMid.y)/1.4,2.)); me=mix(me*.25,me,on); c=mix(mix(c*vec3(.55,.62,.9),vec3(.30,.38,.52),g),c,on); em+=vec3(1.,.50,.14)*g*.16*on+vec3(1.6,1.0,.40)*ln*.9; } }
    float nv=max(dot(N,V),0.), f=pow(1.-nv,5.); vec3 R=reflect(-V,N); vec3 sk=mix(S_,vec3(dot(S_,vec3(.36,.38,.26))),.75)*vec3(1.05,1.,.95); vec3 dif=c*(sk*(.60+.34*N.y)+D_*.55*max(dot(N,SUN),0.)+vW*.55+env(N,6.5)*vec3(1.1,1.,.86)*.22);
    vec3 o; if(k==2){ o=c*uGlow; } else if(k==3){ float s=pow(hash(floor(vP*160.)),40.); o=vec3(.93,.95,.99)*(S_*(.62+.34*N.y)+D_*.6*max(dot(N,SUN),0.)+vW*.5+.10*X_)+s*1.4*X_.x; } else if(k==5){ o=dif*1.15; }
    else { vec3 E=env(R,ro+.6); float lu=dot(E,vec3(.33))/max(X_.y,.03); vec3 mt=mix(c*c*.75,c,smoothstep(.10,1.05,lu))*E*mix(.42,1.04,smoothstep(.15,1.25,lu))*oc*(.80+.20*smoothstep(-.6,.5,N.y))+c*vW*.4+env(R,2.)*f*.35; mt=mix(c*(pow(E,vec3(1.35))*1.02+env(N,6.5)*.12)*oc*mix(.62,1.,nv)+env(R,2.)*f*.35,mt,smoothstep(.55,.35,c.b)); vec3 la=dif+env(R,ro)*(.035+.70*f*oc)*(ro>2.9?.3:1.); o=mix(la,mt,me); if(me>.5) o=max(o,c*c*.14*X_.x); vec3 H=normalize(SUN+V); o+=(SUNC+uKey*vec3(1.2,1.15,1.1))*pow(max(dot(N,H),0.),ro<2.?700.:90.)*(ro<2.?3.:.35)*(1.-me*.3); }
    O=vec4(o+em,1.); }`,Ed=[[0,.92],[.18,.9],[.3,.8],[.36,.62],[.42,.3],[.5,.02],[.62,-.18],[.78,-.34],[.8,-.42],[.74,-.42],[.6,-.24],[.46,-.02],[.36,.3],[.28,.62],[0,.8]];function Kv(){let i=[],e=new Pt;e.add(ss(Ed.map(([t,n])=>[t*1.1,n*1.1-.2]),28),null,Yt,1,2.2).add(qn(12),ht(0,-.62,0,0,0,0,.17),ki,0,1).add(Xn(.68,.035,28,6),ht(0,-.42,0,Math.PI/2),ki,0,1.2),zi(e,.86),i.push(e.geo()),e=new Pt;{let t=[];for(let s=0;s<=26;s++){let r=s/26;t.push([.3*Math.pow(1-r,.8)*(1+.13*Math.sin(r*46))+.004,.8-r*2.5])}e.add(ss(t.reverse(),16),null,[.62,.8,.95],1,1.6),zi(e,.84,.9),i.push(e.geo())}e=new Pt,e.add(Td(5,1.12,.5,.3),ht(0,-.12,0),[1,.6,.2],1,2.6),zi(e,.98,.8),i.push(e.geo()),e=new Pt;{let t=new ci([[0,-1.2],[0,-.4],[0,.35],[.1,.72],[.42,.92],[.74,.72],[.8,.38]].map(a=>new N(a[0]-.3,a[1],0))),n=new Ni(t,60,.155,12),s=n.attributes.uv,r=s.count;e.add(n,null,Vl,0,1.2);for(let a=0;a<r;a++)(s.getX(a)*7+s.getY(a))%1<.5&&e.c.splice(a*3,3,.62,.012,.02);e.add(qn(12),ht(-.3,-1.2,0,0,0,0,.155),Vl,0,1.2).add(qn(12),ht(.5,.38,0,0,0,0,.155),ki,0,1.2),i.push(e.geo())}e=new Pt;{for(let t=0;t<9;t++)for(let n=0;n<9;n++){let s=t/8,r=.62-s*1.5,a=.52*Math.sin(Math.PI*(.16+s*.8))+.04,l=(n+t%2*.5)/9*6.2832;e.add(qn(7),ht(Math.sin(l)*a,r,Math.cos(l)*a,.9,l,0,[.17,.05,.22]),[.3,.13,.05],0,3.2).add(qn(6),ht(Math.sin(l)*a*1.18,r-.1,Math.cos(l)*a*1.18,.9,l,0,[.12,.035,.08]),Vl,3)}e.add(qn(14),ht(0,-.12,0,0,0,0,[.42,.74,.42]),[.16,.07,.03],5),zi(e,.82,.9),i.push(e.geo())}e=new Pt,e.add(ni(.62,.62,.78,30),ht(0,-.3,0),ki,0,1.4).add(ni(.66,.66,.1,30),ht(0,.12,0),Yt,1,2.4).add(ni(.66,.66,.1,30),ht(0,-.72,0),Yt,1,2.4).add(ni(.6,.6,.02,30),ht(0,.18,0),Gl,5);for(let t=0;t<12;t++){let n=t/12*6.2832,s=(t+.5)/12*6.2832;for(let[r,a]of[[1,n],[-1,s]])e.add(ni(.016,.016,.8,6),ht(Math.sin(a)*.635,-.3,Math.cos(a)*.635,0,a,r*.21),Yt,1,2.4)}zi(e,.26,.9),i.push(e.geo()),e=new Pt,e.add(ss([[0,-1],[.2,-1],[.26,-.6],[.2,-.1],[0,-.1]],24),null,Gl,0,2).add(new Tn(.72,28,12,0,6.2832,0,1.75),ht(0,-.18,0,0,0,0,[1,.92,1]),ki,0,1);for(let t=0;t<11;t++){let n=t*2.4,s=.35+t%4*.3;e.add(qn(8),ht(Math.sin(n)*Math.sin(s)*.71,-.18+Math.cos(s)*.66,Math.cos(n)*Math.sin(s)*.71,0,0,0,.09+t%3*.02),Vl,0,1.5)}return zi(e,.54,.8),i.push(e.geo()),i}function Rd(i,e,t){let n=Kv(),s=i.mat(bs(!0),Ur(i.ENV),{side:Nt},{bt:{value:t.dial},uGlow:{value:2.2},uKey:{value:0},uMid:{value:new dt(0,0,0,0)}});n.forEach((r,a)=>{let l=i.figs.filter((u,f)=>f%n.length===a),o=new mn;o.index=r.index;for(let u in r.attributes)o.setAttribute(u,r.attributes[u]);let c=new Float32Array(l.length*4),d=new Float32Array(l.length);l.forEach((u,f)=>{let p=u[3]*1.28;c.set([u[0],u[1]-.1*p,u[2],p],f*4),d[f]=Math.atan2(u[0],u[2])+(f*37%11/11-.5)*.9}),o.setAttribute("iP",i.IA(c,4)),o.setAttribute("iA",i.IA(d,1)),o.instanceCount=l.length,i.add(o,s,1)})}function Cd(i,e,t,n,s){let r=(_,E={},w={})=>i.mat(bs(!1),Ur(i.ENV),{side:Nt,...E},{bt:{value:_||t.dial},uGlow:{value:2.2},uMid:{value:new dt(0,0,0,0)},uKey:{value:0},...w}),a=r(),l={value:0},o=r(null,{},{uKey:l}),c={value:0},d=(_,E,w,m)=>(_.uniforms.uDis=E,_.fragmentShader=_.fragmentShader.replace("void main(){",`uniform float uDis; void main(){ float dn=1.; if(uDis>.001){ dn=(vnoise(vP*${w}.)*.62+vnoise(vP*${w*3}.)*.38-.12)*1.25*${m}+(1.-${m})*clamp(.5-.5*vP.y,0.,1.)-uDis; dn+=(hash(floor(vP*${w*11}.)+3.)-.5)*.22; if(dn<0.) discard; }`).replace(/O=vec4\(o\+em,1\.\);/,"O=vec4(o+em+(uDis>.001?vec3(4.2,2.3,.75)*smoothstep(.045,0.,dn):vec3(0.)),1.);"),_),u=d(r(),c,90,"1."),f=(_,E=a,w,m=1)=>{let b=new Ut(_.geo?_.geo():_,E);return b.frustumCulled=!1,b.renderOrder=m,w.add(b),b},p={},x=(_,E,w)=>{let m=[],b=Math.round(_/.0032);for(let P=0;P<=b;P++){let C=P/b,L=C*_/.021*6.2832+E;m.push(new N(Math.cos(L)*w,-C*_,Math.sin(L)*w))}return new Ni(new ci(m),b*2,w*1.12,7)},y=[.62,.012,.022],g=[1,.62,.2],v=(_,E,w,m=a)=>{let b=1/_.r,P=.0027,C=E[1]+P*2.3*b,L=E[0]-E[1]-P*2*b,z=E[0]+E[1]+.017*b,U=new ci([[0,z+.003*b],[.55*C,z-.004*b],[C*1.05,E[0]+E[1]*.4],[C*.62,L+.0012*b],[0,L],[-C*.62,L+.0012*b],[-C*1.05,E[0]+E[1]*.4],[-.55*C,z-.004*b]].map(([G,j])=>new N(0,j,G)),!0),k=120,H=new Pt,W=U.getLength()*_.r,B=Math.round(W/.017),Q=new N(1,0,0);for(let G of[0,Math.PI]){let j=[];for(let ce=0;ce<k;ce++){let be=ce/k,qe=U.getPointAt(be),te=U.getTangentAt(be).cross(Q).normalize(),we=be*B*6.2832+G;j.push(qe.addScaledVector(te,Math.cos(we)*P*.8*b).addScaledVector(Q,Math.sin(we)*P*.8*b))}H.add(new Ni(new ci(j,!0),k*2,P*b,6,!0),null,G?y:g,G?5:1,2.2)}return f(H,m,w),z},S=(_,E,w=a)=>{let m=new Dt,b=new Pt,P=new Pt,C=.0031,L=-_.hw-.002,z=_.th-E*_.r+L,U=new pn().setFromUnitVectors(new N(0,0,1),new N(..._.bd)),k=new N(..._.bd),H=new N(1,1,1),W=L-z;b.add(x(z,0,C),ht(0,L,0),g,1,2.2).add(x(z,Math.PI,C),ht(0,L,0),y,5).add(qn(14),ht(0,L-.006,0,0,0,0,[.0088,.0078,.0088]),g,1,2.2);for(let Q=0;Q<5;Q++)b.add(Xn(.0062,.003,26,8),ht(0,W+5e-4+Q*.0046,0,Math.PI/2+.1,0,0),Q===2?y:g,Q===2?5:1,2.2);b.add(qn(12),ht(0,W-.001,0,0,0,0,[.0066,.005,.0066]),g,1,2.4);for(let Q=0;Q<4;Q++)P.add(Xn(_.hw+.0035,.0046,36,8),Vi().compose(k.clone().multiplyScalar((Q-1.5)*.0088),U,H),Q%2?y:g,Q%2?5:1,2.2);m.position.set(_.p[0],_.p[1]+_.th,_.p[2]),n.add(m);let B=new Dt;return m.add(B),f(b,w,B),f(P,w,m),B.all=m,B.len=[W,L],B.wrap=_.hw,B};p.cord=S,p.hook=v,p.key=l;let R=(_,E,w)=>{let m=i.stops.find(C=>C.n===_),b=new Dt,P=new Dt;return b.position.set(m.p[0],m.p[1]+m.th,m.p[2]),P.position.y=-m.th,P.scale.setScalar(m.r),b.add(P),n.add(b),p[_]={h:m,root:b,spin:P,cord:S(m,v(m,E,P,w),w)}};{let _=R("watch",[1.6,.035],u),E=new Pt;E.add(ss([[0,-.17],[.62,-.17],[.9,-.13],[1.02,-.02],[1.04,.06],[1.01,.13],[.93,.16],[.89,.13],[.89,.09],[0,.09]],96),ht(0,0,0,Math.PI/2),Yt,1,1.6).add(Xn(.985,.022,96,8),ht(0,0,.135),Yt,1,1).add(ni(.12,.14,.2,24),ht(0,1.12,0),Yt,1,2).add(Xn(.24,.035,40,10),ht(0,1.36,0),Yt,1,1.4);for(let C=0;C<26;C++){let L=C/26*6.2832;E.add(ni(.014,.014,.15,6),ht(Math.sin(L)*.15,1.24,Math.cos(L)*.15),Yt,1,2)}E.add(ni(.15,.15,.13,26),ht(0,1.24,0),Yt,1,2.6),f(E,a,_.spin);let w=new Sr(.89,96);f(new Pt().add(w,ht(0,0,.094),Gl,4,2.6),r(t.dial),_.spin);let m=new Pt;m.add(Td(16,.62,.4,.035),ht(0,0,-.17),Yt,1,1.4).add(Xn(.72,.012,80,6),ht(0,0,-.165),ki,0,1),f(m,a,_.spin);let b=(C,L,z,U,k=.12)=>{let H=new xi;H.moveTo(-L*.4,-k),H.lineTo(L*.4,-k),H.lineTo(L,C*.72),H.lineTo(0,C),H.lineTo(-L,C*.72),H.closePath();let W=new ji(H,{depth:.008,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:1});return f(new Pt().add(W,ht(0,0,z),U,U===ki?0:1,2),a,_.spin)};_.hh=b(.47,.042,.115,[.1,.13,.22]),_.mm=b(.7,.03,.13,[.1,.13,.22]),_.ss=b(.76,.01,.146,ki,.2),f(new Pt().add(qn(14),ht(0,0,.15,0,0,0,[.05,.05,.02]),Yt,1,1),a,_.spin);let P=i.mat(bs(!1),"in vec3 vN,vV,vC,vP,vS,vW; in vec2 vU,vK; in float vSun,vA; void main(){ O=vec4(vec3(.10,.07,.05)*.20,.20); }",{transparent:!0,depthWrite:!1,side:Nt,blending:_i,blendSrc:ti,blendDst:xs});for(let[C,L,z]of[["hh",_.hh,.5],["mm",_.mm,.8],["ss",_.ss,1.1]]){let U=new Dt,k=new Ut(L.geometry,P);U.position.set(.022*z,-.03*z,.0965),U.scale.z=1e-4,k.frustumCulled=!1,k.renderOrder=32,U.add(k),_.spin.add(U),_["s"+C]=k}{let C=new Tn(1.9,64,16,0,6.2832,0,Math.asin(.46842105263157896));C.rotateX(Math.PI/2),C.translate(0,0,.13-Math.sqrt(1.9*1.9-.89*.89)+.02);let L=new Ut(C,i.mat("out vec3 vN,vV; out vec2 vQ; void main(){ vec4 w=modelMatrix*vec4(position,1.); vN=normal; vV=transpose(mat3(modelMatrix))*(cameraPosition-w.xyz); vQ=position.xy/.89; gl_Position=projectionMatrix*viewMatrix*w; }",i.ENV+`in vec3 vN,vV; in vec2 vQ; vec4 toy(vec2 p, vec2 o, float r, vec3 c){ p=(p-o)/r; float d=length(p), a=smoothstep(1.,.90,d); vec3 q=c*(.30+.75*smoothstep(1.1,-.5,length(p-vec2(-.30,.35))))+vec3(1.,.97,.9)*smoothstep(.24,.12,length((p-vec2(-.36,.40))*vec2(1.,1.25)))*.8+c*.55*smoothstep(.62,.95,d)*smoothstep(0.,.8,-p.y+p.x*.4); return vec4(q,1.)*a; }
      float box(vec2 p, vec2 b, float s){ vec2 d=smoothstep(b+s,b-s,abs(p)); return d.x*d.y; }
      void main(){ vec3 N=normalize(vN),V=normalize(vV),L=reflect(-V,N); float ro=length(vQ), f=pow(1.-max(dot(N,V),0.),3.), sd=smoothstep(-.7,.9,dot(vQ,vec2(.72,-.69)));
        vec2 u=vec2(.468+L.x*.17,.615+L.y*.32); vec3 t=textureLod(envT,u,2.4).rgb, t1=textureLod(envT,u,2.6).rgb; t=mix(vec3(dot(t,vec3(.3,.6,.1))),t,1.75)*.50; float hot=smoothstep(.55,1.3,t1.r-.75*t1.b), k=.30+.52*smoothstep(.40,.98,ro)*(.40+.60*sd);
        vec2 a=L.xy-vec2(-.40,.44); a*=1.+.5*dot(L.xy,L.xy); a=vec2(a.x*.95+a.y*.30,a.y*.95-a.x*.30); float w=box(a,vec2(.185,.225),.010)*(1.-box(a,vec2(.011,1.),.005))*(1.-box(a-vec2(0.,.03),vec2(1.,.011),.005))*(.50+.50*smoothstep(-.28,.25,a.y));
        float sw=smoothstep(-.02,.02,vQ.y*.80-vQ.x*.60+.18*vQ.x*vQ.x-.02)*.075;
        float an=atan(vQ.y,vQ.x), rim=smoothstep(.875,.915,ro)*smoothstep(.975,.935,ro)*(smoothstep(.70,.10,abs(an+.78))+.8*smoothstep(.46,.05,abs(an-2.35)));
        vec4 o1=toy(L.xy,vec2(.515,-.615),.105,vec3(.80,.05,.06)), o2=toy(L.xy,vec2(-.655,-.60),.080,vec3(.92,.55,.13)), o3=toy(L.xy,vec2(.135,-.80),.060,vec3(.08,.20,.72)), o4=toy(L.xy,vec2(.525,.535),.066,vec3(.92,.55,.13)), os=o1+o2+o3+o4; os*=.58;
        O=vec4(t*(k-.24)*1.25+vec3(1.,.70,.30)*hot*.5*smoothstep(.45,.9,ro)+vec3(1.,.985,.95)*(w*.52+sw*1.5+rim*.9),clamp(k+w*.10+rim*.4,0.,1.)); O=O*(1.-os.a)+os; }`,{transparent:!0,depthWrite:!1,blending:_i,blendSrc:ti,blendDst:xs}));L.frustumCulled=!1,L.renderOrder=34,_.spin.add(L),_.glass=L}_.root.traverse(C=>{C.isMesh&&C.renderOrder<31&&(C.renderOrder=31)})}{let _=R("earth",[1.2555,.0176]),E=new Tn(1,128,80);_.mid={value:new dt(210,0,0,1)},_.gl=new Dt,_.tilt=new Dt,_.spin.add(_.tilt),_.tilt.add(_.gl),f(new Pt().add(E,null,[.012,.075,.2],4,.9),r(t.earth,{},{uMid:_.mid}),_.gl);let w=new Pt;zi(w,1.03,1.1),f(w,a,_.spin)}{let _=R("sputnik",[1.2045,.0144],o),E=new Pt,w=[.5,.55,.64];E.add(qn(72),null,w,1,.9).add(Xn(1,.035,96,8),ht(0,0,0,0,Math.PI/2-.35,0),[.7,.74,.8],1,2);for(let[m,b]of[[.55,.55],[-.55,.55],[.55,-.55],[-.55,-.55]]){let P=new N(.62,m,b).normalize(),C=new N(-1,m*.62,b*.62).normalize(),L=new pn().setFromUnitVectors(new N(0,1,0),C),z=2.7,U=P.clone().multiplyScalar(.98).addScaledVector(C,z/2),k=Vi().compose(U,L,new N(1,1,1));E.add(ni(.022,.04,z,10),k,[.46,.51,.6],1,1.4),E.add(qn(12),Vi().compose(P.clone().multiplyScalar(.97),L,new N(.1,.16,.1)),[.62,.66,.72],1,2)}zi(E,1.02,.9),f(E,o,_.spin)}{let _=R("record",[1.175,.03],o),E=new Pt;E.add(ni(1,1,.035,128,!0),ht(0,0,0,Math.PI/2),Yt,1,1.8).add(Xn(1,.026,128,8),null,Yt,1,1.4).add(Xn(.075,.03,24,8),ht(0,1.1,0),Yt,1,1.4),f(E,o,_.spin);let w=b=>{let P=new Sr(1,128),C=P.attributes.uv;for(let L=0;L<C.count;L++)C.setX(L,C.getX(L)*.5+b*.5);return P};_.disc=new Dt,_.spin.add(_.disc);let m=i.mat(bs(!1),Ur(i.ENV).replace("void main(){","float disk=1.; vec3 irid=vec3(0.); void main(){").replace("O=vec4(o+em,1.)","O=vec4(o*disk+irid*X_+em,1.)").replace("float nv=","if(k==4){ float r=length(vP.xy); vec3 T0=normalize(vec3(-vP.y,vP.x,0.)); float gr=sin(r*520.)*.5+.5; vec3 rad=normalize(vV)-N*dot(N,V); N=normalize(N+(hash(vec3(floor(r*260.),1.,2.))-.5)*.10*rad); float an=atan(vP.y,vP.x), sh=dot(normalize(vV),normalize(cross(vec3(0.,1.,0.),N)))*3.2+.75; float w1=pow(abs(cos(an-sh)),22.), w2=pow(abs(cos(an-sh*1.3-1.25)),46.); disk=(.50+1.15*w1*(.75+.25*gr)+.55*w2)*smoothstep(0.,.16,r+.12); float lb=1.-smoothstep(.355,.365,r); disk=mix(disk,.52,lb); irid=(1.-lb)*(.5+.5*cos(vec3(0.,2.1,4.2)+r*26.+an*2.))*w1*.10; } float nv="),{side:Nt},{bt:{value:t.disc},uGlow:{value:1},uKey:l,uMid:{value:new dt(0,0,0,0)}});f(new Pt().add(w(0),ht(0,0,.019),Yt,4,7.6),m,_.disc),f(new Pt().add(w(1),ht(0,0,-.019,0,Math.PI,0),Yt,4,7.6),m,_.disc)}{let _=R("bell",[1.1255,.0176]),E=new Pt,w=Ed.slice(1,9).map(([b,P])=>[b*1.22,P*1.14-.18]).reverse();_.top=new Dt,_.top.position.y=1.1255,_.spin.add(_.top),_.sw=new Dt,_.sw.position.y=-.1255,_.top.add(_.sw);let m=ss(w,128);f(new Pt().add(m,ht(0,-1,0),Yt,4,6.9),r(t.bell),_.sw),E.add(ss([[0,.9],[.22,.86],[.24,.84]].map(([b,P])=>[b,P]).reverse(),48),ht(0,-1,0),Yt,1,2).add(ss([[.9,-.64],[.72,-.46],[.54,-.18],[.42,.2],[.3,.55],[0,.72]],64),ht(0,-1,0),[.55,.32,.12],1,4).add(Xn(.965,.03,96,8),ht(0,-1.655,0,Math.PI/2),Yt,1,1.4),zi(E,-.1,1.1),f(E,a,_.sw),_.cl=new Dt,_.cl.position.y=-.5,_.sw.add(_.cl),f(new Pt().add(ni(.02,.02,1.1,8),ht(0,-.55,0),Yt,1,2).add(qn(24),ht(0,-1.18,0,0,0,0,.15),ki,0,.8),a,_.cl)}{let _=R("sun",[1.62,.02]),E=new Pt;_.glow={value:1};for(let m=0;m<16;m++){let b=m/16*6.2832,P=m%2?.4:.58,C=new xi;C.moveTo(-.14,0),C.quadraticCurveTo(-.12,P*.5,0,P),C.quadraticCurveTo(.12,P*.5,.14,0);let L=new ji(C,{depth:.03,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:8});E.add(L,Vi().makeRotationZ(-b).multiply(ht(0,.92,-.015)),Yt,1,m%2?1.6:2.6)}E.add(Xn(.94,.05,96,12),null,Yt,1,1.4).add(Xn(.06,.02,24,8),ht(0,1.56,0),Yt,1,1.6),f(E,a,_.spin),_.core=f(new Pt().add(new Tn(.9,96,64),ht(0,0,0,0,0,0,[1,1,.42]),[1,.42,.06],2,1),i.mat(bs(!1),i.ENV+"in vec3 vN,vV,vC,vP,vS,vW; in vec2 vU,vK; in float vSun,vA; uniform float uGlow; void main(){ envA=vA; vec3 N=normalize(vN),V=normalize(vV); float nv=max(dot(N,V),0.); float n=vnoise(vP*5.+uTime*.12)+.5*vnoise(vP*11.-uTime*.2); vec3 c=mix(vec3(1.,.30,.03),vec3(1.,.72,.22),smoothstep(.35,1.1,n)*nv); O=vec4(c*(.80+.25*nv)*uGlow+env(reflect(-V,N),.6)*(.05+.6*pow(1.-nv,5.)),1.); }",{},{uGlow:_.glow}),_.spin),_.moon=new Dt,n.add(_.moon),_.dis={value:0},_.moonM=f(new Pt().add(qn(80),null,[.035,.045,.085],0,1.3),d(i.mat(bs(!1),Ur(i.ENV).replace("float nv=","float cr=vnoise(vP*3.2)+.5*vnoise(vP*8.)+.25*vnoise(vP*19.); c=mix(vec3(.018,.024,.05),vec3(.10,.12,.19),smoothstep(.55,1.15,cr)); float nv=").replace("uniform float uGlow","uniform float uLimb,uGlow").replace("O=vec4(o+em,1.);","O=vec4(o+em,1.); float z_=max(dot(normalize(vN),normalize(vV)),0.), d_=1.-sqrt(max(1.-z_*z_,0.)); O.rgb=mix(O.rgb,vec3(2.1,1.68,1.12),(1.-smoothstep(.1,2.8,d_/max(fwidth(d_),1e-5)))*uLimb);"),{},{uLimb:_.limb={value:0},bt:{value:t.dial},uGlow:{value:1},uKey:{value:0},uMid:{value:new dt(0,0,0,0)}}),_.dis,4,".72"),_.moon);let w=new Pt;zi(w,1.02,.9),w.add(ni(.01,.01,14,6),ht(0,8.2,0),[.9,.7,.4],1,3),f(w,d(r(),_.dis,4,".72"),_.moon)}{let _=p.box=s,E=_.g;t.tags.forEach((w,m)=>{let b=new Dt;E.add(b),f(new Pt().add(new wn(.98,.49),ht(0,0,.013),Gl,4,4),r(w),b),f(new Pt().add(Zv(1.02,.53,.02,.04),null,m%2?ki:$v,0,2).add(Xn(.03,.008,20,6),ht(0,.285,0),Yt,1,1.6),a,b),_.tags.push(b)})}return p.watch.rope=c,p}function Pd(i,e,t,n,s){let{raw:r,A:a,meta:l}=i,o={},c=[],d=i.mat("in vec3 nn; in vec4 cc; uniform float uS; out vec3 vN,vV,vC,vP,vS,vW; out float vK,vSun; void main(){ vec3 l=position*uS; vec4 q=modelMatrix*vec4(l,1.); vec3 w=q.xyz; vN=mat3(modelMatrix)*nn; vV=cameraPosition-w; vP=l; vC=cc.rgb*cc.rgb; vK=cc.a*255.; Li L=lightAt(w); vS=L.sky; vW=L.warm; vSun=L.sun.x/SUNC.x; gl_Position=projectionMatrix*viewMatrix*q; }",i.ENV+`in vec3 vN,vV,vC,vP,vS,vW; in float vK,vSun; void main(){ vec3 N=normalize(vN),V=normalize(vV); if(dot(N,V)<0.) N=-N; int k=int(vK+.5); float d=length(vV), fi=exp(-d*.12), nl=dot(N,SUN), nv=max(dot(N,V),0.); vec3 c=vC; float ao=clamp(.55+.45*N.y+.25,.35,1.);
      if(k==5){ float n=vnoise(vP*vec3(60.,22.,60.)); c*=mix(1.,.62+.76*n,fi); N=normalize(N+(vec3(n,vnoise(vP*70.+5.),vnoise(vP*70.+9.))-.5)*.45*fi); }
      vec3 o=c*(vS*(.58+.36*N.y)*ao+SUNC*vSun*(k==5?clamp(nl*.7+.3,0.,1.):max(nl,0.))*.85+vW*.6)*1.12; if(k==5) o+=(vS*.30+SUNC*vSun*.25)*pow(1.-nv,3.)*(.25+c);
      vec3 tr=vec3(-vV.x,0.,-vV.z)+vec3(cameraPosition.x,0.,cameraPosition.z); float dt=length(tr.xz); vec3 wl=normalize(vec3(-tr.x,1.6,-tr.z)); vec3 gl=WARM*uLit*(.06+1.0*uDk)*clamp(dot(N,wl)*.7+.3,0.,1.)*7./(4.+dt*dt); o+=c*gl*1.6+(k==5?gl*pow(1.-nv,2.)*.10:vec3(0.)); if(k==1) o=c*env(reflect(-V,N),3.4)*1.05+c*.06*uSky; else if(k==2) o+=env(reflect(-V,N),.8)*(.05+.6*pow(1.-nv,5.)); else if(k==4) o=c*(3.+5.*uDk)+vec3(.6,.25,.05); else if(k==3){ float g=pow(hash(floor(vP*150.)),40.); o=gl*.9+vec3(.93,.95,.985)*(vS*(.60+.36*N.y)+SUNC*vSun*smoothstep(-.35,1.,nl)*.72+vW*.4)+vec3(.02,.05,.10)*vS*uSky+g*fi*uSky; }
      O=vec4(o,1.); }`,{side:Nt});for(let u of l.place){let f="pr_"+u.m;if(!o[u.m]){let y=o[u.m]=new kt;y.setAttribute("position",a(r(f+"V"),3)),y.setAttribute("nn",a(r(f+"N"),3,!0)),y.setAttribute("cc",a(r(f+"C"),4,!0)),y.setIndex(a(r(f+"T"),1)),y.computeBoundingSphere(),y.s=l[f+"V"].s;let g=y.boundingSphere;y.c=g.center.clone().multiplyScalar(y.s),y.r=g.radius*y.s,g.center.copy(y.c),g.radius=y.r*1.1}let p=o[u.m],x=new Ut(p,p.mt||(p.mt=(()=>{let y=d.clone();return y.uniforms={...d.uniforms,uS:{value:p.s}},y})()));x.renderOrder=1,x.position.set(u.x,u.y,u.z),x.rotation.y=u.a,x.scale.setScalar(u.s),n.add(x),c.push({q:u,m:x,t:-9,c:new N(p.c.x,p.c.y,p.c.z).applyAxisAngle(new N(0,1,0),u.a).multiplyScalar(u.s).add(x.position),r:p.r*u.s,ph:u.x*7.3})}{let u=l.place.filter(y=>y.m==="lantern"),f=new Float32Array(u.length*4);u.forEach((y,g)=>f.set([y.x,y.y+.26*y.s,y.z,g],g*4));let p=new mn,x=new wn(1,1);p.index=x.index,p.setAttribute("position",x.attributes.position),p.setAttribute("uv",x.attributes.uv),p.setAttribute("iP",i.IA(f,4)),p.instanceCount=u.length,i.add(p,i.mat("in vec4 iP; out vec2 vU; out float k; void main(){ vU=uv*2.-1.; k=(.20+1.1*uDk)*(.9+.1*sin(uTime*9.+iP.w*4.)*sin(uTime*5.3+iP.w)); vec4 p=viewMatrix*vec4(iP.xyz,1.); p.xy+=position.xy*2.6; p.xyz*=1.+.25/p.z; gl_Position=projectionMatrix*p; }","in vec2 vU; in float k; void main(){ float r=length(vU); if(r>1.||IRIS) discard; O=vec4(vec3(1.,.46,.12)*(pow(1.-r,4.)*.9+exp(-r*r*90.)*.8)*k,0.); }",{transparent:!0,depthWrite:!1,blending:_i,blendSrc:ti,blendDst:ti}),20)}{let u=[12.9,13.48,11.31,13.06,13.74,13.27],f=170,p=new Float32Array(f*4),x=new Float32Array(f*4),y=29,g=()=>(y=y*16807%2147483647)/2147483647,v=[],S=0;for(;v.length<f&&S++<9e3;){let E=g()*6.2832,w=v.length/f,m=15+27*Math.pow(g(),.8),b=Math.sin(E)*m,P=Math.cos(E)*m,C=Math.abs((E*57.2958+16+540)%360-180);C<34||m<21&&C<62||v.some(L=>Math.hypot(L[0]-b,L[1]-P)<1.9)||v.push([b,P,m])}v.sort((E,w)=>w[2]-E[2]),v.forEach(([E,w,m],b)=>{let P=g()*6|0,C=.62+g()*.45;p.set([E,i.H(E,-w)-.25,w,u[P]*C],b*4),x.set([P,g()<.5?-1:1,g(),m],b*4)});let R=new mn,_=new wn(1,1);R.index=_.index,R.setAttribute("position",_.attributes.position),R.setAttribute("uv",_.attributes.uv),R.setAttribute("iP",i.IA(p,4)),R.setAttribute("iB",i.IA(x,4)),R.instanceCount=v.length,i.add(R,i.mat("in vec4 iP,iB; out vec2 vU; out float vF,vH; void main(){ vec3 b=iP.xyz; vec2 d=cameraPosition.xz-b.xz; float L=length(d); vec3 r=normalize(vec3(d.y,0.,-d.x)); vec3 w=b+r*position.x*iP.w*.5*iB.y+vec3(0.,(uv.y)*iP.w,0.); vH=uv.y; vU=vec2((iB.x+uv.x)/6.,uv.y); vF=mix(.42,.80,smoothstep(13.,42.,iB.w))+.10*iB.z; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); if(L<9.) gl_Position=vec4(3.,3.,3.,1.); }","in vec2 vU; in float vF,vH; uniform sampler2D ft; void main(){ float y=1.-vU.y; float a=texture(ft,vec2(vU.x,.5+.5*clamp(y,.004,.998))).r; a=clamp((a-.45)/max(fwidth(a),.08)+.5,0.,1.); if(a<.05) discard; vec3 c=pow(texture(ft,vec2(vU.x,.5*clamp(y,.002,.996))).rgb,vec3(2.2)); c=c*(SKYC*.8+SUNC*.55)*1.1+uFlash*.12*c; float f=clamp(vF+.35*(1.-smoothstep(0.,.45,vH)),0.,.97); f=mix(f,f*.90,uHe*(1.-uDk)); float lo=1.-smoothstep(.02,.15,vH); O=vec4(mix(mix(c,mix(uBg*vec3(.93,.965,1.),vec3(.74,.885,1.10),uHe*(1.-uDk)*.85),f),uBg,lo),a); }",{side:Nt,alphaToCoverage:!0},{ft:{value:t}}),0)}return{items:c,hop(u,f){f-u.t>.7&&(u.t=f)},tick(u){for(let f of c){let p=u-f.t,x=f.q.m,y=f.m,g=0,v=1+(s?0:Math.sin(u*1.6+f.ph)*(x==="snowman"?.003:0)),S=0;if(p<.75){let R=p/.75,_={snowman:.1}[x]||.03;g=Math.sin(R*Math.PI)*_,v*=1+.1*Math.sin(R*Math.PI*3)*(1-R),S=x==="snowman"?Math.sin(R*6.2832)*.5:Math.sin(R*Math.PI*2)*.12}y.position.y=f.q.y+g,y.scale.set(f.q.s,f.q.s*v,f.q.s),y.rotation.y=f.q.a+S}}}}var yi={transparent:!0,depthWrite:!1,depthTest:!1,blending:_i,blendSrc:ti,blendDst:xs},Gi="uniform sampler2D zT; uniform vec2 uRes; float ln(float z){ return 14./(140.-z*139.9); } float seen(){ float b=ln(texture(zT,gl_FragCoord.xy/uRes).r), d=ln(gl_FragCoord.z); return smoothstep(-.02,.06,b-d); }",Mi=(i,e,t)=>{let n=new mn,s=new wn(1,1);n.index=s.index,n.setAttribute("position",s.attributes.position),n.setAttribute("uv",s.attributes.uv);for(let r in t)n.setAttribute(r,i.IA(t[r],4));return n.instanceCount=e,n},ws=i=>{let e=new Float32Array(i*4);for(let t=0;t<e.length;t++)e[t]=Math.random();return e};function Id(i,e,t,n,s,r){let a={zT:{value:s.main.depthTexture},uRes:{value:new xe}},l=(Xe,Ee,Ae)=>{let Re=new Ut(Xe,Ee);return Re.frustumCulled=!1,Re.renderOrder=Ae,n.add(Re),Re},o=256,c=1/90,d=new Float32Array(o*4),u=new Li(d,o,1,gn,Wn);u.minFilter=u.magFilter=en;let f=[],p={hT:{value:u},uAmp:{value:1},uW:{value:1}},x=`uniform sampler2D hT; uniform float uAmp,uW; vec4 hs(float a){ float x=clamp(a,0.,1.)*${(o-1).toFixed(1)}; int i=int(x); return mix(texelFetch(hT,ivec2(i,0),0),texelFetch(hT,ivec2(min(i+1,${o-1}),0),0),fract(x)); }`;{let Ae=[],Re=[];for(let le=0;le<=200;le++)for(let ue=0;ue<6;ue++)Ae.push(le/200,ue/6,0);for(let le=0;le<200;le++)for(let ue=0;ue<6;ue++){let Me=le*6+ue,oe=le*6+(ue+1)%6;Re.push(Me,oe,oe+6,Me,oe+6,Me+6)}let $=new mn;$.setAttribute("position",new Sn(new Float32Array(Ae),3)),$.setIndex(Re),$.setAttribute("s",i.IA(new Float32Array([0,1,0,0,2.1,.55,.9,0,4.2,.42,1.1,0]),4)),$.instanceCount=3,i.add($,i.mat(`in vec4 s; out vec3 vN,vV; out float a; ${x} void main(){ float u=position.x; vec4 c=hs(u*.62), n=hs(u*.62+.012); vec3 t=c.xyz-n.xyz; t=dot(t,t)<1e-9?vec3(0.,1.,0.):normalize(t); vec3 b=normalize(cross(t,vec3(.02,1.,.03))), d=cross(b,t); float ph=u*22.-uTime*3.+s.x; vec3 w=c.xyz+(b*cos(ph)+d*sin(ph))*s.z*.085*smoothstep(0.,.3,u)*uW; float an=position.y*6.2831853; vec3 q=b*cos(an)+d*sin(an); float th=.012*s.y*uW*uAmp*smoothstep(0.,.02,u)*pow(1.-u,1.1)*c.w; w+=q*th; vN=q; vV=cameraPosition-w; a=u; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); if(c.w<.02) gl_Position=vec4(3.,3.,3.,1.); }`,i.ENV+"in vec3 vN,vV; in float a; void main(){ vec3 N=normalize(vN),V=normalize(vV); vec3 c=vec3(1.,.62,.20); O=vec4(c*env(reflect(-V,N),2.)*.95+c*(.18+1.1*uDk*(1.-a))+vec3(3.,1.9,.7)*exp(-a*26.),1.); }",{},p),33)}let y;y=l(Mi(i,2600,{s:ws(2600)}),i.mat(`in vec4 s; out vec2 vU; out vec3 vC; out float vA; ${x} void main(){ float age=fract(s.x+uTime*.42); vec4 h=hs(age*.93); float r=.03+.62*pow(age,.8); vec3 j=vec3(s.y,s.z,s.w)*2.-1.; j*=inversesqrt(max(dot(j,j),.2)); vec3 p=h.xyz+j*r*(.10+.90*s.y*s.y)*uW+vec3(0.,-.55*age*age*uW,0.)+vec3(sin(uTime+s.y*40.),0.,cos(uTime*1.2+s.w*40.))*.03; float tw=pow(.5+.5*sin(uTime*(3.+6.*s.z)+s.w*60.),4.);
        vec4 v=viewMatrix*vec4(p,1.); vA=h.w*uAmp*pow(1.-age,1.2)*smoothstep(0.,.03,age); float sz=(.0008+.0024*s.z*s.z)*(1.+1.1*tw)*(1.-.45*uDk)*min(sqrt(uW)*.75+.45,1.)*step(.01,vA)*-v.z; v.xy+=position.xy*sz*2.; vU=uv*2.-1.; vC=mix(mix(vec3(.62,.34,.05),vec3(1.5,.75,.20),uDk),vec3(2.8,1.9,.75),tw); gl_Position=projectionMatrix*v; }`,`${Gi} in vec2 vU; in vec3 vC; in float vA; void main(){ float r=length(vU); float a=smoothstep(1.,.15,r)*clamp(vA*2.,0.,1.); a*=seen(); if(a<.01) discard; O=vec4(vC*a,a); }`,yi,{...p,...a}),22),l(Mi(i,1,{s:new Float32Array(4)}),i.mat(`in vec4 s; out vec2 vU; out float k; ${x} void main(){ vec4 h=hs(0.); vec4 v=viewMatrix*vec4(h.xyz,1.); v.xy+=position.xy*.045*(.5+.3*sqrt(uW))*h.w*-v.z; vU=uv*2.-1.; k=h.w*uAmp; gl_Position=projectionMatrix*v; }`,`${Gi} in vec2 vU; in float k; void main(){ float r=length(vU); if(r>1.) discard; float g=exp(-r*r*26.)*1.2+pow(1.-r,3.)*.40; g*=seen()*k; O=vec4(vec3(1.9,1.25,.50)*g,g*.55); }`,yi,{...p,...a}),23);let g={p:new N(3,1,4),v:new N,on:1,push(Xe){for(f.unshift([Xe,g.p.x,g.p.y,g.p.z,g.on]);f.length>3&&Xe-f[f.length-1][0]>o*c+.1;)f.pop();let Ee=0;for(let Ae=0;Ae<o;Ae++){let Re=Xe-Ae*c;for(;Ee<f.length-2&&f[Ee+1][0]>Re;)Ee++;let $=f[Ee],le=f[Math.min(Ee+1,f.length-1)],ue=Math.min(1,Math.max(0,($[0]-Re)/Math.max(1e-5,$[0]-le[0])));for(let Me=0;Me<4;Me++)d[Ae*4+Me]=$[Me+1]+(le[Me+1]-$[Me+1])*ue}u.needsUpdate=!0},u:p,clear(){f.length=0}},v={value:0},R=l(Mi(i,r?0:1300,{s:ws(1300)}),i.mat("in vec4 s; out vec2 vU; out float vA; uniform float uFl; void main(){ vec3 bx=vec3(15.,11.,15.); vec3 p=s.xyz*bx; p.y-=uTime*(.38+.4*s.w)+uFl*(.4+s.w); p.x+=sin(uTime*.5+s.w*30.)*.35+uTime*.10; p.z+=cos(uTime*.4+s.x*30.)*.3; p=mod(p-cameraPosition,bx)-bx*.5; vec4 v=mat4(mat3(viewMatrix))*vec4(p,1.); float d=-v.z; float sz=.011+.020*s.w*s.w; v.xy+=position.xy*sz*2.; vU=uv*2.-1.; vA=smoothstep(.35,1.1,d)*smoothstep(7.4,5.,length(p)); gl_Position=projectionMatrix*v; }",`${Gi} in vec2 vU; in float vA; void main(){ float r=length(vU); float a=smoothstep(1.,.25,r)*vA*.85; a*=seen(); if(IRIS) a=0.; if(a<.01) discard; O=vec4(mix(vec3(.78,.90,1.06),vec3(1.3),smoothstep(.8,.0,r))*mix(vec3(1.),vec3(.34,.44,.72),uDk)*a,a); }`,yi,{uFl:v,...a}),25),_=14,E=380,w={value:Array.from({length:_},()=>new dt(0,0,0,-99))},m={value:Array.from({length:_},()=>new dt(1,1,1,1))},b={value:Array.from({length:_},()=>new dt(1,0,0,0))},P;{let Xe=_*E,Ee=ws(Xe),Ae=new Float32Array(Xe*4);for(let Re=0;Re<Xe;Re++)Ae.set([Re/E|0,Re%E/E,Math.random(),Math.random()],Re*4);P=l(Mi(i,Xe,{s:Ee,b:Ae}),i.mat(`in vec4 s; in vec4 b; out vec2 vU; out vec4 vC; out float vL; uniform vec4 uB[${_}],uK[${_}],uQ[${_}];
      vec3 at(vec3 o,vec3 d,float R,float t,float g){ return o+d*R*(1.-exp(-t*2.6))/1.-vec3(0.,g*t*t,0.); }
      void main(){ int i=int(b.x+.5); vec4 B=uB[i],K=uK[i],Q=uQ[i]; float t=uTime-B.w, life=Q.y*(.72+.5*s.w); vC=vec4(0.); vU=uv*2.-1.; vL=1.; gl_Position=vec4(3.,3.,3.,1.); if(t<-1.1||t>life) return; vec3 p0,p1; vec3 col=K.rgb; float al,sz=Q.z;
        if(t<0.){ if(b.y>.10||Q.w<.5) return; float q=-t; float lag=b.y*3.2; float h=q+lag; if(h>1.1) return; p0=B.xyz-vec3(sin(h*9.+b.x)*.05,h*(6.5+h*3.),0.); p1=p0-vec3(0.,.30,0.); col=vec3(1.7,1.05,.45); al=.8*(1.-lag); sz*=.7; }
        else { float z=1.-2.*(b.y+.5/${E}.), a=b.y*${E}.*2.39996, r=sqrt(1.-z*z); vec3 d=vec3(r*cos(a),z,r*sin(a)); float sp=Q.w>2.5?1.:.80+.35*s.x; if(Q.w>1.5&&Q.w<2.5) d.y*=.12; float g=Q.x*.045; p0=at(B.xyz,d*sp,Q.x,t,g); p1=at(B.xyz,d*sp,Q.x,max(0.,t-.10-.05*Q.y),g); float k=t/life; al=pow(1.-k,1.1); float fl=mix(1.,.35+.9*step(.4,fract(uTime*(5.+6.*s.y)+s.z*9.)),smoothstep(.45,.9,k)); al*=fl; col=mix(mix(vec3(2.2),col,smoothstep(0.,.16,t)),s.z<.22?vec3(1.6,1.25,.75):col,1.); }
        vec4 a0=viewMatrix*vec4(p0,1.), a1=viewMatrix*vec4(p1,1.); vec2 e=a0.xy-a1.xy; float L=length(e); vec2 dr=L>1e-5?e/L:vec2(0.,1.), nn=vec2(dr.y,-dr.x); float w=sz*max(1.,-a0.z*.05); vec4 c=mix(a1,a0,uv.y); c.xy+=dr*(uv.y-.5)*w*2.+nn*position.x*w*2.; vL=(L+2.*w)/(2.*w); vC=vec4(col,al); gl_Position=projectionMatrix*c; }`,`${Gi} in vec2 vU; in vec4 vC; in float vL; void main(){ if(vC.a<.01) discard; float y=(vU.y*.5+.5)*vL*2.; float e=y<1.?1.-y:y>vL*2.-1.?y-(vL*2.-1.):0.; float r=length(vec2(vU.x,e)); float a=smoothstep(1.,.1,r)*mix(.12,1.,pow(clamp(vU.y*.5+.5,1e-4,1.),1.6)); a*=vC.a*seen(); O=vec4(min(vC.rgb*(1.+1.4*smoothstep(.5,0.,r)),vec3(12.))*a,a*.85); }`,yi,{uB:w,uK:m,uQ:b,...a}),24)}let C=0,L=(Xe,Ee,Ae,{R:Re=3.2,life:$=2.1,sz:le=.035,type:ue=1}={})=>{let Me=C++%_;w.value[Me].set(Xe.x,Xe.y,Xe.z,Ee),m.value[Me].set(Ae[0],Ae[1],Ae[2],1),b.value[Me].set(Re,$,le,ue)},z=13e3,U=new Float32Array(z*4),k=new Float32Array(z*4),H=Mi(i,z,{s:ws(z),a:U,c:k}),W={value:-99},B={value:new N},Q={value:.05},G=l(H,i.mat(`in vec4 s,a,c; out vec2 vU; out vec4 vC; uniform float uT0,uSz; uniform vec3 uO; void main(){ float t=uTime-uT0-a.w; vU=uv*2.-1.; vC=vec4(0.); gl_Position=vec4(3.,3.,3.,1.); if(t<0.||uT0<-50.) return; float e=1.-exp(-t*3.4); vec3 q=uO+vec3(c.w,0.,0.); vec3 d=normalize(s.xyz*2.-1.+1e-3); vec3 p=mix(q+d*2.6*(1.-exp(-t*5.)),a.xyz,smoothstep(.05,1.,e)); p+=vec3(sin(uTime*1.7+s.x*50.),cos(uTime*1.3+s.y*50.),0.)*.022*(1.+3.*exp(-t));
      float dr=fract(s.w*7.+uTime*(.05+.10*s.z)); float fall=step(.80,s.x); p.y-=fall*dr*dr*1.1; float tw=.55+.75*pow(.5+.5*sin(uTime*(2.+5.*s.y)+s.z*60.),3.); vec4 v=viewMatrix*vec4(p,1.); float sz=uSz*(.42+.62*s.y*s.y)*(1.-.5*fall); v.xy+=position.xy*sz*2.; vC=vec4(mix(c.rgb*1.2,vec3(2.),exp(-t*2.5)*.7)*tw,smoothstep(0.,.1,t)*(1.-fall*dr)); gl_Position=projectionMatrix*v; }`,`${Gi} in vec2 vU; in vec4 vC; void main(){ float r=length(vU); float a=smoothstep(1.,.05,r)*vC.a; a*=seen(); if(a<.01) discard; O=vec4(vC.rgb*(1.+1.2*smoothstep(.45,0.,r))*a,a*.8); }`,yi,{uT0:W,uO:B,uSz:Q,...a}),26),j=[[1.7,.2,.16],[1.75,.72,.12],[1.7,1.25,.3],[.28,1.35,.5],[.18,.95,1.7],[.48,.48,1.9],[1.35,.32,1.55],[1.8,.35,.75]],ce=(Xe,Ee,Ae,Re,$=13e3)=>{H.instanceCount=$;let le=document.createElement("canvas");le.width=1600,le.height=420;let ue=le.getContext("2d",{willReadFrequently:!0}),Me=[],oe=[];Xe.forEach((Be,ke)=>{ue.fillStyle="#000",ue.fillRect(0,0,1600,420),ue.fillStyle="#fff",ue.textAlign="left",ue.textBaseline="alphabetic";let et=280;ue.font=`900 ${et}px Rubik`;let D=ue.measureText(Be[0]).width;D>1560&&(et*=1560/D,ue.font=`900 ${et}px Rubik`);let _t=ue.measureText(Be[0]).width;ue.fillText(Be[0],20,310);let tt=[...Be[0]].map((he,fe)=>20+ue.measureText(Be[0].slice(0,fe+1)).width),J=ue.getImageData(0,0,1600,420).data,q=[],pe=Math.min(Be[3]/(et*.7),Be[4]/_t);for(let he=0;he<420;he+=2)for(let fe=0;fe<1600;fe+=2)J[(he*1600+fe)*4]>128&&q.push([fe,he]);q.forEach(he=>Me.push([Be[1]+(he[0]-20-_t/2)*pe,Be[2]+(310-he[1])*pe,ke,tt.findIndex(fe=>he[0]<=fe)<0?tt.length-1:tt.findIndex(fe=>he[0]<=fe),_t])),oe.push(q.length*pe*pe)});let Ne=oe.reduce((Be,ke)=>Be+ke,0),Ce=0;Xe.forEach((Be,ke)=>{let et=Me.filter(_t=>_t[2]===ke),D=ke===Xe.length-1?$-Ce:Math.round($*oe[ke]/Ne);for(let _t=0;_t<D;_t++,Ce++){let tt=et[Math.random()*et.length|0],J=j[(tt[3]+ke*3)%j.length],q=tt[0]+(Math.random()-.5)*.04,pe=tt[1]+(Math.random()-.5)*.04;U.set([Ee.x+Ae.x*q+Re.x*pe,Ee.y+Ae.y*q+Re.y*pe,Ee.z+Ae.z*q+Re.z*pe,.35*ke+Math.random()*.25],Ce*4),k.set([...J,0],Ce*4)}}),H.attributes.a.needsUpdate=H.attributes.c.needsUpdate=!0},be=(Xe,Ee,Ae,Re)=>l(Mi(i,Xe,{s:Float32Array.from({length:Xe*4},($,le)=>le%4?0:le/4/Xe)}),i.mat(`in vec4 s; out vec2 vU; out float vK; uniform vec4 uP; uniform vec2 uS; void main(){ vK=s.x; vU=uv*2.-1.; vec4 v=viewMatrix*vec4(uP.xyz,1.); ${Ee} gl_Position=projectionMatrix*v; if(uP.w<.01) gl_Position=vec4(3.,3.,3.,1.); }`,`${Gi} in vec2 vU; in float vK; uniform vec4 uP; uniform vec2 uS; ${Ae}`,yi,{...Re,...a}),21),qe={uP:{value:new dt(0,0,0,0)},uS:{value:new xe(1,0)}};be(5,"float k=fract(vK+uTime*.22); vK=k; v.xy+=position.xy*uS.x*(1.+k*9.);","void main(){ float r=length(vU); float w=fwidth(r)*1.6; float a=smoothstep(w,0.,abs(r-.96))*pow(1.-vK,1.6)*smoothstep(0.,.08,vK)*uP.w*.85; a*=seen(); if(a<.004) discard; O=vec4(mix(vec3(.55,.012,.02),vec3(1.2,.5,.2),uDk)*a,a); }",qe);let te={uP:{value:new dt(0,0,0,0)},uS:{value:new xe(1,9)}};be(3,"float k=(uS.y-vK*.9)*.75; vK=k; v.xy+=position.xy*uS.x*(1.+max(k,0.)*7.);","void main(){ if(vK<0.||vK>1.) discard; float r=length(vU); float a=smoothstep(.10*(1.-vK)+.02,0.,abs(r-.9))*pow(1.-vK,1.5)*.7*uP.w; a*=seen(); if(a<.004) discard; O=vec4(vec3(1.1,.62,.16)*a,a); }",te);let we={uP:{value:new dt(0,0,0,0)},uS:{value:new xe(1,0)}};be(1,"v.xy+=position.xy*uS.x*2.; ","void main(){ float r=length(vU)*4.6; if(r>4.6) discard; float an=atan(vU.y,vU.x); float st=.55+.45*vnoise(vec3(cos(an)*2.3,sin(an)*2.3,uTime*.10))+.5*vnoise(vec3(cos(an)*7.,sin(an)*7.,uTime*.16+4.)); float rr=max(r-1.,0.), fw=fwidth(r)*1.5, g=(exp(-rr*(1.55/st))*1.25+exp(-rr*14.)*1.6)*smoothstep(1.-fw,1.+fw,r); g*=uP.w*smoothstep(4.6,2.6,r); if(g<.004) discard; O=vec4(mix(vec3(1.0,.80,.52),vec3(.75,.85,1.25),smoothstep(1.,3.,r))*g,min(g,1.)*.35); }",we);let Le={uP:{value:new dt(0,0,0,0)},uS:{value:new xe(1,0)}};be(1,"v.xy+=position.xy*uS.x*2.;","void main(){ float r=length(vU); if(r>1.) discard; float an=atan(vU.y,vU.x)+uTime*.05; float ry=pow(abs(cos(an*4.)),14.)*.55+pow(abs(cos(an*6.+1.)),30.)*.35; float g=exp(-r*r*16.)*.42+exp(-r*4.6)*ry*.8; g*=uP.w*smoothstep(1.,.55,r); if(g<.004) discard; O=vec4(vec3(1.5,1.0,.42)*g,min(1.,g)*.75); }",Le);{let Ee=ws(1500),Ae=7,Re=()=>(Ae=Ae*16807%2147483647)/2147483647;for(let le=0;le<1500;le++){let ue=-.02+1*Re(),Me=Re()*6.2832;Ee.set([Me,ue,Re(),Math.pow(Re(),5)],le*4)}let $=l(Mi(i,1500,{s:Ee}),i.mat("in vec4 s; out vec2 vU; out vec3 vC; void main(){ float r=sqrt(max(0.,1.-s.y*s.y)); vec3 d=vec3(cos(s.x)*r,s.y,sin(s.x)*r); vec4 v=viewMatrix*vec4(cameraPosition+d*95.,1.); float tw=.62+.38*sin(uTime*(.7+2.4*s.z)+s.x*70.); v.xy+=position.xy*(.13+.62*s.w)*(.9+.2*tw)*1.25; vU=uv*2.-1.; vC=mix(vec3(.62,.78,1.25),vec3(1.25,1.05,.78),step(.72,s.z))*(.55+1.9*s.w)*tw*smoothstep(.35,.95,uDk)*smoothstep(-.02,.16,s.y); gl_Position=projectionMatrix*v; if(uDk<.35) gl_Position=vec4(3.,3.,3.,1.); }",`${Gi} in vec2 vU; in vec3 vC; void main(){ float r=length(vU); if(r>1.) discard; float a=(exp(-r*r*7.)*1.35+max(0.,1.-abs(vU.x)*14.)*max(0.,1.-r)*.35+max(0.,1.-abs(vU.y)*14.)*max(0.,1.-r)*.35)*seen(); O=vec4(vC*a,0.); }`,yi,a),20.5);$.userData.world=1}let We={uR:{value:new dt(0,0,0,0)},uRD:{value:1},uAs:{value:1.6},uMo:{value:0}},Te="float zc=projectionMatrix[2][2]*(-uRD)+projectionMatrix[3][2];";return l(Mi(i,1700,{s:ws(1700)}),i.mat(`in vec4 s; out vec2 vU; out vec3 vC; out float vA; uniform vec4 uR; uniform float uRD,uAs; void main(){ ${Te} float life=fract(s.y*7.+uTime*(.9+1.3*s.z)), a=s.x*6.2831853+uTime*.35; float th=.30+.9*s.w*s.w; float r=uR.z*(1.+.012*(s.z-.5))+life*th*.36; float a2=a+life*th*.55/max(uR.z,.12); vec2 d=vec2(cos(a2),sin(a2)), tg=normalize(vec2(-d.y,d.x)*.85+d*.62); vec2 c=d*r-vec2(0.,.10*life*life); float sz=(.0028+.0050*s.z*s.z)*(1.-.6*life), ln=sz*(1.6+9.*(1.-life)*s.w); vec2 q=c+tg*position.y*ln*2.+vec2(tg.y,-tg.x)*position.x*sz*2.;
    vU=uv*2.-1.; vA=uR.w*pow(1.-life,1.3)*(.35+.65*s.w); vC=mix(vec3(2.6,1.35,.38),vec3(3.2,2.5,1.4),step(.8,s.z)*(1.-life)); gl_Position=vec4((uR.xy+q/vec2(uAs,1.))*uRD,zc,uRD); if(uR.w<.01) gl_Position=vec4(3.,3.,3.,1.); }`,`${Gi} in vec2 vU; in vec3 vC; in float vA; void main(){ float r=length(vU); float a=smoothstep(1.,.1,r)*vA*seen(); if(a<.01) discard; O=vec4(vC*a,a*.55); }`,yi,{...We,...a}),27),l(Mi(i,1,{s:new Float32Array(4)}),i.mat(`in vec4 s; out vec2 vU; uniform vec4 uR; uniform float uRD,uAs; void main(){ ${Te} vU=position.xy*2.*(1.+.22/max(uR.z,.05)); gl_Position=vec4((uR.xy+vU*uR.z/vec2(uAs,1.))*uRD,zc,uRD); if(uR.w<.01) gl_Position=vec4(3.,3.,3.,1.); }`,`${Gi} in vec2 vU; uniform vec4 uR; void main(){ float r=(length(vU)-1.)*uR.z, an=atan(vU.y,vU.x); float w=.75+.35*sin(an*7.+uTime*5.)+.25*sin(an*13.-uTime*7.); float g=exp(-r*r*9000.)*1.5+exp(-abs(r)*34.)*.46*w; g*=uR.w*seen(); if(g<.004) discard; O=vec4(vec3(2.3,1.25,.38)*g,min(1.,g)*.6); }`,yi,{...We,...a}),26.5),l(Mi(i,220,{s:ws(220)}),i.mat("in vec4 s; out vec2 vU; out float vA; uniform float uAs,uMo; void main(){ vec2 p=vec2(fract(s.x+uTime*.006*(s.z-.5)+.02*sin(uTime*.3+s.y*20.)),fract(s.y+uTime*.012*(.3+s.w)))*2.2-1.1; float b=step(.86,s.w); float sz=mix(.0022+.004*s.z,.016+.022*s.z,b); vU=uv*2.-1.; vA=uMo*mix(.55+.45*sin(uTime*(1.+2.*s.z)+s.w*40.),.16,b)*mix(1.,-1.,b); gl_Position=vec4(p+position.xy*sz*2./vec2(uAs,1.),-.9,1.); if(uMo<.01) gl_Position=vec4(3.,3.,3.,1.); }","in vec2 vU; in float vA; void main(){ if(!IRIS) discard; float r=length(vU); float a=vA>0.?smoothstep(1.,.1,r)*vA:smoothstep(1.,.86,r)*(.55+.45*r)*-vA; if(a<.004) discard; O=vec4(vec3(1.9,1.0,.34)*a,a*.35); }",yi,{...We}),28),{crumbs:(Xe,Ee,{f:Ae,up:Re,R:$,sz:le,tint:ue})=>{let Me=new Float32Array(Xe*4);for(let Ce=0;Ce<Xe;Ce++)Me.set(Ee(Ce),Ce*4);let oe={uM:{value:new Et},uD:{value:0},uR:{value:$},uS:{value:le},uTi:{value:new N(...ue)}},Ne=l(Mi(i,Xe,{s:ws(Xe),a:Me}),i.mat(`in vec4 s,a; out vec2 vU; out vec4 vC; uniform mat4 uM; uniform float uD,uR,uS; uniform vec3 uTi; void main(){ vU=uv*2.-1.; vC=vec4(0.); gl_Position=vec4(3.,3.,3.,1.); if(uD<.002) return; float th=(vnoise(a.xyz*${Ae}.)*.62+vnoise(a.xyz*${Ae*3}.)*.38-.12)*1.25*${Re}+(1.-${Re})*clamp(.5-.5*a.y,0.,1.); float t=(uD-th)/(.42+.34*s.w); if(t<0.||t>1.) return;
      vec3 o=(uM*vec4(a.xyz,1.)).xyz, c=mix(o,uM[3].xyz,a.w), d=normalize(o-c+(s.xyz-.5)*uR*.9+1e-4); float e=1.-pow(1.-t,2.4), an=t*(3.+4.*s.z)+s.y*6.2832;
      vec3 p=o+d*uR*(.10+1.15*s.x*s.x)*e+vec3(sin(an),.35*cos(an*1.3),cos(an))*uR*.24*t+vec3(0.,uR*t*t*(.95*s.w-.30),0.); float tw=pow(.5+.5*sin(uTime*(5.+9.*s.z)+s.w*60.),3.); vec4 v=viewMatrix*vec4(p,1.); v.xy+=position.xy*uS*(.45+1.25*s.y*s.y*s.y)*(1.+.7*tw)*(1.-.45*t)*-v.z*2.;
      vC=vec4(mix(mix(uTi,mix(vec3(.95,.52,.09),vec3(1.7,.90,.26),uDk),smoothstep(0.,.30,t)),vec3(3.2,2.2,.95),tw),smoothstep(0.,.05,t)*pow(1.-t,.8)); gl_Position=projectionMatrix*v; }`,`${Gi} in vec2 vU; in vec4 vC; void main(){ if(IRIS) discard; float r=length(vU); float a=smoothstep(1.,.12,r)*vC.a*seen(); if(a<.01) discard; O=vec4(vC.rgb*(1.+.8*smoothstep(.4,0.,r))*a,a); }`,yi,{...oe,...a}),27);return Ne.userData.world=1,Ne.visible=!1,{set(Ce,Be){oe.uD.value=Ce,Ne.visible=Ce>.002&&Ce<1.9,Ne.visible&&oe.uM.value.copy(Be)}}},snow:R,dust:y,sparks:P,words:G,rim:We,halo:Le,uZ:a,uFl:v,comet:g,burst:L,layout:ce,uT0:W,uO:B,uSz:Q,PAL:j,sig:qe,gong:te,cor:we}}var Nn=1024;function Dd(i,e){let t=document.createElement("canvas");t.width=Nn,t.height=Nn;let n=t.getContext("2d",{willReadFrequently:!0}),s=i.height/Nn,r=new Uint8Array(Nn*Nn*4*s);for(let l=0;l<s;l++)n.drawImage(i,0,l*Nn,Nn,Nn,0,0,Nn,Nn),r.set(n.getImageData(0,0,Nn,Nn).data,l*Nn*Nn*4);let a=new Fs(r,Nn,Nn,s);return a.format=gn,a.type=On,a.wrapS=a.wrapT=oi,a.generateMipmaps=!0,a.minFilter=Pn,a.magFilter=Wt,a.anisotropy=e,a.needsUpdate=!0,a}var Ld=i=>`in vec3 nn; in vec2 uu; in vec2 kk; ${i?"in vec4 iP,iR;":"uniform vec4 uR;"} uniform float uS,uOpen; out vec3 vN,vV,vS,vW; out vec2 vU,vK,vL; out float vSun,vA; void main(){ vec3 l=position*uS; vec2 k=kk*255.; vK=vec2(k.x,k.y/255.); if(k.x>2.5&&k.x<3.5){ l.y=mix(.60,l.y,uOpen); l.xz*=mix(.80,1.,uOpen); }
  ${i?"float c=iR.x,s=iR.y; mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c); vec3 w=iP.xyz+R*l*iP.w; vN=R*nn; vL=iR.zw;":"vec3 w=(modelMatrix*vec4(l,1.)).xyz; vN=mat3(modelMatrix)*nn; vL=uR.zw;"} vU=uu*(32767./6000.); vV=cameraPosition-w; Li L=lightAt(w+normalize(vec3(w.x,0.,w.z)+1e-4)*.12+vec3(0.,.06,0.)); vS=L.sky; vW=L.warm; vSun=L.sun.x/SUNC.x; vA=atan(w.x,w.z)-.234; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,Nd=i=>i+`precision highp sampler2DArray; in vec3 vN,vV,vS,vW; in vec2 vU,vK,vL; in float vSun,vA; uniform sampler2DArray gt; uniform float uGlow;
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
    O=vec4(o,1.); }`;function Ud(i,e,t,n){let{raw:s,A:r,IA:a,meta:l}=i,o={value:t},c=g=>{let v=new kt,S="gf_"+g;return v.setAttribute("position",r(s(S+"V"),3)),v.setAttribute("nn",r(s(S+"N"),3,!0)),v.setAttribute("uu",r(s(S+"U"),2,!0)),v.setAttribute("kk",r(s(S+"K"),2,!0)),v.setIndex(r(s(S+"T"),1)),[v,l[S+"V"].s]};for(let g of["wrapA","wrapB","wrapC"]){let v=l.gifts.filter(m=>m.m===g),[S,R]=c(g),_=new mn;_.index=S.index;for(let m in S.attributes)_.setAttribute(m,S.attributes[m]);let E=new Float32Array(v.length*4),w=new Float32Array(v.length*4);v.forEach((m,b)=>{E.set([m.x,m.y,m.z,m.s],b*4),w.set([Math.cos(m.a),Math.sin(m.a),m.l,m.r],b*4)}),_.setAttribute("iP",a(E,4)),_.setAttribute("iR",a(w,4)),_.instanceCount=v.length,i.add(_,i.mat(Ld(!0),Nd(i.ENV),{side:Nt},{gt:o,uS:{value:R},uOpen:{value:1},uGlow:{value:0}}),1)}let d=i.box,u=new Dt,f={value:0},p={value:0};u.position.set(d.x,d.y,d.z),u.rotation.y=Math.atan2(d.x,d.z)-68*Math.PI/180,u.scale.setScalar(d.s),n.add(u);let x=(g,v)=>{let[S,R]=c(g),_=new Ut(S,i.mat(Ld(!1),Nd(i.ENV),{side:Nt},{gt:o,uS:{value:R},uOpen:p,uGlow:f,uR:{value:new dt(0,0,0,0)}}));return _.frustumCulled=!1,_.renderOrder=1,v.add(_),_};x("base",u);let y=new Dt;return y.position.set(0,.79,0),u.add(y),x("lid",y),{g:u,lid:y,glow:f,open:p,tags:[]}}var Da=6.2831853,Hl=(i,e,t)=>Vi().makeTranslation(i,e,t),Fd=[[1,.66,.27],[.98,.5,.26],[1,.74,.38],[.62,.6,.6]];function Jv(i,e,t,n,s){let r=i*e/2,a=r+e*.95,l=r-e*1.15,o=new xi,c=(g,v)=>[Math.cos(v)*g,Math.sin(v)*g];for(let g=0;g<i;g++){let v=g/i*Da,S=Da/i;for(let[R,_]of[[l,-.5],[l,-.29],[a,-.12],[a,.12],[l,.29]]){let E=c(R,v+_*S);g||_>-.5?o.lineTo(...E):o.moveTo(...E)}}o.closePath();let d=r*.3,u=l*.84,f=Math.min(.5,e*1.5/d);for(let g=0;g<n;g++){let v=g/n*Da,S=(g+1)/n*Da,R=new Vs,_=f*.5,E=f*.5*d/u;R.absarc(0,0,u,v+E,S-E,!1),R.absarc(0,0,d,S-_,v+_,!0),R.closePath(),o.holes.push(R)}let p=new ji(o,{depth:s,bevelEnabled:!0,bevelSize:e*.1,bevelThickness:e*.14,bevelSegments:2,curveSegments:14}),x=new Pt;x.add(p,Hl(0,0,-s/2),t,1,2.8);let y=Vi().makeRotationX(Math.PI/2);return x.add(new es((u+l)/2,e*.13,6,90),Hl(0,0,s/2+e*.12),t,1,1.6).add(ss([[0,0],[d*.74,0],[d*.7,e*.5],[d*.42,e*.62],[d*.38,e*.95],[0,e*.95]],40),Hl(0,0,s/2).multiply(y),Fd[2],1,1.8).add(new Tn(1,24,14),Hl(0,0,s/2+e*.85).multiply(Vi().makeScale(d*.24,d*.24,d*.16)),[.6,.008,.03],0,.8),x.geo()}function Od(i,e,t,n,s){let r=new Dt,a=[],l={uTm:{value:0},uAs:{value:1.6},uIn:{value:0},uTx:{value:new dt(1,0,.5,.14)}};t.add(r);let o=new Ut(new wn(2,2),i.mat("void main(){ gl_Position=vec4(position.xy,.5,1.); }",`uniform vec2 uRz; uniform float uAs,uIn; void main(){ if(!IRIS) discard; gl_FragDepth=.99995; vec2 s=(gl_FragCoord.xy-uIris.xy)/uRz.y*2.; float r=length(s), a=atan(s.y,s.x); vec3 c=mix(vec3(.235,.012,.030),vec3(.026,.002,.010),smoothstep(.1,2.1,r)); c+=vec3(.42,.12,.025)*exp(-r*r*1.1)*.75;
    float ry=.5+.5*sin(a*16.+uTime*.06); ry*=.5+.5*sin(a*9.-uTime*.04+1.); c+=vec3(.30,.075,.02)*pow(ry,2.)*exp(-abs(r-.9)*.95)*.55; O=vec4(c*(.55+.45*uIn),1.); }`,{depthFunc:mr},{...l,uRz:s.uRes}));o.frustumCulled=!1,o.renderOrder=29.5,r.add(o);let c=(x,y)=>i.mat(bs(!1),Ur(i.ENV).replace("void main(){","uniform vec3 uFg; uniform vec2 uFk; uniform vec2 uRz; uniform vec4 uTx; void main(){ if(!IRIS) discard;").replace("O=vec4(o+em,1.)","float sx=dot(gl_FragCoord.xy/uRz,uTx.xy); O=vec4(mix(uFg,o*uFk.y,uFk.x*mix(1.,uTx.w,smoothstep(uTx.z-.22,uTx.z+.10,sx))),1.)"),{side:Nt},{bt:{value:null},uGlow:{value:1},uKey:{value:0},uMid:{value:new dt(0,0,0,0)},uFg:{value:new N(.06,.005,.014)},uFk:{value:new xe(x,y)},uRz:s.uRes,uTx:l.uTx}),d=(x,y,g,v)=>{let S=new Dt;S.userData.z=x,r.add(S);let R=[];for(let[_,E,w,m,b,P,C]of v){let L=new Ut(Jv(_,y,Fd[E],w,y*1.5),g);L.frustumCulled=!1,L.renderOrder=30,S.add(L);let z=_*y/2,U={n:_,R:z,o:L,par:-1};if(m>=0){let k=R[m],H=b/360*Da;U.par=m,U.t=H,U.x=k.x+Math.cos(H)*(k.R+z),U.y=k.y+Math.sin(H)*(k.R+z)}else U.x=P,U.y=C;L.position.set(U.x,U.y,R.length%2*y*0),R.push(U)}return a.push({g:S,G:R,m:y}),R},u=c(.92,.8),f=c(.4,.5),p=c(.6,.6);return d(-2.7,.026,u,[[62,0,6,-1,0,-.52,-.03],[24,1,4,0,47],[40,2,5,1,12],[20,3,3,0,128],[30,1,5,0,205],[22,2,4,0,-52],[34,0,5,5,-14],[18,3,3,6,40],[26,1,4,2,-38],[44,0,6,8,-4]]),d(-4.6,.062,f,[[56,0,7,-1,0,1.15,.62],[30,1,5,0,196],[40,2,6,0,-98]]),d(-1.9,.034,p,[[34,1,5,-1,0,1.12,-.8],[18,2,4,0,150]]),{root:r,L:a,u:l,turn(x){for(let{G:y,m:g}of a){let v=Math.PI*g;y.forEach(S=>{if(S.par<0)S.f=x*(62/S.n)*(g>.05?-.4:g>.03?-1.2:1);else{let R=y[S.par];S.f=S.t+Math.PI+(v/2-R.R*(R.f-S.t))/S.R}S.o.rotation.z=S.f})}}}}var ii=i=>document.querySelector(i),Or=i=>[...document.querySelectorAll(i)],tn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),mt=(i,e,t)=>{let n=tn((t-i)/(e-i));return n*n*(3-2*n)},Vt=(i,e,t)=>i+(e-i)*t,It=matchMedia("(prefers-reduced-motion: reduce)").matches,Yn=Math.PI/180,Qv=i=>{let e=atob(i),t=e.length,n=new Uint8Array(t);for(let s=0;s<t;s++)n[s]=e.charCodeAt(s);return n},Ua=i=>new Promise((e,t)=>{let n=new Image;n.onload=()=>e(n),n.onerror=t,n.src=i}),Su=(i,e)=>{let t=new An(i);return t.flipY=!1,t.generateMipmaps=!0,t.minFilter=Pn,t.anisotropy=e,t.needsUpdate=!0,t};function jv(i){let e=i.width,t=i.height,n=document.createElement("canvas");n.width=e,n.height=t;let s=n.getContext("2d",{willReadFrequently:!0});s.drawImage(i,0,0);let r=s.getImageData(0,0,e,t).data,a=new Uint16Array(256),l=new Uint16Array(e*t*4);for(let d=0;d<256;d++)a[d]=Er.toHalfFloat(Math.pow(2,d/255*13-7));let o=Er.toHalfFloat(1);for(let d=0;d<t;d++)for(let u=0;u<e;u++){let f=(d*e+u)*4,p=((t-1-d)*e+u)*4;l[p]=a[r[f]],l[p+1]=a[r[f+1]],l[p+2]=a[r[f+2]],l[p+3]=o}let c=new Li(l,e,t,gn,In);return c.wrapS=oi,c.generateMipmaps=!0,c.minFilter=Pn,c.magFilter=Wt,c.needsUpdate=!0,c}var ex=.88,Fa=[["hero",60,150],["red",270,80],["watch",420,150],["earth",470,150],["box",220,160],["sputnik",200,90],["record",200,150],["bell",160,80],["sun",330,190],["star",160,230],["fin",120,0]],Ts=0,ot={};for(let[i,e,t]of Fa)ot[i]={a:Ts,b:Ts+e},Ts+=e+t;for(let i in ot)ot[i].a/=Ts,ot[i].b/=Ts;var Xt=1/Ts,qt=Object.fromEntries(window.NY.meta.stops.map(i=>[i.n,i])),ui=window.NY.meta.heroCam,Si=window.NY.meta.box,Hi=window.NY.meta.starY,zd=-999,kd=(i,e)=>{let t=Math.atan2(i,e)/Yn;for(;t<zd-120;)t+=360;return{az:t,R:Math.hypot(i,e)}},zn=[],kn=(i,e,t,n)=>{zn.push({p:i,az:e.az,R:e.R,y:e.y,tx:t[0],ty:t[1],tz:t[2],sh:0,A:.3,fd:0,...n}),zd=e.az},Bd=(i,e,t,n,s,r={})=>{let a=qt[i],l=Math.atan2(a.p[0],a.p[2])+a.side*t*Yn,o=a.p[0]+Math.sin(l)*n,c=a.p[2]+Math.cos(l)*n;kn(e,{...kd(o,c),y:a.p[1]+s},[a.p[0],a.p[1]+(r.up||0),a.p[2]],{sh:a.side*(r.s||.2),A:.85,fd:n-a.r*.8})},Zs={red:[64,82,1.26,1.24],watch:[58,66,1.34,1.42,.07],earth:[60,78,1.46,1.4,.02,.212],sputnik:[58,74,1.54,1.46,.05],record:[58,74,1.54,1.46,.03,.228],bell:[60,76,1.5,1.42],sun:[58,74,1.72,1.62,0,.235]};kn(0,{az:ui.az,R:ui.R,y:ui.y},[0,ui.ty,0],{sh:.2,A:.16,fd:ui.R-1.3});kn(ot.hero.b,{az:ui.az+3,R:ui.R-.9,y:ui.y},[0,ui.ty,0],{sh:.2,A:.16,fd:ui.R-2.2});var Wl=Object.keys(Zs),$s="hero";for(let[i]of Fa.slice(1)){let e=(ot[$s].b+ot[i].a)/2;if(Zs[i]){let[t,n,s,r,a=0,l]=Zs[i],o=qt[i];if(Zs[$s]&&qt[$s].side===1&&o.side===-1){let d=zn[zn.length-1],u=qt[$s].p,f=o.p;kn(e,{az:Math.atan2(u[0]+f[0],u[2]+f[2])/Yn+360*Math.round((d.az-Math.atan2(u[0]+f[0],u[2]+f[2])/Yn)/360),R:d.R+1.3,y:(u[1]+f[1])/2+.1},[(u[0]+f[0])*.3,(u[1]+f[1])/2,(u[2]+f[2])*.3],{A:.55,fd:1.9})}else{let d=zn[zn.length-1],f=Math.atan2(o.p[0],o.p[2])/Yn;for(;f<d.az-120;)f+=360;$s!=="hero"?kn(e,{az:Vt(d.az,f,.55),R:7.2,y:Vt(d.y,o.p[1],.5)+.8},[0,Vt(d.y,o.p[1],.5)+.1,0],{A:.35,fd:5}):kn(e,{az:22,R:8.4,y:3.3},[0,3.3,0],{sh:.12,A:.35,fd:6.2})}Bd(i,ot[i].a,t,s,.12,{up:a,s:l}),Bd(i,ot[i].b,n,r,-.02,{up:a,s:l})}else if(i==="box"){let t=Math.atan2(Si.x,Si.z),n=[Si.x,Si.y+.8,Si.z],s=zn[zn.length-1],r=(a,l,o)=>{let c=t-a*Yn;return{...kd(Si.x+Math.sin(c)*l,Si.z+Math.cos(c)*l),y:o}};kn(e,{az:s.az+14,R:6.6,y:2.5},[0,1.8,0],{A:.35,fd:4.6}),kn(ot.box.a,r(62,3.75,1.55),n,{sh:-.235,A:.55,fd:3.4}),kn(ot.box.b,r(74,3.5,1.3),n,{sh:-.255,A:.55,fd:3.15})}else if(i==="star"){let t=zn[zn.length-1];kn(e,{az:t.az+26,R:6.4,y:6.6},[0,6.2,0],{A:.35,fd:4.6}),kn(ot.star.a,{az:t.az+52,R:3.35,y:Hi-.52},[0,Hi-.16,0],{sh:.2,A:.75,fd:3.3}),kn(ot.star.b,{az:t.az+72,R:3.05,y:Hi-.62},[0,Hi-.16,0],{sh:.2,A:.75,fd:3})}else{let t=ui.az+360*Math.round((zn[zn.length-1].az-ui.az)/360);kn(Vt(ot[$s].b,ot.fin.a,.42),{az:Vt(zn[zn.length-1].az,t,.5),R:13,y:5.2},[0,5.2,0],{A:.22,fd:11}),kn(ot.fin.a,{az:t,R:30.5,y:2.3},[0,7.5,0],{A:.12,fd:29}),kn(1,{az:t+2,R:31,y:2.3},[0,7.6,0],{A:.12,fd:29.4})}$s=i}var tx=i=>{let e=zn.map(a=>a.p),t=zn.map(a=>a[i]),n=e.length,s=[],r=[];for(let a=0;a<n-1;a++)s.push((t[a+1]-t[a])/(e[a+1]-e[a]));for(let a=0;a<n;a++)r.push(a===0?s[0]*.6:a===n-1?s[n-2]*.35:s[a-1]*s[a]<=0?0:2*s[a-1]*s[a]/(s[a-1]+s[a]));return a=>{a=tn(a);let l=0;for(;l<n-2&&a>e[l+1];)l++;let o=e[l+1]-e[l],c=(a-e[l])/o,d=c*c,u=d*c;return(2*u-3*d+1)*t[l]+(u-2*d+c)*o*r[l]+(3*d-2*u)*t[l+1]+(u-d)*o*r[l+1]}},nn=Object.fromEntries(["az","R","y","tx","ty","tz","sh","A","fd"].map(i=>[i,tx(i)])),nx=(i,e)=>{let t=i%100,n=i%10;return t>10&&t<20?e[2]:n===1?e[0]:n>1&&n<5?e[1]:e[2]},ix={d:["\u0434\u0435\u043D\u044C","\u0434\u043D\u044F","\u0434\u043D\u0435\u0439"],h:["\u0447\u0430\u0441","\u0447\u0430\u0441\u0430","\u0447\u0430\u0441\u043E\u0432"],m:["\u043C\u0438\u043D\u0443\u0442\u0430","\u043C\u0438\u043D\u0443\u0442\u044B","\u043C\u0438\u043D\u0443\u0442"],s:["\u0441\u0435\u043A\u0443\u043D\u0434\u0430","\u0441\u0435\u043A\u0443\u043D\u0434\u044B","\u0441\u0435\u043A\u0443\u043D\u0434"]},Fr=i=>String(i).padStart(2,"0");function Vd(){let i=new Date,e=Math.max(0,Math.ceil((new Date(2027,0,1)-i)/1e3)),t={d:e/86400|0,h:(e/3600|0)%24,m:(e/60|0)%60,s:e%60},n=e===0;document.body.classList.toggle("past",n);for(let a of Or("[data-t]")){let l=a.dataset.t,o=n?"2027"["dhms".indexOf(l)]:l==="d"?String(t.d):Fr(t[l]);a.dataset.v!==o&&(a.dataset.v=o,a.innerHTML=[...o].map(c=>`<i>${c}</i>`).join(""))}for(let a of Or("[data-w]")){let l=nx(t[a.dataset.w],ix[a.dataset.w]);a.textContent!==l&&(a.textContent=l)}let s=ii("#now"),r=`${Fr(i.getHours())}:${Fr(i.getMinutes())}:${Fr(i.getSeconds())}`;s.dataset.v!==r&&(s.dataset.v=r,s.innerHTML=[...r].map(a=>a===":"?"<u>:</u>":`<i>${a}</i>`).join("")),setTimeout(Vd,1e3-i.getMilliseconds()%1e3+5)}{let i=new Intl.DateTimeFormat("ru",{day:"numeric",month:"long"});for(let e of Or("[data-utc]")){let t=new Date(e.dataset.utc);e.innerHTML=`${Fr(t.getHours())}:${Fr(t.getMinutes())}`,e.nextElementSibling.textContent=i.format(t)}}Vd();document.body.style.height=Ts*ex+100+"vh";var Br=ii("#facts");ii("#src").addEventListener("click",()=>{Br.showModal(),Br.firstElementChild.scrollTop=0});ii("#shut").addEventListener("click",()=>Br.close());Br.addEventListener("click",i=>{i.target.matches("dialog,.in,dl")&&Br.close()});async function sx(){let i=ii("#gl");if(!window.WebGL2RenderingContext)throw new Error("\u043D\u0435\u0442 WebGL 2");let e=new Bl({canvas:i,antialias:!1,powerPreference:"high-performance",depth:!1,stencil:!1});e.outputColorSpace=Us,e.info.autoReset=!1;let t=Math.min(8,e.capabilities.getMaxAnisotropy()),n=window.NY,s=Qv(n.bin);n.bin=null;let[r,a,l,o,c]=await Promise.all([Ua(n.twA),Ua(n.twB),Ua(n.env),Ua(n.fir),Ua(n.gift),document.fonts.load("900 100px Rubik","6 \u0444\u0435\u0432\u0440\u0430\u043B\u044F 118"),document.fonts.load("800 100px Rubik","0"),document.fonts.load("500 20px Golos","\u0430")]),d=new ds,u=new Un(30,1,.1,140),f=new N(1,1,1),p=new St(1.13,1.15,1.18),x=new St(.034,.062,.165),y=new St(.01,.021,.085),g=new St(.9,.6,.56),v=new St,S={uTime:{value:0},uGar:{value:new N(1,1,1)},uLit:{value:It?1:0},uNear:{value:0},uStop:{value:1},uFar_:{value:0},uBack:{value:0},uBg:{value:p.clone()},uSky:{value:f.clone()},uSun:{value:1},uDk:{value:0},uFlash:{value:new N},uIris:{value:new dt(0,0,0,0)}},R=Md({meta:n.meta,buf:s.buffer},{twA:Su(r,t),twB:Su(a,t),env:jv(l)},S,d,e),_=Ad(e),E=wd(e),w=new ds;Rd(R,S,_);let m=Cd(R,S,_,d,Ud(R,S,Dd(c,t),d));m.red=bd(R,Sd(n.goat,e),S,d,m);let b=Pd(R,S,Su(o,4),d,It),P=Id(R,S,d,w,E,It),C=Od(R,S,d,w,P.uZ),L=new N(0,Hi,0);R.add(new Tn(100,48,24),R.mat("out vec3 d; void main(){ d=position; gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.); }","in vec3 d; void main(){ vec3 q=normalize(d); float h=q.y; vec3 c=mix(uBg,mix(vec3(.80,.93,1.10),vec3(.006,.012,.050),uDk),smoothstep(.0,mix(.6,.5,uDk),h)*mix(.8,.92,uDk)); c=mix(c,mix(vec3(1.16,1.06,.98),vec3(.50,.74,1.12),smoothstep(-.02,.42,h+.10*q.x))+vec3(.20,.09,-.03)*exp(-abs(h-.03)*7.)*smoothstep(.6,-.9,q.x),uHe*(1.-uDk)*.92); c+=vec3(.07,.045,.0)*pow(max(dot(q,normalize(vec3(SUN.x,.28,-.7))),0.),3.)*uSun; c+=vec3(.20,.075,.045)*uDk*mix(.06,1.,uHe)*exp(-abs(h-.02)*9.)*.55; c+=uFlash*.05*smoothstep(-.1,.5,h); O=vec4(c,1.); }",{side:En,depthWrite:!1}),-5);let z=(F,K)=>{try{return K===void 0?localStorage.getItem(F):localStorage.setItem(F,K)}catch{return null}},U=e.getContext(),k=U.getExtension("WEBGL_debug_renderer_info"),H=/swiftshader|llvmpipe|software|basic render/i.test(k?U.getParameter(k.UNMASKED_RENDERER_WEBGL):"");if(H&&!/[?#]3d/.test(location.href))return Oa("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u0431\u0435\u0437 \u0432\u0438\u0434\u0435\u043E\u043A\u0430\u0440\u0442\u044B, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u043C \u0441\u043D\u0438\u043C\u043A\u0438");let W=0,B=0,Q=1,G=!1,j=z("ny-lite")==="1"||H&&z("ny-lite")!=="0"||/[?#]lite/.test(location.href),ce={h:1,o:new N},be=R.twigs,qe=be.instanceCount;function te(){W=innerWidth,B=innerHeight,G=W/B<.9;let F=devicePixelRatio||1,K=Math.min(F,j?1.25:2,Math.sqrt((j?15e5:44e5)/(W*B))),Oe=Math.min(K,Math.sqrt((j?85e4:138e4)/(W*B))),Ie=Qe=>Math.round(Qe/2)*2,st=Ie(W*Oe),nt=Ie(B*Oe);e.setPixelRatio(1),e.setSize(Math.round(W*K),Math.round(B*K),!1),E.lite(j),E.size(st,nt,Math.round(W*K),Math.round(B*K)),P.uZ.uRes.value.set(st,nt),be.instanceCount=j?Math.round(qe*.6):qe;for(let[Qe,at]of[[P.snow,1300],[P.dust,2600]])Qe.geometry.instanceCount=It&&Qe===P.snow?0:j?at*.35|0:at;(Math.abs(u.aspect-W/B)>.001||!ce.b||ce.l!==j)&&(u.aspect=W/B,ce.l=j,Ce()),Wi()}let we=ii("#mode"),Le=ii("#note"),We=0,Te=F=>{Le.textContent=F,Le.classList.add("on"),clearTimeout(We),We=setTimeout(()=>Le.classList.remove("on"),6e3)};function Ye(F,K){j=F,Q=1,Xe=0,we.setAttribute("aria-pressed",F),z("ny-lite",F?"1":"0"),te(),Te(F?K?"\u0412\u043A\u043B\u044E\u0447\u0438\u043B\u0438 \u043B\u0451\u0433\u043A\u0438\u0439 \u0440\u0435\u0436\u0438\u043C, \u0447\u0442\u043E\u0431\u044B \u0432\u0441\u0451 \u0448\u043B\u043E \u043F\u043B\u0430\u0432\u043D\u043E":"\u041B\u0451\u0433\u043A\u0438\u0439 \u0440\u0435\u0436\u0438\u043C \u0432\u043A\u043B\u044E\u0447\u0451\u043D":"\u041F\u043E\u043B\u043D\u0430\u044F \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0430 \u0432\u0435\u0440\u043D\u0443\u043B\u0430\u0441\u044C")}let Xe=0;we.setAttribute("aria-pressed",j),we.addEventListener("click",()=>Ye(!j));let Ee=new N,Ae=new N,Re=Object.fromEntries(Wl.map(F=>[F,new N(...qt[F].p)])),$=0,le=0,ue=0,Me=0,oe=0;function Ne(F,K){let Oe=tn((8-nn.R(F))/5),Ie=(nn.az(F)+(It?0:($*1.6+Math.sin(K*.21)*.35)*(1-Oe*.3)))*Yn,st=nn.R(F),nt=nn.y(F);if(Ee.set(nn.tx(F),nn.ty(F),nn.tz(F)),u.position.set(Math.sin(Ie)*st,nt-le*.1*(1-Oe*.8),Math.cos(Ie)*st),G){let at=Vt(1.46,F<ot.red.a?1.64:1.42,mt(9,14,st));oe=(at-1)*u.position.distanceTo(Ee),u.position.sub(Ee).multiplyScalar(at).add(Ee),st>14&&(u.position.y=Math.max(u.position.y,Vt(1.6,7.4,mt(ot.star.b,ot.fin.a,F))))}u.lookAt(Ee),u.updateProjectionMatrix();let Qe=u.projectionMatrix.elements;Qe[8]=G?0:-nn.sh(F)*2*Math.min(1,W/B/1.6),Qe[9]=G?-.1-.26*mt(ot.fin.a-40*Xt,ot.star.b,F):0,G&&F<=ot.star.b&&(Qe[9]=-.36+(F<ot.red.a?.1*mt(9,15,nn.R(F)):0)),u.projectionMatrixInverse.copy(u.projectionMatrix).invert(),u.updateMatrixWorld()}function Ce(){let F=[$,le];$=le=0,Ne(1,0),[$,le]=F;let K=new N,Oe=new N,Ie=new N;u.matrixWorld.extractBasis(Oe,Ie,K),K.negate();let st=u.position.distanceTo(Ae.set(0,7.6,0)),nt=st*Math.tan(15*Yn),Qe=nt*u.aspect,at=u.position.clone().addScaledVector(K,st);ce.o.copy(at),ce.r=Oe,ce.u=Ie,ce.hh=nt,ce.hw=Qe,ce.b=Math.min(nt,Qe*1.15);let Rt=Mn=>Mn*nt;P.layout(G?[["\u0421 \u041D\u043E\u0432\u044B\u043C",0,Rt(.66),nt*.145,Qe*1.8],["\u0433\u043E\u0434\u043E\u043C",0,Rt(.46),nt*.145,Qe*1.8],["2027",0,Rt(.15),nt*.24,Qe*1.8]]:[["\u0421 \u041D\u043E\u0432\u044B\u043C \u0433\u043E\u0434\u043E\u043C",0,Rt(.52),nt*.32,Qe*1.74],["20",-Qe*.52,Rt(-.22),nt*.62,Qe*.76],["27",Qe*.52,Rt(-.22),nt*.62,Qe*.76]],at,Oe,Ie,j?6e3:13e3),P.uSz.value=nt*(G?.0056:.0074)*(j?1.4:1),P.uO.value.copy(at).addScaledVector(Ie,nt*.55)}let Be=0,ke=0,et=0,D=0,_t=0,tt=0,J=-9,q=0,pe=0,he=0,fe=0,T=null,M=0,V=null,ne=0,re=.44,ae={bell:0,bellV:0,cl:0,clV:0,shake:0,lit:1,litT:1,star:-9,ping:0,box:-9},me=(F,K,Oe)=>Ae.set(F/W*2-1,1-K/B*2,.5).unproject(u).sub(u.position).normalize().multiplyScalar(Oe).add(u.position).clone();addEventListener("pointermove",F=>{if(ue=F.clientX/W*2-1,Me=F.clientY/B*2-1,_t=F.clientX,tt=F.clientY,F.pointerType==="mouse"&&(J=ne),Be){let K=F.clientX-D;M+=Math.abs(K),et=K*.0085,ke+=et,D=F.clientX}},{passive:!0});let Z=ii("#grab");Z.addEventListener("pointerdown",F=>{Be=1,M=0,D=F.clientX,Z.setPointerCapture(F.pointerId),Z.classList.add("on")});let ie=()=>{Be=0,Z.classList.remove("on")};Z.addEventListener("pointerup",ie),Z.addEventListener("pointercancel",ie),addEventListener("pointerdown",F=>{V=[F.clientX,F.clientY]}),addEventListener("click",F=>{if(F.target.closest("button,a,dialog")||!V||Math.hypot(F.clientX-V[0],F.clientY-V[1])>9||It&&!1)return;let K=S.uTime.value,Oe=F.clientX,Ie=F.clientY;if(T&&F.target===Z&&ve(T,K),vn>ot.fin.a-60*Xt){let Qe=me(Oe,Ie,26);P.burst(Qe,K+.02,P.PAL[Math.random()*8|0],{R:3+Math.random()*1.6,life:2.4,sz:.05}),I(1);return}let st=null;for(let Qe of b.items){if(Ae.copy(Qe.c).project(u),Ae.z>1)continue;let at=Qe.r/u.position.distanceTo(Qe.c)/Math.tan(15*Yn)*B/2,Rt=Math.hypot((Ae.x+1)/2*W-Oe,(1-Ae.y)/2*B-Ie);Rt<at*.9&&(!st||Rt<st[0])&&(st=[Rt,Qe])}st&&nn.R(vn)>4.5&&b.hop(st[1],K);let nt=T?u.position.distanceTo(Re[T]||L)*.92:nn.R(vn)>9?nn.R(vn)-3:nn.fd(vn);It||P.burst(me(Oe,Ie,nt),K,[1.5,.85,.25],{R:nt*.12,life:1.1,sz:nt*.0015,type:0})});function ve(F,K){if(F==="bell")ae.bellV+=4.2*(Math.random()<.5?1:-1),P.gong.uS.value.y=0,ae.gong=K;else if(F==="star"){if(ae.star=K,!It)for(let Oe=0;Oe<3;Oe++)P.burst(L,K+Oe*.12,Oe%2?[1.9,1.4,.6]:[1.7,.8,.2],{R:.62+Oe*.28,life:1.7,sz:.0052,type:0})}else et+=.16}let ye={v:0,c:new N(1,.8,.6)},I=F=>{ye.v=Math.min(1.2,ye.v+F*.5)},se=Or(".cap").map(F=>{let K=ot[F.dataset.s],Oe=K.b-K.a,Ie=K.a+Oe*+(F.dataset.a||0),st=K.a+Oe*+(F.dataset.b||1);return{el:F,a:Ie,b:st,r:F.classList.contains("r"),first:F.dataset.s==="hero",last:F.dataset.s==="fin"}}),ge=Or(".step"),Se=ii("#nav"),De={hero:"\u041D\u0430\u0447\u0430\u043B\u043E",red:"\u0413\u043E\u0434 \u041A\u043E\u0437\u044B",watch:"\u0427\u0430\u0441\u044B",earth:"\u041F\u043E\u043B\u043D\u043E\u0447\u044C",box:"\u0412\u044B\u0445\u043E\u0434\u043D\u044B\u0435",sputnik:"\u0421\u043F\u0443\u0442\u043D\u0438\u043A",record:"\u0412\u043E\u044F\u0434\u0436\u0435\u0440\u044B",bell:"\u041A\u043E\u043B\u043E\u043A\u043E\u043B",sun:"\u0417\u0430\u0442\u043C\u0435\u043D\u0438\u0435",star:"\u0417\u0432\u0435\u0437\u0434\u0430",fin:"\u0421\u0430\u043B\u044E\u0442"},ze=F=>scrollTo({top:F*(document.documentElement.scrollHeight-innerHeight),behavior:It?"auto":"smooth"}),lt=Fa.map(([F])=>{let K=document.createElement("button");return K.innerHTML=`<span>${De[F]}</span>`,K.setAttribute("aria-label",De[F]),K.addEventListener("click",()=>ze(F==="fin"?1:F==="hero"?0:Vt(ot[F].a,ot[F].b,F==="earth"||F==="red"||F==="sun"?.08:F==="watch"?.55:.3))),Se.append(K),K});ii("#again").addEventListener("click",()=>ze(0));let _e=-1,vt=-1,Je=null,Ue=-1,xt=0,Zt=ii("#timer"),$n=F=>{Zt.classList.add("up"),clearTimeout(xt),xt=setTimeout(()=>{Zt.classList.toggle("small",Ue!==2),Zt.classList.toggle("rr",Ue===1),Ue!==3&&Zt.classList.remove("up")},It?0:420)},Ba={red:1.05,earth:1.07,sputnik:1.75,record:1.07,bell:1.12,sun:1.55},Ks={sputnik:1.12,sun:1.36},As=new N,zr=F=>2.95*Math.pow(Math.max(0,1-(F-.4)/8.3),.85)+.14,rs=(F,K,Oe)=>{As.copy(F).applyMatrix4(u.matrixWorldInverse);let Ie=u.projectionMatrix.elements;return Oe===0?(1-(Ie[5]*(As.y-K)/-As.z-Ie[9]))/2*B:(Ie[0]*(As.x+Oe*K)/-As.z-Ie[8]+1)/2*W};function Wi(){let F=[$,le];$=le=0,document.body.classList.add("meas");let K=Math.min(W/100,B*.0162),Oe=G?W*.056:K*4,Ie=(Qe,at)=>{for(let Rt in at)Qe.style.setProperty(Rt,at[Rt])},st=Qe=>Qe.toFixed(1)+"px",nt=new N;for(let Qe of se){let at=Qe.el,Rt=at.dataset.s;if(Qe.last)continue;let Mn=Oe,je=W-Oe-(Qe.r&&!G?K*2.2:0),ft=(G?W*(Qe.first?.19:.164):K*(Qe.first?12:8.6))*1.7+K,Ht=B-(G?Math.max(50,B*.07):Qe.first?K*2.6:Qe.r?K*5:K*3.4),dn=Qe.r?1:-1,Dn=Qe.r?0:W,de=0,it=(hn,cn)=>{Dn=dn>0?Math.max(Dn,rs(hn,cn,1)):Math.min(Dn,rs(hn,cn,-1)),de=Math.max(de,rs(hn,cn,0))};for(let hn of[.12,.5,.92])if(Ne(Qe.first?0:Vt(Qe.a,Qe.b,hn),0),Rt==="watch"){let cn=G?.415*W*1.08:.83*Math.min(1,W/B/1.5)*B/2*1.08;Dn=.2125*W+cn,de=.3*B+cn}else if(Rt==="box"){let cn=m.box.g;cn.updateMatrixWorld(!0),it(cn.localToWorld(nt.set(1.1,1.17,.72)),0),it(nt.set(.75,Si.y+.19,-4.35),.24),de=rs(cn.localToWorld(nt.set(0,0,.5)),0,0)}else Rt==="star"?(it(nt.set(0,Hi,0),.46),G||it(nt.set(0,Hi-.5,0),zr(Hi-.5))):Qe.first?(it(nt.set(0,3.6,0),zr(3.6)),de=B*.58):(it(Re[Rt],qt[Rt].r*Ba[Rt]),G&&Ks[Rt]&&(de=rs(Re[Rt],qt[Rt].r*Ks[Rt],0)));G?ft=Math.min(de+12,B*.64):Qe.r?Mn=Dn+K*2.6:je=Dn-K*(Qe.first?1.2:2.2);let Mt=je-Mn,$t=Ht-ft;Ie(at,G||Qe.first?{left:st(Mn),right:"auto",width:st(Mt),top:"auto",bottom:st(B-Ht)}:{left:st(Mn),right:"auto",width:st(Mt),top:st((ft+Ht)/2),bottom:"auto"});let zt;if(Qe.first){Ie(at,{"--h1":"100px","--h2":"100px"});let[hn,cn]=[...at.querySelectorAll("h1 *")].map(js=>js.offsetWidth/100);zt=js=>{let er=Mt*js;return Ie(at,{"--h1":st(er/hn),"--h2":st(er/cn*1.02)}),at.offsetHeight<=$t}}else zt=hn=>{let cn=Vt(G?W*.062:K*4.2,G?W*.15:K*12.6,hn);return Ie(at,{"--h":st(cn),"--t":st(tn(cn*.27,G?16.5:Math.max(17,K*2),G?18.5:K*2.55))}),at.scrollWidth<=Mt+2&&at.offsetHeight<=$t};let Qt=Qe.first?.3:0,ln=1;if(!zt(1)){for(let hn=0;hn<9;hn++){let cn=(Qt+ln)/2;zt(cn)?Qt=cn:ln=cn}zt(Qt)}}document.body.classList.remove("meas"),[$,le]=F}let Js=()=>tn(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)),si=(F,K)=>(K-ot[F].a)/(ot[F].b-ot[F].a),vn=Js(),hi=0,as=0,Es=0,Xi=0,kr=0,Qs=0,Rs=0,un=0,sn=0,bi=0,Vr=new N(0,1,0),A=new pn,O=new pn,ee=new pn,Y=new li,X=new N(...qt.watch.p),Pe=new N,Ve={x:0,y:0,r:0},Fe=2;for(let F of[m.watch.root,C.root])F.traverse(K=>K.layers.enable(1));d.traverse(F=>{F.renderOrder===33&&F.layers.enable(1)}),w.traverse(F=>{F.isMesh&&F!==P.snow&&!F.userData.world&&F.layers.enable(1)});function Ge(F){bi=si("watch",F),sn=mt(.13,.4,bi)*(1-mt(.8,1,bi)),un=mt(.17,.42,bi)*(1-mt(.79,.97,bi));let K=u.projectionMatrix.elements,Oe=qt.watch.r,Ie=u.aspect,st=G?Oe/(.415*Ie*2*Math.tan(15*Yn)):Oe/(.83*Math.min(1,Ie/1.5)*Math.tan(15*Yn)),nt=G?0:-.575,Qe=G?.4:-.05;Pe.set((nt+K[8])*st/K[0],(Qe+K[9])*st/K[5],-st).applyQuaternion(u.quaternion).add(u.position),X.set(...qt.watch.p),sn>0&&(X.lerp(Pe,sn),X.y+=Math.sin(sn*Math.PI)*.1),Re.watch.copy(X),C.root.visible=un>0,u.layers.set(un>.9995?1:0),(un>0||sn>0)&&(Ae.copy(X).project(u),Ve.x=Ae.x,Ve.y=Ae.y);let at=Math.hypot(Ie*(1+Math.abs(Ve.x)),1+Math.abs(Ve.y))+.08;if(Ve.r=at*(.04*mt(0,.05,un)+.96*un*un*(1.6-.6*un)),P.rim.uR.value.set(Ve.x,Ve.y,Ve.r,It?0:mt(0,.04,un)*(1-mt(.9,1,un))),P.rim.uRD.value=u.position.distanceTo(X)+.22,P.rim.uAs.value=C.u.uAs.value=Ie,P.rim.uMo.value=It?0:mt(.3,.9,un),C.u.uIn.value=mt(.2,1,un),G?C.u.uTx.value.set(0,-1,-.42,.1):C.u.uTx.value.set(1,0,.55,.14),un>0){C.root.position.copy(u.position),C.root.quaternion.copy(u.quaternion);let Rt=.869/st;C.L.forEach(({g:Mn},je)=>{let ft=-Mn.userData.z,Ht=It?0:$*(je===1?.1:je===2?-.1:.035),dn=It?0:le*(je===1?-.06:je===2?.06:-.02);Mn.scale.setScalar(je===0?Rt:G?.5:1),je===0?Mn.position.set((nt+K[8])*ft/K[0]+.52*Rt+Ht,(Qe+K[9])*ft/K[5]+.03*Rt+dn,-ft):Mn.position.set(K[8]*ft/K[0]+Ht,K[9]*ft/K[5]+dn,-ft)})}sn>0&&(E.cu.uF.value=Vt(E.cu.uF.value,st-.03,sn),E.cu.uA.value=Vt(E.cu.uA.value,.17,Math.max(un,sn*.5)))}let $e={moon:0,rope:0},rt=-1,bt=0,Ke=0,yt=1,Kt=(F,K)=>{let Oe=K?1.95:0;$e[F]=It||bt>1?Oe:$e[F]+tn(Oe-$e[F],-bt*1.25,bt*1.25)},Gt=()=>{let F=Math.random()*2-1,K=Math.random()*6.2832,Oe=Math.sqrt(1-F*F);return[Oe*Math.cos(K),Oe*Math.sin(K),F]},Ot=P.crumbs(3e3,F=>F%9?[...Gt(),1]:[0,1.2+Math.random()*7,0,0],{f:4,up:".72",R:.2,sz:.0021,tint:[.3,.36,.62]}),an=m.watch.cord,Ze=P.crumbs(900,F=>{let K=Math.random()*6.2832,Oe=.006;return F%5?[Math.cos(K)*Oe,Vt(an.len[0],an.len[1],Math.random()),Math.sin(K)*Oe,0]:[Math.cos(K)*an.wrap*.7,Math.sin(K)*an.wrap,Math.cos(K)*an.wrap*.7,0]},{f:90,up:"1.",R:.085,sz:.0019,tint:[1.2,.55,.12]});function xn(F,K){bt=rt<0||K<rt?9:Math.min(.05,K-rt),rt=K,Ne(F,K),E.cu.uF.value=nn.fd(F)+(G?oe:0),E.cu.uA.value=nn.A(F)*1.35;let Oe=u.position,Ie=null,st=9;for(let de of Wl){let it=Oe.distanceTo(Re[de]);it<st&&(st=it,Ie=de)}let nt=null;for(let[de]of Fa)F>ot[de].a-45*Xt&&F<ot[de].b+38*Xt&&(nt=de);Zs[nt]&&(Ie=nt,st=Ie==="watch"?Oe.distanceTo(Ae.set(...qt.watch.p)):Oe.distanceTo(Re[Ie]));let Qe=R.stops.findIndex(de=>de.n===Ie);S.uStop.value=Qe+1,S.uNear.value=mt(G?4.6:3.3,G?3.3:2.4,st),R.nearG.forEach((de,it)=>{de.visible=it===Qe&&S.uNear.value>.02}),S.uFar_.value=G||F>.12?1:0,S.uBack.value=Math.hypot(Oe.x,Oe.z)>4.2?1:0,S.uHe.value=mt(8.8,13.6,nn.R(F)),nt==="bell"&&(E.cu.uA.value*=1-.75*Math.min(1,Math.abs(ae.bell)*3)),Ge(F);let at=si("sun",F),Rt=mt(.24,.5,at)*(1-mt(.86,1.1,at)),Mn=mt(ot.box.b+16*Xt,ot.sputnik.a-26*Xt,F)*(1-mt(ot.record.b+26*Xt,ot.bell.a-14*Xt,F)),je=Math.max(Rt*.86,Mn*.94,mt(ot.sun.b+70*Xt,ot.star.a+60*Xt,F)*.42+mt(ot.star.b,ot.fin.a-60*Xt,F)*.58);S.uDk.value=je,E.dusk(je),E.grade(S.uHe.value*(1-je));let ft=je*je*(3-2*je);S.uSky.value.set(Vt(1,.06,ft),Vt(1,.088,ft),Vt(1,.215,ft)),S.uSun.value=Vt(1,.004,mt(0,.8,je)),S.uBg.value.copy(p).lerp(g,Math.min(1,je*2.2)*.8).lerp(v.copy(x).lerp(y,Mn),mt(.42,.97,je)),m.key.value=Mn*.92;let Ht=je>.5||un>.55;Ht!==Je&&(Je=Ht,document.body.classList.toggle("dark",Ht));for(let de of Wl){let it=m[de],Mt=Math.atan2(Oe.x-qt[de].p[0],Oe.z-qt[de].p[2]),$t=si(de,F),zt=de===T?ke:0,Qt=(1-mt(-.45,.02,$t*(ot[de].b-ot[de].a)/Xt/200))*-1.7*qt[de].side,ln=Mt+zt+Qt;de==="red"?ln+=(mt(.36,.62,$t)*.93+tn($t)*.07-.035)*Math.PI:de==="watch"?ln+=.16-tn($t)*.3:de==="record"?(ln+=mt(.42,.72,$t)*Math.PI+.22-tn($t)*.3,it.disc.rotation.z=-(It?0:K*.1)*0-tn($t)*.35):de==="sputnik"?ln+=-1.35+tn($t)*.7+Math.sin(K*.3)*.12:de==="bell"?ln+=Math.PI/2+.12-tn($t)*.2:de==="sun"?ln+=.1*Math.sin(K*.4)*(1-mt(.1,.3,$t)):de==="earth"&&(ln=Mt+Qt),it.spin.rotation.y=ln;let hn=de==="red"||de==="earth"?.8:.45;it.root.rotation.set(de===T?he*hn:0,0,de===T?q*hn:0),it.cord.rotation.copy(it.root.rotation)}if(sn>0){let de=m.watch,it=de.spin.rotation.y;A.setFromAxisAngle(Vr,it-ke),O.copy(u.quaternion).multiply(ee.setFromEuler(Y.set((It?0:le*.1)+.03,(It?0:$*.15)+.16-bi*.3,0))),de.root.quaternion.copy(A).slerp(O,sn).multiply(ee.setFromAxisAngle(Vr,mt(0,1,sn)*6.2832*(bi<.6?1:-1)+ke)),de.spin.rotation.y=0,de.root.position.copy(X).sub(Ae.set(0,-qt.watch.th,0).applyQuaternion(de.root.quaternion)),de.cord.rotation.set(he*.5+Math.sin(K*1.7)*.04*sn,0,q*.5+Math.sin(K*2.1)*.06*sn)}else m.watch.root.position.set(qt.watch.p[0],qt.watch.p[1]+qt.watch.th,qt.watch.p[2]);{let de=m.watch;sn>Ke+1e-5?yt=1:sn<Ke-1e-5&&(yt=0),Ke=sn,Kt("rope",sn>(yt?.02:.45)),de.rope.value=$e.rope,Ze.set($e.rope,de.cord.all.matrixWorld)}for(let de of Wl){let it=m[de];it.cord.all.visible=Oe.distanceTo(Re[de])<7.5&&(de!=="watch"||$e.rope<1.12)||de==="watch"&&sn>0&&$e.rope<1.12}{let de=new Date,it=de.getSeconds()+(It?0:de.getMilliseconds()/1e3),Mt=de.getMinutes()+it/60,$t=de.getHours()%12+Mt/60,zt=m.watch,Qt=It?it:Math.floor(it)+mt(0,.12,it%1)-0;zt.ss.rotation.z=-(Qt-(It?0:1)+0)/60*2*Math.PI,zt.mm.rotation.z=-Mt/60*2*Math.PI,zt.hh.rotation.z=-$t/12*2*Math.PI;for(let ln of["ss","mm","hh"])zt["s"+ln].rotation.z=zt[ln].rotation.z;un>0&&C.turn((It?0:(Math.floor(de.getTime()/1e3%3600)+mt(0,.22,de.getMilliseconds()/1e3))*.1013)+bi*2.6)}{let de=m.earth,it=tn(si("earth",F)),Mt=Na.length,$t=it*Mt-.5,zt=tn(Math.floor($t),0,Mt-2),Qt=mt(.12,.88,$t-zt),ln=di=>di.l>0?di.l-360:di.l-(di.l<-100?360:0)+(di.l<-100?0:-360),hn=di=>di.l>-100?di.l+0:di.l+360,cn=Na[zt],js=Na[zt+1];de.gl.rotation.y=-(Vt(hn(cn),hn(js),tn(Qt))+90)*Yn+(T==="earth"?ke:0)+(G?0:.1),de.tilt.rotation.x=Vt(cn.b,js.b,tn(Qt))*Yn*.62;let er=[10,74,189,217,217,229,257];de.mid.value.y=si("earth",F)<0?Vt(-4,er[0],mt(-.12,0,si("earth",F))):Vt(er[zt],er[zt+1],tn(Qt));let Xl=tn(Math.floor(it*Mt),0,Mt-1);Xl!==vt&&(vt=Xl,ge.forEach((di,Gd)=>di.classList.toggle("on",Gd===Xl)))}{let de=m.bell;de.top.rotation.z=ae.bell,de.cl.rotation.z=tn(ae.cl-ae.bell,-re,re),P.gong.uP.value.set(...qt.bell.p,T==="bell"?1:0),P.gong.uP.value.y-=.1,P.gong.uS.value.x=.5}{let de=m.sun,it=Re.sun,Mt=Ae.copy(Oe).sub(it),$t=Mt.length();Mt.normalize();let zt=new N().crossVectors(new N(0,1,0),Mt).normalize(),Qt=Vt(.78,0,mt(.12,.5,at))+mt(.88,1.35,at)*.42,ln=.36;de.moon.position.copy(it).addScaledVector(Mt,ln).addScaledVector(zt,Qt*-.16),de.moon.position.y+=Qt;let hn=.9*qt.sun.r;de.moon.scale.setScalar(hn*1.045*($t-ln)/$t),de.moon.rotation.y=Math.atan2(Mt.x,Mt.z)+at*.5,Kt("moon",at>.97),de.moon.visible=st<5&&Ie==="sun"&&$e.moon<1.12,de.dis.value=$e.moon,de.moon.updateMatrixWorld(),Ot.set(st<5&&Ie==="sun"?$e.moon:0,de.moon.matrixWorld),de.glow.value=Vt(1.05,1.5,Rt),P.cor.uP.value.set(it.x-Mt.x*.05,it.y-Mt.y*.05,it.z-Mt.z*.05,mt(.46,.56,at)*(1-mt(.84,.92,at))),P.cor.uS.value.x=hn*4.6*1,de.limb.value=P.cor.uP.value.w}{let de=Re.sputnik;P.sig.uP.value.set(de.x,de.y,de.z,Ie==="sputnik"?mt(-.25,.1,si("sputnik",F))*(1-mt(1,1.2,si("sputnik",F))):0),P.sig.uS.value.x=qt.sputnik.r*2.1}P.halo.uP.value.set(0,Hi,0,Vt(.09,.3,mt(4,12,nn.R(F)))+.9*je+1.6*Math.exp(-Math.max(0,K-ae.star)*1.3)*(ae.star>0?1:0)),P.halo.uS.value.x=Vt(.95,1.7,mt(4,20,nn.R(F)));{let de=m.box,it=si("box",F),Mt=mt(-.05,.26,it);de.lid.position.set(-.34*Mt,.79+1.18*Mt-.42*Mt*Mt,-.7*Mt),de.lid.rotation.set(-1.05*Mt,.3*Mt,.32*Mt),de.glow.value=Mt*2.2,de.open.value=mt(.05,.55,Mt),de.tags.forEach(($t,zt)=>{let Qt=mt(.08+zt*.09,.36+zt*.1,it),ln=[[-.71,1.16],[0,1.02],[.71,1.17],[-.37,1.6],[.37,1.61]][zt];$t.visible=Qt>.001,$t.position.set(Vt(0,ln[0]*(G?.8:1),Qt),Vt(.4,ln[1],Qt)+.22*Math.sin(Qt*Math.PI)+(It?0:.022*Math.sin(K*.9+zt*1.7))*Qt,Vt(0,.72-(zt>2?.3:0),Qt)),$t.rotation.set(-.06,(1-Qt)*4.2+-ln[0]*.1+(It?0:.1*Math.sin(K*.6+zt*2.1))-.02,(It?0:.05*Math.sin(K*.8+zt))+(1-Qt)),$t.scale.setScalar(.25+(G?.33:.42)*Qt)})}{let de=Zs[nt]&&m[nt];E.obj.o=de?nt==="earth"?de.gl:nt==="record"?de.disc:nt==="bell"?de.top:de.spin:null,E.obj.r=de?qt[nt].r*(nt==="sputnik"?2.9:1.72):0}for(let de of se){let it=Math.min(de.first?1:mt(de.a-24*Xt,de.a+6*Xt,F),de.last?1:1-mt(de.b-8*Xt,de.b+20*Xt,F));de.el.style.opacity=it,de.el.style.visibility=it>.01?"visible":"hidden",de.el.style.setProperty("--y",((1-it)*(F<(de.a+de.b)/2?34:-34)).toFixed(1)+"px")}{let de=F>ot.hero.b+22*Xt,it=0;for(let Mt of se)(Mt.r&&F>Mt.a-40*Xt&&F<Mt.b+40*Xt||F>ot.watch.a-40*Xt&&F<ot.watch.b+40*Xt)&&(it=1);F>ot.fin.a-70*Xt?it=3:de||(it=2),it!==Ue&&(Ue=it,$n(it))}let dn=0;Fa.forEach(([de],it)=>{F>ot[de].a-60*Xt&&(dn=it)}),dn!==_e&&(lt.forEach((de,it)=>{de.classList.toggle("on",it===dn),de.classList.toggle("lit",it<=dn)}),_e=dn);let Dn=Zs[nt]||nt==="star"?nt:null;if(Dn!==T&&(T=Dn,ke=et=0,ae.shake=0,Z.style.display=T?"block":"none",Z.dataset.k=T||""),T){let de=T==="star"?L:Re[T],it=T==="star"?.42:qt[T].r*1.25;Ae.copy(de).project(u),Z.style.transform=`translate(${((Ae.x+1)/2*W).toFixed(0)}px,${((1-Ae.y)/2*B).toFixed(0)}px) translate(-50%,-50%)`;let Mt=Math.min(B*.9,it/Oe.distanceTo(de)/Math.tan(15*Yn)*B);Z.style.width=Z.style.height=Mt.toFixed(0)+"px"}}let gt=new N,Vn={v:2.4},Jt=-1,os=0,Gn=F=>2.95*Math.pow(Math.max(0,1-(F-.4)/8.3),.85)+.42;function wi(F,K,Oe){let Ie=P.comet,st=2.5,nt=3.2,Qe=Oe>ot.fin.a-85*Xt;if(Qe&&Jt<0){Jt=F,os=F+6.6,P.uT0.value=F+4.55;for(let je=0;je<6;je++){let ft=je/6*6.28,Ht=ce.o.clone().addScaledVector(ce.u,ce.hh*(.52+.16*Math.sin(ft*2))).addScaledVector(ce.r,ce.hw*.62*Math.cos(ft));P.burst(Ht,F+4.45+je*.23,P.PAL[je],{R:ce.b*.34,life:2.5,sz:ce.b*.0055,type:je%3===2?3:1})}P.burst(new N(0,13.2,0),F+4.4,[1.9,1.25,.45],{R:ce.b*.6,life:2.8,sz:ce.b*.0062,type:0})}if(!Qe&&Jt>=0&&Oe<ot.fin.a-110*Xt){Jt=-1,P.uT0.value=-99;for(let je of[0,1,2,3,4,5,6,7,8,9,10,11,12,13])P.burst(L,-99,[0,0,0]);Ie.on=1}if(Jt>=0){let je=F-Jt;if(st=3,je<3.5){let ft=mt(-.15,1.05,je/3.5),Ht=.5+8.1*ft,dn=-2+ft*5*6.2832,Dn=Gn(Ht)+.25;gt.set(Math.sin(dn)*Dn,Ht,Math.cos(dn)*Dn),Ie.p.lerp(gt,je<.25?1-Math.exp(-K*20):1),je<.06?Ie.on=0:Ie.on=1}else if(je<4.4){let ft=(je-3.5)/.9;gt.set(Math.sin(ft*5)*.5*(1-ft),8.7+4.5*(1-Math.pow(1-ft,1.7)),Math.cos(ft*5)*.5*(1-ft)),Ie.p.lerp(gt,1-Math.exp(-K*30))}else if(je<9)Ie.on=Math.max(0,Ie.on-K*5);else{Ie.on=Math.min(1,Ie.on+K);let ft=F*.9,Ht=3.2+2.6*Math.sin(F*.33);gt.set(Math.sin(ft)*(Gn(Ht)+.6),Ht,Math.cos(ft)*(Gn(Ht)+.6)),Ie.p.lerp(gt,1-Math.exp(-K*3))}if(F>os&&!It){os=F+(je<16?.62:1.25)*(.6+Math.random()*.8);let ft=Math.random()*8|0,Ht=Math.random()<.5?-1:1,dn=ce.o.clone().addScaledVector(ce.r,Ht*ce.hw*(ft%3?.74+.22*Math.random():.1+.6*Math.random())).addScaledVector(ce.u,ce.hh*(ft%3?.1+.75*Math.random():.76+.16*Math.random()));P.burst(dn,F+1.05,P.PAL[ft],{R:ce.b*(.2+.18*Math.random()),life:2+Math.random()*.8,sz:ce.b*.0048,type:[1,1,3,2][Math.random()*4|0]}),At.push(F+1.07)}Vn.v+=(st-Vn.v)*(1-Math.exp(-K*3)),Ie.u.uW.value=Vn.v;return}if(Ie.on=Math.min(1,Ie.on+K*2),T==="watch"&&sn>.02){let je=un>.001&&un<.97,ft=je?F*5.2:F*.9,Ht=u.position.distanceTo(X)+.16,dn=u.projectionMatrix.elements,Dn=je?Math.min(Ve.r,1.5):1.12+.1*Math.sin(F*.7);gt.set((Ve.x+Math.cos(ft)*Dn/u.aspect+dn[8])*Ht/dn[0],(Ve.y+Math.sin(ft)*Dn+dn[9])*Ht/dn[5],-Ht+(je?0:.3*Math.sin(ft+1))).applyQuaternion(u.quaternion).add(u.position),st=je?.34:.16,nt=je?11:5}else if(T&&T!=="star"){let je=Re[T],ft=qt[T].r*(T==="sputnik"?2.4:2),Ht=F*1.35;gt.set(je.x+Math.sin(Ht)*ft,je.y+Math.sin(F*.83)*qt[T].r*1.1,je.z+Math.cos(Ht)*ft),st=.22,nt=4.5,gt.addScaledVector(Ae.setFromMatrixColumn(u.matrixWorld,0),Math.sign(nn.sh(Oe))*qt[T].r*.9)}else if(T==="star"){let je=F*1.5;gt.set(Math.sin(je)*.8,Hi-.05+.4*Math.sin(F*.9),Math.cos(je)*.85),st=.55}else if(m.box&&Oe>ot.box.a-45*Xt&&Oe<ot.box.b+38*Xt){let je=F*1.1;gt.set(Si.x+Math.sin(je)*1.05,Si.y+1+.55*Math.sin(F*.8),Si.z+Math.cos(je)*1.05),st=.8}else{let je=F*.85,ft=3.4+2.7*Math.sin(F*.31);gt.set(Math.sin(je)*(Gn(ft)+.7),ft,Math.cos(je)*(Gn(ft)+.7)),st=tn(nn.R(Oe)/7,.6,2.4)}let at=tn(1-(F-J-1.6)/1.2)*(J>0?1:0);if(at>0&&!G){let je=T?u.position.distanceTo(T==="star"?L:Re[T])-(T==="star"?0:qt[T].r*1.4):nn.R(Oe)>9?nn.R(Oe)-2.6:nn.fd(Oe),ft=me(_t,tt,je);ft.x+=Math.sin(F*2.3)*je*.018,ft.y+=Math.cos(F*1.9)*je*.018,gt.lerp(ft,(T?.72:.92)*at),nt=Vt(nt,6.5,at)}let Rt=nt*nt;Ie.v.addScaledVector(Ae.copy(gt).sub(Ie.p),Rt*K).multiplyScalar(Math.exp(-K*nt*1.55));let Mn=Math.max(3,nn.R(Oe)*1.2)*3;Ie.v.length()>Mn&&Ie.v.setLength(Mn),Ie.p.addScaledVector(Ie.v,K),Vn.v+=(st-Vn.v)*(1-Math.exp(-K*3)),Ie.u.uW.value=Vn.v}let At=[],on=0;i.addEventListener("webglcontextlost",F=>{F.preventDefault(),on=1,Oa("\u0412\u0438\u0434\u0435\u043E\u043A\u0430\u0440\u0442\u0430 \u043E\u0442\u043A\u043B\u044E\u0447\u0438\u043B\u0430\u0441\u044C, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u043C \u0441\u043D\u0438\u043C\u043A\u0438")});function Hn(F){if(on)return;if(requestAnimationFrame(Hn),document.hidden){as=F;return}if(Br.open&&F-as<30)return;let K=Math.min(.05,(F-as)/1e3||.016),Oe=F-as;as=F;let Ie=F/1e3%3600;ne=Ie,Es||(Es=Ie);let st=Js(),nt=vn;if(vn+=(st-vn)*(1-Math.exp(-K/(It?.02:.16))),Math.abs(st-vn)<1e-6&&(vn=st),hi=(vn-nt)/K*(Ts/950),$+=(ue-$)*(1-Math.exp(-K/.45)),le+=(Me-le)*(1-Math.exp(-K/.45)),!It){pe+=(-26*q-1.5*pe-hi*5.5+(Be?et*2.5:0))*K,q+=pe*K,fe+=(-22*he-1.3*fe+hi*3.2)*K,he+=fe*K,q=tn(q,-.3,.3),he=tn(he,-.3,.3),ae.bellV+=(-30*ae.bell-.9*ae.bellV)*K,ae.bell+=ae.bellV*K,ae.clV+=(-44*ae.cl-.7*ae.clV)*K,ae.cl+=ae.clV*K;let at=ae.cl-ae.bell,Rt=tn(at,-re,re);at!==Rt&&(ae.cl=ae.bell+Rt,(ae.clV-ae.bellV)*at>0&&(ae.clV=ae.bellV-(ae.clV-ae.bellV)*.45))}Be||(ke+=et,et*=Math.exp(-K*3.2),ke*=Math.exp(-K*.55)),ae.shake*=Math.exp(-K*.7),ae.lit+=(ae.litT-ae.lit)*(1-Math.exp(-K*6)),P.gong.uS.value.y+=K,Be&&Math.abs(et)>.05&&(ae.shake=Math.min(1,ae.shake+K*2)),P.uFl.value+=Math.abs(hi)*K*14,S.uTime.value=It?3:Ie,S.uLit.value=It?1:mt(.5,4.2,Ie-Es);let Qe=It?0:.22;if(S.uGar.value.set(1+Qe*Math.sin(Ie*.9),1+Qe*Math.sin(Ie*1.17+2),1+Qe*Math.sin(Ie*.73+4)),Jt>=0){let at=Ie-Jt;at>4.4&&at<6&&Math.random()<K*6&&I(.6)}for(;At.length&&At[0]<Ie;)At.shift(),I(.45),ye.c.set(...P.PAL[Math.random()*8|0]);if(ye.v*=Math.exp(-K*3.4),S.uFlash.value.copy(ye.c).multiplyScalar(ye.v*.11*S.uDk.value),xn(vn,Ie),It?(P.comet.on=0,P.uT0.value=vn>ot.fin.a-60*Xt?-20:-99):wi(Ie,K,vn),P.comet.push(Ie),b.tick(Ie),Bt(Ie),Rs+=Oe,++Qs===45||Rs>1600){let at=Rs/Qs;Rs=Qs=0,Ie-Es>3&&(at>18.6&&Q>.58?(Q*=at>30?.82:.92,Xi=Ie):at<17.2&&Q<1&&Ie-Xi>9&&(Q=Math.min(1,Q*1.04),Xi=Ie-5),Q<.62&&at>25?++Xe>2&&(!j&&z("ny-lite")!=="0"?Ye(!0,!0):j&&at>110&&(on=1,Oa("\u041A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u0443 \u0442\u044F\u0436\u0435\u043B\u043E \u0441\u0447\u0438\u0442\u0430\u0442\u044C 3D, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u043C \u0441\u043D\u0438\u043C\u043A\u0438"))):Xe=0)}}function Bt(F){kr+=(mt(.01,.1,Math.abs(hi))-kr)*.12,E.scale(Q*(1-.16*kr));let K=E.iw,Oe=E.ih;S.uIris.value.set((Ve.x+1)/2*K,(Ve.y+1)/2*Oe,Ve.r*Oe/2,un>0?1:0),e.info.reset();let Ie=E.jitter(u);e.setRenderTarget(E.main),e.render(d,u),Ie(),e.setRenderTarget(E.over),e.setClearColor(0,0),e.clear(),e.render(w,u),E.draw(F,tn(Math.abs(hi)*1.5+(sn>0&&sn<1?.4:0)))}addEventListener("resize",te),te();{let F=[];for(let K of[d,w])K.traverse(Oe=>{F.push([Oe,Oe.visible,Oe.frustumCulled]),Oe.visible=!0,Oe.frustumCulled=!1});xn(.5,0);for(let K of[d,w])K.traverse(Oe=>{Oe.visible=!0});P.comet.push(0),Bt(0),e.getContext().readPixels(0,0,1,1,6408,5121,new Uint8Array(4));for(let[K,Oe,Ie]of F)K.visible=Oe,K.frustumCulled=Ie}xn(vn,0),wi(0,.016,vn),P.comet.push(0),Bt(0),document.body.classList.add("ready"),requestAnimationFrame(Hn)}function Oa(i){if(document.body.classList.contains("still"))return;let e=document.body,t=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight);e.classList.remove("dark"),e.classList.add("ready","still"),e.style.height="";let n={};for(let r of Or(".cap")){let a=r.dataset.s,l=n[a]=(n[a]||0)+1;r.removeAttribute("style"),r.style.setProperty("--pic",`url(foto/${a}${l>1?l:""}.webp)`)}let s=ii("#note");s.textContent=i||"\u0412 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0430 3D-\u0433\u0440\u0430\u0444\u0438\u043A\u0430, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u043C \u0441\u043D\u0438\u043C\u043A\u0438",s.classList.add("on"),setTimeout(()=>s.classList.remove("on"),7e3),ii("#timer").className="small",scrollTo(0,t*(document.documentElement.scrollHeight-innerHeight))}/[?#]foto/.test(location.href)?Oa("\u0420\u0435\u0436\u0438\u043C \u0441\u043D\u0438\u043C\u043A\u043E\u0432"):sx().catch(i=>{console.warn(i),Oa()});})();
