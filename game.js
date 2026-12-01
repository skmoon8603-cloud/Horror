var Hg=Object.defineProperty;var Gg=(n,t)=>{for(var e in t)Hg(n,e,{get:t[e],enumerable:!0})};var np=0,yu=1,ip=2;var sr=1,sp=2,Qr=3,Rs=0,Nn=1,Ye=2,rr=0,jr=1,vu=2,Mu=3,Su=4,rp=5;var or=100,op=101,ap=102,lp=103,cp=104,hp=200,up=201,fp=202,dp=203,bu=204,Tu=205,pp=206,mp=207,gp=208,xp=209,_p=210,yp=211,vp=212,Mp=213,Sp=214,Ll=0,Dl=1,Nl=2,Vr=3,Ul=4,Ol=5,Fl=6,Bl=7,Eu=0,bp=1,Tp=2,Ii=0,wu=1,Au=2,Ru=3,pa=4,Cu=5,Pu=6,Iu=7;var Lu=300,ar=301,to=302,lc=303,cc=304,Wr=1e3,Ai=1001,kl=1002,pn=1003,Ep=1004;var ma=1005;var Ln=1006,hc=1007;var Ki=1008;var Hn=1009,Du=1010,Nu=1011,eo=1012,uc=1013,xi=1014,si=1015,_i=1016,fc=1017,dc=1018,lr=1020,Uu=35902,Ou=35899,Fu=1021,Bu=1022,yi=1023,qi=1026,Qi=1027,pc=1028,mc=1029,Cs=1030,gc=1031;var xc=1033,ga=33776,xa=33777,_a=33778,ya=33779,_c=35840,yc=35841,vc=35842,Mc=35843,Sc=36196,bc=37492,Tc=37496,Ec=37488,wc=37489,va=37490,Ac=37491,Rc=37808,Cc=37809,Pc=37810,Ic=37811,Lc=37812,Dc=37813,Nc=37814,Uc=37815,Oc=37816,Fc=37817,Bc=37818,kc=37819,zc=37820,Hc=37821,Gc=36492,Vc=36494,Wc=36495,Xc=36283,qc=36284,Ma=36285,Yc=36286;var Vo=2300,zl=2301,Pl=2302,uu=2303,fu=2400,du=2401,pu=2402;var wp=3200;var Zc=0,Ap=1,ji="",In="srgb",Wo="srgb-linear",Xo="linear",be="srgb";var Il=7680;var Rp=519,Cp=512,Pp=513,Ip=514,ku=515,Lp=516,Dp=517,zu=518,Hu=519,Gu=35044;var Vu="300 es",ii=2e3,Xr=2001;function Vg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Wg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function qo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Np(){let n=qo("canvas");return n.style.display="block",n}var Rd={},qr=null;function Yo(...n){let t="THREE."+n.shift();qr?qr("log",t,...n):console.log(t,...n)}function Up(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Vt(...n){n=Up(n);let t="THREE."+n.shift();if(qr)qr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Wt(...n){n=Up(n);let t="THREE."+n.shift();if(qr)qr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Qs(...n){let t=n.join(" ");t in Rd||(Rd[t]=!0,Vt(...n))}function Op(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Fp={[Ll]:Ll,[Nl]:Fl,[Ul]:Ul,[Vr]:Ol,[Dl]:Dl,[Fl]:Nl,[Bl]:Bl,[Ol]:Vr},Ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gh=Math.PI/180,Zo=180/Math.PI;function cr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[t&255]+En[t>>8&255]+"-"+En[t>>16&15|64]+En[t>>24&255]+"-"+En[e&63|128]+En[e>>8&255]+"-"+En[e>>16&255]+En[e>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function ae(n,t,e){return Math.max(t,Math.min(e,n))}function Xg(n,t){return(n%t+t)%t}function Vh(n,t,e){return(1-e)*n+e*t}function Bp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Jc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kp(n,t){if(t.constructor===Float32Array)return n;let e=Jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function zp(n,t){if(t.constructor===Float32Array)return n;let e=Jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Zu=class Zu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Zu.prototype.isVector2=!0;var Bt=Zu,zn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,l){let c=i[s+0],a=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(h!==_||c!==f||a!==d||u!==g){let p=c*f+a*d+u*g+h*_;p<0&&(f=-f,d=-d,g=-g,_=-_,p=-p);let m=1-l;if(p<.9995){let y=Math.acos(p),R=Math.sin(y);m=Math.sin(m*y)/R,l=Math.sin(l*y)/R,c=c*m+f*l,a=a*m+d*l,u=u*m+g*l,h=h*m+_*l}else{c=c*m+f*l,a=a*m+d*l,u=u*m+g*l,h=h*m+_*l;let y=1/Math.sqrt(c*c+a*a+u*u+h*h);c*=y,a*=y,u*=y,h*=y}}t[e]=c,t[e+1]=a,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let l=i[s],c=i[s+1],a=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=l*g+u*h+c*d-a*f,t[e+1]=c*g+u*f+a*h-l*d,t[e+2]=a*g+u*d+l*f-c*h,t[e+3]=u*g-l*h-c*f-a*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,c=Math.sin,a=l(i/2),u=l(s/2),h=l(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+a*d*g,this._y=a*d*h-f*u*g,this._z=a*u*g+f*d*h,this._w=a*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+a*d*g,this._y=a*d*h-f*u*g,this._z=a*u*g-f*d*h,this._w=a*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-a*d*g,this._y=a*d*h+f*u*g,this._z=a*u*g+f*d*h,this._w=a*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-a*d*g,this._y=a*d*h+f*u*g,this._z=a*u*g-f*d*h,this._w=a*u*h+f*d*g;break;case"YZX":this._x=f*u*h+a*d*g,this._y=a*d*h+f*u*g,this._z=a*u*g-f*d*h,this._w=a*u*h-f*d*g;break;case"XZY":this._x=f*u*h-a*d*g,this._y=a*d*h-f*u*g,this._z=a*u*g+f*d*h,this._w=a*u*h+f*d*g;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],l=e[5],c=e[9],a=e[2],u=e[6],h=e[10],f=i+l+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-a)*d,this._z=(o-s)*d}else if(i>l&&i>h){let d=2*Math.sqrt(1+i-l-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+a)/d}else if(l>h){let d=2*Math.sqrt(1+l-i-h);this._w=(r-a)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-l);this._w=(o-s)/d,this._x=(r+a)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,l=e._x,c=e._y,a=e._z,u=e._w;return this._x=i*u+o*l+s*a-r*c,this._y=s*u+o*c+r*l-i*a,this._z=r*u+o*a+i*c-s*l,this._w=o*u-i*l-s*c-r*a,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(i=-i,s=-s,r=-r,o=-o,l=-l);let c=1-e;if(l<.9995){let a=Math.acos(l),u=Math.sin(a);c=Math.sin(c*a)/u,e=Math.sin(e*a)/u,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ju=class Ju{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,l=t.z,c=t.w,a=2*(o*s-l*i),u=2*(l*e-r*s),h=2*(r*i-o*e);return this.x=e+c*a+o*h-l*u,this.y=i+c*u+l*a-r*h,this.z=s+c*h+r*u-o*a,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,l=e.y,c=e.z;return this.x=s*c-r*l,this.y=r*o-i*c,this.z=i*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Wh.copy(this).projectOnVector(t),this.sub(Wh)}reflect(t){return this.sub(Wh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ju.prototype.isVector3=!0;var z=Ju,Wh=new z,Cd=new zn,$u=class $u{constructor(t,e,i,s,r,o,l,c,a){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,l,c,a)}set(t,e,i,s,r,o,l,c,a){let u=this.elements;return u[0]=t,u[1]=s,u[2]=l,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],l=i[3],c=i[6],a=i[1],u=i[4],h=i[7],f=i[2],d=i[5],g=i[8],_=s[0],p=s[3],m=s[6],y=s[1],R=s[4],S=s[7],A=s[2],T=s[5],x=s[8];return r[0]=o*_+l*y+c*A,r[3]=o*p+l*R+c*T,r[6]=o*m+l*S+c*x,r[1]=a*_+u*y+h*A,r[4]=a*p+u*R+h*T,r[7]=a*m+u*S+h*x,r[2]=f*_+d*y+g*A,r[5]=f*p+d*R+g*T,r[8]=f*m+d*S+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],l=t[5],c=t[6],a=t[7],u=t[8];return e*o*u-e*l*a-i*r*u+i*l*c+s*r*a-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],l=t[5],c=t[6],a=t[7],u=t[8],h=u*o-l*a,f=l*c-u*r,d=a*r-o*c,g=e*h+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=h*_,t[1]=(s*a-u*i)*_,t[2]=(l*i-s*o)*_,t[3]=f*_,t[4]=(u*e-s*c)*_,t[5]=(s*r-l*e)*_,t[6]=d*_,t[7]=(i*c-a*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,l){let c=Math.cos(r),a=Math.sin(r);return this.set(i*c,i*a,-i*(c*o+a*l)+o+t,-s*a,s*c,-s*(-a*o+c*l)+l+e,0,0,1),this}scale(t,e){return Qs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xh.makeScale(t,e)),this}rotate(t){return Qs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xh.makeRotation(-t)),this}translate(t,e){return Qs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};$u.prototype.isMatrix3=!0;var Zt=$u,Xh=new Zt,Pd=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Id=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qg(){let n={enabled:!0,workingColorSpace:Wo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===be&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===be&&(s.r=Gr(s.r),s.g=Gr(s.g),s.b=Gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?Xo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Wo]:{primaries:t,whitePoint:i,transfer:Xo,toXYZ:Pd,fromXYZ:Id,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:t,whitePoint:i,transfer:be,toXYZ:Pd,fromXYZ:Id,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:In}}}),n}var fe=qg();function Xi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Gr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Tr,Hl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Tr===void 0&&(Tr=qo("canvas")),Tr.width=t.width,Tr.height=t.height;let s=Tr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Tr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Xi(e[i]/255)*255):e[i]=Xi(e[i]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Yg=0,Yr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=cr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(qh(s[o].image)):r.push(qh(s[o]))}else r=qh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function qh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Hl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var Zg=0,Yh=new z,Dn=class n extends Ri{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ai,s=Ai,r=Ln,o=Ki,l=yi,c=Hn,a=n.DEFAULT_ANISOTROPY,u=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=cr(),this.name="",this.source=new Yr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=a,this.format=l,this.internalFormat=null,this.type=c,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yh).x}get height(){return this.source.getSize(Yh).y}get depth(){return this.source.getSize(Yh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wr:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case kl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wr:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case kl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Lu;Dn.DEFAULT_ANISOTROPY=1;var Ku=class Ku{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,a=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+p)<.1&&Math.abs(a+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(a+1)/2,S=(d+1)/2,A=(m+1)/2,T=(u+f)/4,x=(h+_)/4,b=(g+p)/4;return R>S&&R>A?R<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(R),s=T/i,r=x/i):S>A?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=T/s,r=b/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=x/r,s=b/r),this.set(i,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(h-_)/y,this.z=(f-u)/y,this.w=Math.acos((a+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ku.prototype.isVector4=!0;var ze=Ku,Gl=class extends Ri{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Dn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Yr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends Gl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Jo=class extends Dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vl=class extends Dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ac=class ac{constructor(t,e,i,s,r,o,l,c,a,u,h,f,d,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,l,c,a,u,h,f,d,g,_,p)}set(t,e,i,s,r,o,l,c,a,u,h,f,d,g,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=l,m[13]=c,m[2]=a,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ac().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Er.setFromMatrixColumn(t,0).length(),r=1/Er.setFromMatrixColumn(t,1).length(),o=1/Er.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),a=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*h,g=l*u,_=l*h;e[0]=c*u,e[4]=-c*h,e[8]=a,e[1]=d+g*a,e[5]=f-_*a,e[9]=-l*c,e[2]=_-f*a,e[6]=g+d*a,e[10]=o*c}else if(t.order==="YXZ"){let f=c*u,d=c*h,g=a*u,_=a*h;e[0]=f+_*l,e[4]=g*l-d,e[8]=o*a,e[1]=o*h,e[5]=o*u,e[9]=-l,e[2]=d*l-g,e[6]=_+f*l,e[10]=o*c}else if(t.order==="ZXY"){let f=c*u,d=c*h,g=a*u,_=a*h;e[0]=f-_*l,e[4]=-o*h,e[8]=g+d*l,e[1]=d+g*l,e[5]=o*u,e[9]=_-f*l,e[2]=-o*a,e[6]=l,e[10]=o*c}else if(t.order==="ZYX"){let f=o*u,d=o*h,g=l*u,_=l*h;e[0]=c*u,e[4]=g*a-d,e[8]=f*a+_,e[1]=c*h,e[5]=_*a+f,e[9]=d*a-g,e[2]=-a,e[6]=l*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*a,g=l*c,_=l*a;e[0]=c*u,e[4]=_-f*h,e[8]=g*h+d,e[1]=h,e[5]=o*u,e[9]=-l*u,e[2]=-a*u,e[6]=d*h+g,e[10]=f-_*h}else if(t.order==="XZY"){let f=o*c,d=o*a,g=l*c,_=l*a;e[0]=c*u,e[4]=-h,e[8]=a*u,e[1]=f*h+_,e[5]=o*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=l*u,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jg,t,$g)}lookAt(t,e,i){let s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),ms.crossVectors(i,Wn),ms.lengthSq()===0&&(Math.abs(i.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),ms.crossVectors(i,Wn)),ms.normalize(),ol.crossVectors(Wn,ms),s[0]=ms.x,s[4]=ol.x,s[8]=Wn.x,s[1]=ms.y,s[5]=ol.y,s[9]=Wn.y,s[2]=ms.z,s[6]=ol.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],l=i[4],c=i[8],a=i[12],u=i[1],h=i[5],f=i[9],d=i[13],g=i[2],_=i[6],p=i[10],m=i[14],y=i[3],R=i[7],S=i[11],A=i[15],T=s[0],x=s[4],b=s[8],O=s[12],P=s[1],D=s[5],N=s[9],Y=s[13],C=s[2],Z=s[6],Q=s[10],E=s[14],F=s[3],I=s[7],B=s[11],G=s[15];return r[0]=o*T+l*P+c*C+a*F,r[4]=o*x+l*D+c*Z+a*I,r[8]=o*b+l*N+c*Q+a*B,r[12]=o*O+l*Y+c*E+a*G,r[1]=u*T+h*P+f*C+d*F,r[5]=u*x+h*D+f*Z+d*I,r[9]=u*b+h*N+f*Q+d*B,r[13]=u*O+h*Y+f*E+d*G,r[2]=g*T+_*P+p*C+m*F,r[6]=g*x+_*D+p*Z+m*I,r[10]=g*b+_*N+p*Q+m*B,r[14]=g*O+_*Y+p*E+m*G,r[3]=y*T+R*P+S*C+A*F,r[7]=y*x+R*D+S*Z+A*I,r[11]=y*b+R*N+S*Q+A*B,r[15]=y*O+R*Y+S*E+A*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],l=t[5],c=t[9],a=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],_=t[7],p=t[11],m=t[15],y=c*d-a*f,R=l*d-a*h,S=l*f-c*h,A=o*d-a*u,T=o*f-c*u,x=o*h-l*u;return e*(_*y-p*R+m*S)-i*(g*y-p*A+m*T)+s*(g*R-_*A+m*x)-r*(g*S-_*T+p*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],l=t[9],c=t[2],a=t[6],u=t[10];return e*(o*u-l*a)-i*(r*u-l*c)+s*(r*a-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],l=t[5],c=t[6],a=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],_=t[13],p=t[14],m=t[15],y=e*l-i*o,R=e*c-s*o,S=e*a-r*o,A=i*c-s*l,T=i*a-r*l,x=s*a-r*c,b=u*_-h*g,O=u*p-f*g,P=u*m-d*g,D=h*p-f*_,N=h*m-d*_,Y=f*m-d*p,C=y*Y-R*N+S*D+A*P-T*O+x*b;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/C;return t[0]=(l*Y-c*N+a*D)*Z,t[1]=(s*N-i*Y-r*D)*Z,t[2]=(_*x-p*T+m*A)*Z,t[3]=(f*T-h*x-d*A)*Z,t[4]=(c*P-o*Y-a*O)*Z,t[5]=(e*Y-s*P+r*O)*Z,t[6]=(p*S-g*x-m*R)*Z,t[7]=(u*x-f*S+d*R)*Z,t[8]=(o*N-l*P+a*b)*Z,t[9]=(i*P-e*N-r*b)*Z,t[10]=(g*T-_*S+m*y)*Z,t[11]=(h*S-u*T-d*y)*Z,t[12]=(l*O-o*D-c*b)*Z,t[13]=(e*D-i*O+s*b)*Z,t[14]=(_*R-g*A-p*y)*Z,t[15]=(u*A-h*R+f*y)*Z,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,l=t.y,c=t.z,a=r*o,u=r*l;return this.set(a*o+i,a*l-s*c,a*c+s*l,0,a*l+s*c,u*l+i,u*c-s*o,0,a*c-s*l,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,l=e._z,c=e._w,a=r+r,u=o+o,h=l+l,f=r*a,d=r*u,g=r*h,_=o*u,p=o*h,m=l*h,y=c*a,R=c*u,S=c*h,A=i.x,T=i.y,x=i.z;return s[0]=(1-(_+m))*A,s[1]=(d+S)*A,s[2]=(g-R)*A,s[3]=0,s[4]=(d-S)*T,s[5]=(1-(f+m))*T,s[6]=(p+y)*T,s[7]=0,s[8]=(g+R)*x,s[9]=(p-y)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Er.set(s[0],s[1],s[2]).length(),l=Er.set(s[4],s[5],s[6]).length(),c=Er.set(s[8],s[9],s[10]).length();r<0&&(o=-o),fi.copy(this);let a=1/o,u=1/l,h=1/c;return fi.elements[0]*=a,fi.elements[1]*=a,fi.elements[2]*=a,fi.elements[4]*=u,fi.elements[5]*=u,fi.elements[6]*=u,fi.elements[8]*=h,fi.elements[9]*=h,fi.elements[10]*=h,e.setFromRotationMatrix(fi),i.x=o,i.y=l,i.z=c,this}makePerspective(t,e,i,s,r,o,l=ii,c=!1){let a=this.elements,u=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(l===ii)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(l===Xr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return a[0]=u,a[4]=0,a[8]=f,a[12]=0,a[1]=0,a[5]=h,a[9]=d,a[13]=0,a[2]=0,a[6]=0,a[10]=g,a[14]=_,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,i,s,r,o,l=ii,c=!1){let a=this.elements,u=2/(e-t),h=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(l===ii)g=-2/(o-r),_=-(o+r)/(o-r);else if(l===Xr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return a[0]=u,a[4]=0,a[8]=0,a[12]=f,a[1]=0,a[5]=h,a[9]=0,a[13]=d,a[2]=0,a[6]=0,a[10]=g,a[14]=_,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};ac.prototype.isMatrix4=!0;var Me=ac,Er=new z,fi=new Me,Jg=new z(0,0,0),$g=new z(1,1,1),ms=new z,ol=new z,Wn=new z,Ld=new Me,Dd=new zn,gi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],c=s[1],a=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,a),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(c,a)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,a)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,a));break;case"YZX":this._z=Math.asin(ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,a),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,a),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ld.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ld,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dd.setFromEuler(this),this.setFromQuaternion(Dd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var $o=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kg=0,Nd=new z,wr=new zn,ki=new Me,al=new z,No=new z,Qg=new z,jg=new zn,Ud=new z(1,0,0),Od=new z(0,1,0),Fd=new z(0,0,1),Bd={type:"added"},tx={type:"removed"},Ar={type:"childadded",child:null},Zh={type:"childremoved",child:null},vn=class n extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new gi,i=new zn,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new Zt}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.multiply(wr),this}rotateOnWorldAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.premultiply(wr),this}rotateX(t){return this.rotateOnAxis(Ud,t)}rotateY(t){return this.rotateOnAxis(Od,t)}rotateZ(t){return this.rotateOnAxis(Fd,t)}translateOnAxis(t,e){return Nd.copy(t).applyQuaternion(this.quaternion),this.position.add(Nd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ud,t)}translateY(t){return this.translateOnAxis(Od,t)}translateZ(t){return this.translateOnAxis(Fd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?al.copy(t):al.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),No.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(No,al,this.up):ki.lookAt(al,No,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),wr.setFromRotationMatrix(ki),this.quaternion.premultiply(wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bd),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tx),Zh.child=t,this.dispatchEvent(Zh),Zh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bd),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,t,Qg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,jg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let a=0,u=c.length;a<u;a++){let h=c[a];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,a=this.material.length;c<a;c++)l.push(r(t.materials,this.material[c]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(t.animations,c))}}if(e){let l=o(t.geometries),c=o(t.materials),a=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),a.length>0&&(i.textures=a),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(l){let c=[];for(let a in l){let u=l[a];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};vn.DEFAULT_UP=new z(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ot=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ex={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,l=this._targetRay,c=this._grip,a=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(a&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),m=this._getHandJoint(a,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=a.joints["index-finger-tip"],h=a.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;a.inputState.pinching&&f>d+g?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!a.inputState.pinching&&f<=d-g&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(ex)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),a!==null&&(a.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ot;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Hp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},ll={h:0,s:0,l:0};function Jh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var $t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=In){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=fe.workingColorSpace){if(t=Xg(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Jh(o,r,t+1/3),this.g=Jh(o,r,t),this.b=Jh(o,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=In){function i(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=In){let i=Hp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}copyLinearToSRGB(t){return this.r=Gr(t.r),this.g=Gr(t.g),this.b=Gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=In){return fe.workingToColorSpace(wn.copy(this),t),Math.round(ae(wn.r*255,0,255))*65536+Math.round(ae(wn.g*255,0,255))*256+Math.round(ae(wn.b*255,0,255))}getHexString(t=In){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(wn.copy(this),e);let i=wn.r,s=wn.g,r=wn.b,o=Math.max(i,s,r),l=Math.min(i,s,r),c,a,u=(l+o)/2;if(l===o)c=0,a=0;else{let h=o-l;switch(a=u<=.5?h/(o+l):h/(2-o-l),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=a,t.l=u,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=In){fe.workingToColorSpace(wn.copy(this),t);let e=wn.r,i=wn.g,s=wn.b;return t!==In?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(gs),this.setHSL(gs.h+t,gs.s+e,gs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(gs),t.getHSL(ll);let i=Vh(gs.h,ll.h,e),s=Vh(gs.s,ll.s,e),r=Vh(gs.l,ll.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new $t;$t.NAMES=Hp;var Ko=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new $t(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Qo=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},di=new z,zi=new z,$h=new z,Hi=new z,Rr=new z,Cr=new z,kd=new z,Kh=new z,Qh=new z,jh=new z,tu=new ze,eu=new ze,nu=new ze,Wi=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),di.subVectors(t,e),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){di.subVectors(s,e),zi.subVectors(i,e),$h.subVectors(t,e);let o=di.dot(di),l=di.dot(zi),c=di.dot($h),a=zi.dot(zi),u=zi.dot($h),h=o*a-l*l;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(a*c-l*u)*f,g=(o*u-l*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,i,s,r,o,l,c){return this.getBarycoord(t,e,i,s,Hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Hi.x),c.addScaledVector(o,Hi.y),c.addScaledVector(l,Hi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return tu.setScalar(0),eu.setScalar(0),nu.setScalar(0),tu.fromBufferAttribute(t,e),eu.fromBufferAttribute(t,i),nu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(tu,r.x),o.addScaledVector(eu,r.y),o.addScaledVector(nu,r.z),o}static isFrontFacing(t,e,i,s){return di.subVectors(i,e),zi.subVectors(t,e),di.cross(zi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),di.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,l;Rr.subVectors(s,i),Cr.subVectors(r,i),Kh.subVectors(t,i);let c=Rr.dot(Kh),a=Cr.dot(Kh);if(c<=0&&a<=0)return e.copy(i);Qh.subVectors(t,s);let u=Rr.dot(Qh),h=Cr.dot(Qh);if(u>=0&&h<=u)return e.copy(s);let f=c*h-u*a;if(f<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),e.copy(i).addScaledVector(Rr,o);jh.subVectors(t,r);let d=Rr.dot(jh),g=Cr.dot(jh);if(g>=0&&d<=g)return e.copy(r);let _=d*a-c*g;if(_<=0&&a>=0&&g<=0)return l=a/(a-g),e.copy(i).addScaledVector(Cr,l);let p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return kd.subVectors(r,s),l=(h-u)/(h-u+(d-g)),e.copy(s).addScaledVector(kd,l);let m=1/(p+_+f);return o=_*m,l=f*m,e.copy(i).addScaledVector(Rr,o).addScaledVector(Cr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ci=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,pi):pi.fromBufferAttribute(r,o),pi.applyMatrix4(t.matrixWorld),this.expandByPoint(pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),cl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cl.copy(i.boundingBox)),cl.applyMatrix4(t.matrixWorld),this.union(cl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pi),pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Uo),hl.subVectors(this.max,Uo),Pr.subVectors(t.a,Uo),Ir.subVectors(t.b,Uo),Lr.subVectors(t.c,Uo),xs.subVectors(Ir,Pr),_s.subVectors(Lr,Ir),Zs.subVectors(Pr,Lr);let e=[0,-xs.z,xs.y,0,-_s.z,_s.y,0,-Zs.z,Zs.y,xs.z,0,-xs.x,_s.z,0,-_s.x,Zs.z,0,-Zs.x,-xs.y,xs.x,0,-_s.y,_s.x,0,-Zs.y,Zs.x,0];return!iu(e,Pr,Ir,Lr,hl)||(e=[1,0,0,0,1,0,0,0,1],!iu(e,Pr,Ir,Lr,hl))?!1:(ul.crossVectors(xs,_s),e=[ul.x,ul.y,ul.z],iu(e,Pr,Ir,Lr,hl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gi=[new z,new z,new z,new z,new z,new z,new z,new z],pi=new z,cl=new Ci,Pr=new z,Ir=new z,Lr=new z,xs=new z,_s=new z,Zs=new z,Uo=new z,hl=new z,ul=new z,Js=new z;function iu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Js.fromArray(n,r);let l=s.x*Math.abs(Js.x)+s.y*Math.abs(Js.y)+s.z*Math.abs(Js.z),c=t.dot(Js),a=e.dot(Js),u=i.dot(Js);if(Math.max(-Math.max(c,a,u),Math.min(c,a,u))>l)return!1}return!0}var Qe=new z,fl=new Bt,nx=0,kn=class extends Ri{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Gu,this.updateRanges=[],this.gpuType=si,this.version=0,this._normalizationScale=t!==void 0?Jc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)fl.fromBufferAttribute(this,e),fl.applyMatrix3(t),this.setXY(e,fl.x,fl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zp(t,this.array)}};var jo=class extends kn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ta=class extends kn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Se=class extends kn{constructor(t,e,i){super(new Float32Array(t),e,i)}},ix=new Ci,Oo=new z,su=new z,vs=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ix.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Oo.subVectors(t,this.center);let e=Oo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Oo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(su.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Oo.copy(t.center).add(su)),this.expandByPoint(Oo.copy(t.center).sub(su))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},sx=0,ni=new Me,ru=new vn,Dr=new z,Xn=new Ci,Fo=new Ci,dn=new z,Mn=class n extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vg(t)?ta:jo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,e,i){return ni.makeTranslation(t,e,i),this.applyMatrix4(ni),this}scale(t,e,i){return ni.makeScale(t,e,i),this.applyMatrix4(ni),this}lookAt(t){return ru.lookAt(t),ru.updateMatrix(),this.applyMatrix4(ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Se(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];Fo.setFromBufferAttribute(l),this.morphTargetsRelative?(dn.addVectors(Xn.min,Fo.min),Xn.expandByPoint(dn),dn.addVectors(Xn.max,Fo.max),Xn.expandByPoint(dn)):(Xn.expandByPoint(Fo.min),Xn.expandByPoint(Fo.max))}Xn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)dn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(dn));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],c=this.morphTargetsRelative;for(let a=0,u=l.count;a<u;a++)dn.fromBufferAttribute(l,a),c&&(Dr.fromBufferAttribute(t,a),dn.add(Dr)),s=Math.max(s,i.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new kn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let l=[],c=[],a=new Uint8Array(i.count);for(let O=0;O<i.count;O++)l[O]=new z,c[O]=new z;let u=new z,h=new z,f=new z,d=new Bt,g=new Bt,_=new Bt,p=new z,m=new z;function y(O,P,D){a[O]=a[P]=a[D]=1,u.fromBufferAttribute(i,O),h.fromBufferAttribute(i,P),f.fromBufferAttribute(i,D),d.fromBufferAttribute(r,O),g.fromBufferAttribute(r,P),_.fromBufferAttribute(r,D),h.sub(u),f.sub(u),g.sub(d),_.sub(d);let N=1/(g.x*_.y-_.x*g.y);isFinite(N)&&(p.copy(h).multiplyScalar(_.y).addScaledVector(f,-g.y).multiplyScalar(N),m.copy(f).multiplyScalar(g.x).addScaledVector(h,-_.x).multiplyScalar(N),l[O].add(p),l[P].add(p),l[D].add(p),c[O].add(m),c[P].add(m),c[D].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let O=0,P=R.length;O<P;++O){let D=R[O],N=D.start,Y=D.count;for(let C=N,Z=N+Y;C<Z;C+=3)y(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let S=new z,A=new z,T=new z,x=new z;function b(O){T.fromBufferAttribute(s,O),x.copy(T);let P=l[O];S.copy(P),S.sub(T.multiplyScalar(T.dot(P))).normalize(),A.crossVectors(x,P);let N=A.dot(c[O])<0?-1:1;o.setXYZW(O,S.x,S.y,S.z,N)}for(let O=0,P=i.count;O<P;++O)a[O]&&b(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new kn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,l=new z,c=new z,a=new z,u=new z,h=new z;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),a.fromBufferAttribute(i,p),l.add(u),c.add(u),a.add(u),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(p,a.x,a.y,a.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(l,c){let a=l.array,u=l.itemSize,h=l.normalized,f=new a.constructor(c.length*u),d=0,g=0;for(let _=0,p=c.length;_<p;_++){l.isInterleavedBufferAttribute?d=c[_]*l.data.stride+l.offset:d=c[_]*u;for(let m=0;m<u;m++)f[g++]=a[d++]}return new kn(f,u,h)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let l in s){let c=s[l],a=t(c,i);e.setAttribute(l,a)}let r=this.morphAttributes;for(let l in r){let c=[],a=r[l];for(let u=0,h=a.length;u<h;u++){let f=a[u],d=t(f,i);c.push(d)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,c=o.length;l<c;l++){let a=o[l];e.addGroup(a.start,a.count,a.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let a in c)c[a]!==void 0&&(t[a]=c[a]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let a=i[c];t.data.attributes[c]=a.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let a=this.morphAttributes[c],u=[];for(let h=0,f=a.length;h<f;h++){let d=a[h];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let a in s){let u=s[a];this.setAttribute(a,u.clone(e))}let r=t.morphAttributes;for(let a in r){let u=[],h=r[a];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[a]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let a=0,u=o.length;a<u;a++){let h=o[a];this.addGroup(h.start,h.count,h.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ea=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Gu,this.updateRanges=[],this.version=0,this.uuid=cr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=zd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=zd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function zd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=cr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Pn=new z,Jr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Jc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Pn.fromBufferAttribute(this,e),Pn.applyMatrix4(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pn.fromBufferAttribute(this,e),Pn.applyNormalMatrix(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pn.fromBufferAttribute(this,e),Pn.transformDirection(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Yo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new kn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Yo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zp(t,this.data.array)}},ou=new z,rx=new z,ox=new Zt,mi=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ou.subVectors(i,e).cross(rx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(ou),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ox.getNormalMatrix(t),s=this.coplanarPoint(ou).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ax=0,Yi=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=jr,this.side=Rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bu,this.blendDst=Tu,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Il,this.stencilZFail=Il,this.stencilZPass=Il,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let l in r){let c=r[l];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new mi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Bt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ms=class extends Yi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Nr,Bo=new z,Ur=new z,Or=new z,Fr=new Bt,ko=new Bt,Gp=new Me,dl=new z,zo=new z,pl=new z,Hd=new Bt,au=new Bt,Gd=new Bt,js=class extends vn{constructor(t=new Ms){if(super(),this.isSprite=!0,this.type="Sprite",Nr===void 0){Nr=new Mn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ea(e,5);Nr.setIndex([0,1,2,0,2,3]),Nr.setAttribute("position",new Jr(i,3,0,!1)),Nr.setAttribute("uv",new Jr(i,2,3,!1))}this.geometry=Nr,this.material=t,this.center=new Bt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Wt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ur.setFromMatrixScale(this.matrixWorld),Gp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Or.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ur.multiplyScalar(-Or.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;ml(dl.set(-.5,-.5,0),Or,o,Ur,s,r),ml(zo.set(.5,-.5,0),Or,o,Ur,s,r),ml(pl.set(.5,.5,0),Or,o,Ur,s,r),Hd.set(0,0),au.set(1,0),Gd.set(1,1);let l=t.ray.intersectTriangle(dl,zo,pl,!1,Bo);if(l===null&&(ml(zo.set(-.5,.5,0),Or,o,Ur,s,r),au.set(0,1),l=t.ray.intersectTriangle(dl,pl,zo,!1,Bo),l===null))return;let c=t.ray.origin.distanceTo(Bo);c<t.near||c>t.far||e.push({distance:c,point:Bo.clone(),uv:Wi.getInterpolation(Bo,dl,zo,pl,Hd,au,Gd,new Bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function ml(n,t,e,i,s,r){Fr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ko.x=r*Fr.x-s*Fr.y,ko.y=s*Fr.x+r*Fr.y):ko.copy(Fr),n.copy(t),n.x+=ko.x,n.y+=ko.y,n.applyMatrix4(Gp)}var Vi=new z,lu=new z,gl=new z,xl=new z,Wl=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){lu.copy(t).add(e).multiplyScalar(.5),gl.copy(e).sub(t).normalize(),xl.copy(this.origin).sub(lu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(gl),l=xl.dot(this.direction),c=-xl.dot(gl),a=xl.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*c-l,f=o*l-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let _=1/u;h*=_,f*=_,d=h*(h+o*f+2*l)+f*(o*h+f+2*c)+a}else f=r,h=Math.max(0,-(o*f+l)),d=-h*h+f*(f+2*c)+a;else f=-r,h=Math.max(0,-(o*f+l)),d=-h*h+f*(f+2*c)+a;else f<=-g?(h=Math.max(0,-(-o*r+l)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+a):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+a):(h=Math.max(0,-(o*r+l)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+a);else f=o>0?-r:r,h=Math.max(0,-(o*f+l)),d=-h*h+f*(f+2*c)+a;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(lu).addScaledVector(gl,f),d}intersectSphere(t,e){if(t.radius<0)return null;Vi.subVectors(t.center,this.origin);let i=Vi.dot(this.direction),s=Vi.dot(Vi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=i-o,c=i+o;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,l,c,a=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return a>=0?(i=(t.min.x-f.x)*a,s=(t.max.x-f.x)*a):(i=(t.max.x-f.x)*a,s=(t.min.x-f.x)*a),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(l=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(l=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),i>c||l>s)||((l>i||i!==i)&&(i=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,l=this.direction,c=l.x,a=l.y,u=l.z,h=t.x-o.x,f=t.y-o.y,d=t.z-o.z,g=e.x-o.x,_=e.y-o.y,p=e.z-o.z,m=i.x-o.x,y=i.y-o.y,R=i.z-o.z,S=Math.abs(c),A=Math.abs(a),T=Math.abs(u),x,b,O,P,D,N,Y,C,Z,Q,E,F;if(S>=A&&S>=T?(O=c,N=h,Z=g,F=m,c>=0?(x=a,b=u,P=f,D=d,Y=_,C=p,Q=y,E=R):(x=u,b=a,P=d,D=f,Y=p,C=_,Q=R,E=y)):A>=T?(O=a,N=f,Z=_,F=y,a>=0?(x=u,b=c,P=d,D=h,Y=p,C=g,Q=R,E=m):(x=c,b=u,P=h,D=d,Y=g,C=p,Q=m,E=R)):(O=u,N=d,Z=p,F=R,u>=0?(x=c,b=a,P=h,D=f,Y=g,C=_,Q=m,E=y):(x=a,b=c,P=f,D=h,Y=_,C=g,Q=y,E=m)),O===0)return null;let I=x/O,B=b/O,G=1/O,st=P-I*N,vt=D-B*N,$=Y-I*Z,ot=C-B*Z,ht=Q-I*F,Dt=E-B*F,Mt=ht*ot-Dt*$,jt=st*Dt-vt*ht,$e=$*vt-ot*st;if(s){if(Mt<0||jt<0||$e<0)return null}else if((Mt<0||jt<0||$e<0)&&(Mt>0||jt>0||$e>0))return null;let Gt=Mt+jt+$e;if(Gt===0)return null;let Te=G*(Mt*N+jt*Z+$e*F);return(Gt>0?Te<0:Te>0)?null:this.at(Te/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},An=class extends Yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Vd=new Me,$s=new Wl,_l=new vs,Wd=new z,yl=new z,vl=new z,Ml=new z,cu=new z,Sl=new z,Xd=new z,bl=new z,Et=class extends vn{constructor(t=new Mn,e=new An){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){Sl.set(0,0,0);for(let c=0,a=r.length;c<a;c++){let u=l[c],h=r[c];u!==0&&(cu.fromBufferAttribute(h,t),o?Sl.addScaledVector(cu,u):Sl.addScaledVector(cu.sub(e),u))}e.add(Sl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_l.copy(i.boundingSphere),_l.applyMatrix4(r),$s.copy(t.ray).recast(t.near),!(_l.containsPoint($s.origin)===!1&&($s.intersectSphere(_l,Wd)===null||$s.origin.distanceToSquared(Wd)>(t.far-t.near)**2))&&(Vd.copy(r).invert(),$s.copy(t.ray).applyMatrix4(Vd),!(i.boundingBox!==null&&$s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,$s)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,l=r.index,c=r.attributes.position,a=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],m=o[p.materialIndex],y=Math.max(p.start,d.start),R=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let S=y,A=R;S<A;S+=3){let T=l.getX(S),x=l.getX(S+1),b=l.getX(S+2);s=Tl(this,m,t,i,a,u,h,T,x,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){let y=l.getX(p),R=l.getX(p+1),S=l.getX(p+2);s=Tl(this,o,t,i,a,u,h,y,R,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],m=o[p.materialIndex],y=Math.max(p.start,d.start),R=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let S=y,A=R;S<A;S+=3){let T=S,x=S+1,b=S+2;s=Tl(this,m,t,i,a,u,h,T,x,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){let y=p,R=p+1,S=p+2;s=Tl(this,o,t,i,a,u,h,y,R,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function lx(n,t,e,i,s,r,o,l){let c;if(t.side===Nn?c=i.intersectTriangle(o,r,s,!0,l):c=i.intersectTriangle(s,r,o,t.side===Rs,l),c===null)return null;bl.copy(l),bl.applyMatrix4(n.matrixWorld);let a=e.ray.origin.distanceTo(bl);return a<e.near||a>e.far?null:{distance:a,point:bl.clone(),object:n}}function Tl(n,t,e,i,s,r,o,l,c,a){n.getVertexPosition(l,yl),n.getVertexPosition(c,vl),n.getVertexPosition(a,Ml);let u=lx(n,t,e,i,yl,vl,Ml,Xd);if(u){let h=new z;Wi.getBarycoord(Xd,yl,vl,Ml,h),s&&(u.uv=Wi.getInterpolatedAttribute(s,l,c,a,h,new Bt)),r&&(u.uv1=Wi.getInterpolatedAttribute(r,l,c,a,h,new Bt)),o&&(u.normal=Wi.getInterpolatedAttribute(o,l,c,a,h,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:l,b:c,c:a,normal:new z,materialIndex:0};Wi.getNormal(yl,vl,Ml,f.normal),u.face=f,u.barycoord=h}return u}var na=class extends Dn{constructor(t=null,e=1,i=1,s,r,o,l,c,a=pn,u=pn,h,f){super(null,o,l,c,a,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $r=class extends kn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Br=new Me,qd=new Me,El=[],Yd=new Ci,cx=new Me,Ho=new Et,Go=new vs,ia=class extends Et{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $r(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,cx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Br),Yd.copy(t.boundingBox).applyMatrix4(Br),this.boundingBox.union(Yd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Br),Go.copy(t.boundingSphere).applyMatrix4(Br),this.boundingSphere.union(Go)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let l=0;l<i.length;l++)i[l]=s[o+l]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ho.geometry=this.geometry,Ho.material=this.material,Ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Go.copy(this.boundingSphere),Go.applyMatrix4(i),t.ray.intersectsSphere(Go)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Br),qd.multiplyMatrices(i,Br),Ho.matrixWorld=qd,Ho.raycast(t,El);for(let o=0,l=El.length;o<l;o++){let c=El[o];c.instanceId=r,c.object=this,e.push(c)}El.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new $r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new na(new Float32Array(s*this.count),s,this.count,pc,si));let r=this.morphTexture.source.data.data,o=0;for(let a=0;a<i.length;a++)o+=i[a];let l=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=l,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ks=new vs,hx=new Bt(.5,.5),wl=new z,Ss=class{constructor(t=new mi,e=new mi,i=new mi,s=new mi,r=new mi,o=new mi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ii,i=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],c=r[2],a=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],_=r[9],p=r[10],m=r[11],y=r[12],R=r[13],S=r[14],A=r[15];if(s[0].setComponents(a-o,d-u,m-g,A-y).normalize(),s[1].setComponents(a+o,d+u,m+g,A+y).normalize(),s[2].setComponents(a+l,d+h,m+_,A+R).normalize(),s[3].setComponents(a-l,d-h,m-_,A-R).normalize(),i)s[4].setComponents(c,f,p,S).normalize(),s[5].setComponents(a-c,d-f,m-p,A-S).normalize();else if(s[4].setComponents(a-c,d-f,m-p,A-S).normalize(),e===ii)s[5].setComponents(a+c,d+f,m+p,A+S).normalize();else if(e===Xr)s[5].setComponents(c,f,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(t){Ks.center.set(0,0,0);let e=hx.distanceTo(t.center);return Ks.radius=.7071067811865476+e,Ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(wl.x=s.normal.x>0?t.max.x:t.min.x,wl.y=s.normal.y>0?t.max.y:t.min.y,wl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zd=new Me,Xl=class n{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Zd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ss),i[s].setFromProjectionMatrix(Zd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ss),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var sa=class extends Dn{constructor(t=[],e=ar,i,s,r,o,l,c,a,u){super(t,e,i,s,r,o,l,c,a,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},tr=class extends Dn{constructor(t,e,i,s,r,o,l,c,a){super(t,e,i,s,r,o,l,c,a),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zi=class extends Dn{constructor(t,e,i=xi,s,r,o,l=pn,c=pn,a,u=qi,h=1){if(u!==qi&&u!==Qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,l,c,u,i,a),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Yr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ra=class extends Zi{constructor(t,e=xi,i=ar,s,r,o=pn,l=pn,c,a=qi){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,i,s,r,o,l,c,a),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},oa=class extends Dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},oe=class n extends Mn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],a=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Se(a,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(h,2));function g(_,p,m,y,R,S,A,T,x,b,O){let P=S/x,D=A/b,N=S/2,Y=A/2,C=T/2,Z=x+1,Q=b+1,E=0,F=0,I=new z;for(let B=0;B<Q;B++){let G=B*D-Y;for(let st=0;st<Z;st++){let vt=st*P-N;I[_]=vt*y,I[p]=G*R,I[m]=C,a.push(I.x,I.y,I.z),I[_]=0,I[p]=0,I[m]=T>0?1:-1,u.push(I.x,I.y,I.z),h.push(st/x),h.push(1-B/b),E+=1}}for(let B=0;B<b;B++)for(let G=0;G<x;G++){let st=f+G+Z*B,vt=f+G+Z*(B+1),$=f+(G+1)+Z*(B+1),ot=f+(G+1)+Z*B;c.push(st,vt,ot),c.push(vt,$,ot),F+=6}l.addGroup(d,F,O),d+=F,f+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},er=class n extends Mn{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],l=[],c=[],a=[],u=e/2,h=Math.PI/2*t,f=e,d=2*h+f,g=i*2+r,_=s+1,p=new z,m=new z;for(let y=0;y<=g;y++){let R=0,S=0,A=0,T=0;if(y<=i){let O=y/i,P=O*Math.PI/2;S=-u-t*Math.cos(P),A=t*Math.sin(P),T=-t*Math.cos(P),R=O*h}else if(y<=i+r){let O=(y-i)/r;S=-u+O*e,A=t,T=0,R=h+O*f}else{let O=(y-i-r)/i,P=O*Math.PI/2;S=u+t*Math.sin(P),A=t*Math.cos(P),T=t*Math.sin(P),R=h+f+O*h}let x=Math.max(0,Math.min(1,R/d)),b=0;y===0?b=.5/s:y===g&&(b=-.5/s);for(let O=0;O<=s;O++){let P=O/s,D=P*Math.PI*2,N=Math.sin(D),Y=Math.cos(D);m.x=-A*Y,m.y=S,m.z=A*N,l.push(m.x,m.y,m.z),p.set(-A*Y,T,A*N),p.normalize(),c.push(p.x,p.y,p.z),a.push(P+b,x)}if(y>0){let O=(y-1)*_;for(let P=0;P<s;P++){let D=O+P,N=O+P+1,Y=y*_+P,C=y*_+P+1;o.push(D,N,Y),o.push(N,C,Y)}}}this.setIndex(o),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(c,3)),this.setAttribute("uv",new Se(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ji=class n extends Mn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],l=[],c=[],a=new z,u=new Bt;o.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let d=i+h/e*s;a.x=t*Math.cos(d),a.y=t*Math.sin(d),o.push(a.x,a.y,a.z),l.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Se(o,3)),this.setAttribute("normal",new Se(l,3)),this.setAttribute("uv",new Se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},He=class n extends Mn{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:c};let a=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,_=[],p=i/2,m=0;y(),o===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(u),this.setAttribute("position",new Se(h,3)),this.setAttribute("normal",new Se(f,3)),this.setAttribute("uv",new Se(d,2));function y(){let S=new z,A=new z,T=0,x=(e-t)/i;for(let b=0;b<=r;b++){let O=[],P=b/r,D=P*(e-t)+t;for(let N=0;N<=s;N++){let Y=N/s,C=Y*c+l,Z=Math.sin(C),Q=Math.cos(C);A.x=D*Z,A.y=-P*i+p,A.z=D*Q,h.push(A.x,A.y,A.z),S.set(Z,x,Q).normalize(),f.push(S.x,S.y,S.z),d.push(Y,1-P),O.push(g++)}_.push(O)}for(let b=0;b<s;b++)for(let O=0;O<r;O++){let P=_[O][b],D=_[O+1][b],N=_[O+1][b+1],Y=_[O][b+1];(t>0||O!==0)&&(u.push(P,D,Y),T+=3),(e>0||O!==r-1)&&(u.push(D,N,Y),T+=3)}a.addGroup(m,T,0),m+=T}function R(S){let A=g,T=new Bt,x=new z,b=0,O=S===!0?t:e,P=S===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,p*P,0),f.push(0,P,0),d.push(.5,.5),g++;let D=g;for(let N=0;N<=s;N++){let C=N/s*c+l,Z=Math.cos(C),Q=Math.sin(C);x.x=O*Q,x.y=p*P,x.z=O*Z,h.push(x.x,x.y,x.z),f.push(0,P,0),T.x=Z*.5+.5,T.y=Q*.5*P+.5,d.push(T.x,T.y),g++}for(let N=0;N<s;N++){let Y=A+N,C=D+N;S===!0?u.push(C,C+1,Y):u.push(C+1,C,Y),b+=3}a.addGroup(m,b,S===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$i=class n extends He{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,t,e,i,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var aa=class n extends Mn{constructor(t=[new Bt(0,-.5),new Bt(.5,0),new Bt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ae(s,0,Math.PI*2);let r=[],o=[],l=[],c=[],a=[],u=1/e,h=new z,f=new Bt,d=new z,g=new z,_=new z,p=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-p,d.z=m*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(g)}for(let y=0;y<=e;y++){let R=i+y*u*s,S=Math.sin(R),A=Math.cos(R);for(let T=0;T<=t.length-1;T++){h.x=t[T].x*S,h.y=t[T].y,h.z=t[T].x*A,o.push(h.x,h.y,h.z),f.x=y/e,f.y=T/(t.length-1),l.push(f.x,f.y);let x=c[3*T+0]*S,b=c[3*T+1],O=c[3*T+0]*A;a.push(x,b,O)}}for(let y=0;y<e;y++)for(let R=0;R<t.length-1;R++){let S=R+y*t.length,A=S,T=S+t.length,x=S+t.length+1,b=S+1;r.push(A,T,b),r.push(x,b,T)}this.setIndex(r),this.setAttribute("position",new Se(o,3)),this.setAttribute("uv",new Se(l,2)),this.setAttribute("normal",new Se(a,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var _e=class n extends Mn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(i),c=Math.floor(s),a=l+1,u=c+1,h=t/l,f=e/c,d=[],g=[],_=[],p=[];for(let m=0;m<u;m++){let y=m*f-o;for(let R=0;R<a;R++){let S=R*h-r;g.push(S,-y,0),_.push(0,0,1),p.push(R/l),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<l;y++){let R=y+a*m,S=y+a*(m+1),A=y+1+a*(m+1),T=y+1+a*m;d.push(R,S,T),d.push(S,A,T)}this.setIndex(d),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(_,3)),this.setAttribute("uv",new Se(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ne=class n extends Mn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+l,Math.PI),a=0,u=[],h=new z,f=new z,d=[],g=[],_=[],p=[];for(let m=0;m<=i;m++){let y=[],R=m/i,S=o+R*l,A=t*Math.cos(S),T=Math.sqrt(t*t-A*A),x=0;m===0&&o===0?x=.5/e:m===i&&c===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let O=b/e,P=s+O*r;h.x=-T*Math.cos(P),h.y=A,h.z=T*Math.sin(P),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),p.push(O+x,1-R),y.push(a++)}u.push(y)}for(let m=0;m<i;m++)for(let y=0;y<e;y++){let R=u[m][y+1],S=u[m][y],A=u[m+1][y],T=u[m+1][y+1];(m!==0||o>0)&&d.push(R,S,T),(m!==i-1||c<Math.PI)&&d.push(S,A,T)}this.setIndex(d),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(_,3)),this.setAttribute("uv",new Se(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var bs=class n extends Mn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},i=Math.floor(i),s=Math.floor(s);let c=[],a=[],u=[],h=[],f=new z,d=new z,g=new z;for(let _=0;_<=i;_++){let p=o+_/i*l;for(let m=0;m<=s;m++){let y=m/s*r;d.x=(t+e*Math.cos(p))*Math.cos(y),d.y=(t+e*Math.cos(p))*Math.sin(y),d.z=e*Math.sin(p),a.push(d.x,d.y,d.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),g.subVectors(d,f).normalize(),u.push(g.x,g.y,g.z),h.push(m/s),h.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){let m=(s+1)*_+p-1,y=(s+1)*(_-1)+p-1,R=(s+1)*(_-1)+p,S=(s+1)*_+p;c.push(m,y,S),c.push(y,R,S)}this.setIndex(c),this.setAttribute("position",new Se(a,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function hr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Jd(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Jd(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Rn(n){let t={};for(let e=0;e<n.length;e++){let i=hr(n[e]);for(let s in i)t[s]=i[s]}return t}function Jd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ux(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Wu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var Vp={clone:hr,merge:Rn},fx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pi=class extends Yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fx,this.fragmentShader=dx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hr(t.uniforms),this.uniformsGroups=ux(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new $t().setHex(s.value);break;case"v2":this.uniforms[i].value=new Bt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ze().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Me().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ql=class extends Pi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ts=class extends Yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zc,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},nr=class extends Ts{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Bt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new $t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Qs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Qs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Yl=class extends Yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zl=class extends Yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function kr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Al(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Es=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(i=2,r=l);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let l=i+o>>>1;t<e[l]?o=l:i=l+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jl=class extends Es{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fu,endingEnd:fu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],c=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case du:r=t,l=2*e-i;break;case pu:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=i}if(c===void 0)switch(this.getSettings_().endingEnd){case du:o=t,c=2*i-e;break;case pu:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let a=(i-e)*.5,u=this.valueSize;this._weightPrev=a/(e-l),this._weightNext=a/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,a=c-l,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),_=g*g,p=_*g,m=-f*p+2*f*_-f*g,y=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*g+1,R=(-1-d)*p+(1.5+d)*_+.5*g,S=d*p-d*_;for(let A=0;A!==l;++A)r[A]=m*o[u+A]+y*o[a+A]+R*o[c+A]+S*o[h+A];return r}},$l=class extends Es{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,a=c-l,u=(i-e)/(s-e),h=1-u;for(let f=0;f!==l;++f)r[f]=o[a+f]*h+o[c+f]*u;return r}},Kl=class extends Es{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ql=class extends Es{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,a=c-l,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(i-e)/(s-e),_=1-g;for(let p=0;p!==l;++p)r[p]=o[a+p]*_+o[c+p]*g;return r}let f=l*2,d=t-1;for(let g=0;g!==l;++g){let _=o[a+g],p=o[c+g],m=d*f+g*2,y=h[m],R=h[m+1],S=t*f+g*2,A=u[S],T=u[S+1],x=mx(i,e,y,A,s);r[g]=Wp(x,_,R,T,p)}return r}};function Wp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function px(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function mx(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let l=Wp(r,t,e,i,s)-n;if(Math.abs(l)<1e-10)break;let c=px(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var Yn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=kr(e,this.TimeBufferType),this.values=kr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:kr(t.times,Array),values:kr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Al(t.settings)&&(i.settings={inTangents:kr(t.settings.inTangents,Array),outTangents:kr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ql(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Vo:e=this.InterpolantFactoryMethodDiscrete;break;case zl:e=this.InterpolantFactoryMethodLinear;break;case Pl:e=this.InterpolantFactoryMethodSmooth;break;case uu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Vt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vo;case this.InterpolantFactoryMethodLinear:return zl;case this.InterpolantFactoryMethodSmooth:return Pl;case this.InterpolantFactoryMethodBezier:return uu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Al(this.settings)&&($d(this.settings.inTangents,t),$d(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Al(this.settings)&&(Kd(this.settings.inTangents,t),Kd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let c=i[l];if(typeof c=="number"&&isNaN(c)){Wt("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(o!==null&&o>c){Wt("KeyframeTrack: Out of order keys.",this,l,c,o),t=!1;break}o=c}if(s!==void 0&&Wg(s))for(let l=0,c=s.length;l!==c;++l){let a=s[l];if(isNaN(a)){Wt("KeyframeTrack: Value is not a valid number.",this,l,a),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Pl,r=t.length-1,o=1;for(let l=1;l<r;++l){let c=!1,a=t[l],u=t[l+1];if(a!==u&&(l!==1||a!==t[0]))if(s)c=!0;else{let h=l*i,f=h-i,d=h+i;for(let g=0;g!==i;++g){let _=e[h+g];if(_!==e[f+g]||_!==e[d+g]){c=!0;break}}}if(c){if(l!==o){t[o]=t[l];let h=l*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let l=r*i,c=o*i,a=0;a!==i;++a)e[c+a]=e[l+a];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Al(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function $d(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Kd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=zl;var ws=class extends Yn{constructor(t,e,i){super(t,e,i)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=Vo;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}};jl.prototype.ValueTypeName="color";var tc=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}};tc.prototype.ValueTypeName="number";var ec=class extends Es{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=(i-e)/(s-e),a=t*l;for(let u=a+l;a!==u;a+=4)zn.slerpFlat(r,0,o,a-l,o,a,c);return r}},la=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ec(this.times,this.values,this.getValueSize(),t)}};la.prototype.ValueTypeName="quaternion";la.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends Yn{constructor(t,e,i){super(t,e,i)}};As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=Vo;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}};nc.prototype.ValueTypeName="vector";var ic=class{constructor(t,e,i){let s=this,r=!1,o=0,l=0,c,a=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,l),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return a.push(u,h),this},this.removeHandler=function(u){let h=a.indexOf(u);return h!==-1&&a.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=a.length;h<f;h+=2){let d=a[h],g=a[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xp=new ic,sc=class{constructor(t){this.manager=t!==void 0?t:Xp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};sc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ir=class extends vn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ca=class extends ir{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},hu=new Me,Qd=new z,jd=new z,ha=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ss,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Qd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qd),jd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){hu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(hu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,c=s?s.x/r.x:0,a=s?s.y/r.y:0;t.coordinateSystem===Xr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+a,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+a,0,0,.5,.5,0,0,0,1),e.multiply(hu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Rl=new z,Cl=new zn,wi=new z,ua=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Rl,Cl,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rl,Cl,wi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Rl,Cl,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rl,Cl,wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ys=new z,tp=new Bt,ep=new Bt,yn=class extends ua{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Gh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zo*2*Math.atan(Math.tan(Gh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ys.x,ys.y).multiplyScalar(-t/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ys.x,ys.y).multiplyScalar(-t/ys.z)}getViewSize(t,e){return this.getViewBounds(t,tp,ep),e.subVectors(ep,tp)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Gh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,a=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/a,s*=o.width/c,i*=o.height/a}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},mu=class extends ha{constructor(){super(new yn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=Zo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},fa=class extends ir{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new mu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},gu=class extends ha{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}},Zn=class extends ir{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new gu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},rc=class extends ua{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,l=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let a=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=a*this.view.offsetX,o=r+a*this.view.width,l-=u*this.view.offsetY,c=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var da=class extends ir{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var zr=-90,Hr=1,Kr=class extends vn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(zr,Hr,t,e);s.layers=this.layers,this.add(s);let r=new yn(zr,Hr,t,e);r.layers=this.layers,this.add(r);let o=new yn(zr,Hr,t,e);o.layers=this.layers,this.add(o);let l=new yn(zr,Hr,t,e);l.layers=this.layers,this.add(l);let c=new yn(zr,Hr,t,e);c.layers=this.layers,this.add(c);let a=new yn(zr,Hr,t,e);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,l,c]=e;for(let a of e)this.remove(a);if(t===ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Xr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let a of e)this.add(a),a.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,c,a,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},oc=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Xu="\\[\\]\\.:\\/",gx=new RegExp("["+Xu+"]","g"),qu="[^"+Xu+"]",xx="[^"+Xu.replace("\\.","")+"]",_x=/((?:WC+[\/:])*)/.source.replace("WC",qu),yx=/(WCOD+)?/.source.replace("WCOD",xx),vx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qu),Mx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qu),Sx=new RegExp("^"+_x+yx+vx+Mx+"$"),bx=["material","materials","bones","map"],xu=class{constructor(t,e,i){let s=i||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Oe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gx,"")}static parseTrackName(t){let e=Sx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);bx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let c=i(l.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let a=e.objectIndex;switch(i){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===a){a=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(a!==void 0){if(t[a]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[a]}}let o=t[s];if(o===void 0){let a=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+a+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=xu;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var DS=new Float32Array(1);var Qu=class Qu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Qu.prototype.isMatrix2=!0;var _u=Qu;function Yu(n,t,e,i){let s=Tx(i);switch(e){case Fu:return n*t;case pc:return n*t/s.components*s.byteLength;case mc:return n*t/s.components*s.byteLength;case Cs:return n*t*2/s.components*s.byteLength;case gc:return n*t*2/s.components*s.byteLength;case Bu:return n*t*3/s.components*s.byteLength;case yi:return n*t*4/s.components*s.byteLength;case xc:return n*t*4/s.components*s.byteLength;case ga:case xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case _a:case ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yc:case Mc:return Math.max(n,16)*Math.max(t,8)/4;case _c:case vc:return Math.max(n,8)*Math.max(t,8)/2;case Sc:case bc:case Ec:case wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Tc:case va:case Ac:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case kc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case zc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Hc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Gc:case Vc:case Wc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Xc:case qc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ma:case Yc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tx(n){switch(n){case Hn:case Du:return{byteLength:1,components:1};case eo:case Nu:case _i:return{byteLength:2,components:1};case fc:case dc:return{byteLength:2,components:4};case xi:case uc:case si:return{byteLength:4,components:1};case Uu:case Ou:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function d0(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Lx(n){let t=new WeakMap;function e(l,c){let a=l.array,u=l.usage,h=a.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,a,u),l.onUploadCallback();let d;if(a instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&a instanceof Float16Array)d=n.HALF_FLOAT;else if(a instanceof Uint16Array)l.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(a instanceof Int16Array)d=n.SHORT;else if(a instanceof Uint32Array)d=n.UNSIGNED_INT;else if(a instanceof Int32Array)d=n.INT;else if(a instanceof Int8Array)d=n.BYTE;else if(a instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(a instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);return{buffer:f,type:d,bytesPerElement:a.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,a){let u=c.array,h=c.updateRanges;if(n.bindBuffer(a,l),h.length===0)n.bufferSubData(a,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],_=h[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let _=h[d];n.bufferSubData(a,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let a=t.get(l);if(a===void 0)t.set(l,e(l,c));else if(a.version<l.version){if(a.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(a.buffer,l,c),a.version=l.version}}return{get:s,remove:r,update:o}}var Dx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nx=`#ifdef USE_ALPHAHASH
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
#endif`,Ux=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ox=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kx=`#ifdef USE_AOMAP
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
#endif`,zx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hx=`#ifdef USE_BATCHING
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
#endif`,Gx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qx=`#ifdef USE_IRIDESCENCE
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
#endif`,Yx=`#ifdef USE_BUMPMAP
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
#endif`,Zx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$x=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,t_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,e_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,n_=`#define PI 3.141592653589793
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
} // validated`,i_=`vec3 transformedNormal = objectNormal;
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
#endif`,s_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,l_="gl_FragColor = linearToOutputTexel( gl_FragColor );",c_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h_=`#ifdef USE_ENVMAP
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
#endif`,u_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,f_=`#ifdef USE_ENVMAP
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
#endif`,d_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p_=`#ifdef USE_ENVMAP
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
#endif`,m_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,__=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y_=`#ifdef USE_GRADIENTMAP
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
}`,v_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,T_=`#ifdef USE_ENVMAP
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
#endif`,E_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,A_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,C_=`PhysicalMaterial material;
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
#endif`,P_=`uniform sampler2D dfgLUT;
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
}`,I_=`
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
#endif`,L_=`#if defined( RE_IndirectDiffuse )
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
#endif`,D_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,U_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,O_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,k_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,G_=`#if defined( USE_POINTS_UV )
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
#endif`,V_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,q_=`#if defined( USE_MORPHCOLORS )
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
#endif`,Y_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z_=`#ifdef USE_MORPHTARGETS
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
#endif`,J_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,K_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Q_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ty=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ey=`#ifdef USE_NORMALMAP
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
#endif`,ny=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,iy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ry=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,oy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ay=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ly=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,py=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,my=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xy=`float getShadowMask() {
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
}`,_y=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yy=`#ifdef USE_SKINNING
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
#endif`,vy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,My=`#ifdef USE_SKINNING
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
#endif`,Sy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,by=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ty=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ey=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wy=`#ifdef USE_TRANSMISSION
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
#endif`,Ay=`#ifdef USE_TRANSMISSION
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
#endif`,Ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ly=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dy=`uniform sampler2D t2D;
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
}`,Ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uy=`uniform float backgroundBlurriness;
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
}`,Oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,By=`#include <common>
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
}`,ky=`#if DEPTH_PACKING == 3200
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
}`,zy=`#define DISTANCE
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
}`,Hy=`#define DISTANCE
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
}`,Gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wy=`uniform float scale;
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
}`,Xy=`uniform vec3 diffuse;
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
}`,qy=`#include <common>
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
}`,Yy=`uniform vec3 diffuse;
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
}`,Zy=`#define LAMBERT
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
}`,Jy=`#define LAMBERT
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
}`,$y=`#define MATCAP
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
}`,Ky=`#define MATCAP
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
}`,Qy=`#define NORMAL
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
}`,jy=`#define NORMAL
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
}`,tv=`#define PHONG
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
}`,ev=`#define PHONG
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
}`,nv=`#define STANDARD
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
}`,iv=`#define STANDARD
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
}`,sv=`#define TOON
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
}`,rv=`#define TOON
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
}`,ov=`uniform float size;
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
}`,av=`uniform vec3 diffuse;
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
}`,lv=`#include <common>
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
}`,cv=`uniform vec3 color;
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
}`,hv=`uniform float rotation;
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
}`,uv=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:Dx,alphahash_pars_fragment:Nx,alphamap_fragment:Ux,alphamap_pars_fragment:Ox,alphatest_fragment:Fx,alphatest_pars_fragment:Bx,aomap_fragment:kx,aomap_pars_fragment:zx,batching_pars_vertex:Hx,batching_vertex:Gx,begin_vertex:Vx,beginnormal_vertex:Wx,bsdfs:Xx,iridescence_fragment:qx,bumpmap_pars_fragment:Yx,clipping_planes_fragment:Zx,clipping_planes_pars_fragment:Jx,clipping_planes_pars_vertex:$x,clipping_planes_vertex:Kx,color_fragment:Qx,color_pars_fragment:jx,color_pars_vertex:t_,color_vertex:e_,common:n_,defaultnormal_vertex:i_,displacementmap_pars_vertex:s_,displacementmap_vertex:r_,emissivemap_fragment:o_,emissivemap_pars_fragment:a_,colorspace_fragment:l_,colorspace_pars_fragment:c_,envmap_fragment:h_,envmap_common_pars_fragment:u_,envmap_pars_fragment:f_,envmap_pars_vertex:d_,envmap_physical_pars_fragment:T_,envmap_vertex:p_,fog_vertex:m_,fog_pars_vertex:g_,fog_fragment:x_,fog_pars_fragment:__,gradientmap_pars_fragment:y_,lightmap_pars_fragment:v_,lights_lambert_fragment:M_,lights_lambert_pars_fragment:S_,lights_pars_begin:b_,lights_toon_fragment:E_,lights_toon_pars_fragment:w_,lights_phong_fragment:A_,lights_phong_pars_fragment:R_,lights_physical_fragment:C_,lights_physical_pars_fragment:P_,lights_fragment_begin:I_,lights_fragment_maps:L_,lights_fragment_end:D_,lightprobes_pars_fragment:N_,logdepthbuf_fragment:U_,logdepthbuf_pars_fragment:O_,logdepthbuf_pars_vertex:F_,logdepthbuf_vertex:B_,map_fragment:k_,map_pars_fragment:z_,map_particle_fragment:H_,map_particle_pars_fragment:G_,metalnessmap_fragment:V_,metalnessmap_pars_fragment:W_,morphinstance_vertex:X_,morphcolor_vertex:q_,morphnormal_vertex:Y_,morphtarget_pars_vertex:Z_,morphtarget_vertex:J_,normal_fragment_begin:$_,normal_fragment_maps:K_,normal_pars_fragment:Q_,normal_pars_vertex:j_,normal_vertex:ty,normalmap_pars_fragment:ey,clearcoat_normal_fragment_begin:ny,clearcoat_normal_fragment_maps:iy,clearcoat_pars_fragment:sy,iridescence_pars_fragment:ry,opaque_fragment:oy,packing:ay,premultiplied_alpha_fragment:ly,project_vertex:cy,dithering_fragment:hy,dithering_pars_fragment:uy,roughnessmap_fragment:fy,roughnessmap_pars_fragment:dy,shadowmap_pars_fragment:py,shadowmap_pars_vertex:my,shadowmap_vertex:gy,shadowmask_pars_fragment:xy,skinbase_vertex:_y,skinning_pars_vertex:yy,skinning_vertex:vy,skinnormal_vertex:My,specularmap_fragment:Sy,specularmap_pars_fragment:by,tonemapping_fragment:Ty,tonemapping_pars_fragment:Ey,transmission_fragment:wy,transmission_pars_fragment:Ay,uv_pars_fragment:Ry,uv_pars_vertex:Cy,uv_vertex:Py,worldpos_vertex:Iy,background_vert:Ly,background_frag:Dy,backgroundCube_vert:Ny,backgroundCube_frag:Uy,cube_vert:Oy,cube_frag:Fy,depth_vert:By,depth_frag:ky,distance_vert:zy,distance_frag:Hy,equirect_vert:Gy,equirect_frag:Vy,linedashed_vert:Wy,linedashed_frag:Xy,meshbasic_vert:qy,meshbasic_frag:Yy,meshlambert_vert:Zy,meshlambert_frag:Jy,meshmatcap_vert:$y,meshmatcap_frag:Ky,meshnormal_vert:Qy,meshnormal_frag:jy,meshphong_vert:tv,meshphong_frag:ev,meshphysical_vert:nv,meshphysical_frag:iv,meshtoon_vert:sv,meshtoon_frag:rv,points_vert:ov,points_frag:av,shadow_vert:lv,shadow_frag:cv,sprite_vert:hv,sprite_frag:uv},bt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Di={basic:{uniforms:Rn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:Rn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:Rn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:Rn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:Rn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new $t(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:Rn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:Rn([bt.points,bt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:Rn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:Rn([bt.common,bt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:Rn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:Rn([bt.sprite,bt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:Rn([bt.common,bt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:Rn([bt.lights,bt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Di.physical={uniforms:Rn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var $c={r:0,b:0,g:0},fv=new Me,p0=new Zt;p0.set(-1,0,0,0,1,0,0,0,1);function dv(n,t,e,i,s,r){let o=new $t(0),l=s===!0?0:1,c,a,u=null,h=0,f=null;function d(y){let R=y.isScene===!0?y.background:null;if(R&&R.isTexture){let S=y.backgroundBlurriness>0;R=t.get(R,S)}return R}function g(y){let R=!1,S=d(y);S===null?p(o,l):S&&S.isColor&&(p(S,1),R=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||R)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(y,R){let S=d(R);S&&S.isCubeTexture?(a===void 0&&(a=new Et(new oe(1,1,1),new Pi({name:"BackgroundCubeMaterial",uniforms:hr(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.onBeforeRender=function(A,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(a.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(a)),a.material.uniforms.envMap.value=S,a.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,a.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,a.material.uniforms.backgroundRotation.value.setFromMatrix4(fv.makeRotationFromEuler(R.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&a.material.uniforms.backgroundRotation.value.premultiply(p0),a.material.toneMapped=fe.getTransfer(S.colorSpace)!==be,(u!==S||h!==S.version||f!==n.toneMapping)&&(a.material.needsUpdate=!0,u=S,h=S.version,f=n.toneMapping),a.layers.enableAll(),y.unshift(a,a.geometry,a.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Et(new _e(2,2),new Pi({name:"BackgroundMaterial",uniforms:hr(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.toneMapped=fe.getTransfer(S.colorSpace)!==be,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||h!==S.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,h=S.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,R){y.getRGB($c,Wu(n)),e.buffers.color.setClear($c.r,$c.g,$c.b,R,r)}function m(){a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,R=1){o.set(y),l=R,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:g,addToRenderList:_,dispose:m}}function pv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function l(D,N,Y,C,Z){let Q=!1,E=h(D,C,Y,N);r!==E&&(r=E,a(r.object)),Q=d(D,C,Y,Z),Q&&g(D,C,Y,Z),Z!==null&&t.update(Z,n.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,S(D,N,Y,C),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function c(){return n.createVertexArray()}function a(D){return n.bindVertexArray(D)}function u(D){return n.deleteVertexArray(D)}function h(D,N,Y,C){let Z=C.wireframe===!0,Q=i[N.id];Q===void 0&&(Q={},i[N.id]=Q);let E=D.isInstancedMesh===!0?D.id:0,F=Q[E];F===void 0&&(F={},Q[E]=F);let I=F[Y.id];I===void 0&&(I={},F[Y.id]=I);let B=I[Z];return B===void 0&&(B=f(c()),I[Z]=B),B}function f(D){let N=[],Y=[],C=[];for(let Z=0;Z<e;Z++)N[Z]=0,Y[Z]=0,C[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:Y,attributeDivisors:C,object:D,attributes:{},index:null}}function d(D,N,Y,C){let Z=r.attributes,Q=N.attributes,E=0,F=Y.getAttributes();for(let I in F)if(F[I].location>=0){let G=Z[I],st=Q[I];if(st===void 0&&(I==="instanceMatrix"&&D.instanceMatrix&&(st=D.instanceMatrix),I==="instanceColor"&&D.instanceColor&&(st=D.instanceColor)),G===void 0||G.attribute!==st||st&&G.data!==st.data)return!0;E++}return r.attributesNum!==E||r.index!==C}function g(D,N,Y,C){let Z={},Q=N.attributes,E=0,F=Y.getAttributes();for(let I in F)if(F[I].location>=0){let G=Q[I];G===void 0&&(I==="instanceMatrix"&&D.instanceMatrix&&(G=D.instanceMatrix),I==="instanceColor"&&D.instanceColor&&(G=D.instanceColor));let st={};st.attribute=G,G&&G.data&&(st.data=G.data),Z[I]=st,E++}r.attributes=Z,r.attributesNum=E,r.index=C}function _(){let D=r.newAttributes;for(let N=0,Y=D.length;N<Y;N++)D[N]=0}function p(D){m(D,0)}function m(D,N){let Y=r.newAttributes,C=r.enabledAttributes,Z=r.attributeDivisors;Y[D]=1,C[D]===0&&(n.enableVertexAttribArray(D),C[D]=1),Z[D]!==N&&(n.vertexAttribDivisor(D,N),Z[D]=N)}function y(){let D=r.newAttributes,N=r.enabledAttributes;for(let Y=0,C=N.length;Y<C;Y++)N[Y]!==D[Y]&&(n.disableVertexAttribArray(Y),N[Y]=0)}function R(D,N,Y,C,Z,Q,E){E===!0?n.vertexAttribIPointer(D,N,Y,Z,Q):n.vertexAttribPointer(D,N,Y,C,Z,Q)}function S(D,N,Y,C){_();let Z=C.attributes,Q=Y.getAttributes(),E=N.defaultAttributeValues;for(let F in Q){let I=Q[F];if(I.location>=0){let B=Z[F];if(B===void 0&&(F==="instanceMatrix"&&D.instanceMatrix&&(B=D.instanceMatrix),F==="instanceColor"&&D.instanceColor&&(B=D.instanceColor)),B!==void 0){let G=B.normalized,st=B.itemSize,vt=t.get(B);if(vt===void 0)continue;let $=vt.buffer,ot=vt.type,ht=vt.bytesPerElement,Dt=ot===n.INT||ot===n.UNSIGNED_INT||B.gpuType===uc;if(B.isInterleavedBufferAttribute){let Mt=B.data,jt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,$e=B.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Gt=0;Gt<I.locationSize;Gt++)m(I.location+Gt,Mt.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Gt=0;Gt<I.locationSize;Gt++)p(I.location+Gt);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Gt=0;Gt<I.locationSize;Gt++)R(I.location+Gt,st/I.locationSize,ot,G,jt*ht,($e+st/I.locationSize*Gt)*ht,Dt)}else{if(B.isInstancedBufferAttribute){for(let Mt=0;Mt<I.locationSize;Mt++)m(I.location+Mt,B.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Mt=0;Mt<I.locationSize;Mt++)p(I.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Mt=0;Mt<I.locationSize;Mt++)R(I.location+Mt,st/I.locationSize,ot,G,st*ht,st/I.locationSize*Mt*ht,Dt)}}else if(E!==void 0){let G=E[F];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(I.location,G);break;case 3:n.vertexAttrib3fv(I.location,G);break;case 4:n.vertexAttrib4fv(I.location,G);break;default:n.vertexAttrib1fv(I.location,G)}}}}y()}function A(){O();for(let D in i){let N=i[D];for(let Y in N){let C=N[Y];for(let Z in C){let Q=C[Z];for(let E in Q)u(Q[E].object),delete Q[E];delete C[Z]}}delete i[D]}}function T(D){if(i[D.id]===void 0)return;let N=i[D.id];for(let Y in N){let C=N[Y];for(let Z in C){let Q=C[Z];for(let E in Q)u(Q[E].object),delete Q[E];delete C[Z]}}delete i[D.id]}function x(D){for(let N in i){let Y=i[N];for(let C in Y){let Z=Y[C];if(Z[D.id]===void 0)continue;let Q=Z[D.id];for(let E in Q)u(Q[E].object),delete Q[E];delete Z[D.id]}}}function b(D){for(let N in i){let Y=i[N],C=D.isInstancedMesh===!0?D.id:0,Z=Y[C];if(Z!==void 0){for(let Q in Z){let E=Z[Q];for(let F in E)u(E[F].object),delete E[F];delete Z[Q]}delete Y[C],Object.keys(Y).length===0&&delete i[N]}}}function O(){P(),o=!0,r!==s&&(r=s,a(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:O,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function mv(n,t,e){let i;function s(c){i=c}function r(c,a){n.drawArrays(i,c,a),e.update(a,i,1)}function o(c,a,u){u!==0&&(n.drawArraysInstanced(i,c,a,u),e.update(a,i,u))}function l(c,a,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,a,0,u);let f=0;for(let d=0;d<u;d++)f+=a[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function gv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==yi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let b=x===_i&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Hn&&x!==si&&!b&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp",u=c(a);u!==a&&(Vt("WebGLRenderer:",a,"not supported, using",u,"instead."),a=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:a,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:R,maxFragmentUniforms:S,maxSamples:A,samples:T}}function xv(n){let t=this,e=null,i=0,s=!1,r=!1,o=new mi,l=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):a();else{let y=r?0:i,R=y*4,S=m.clippingState||null;c.value=S,S=u(g,f,R,d);for(let A=0;A!==R;++A)S[A]=e[A];m.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function a(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,d,g){let _=h!==null?h.length:0,p=null;if(_!==0){if(p=c.value,g!==!0||p===null){let m=d+_*4,y=f.matrixWorldInverse;l.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let R=0,S=d;R!==_;++R,S+=4)o.copy(h[R]).applyMatrix4(y,l),o.normal.toArray(p,S),p[S+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var Ta=class extends qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new sa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oe(5,5,5),r=new Pi({name:"CubemapFromEquirect",uniforms:hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:rr});r.uniforms.tEquirect.value=e;let o=new Et(s,r),l=e.minFilter;return e.minFilter===Ki&&(e.minFilter=Ln),new Kr(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},qp=256,_v=3,yv=20,m0=256,g0=16,vv=3,Mv=new z,Sv=new $t,Qc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Kr(1,10,null),this._boxMesh=new Et(new oe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:l=Mv}=r,c=this._renderer;this._setSize(o);let a=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,g=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(Sv));let p=new Kr(i,s,u);return p.position.copy(l),p.update(c,t),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=g,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(a,e)),this._applyPMREM(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(qp,Bp(t))}_fromTexture(t,e){t.mapping===ar||t.mapping===to?this._setSize(t.image.length===0?qp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Yp(t,!1,!1),i=Math.log2(t)-_v;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Yp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ar||t.mapping===to?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bv(),this._integrationMaterial=Tv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/g0);for(let o=0;o<=i;o++){let l=n.lodToRoughness(o,i);if(o>i-vv)r.roughness.value=l,this._renderCube(t,o,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(m0*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ev());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Yp(n,t,e){return new Ta(n,{minFilter:Ki,generateMipmaps:t,type:_i,colorSpace:Wo,depthBuffer:e})}function Ea(n,t,e){return new Pi({name:n,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:Nn,blending:rr,depthTest:!1,depthWrite:!1})}function bv(){return Ea("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${m0}u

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
	`)}function Tv(){return Ea("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:g0}},`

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
	`)}function Ev(){return Ea("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yv}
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
	`)}function Zp(){return Ea("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jp(){return Ea("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function wv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===lc||d===cc)if(t.has(f)){let g=t.get(f).texture;return l(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let _=new Ta(g.height);return _.fromEquirectangularTexture(n,f),t.set(f,_),f.addEventListener("dispose",a),l(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===lc||d===cc,_=d===ar||d===to;if(g||_){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new Qc(n)),p=g?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let y=f.image;return g&&y&&y.height>0||_&&y&&c(y)?(i===null&&(i=new Qc(n)),p=g?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function l(f,d){return d===lc?f.mapping=ar:d===cc&&(f.mapping=to),f}function c(f){let d=0,g=6;for(let _=0;_<g;_++)f[_]!==void 0&&d++;return d===g}function a(f){let d=f.target;d.removeEventListener("dispose",a);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Av(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Qs("WebGLRenderer: "+i+" extension not supported."),s}}}function Rv(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function l(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",l),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function a(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function u(g){let _=g.attributes;for(let p in _)t.update(_[p],n.ARRAY_BUFFER)}function h(g){let _=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let y=_!==null?_.array.length:p.array.length/3-1,R=p.count>=65535?ta:jo,S=new R(Math.ceil(y/3)*6,1),A=S.array;if(_!==null){let x=_.array;m=_.version;for(let b=0,O=0;b<y;b+=3){let P=x[b+0],D=x[b+1],N=x[b+2];A[O++]=P,A[O++]=D,A[O++]=D,A[O++]=N,A[O++]=N,A[O++]=P}}else{m=p.version;for(let x=0,b=0;x<y;x+=3){let O=x+0,P=x+1,D=x+2;A[b++]=O,A[b++]=P,A[b++]=P,A[b++]=D,A[b++]=D,A[b++]=O}}S.version=m;let T=r.get(g);T&&t.remove(T),r.set(g,S)}function f(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&h(g)}else h(g);return r.get(g)}function d(){for(let g in s){let _=s[g].deref();_!==void 0&&c(_)}}return{get:a,update:u,getWireframeAttribute:f,dispose:d}}function Cv(n,t,e){let i;function s(h){i=h}let r,o;function l(h){r=h.type,o=h.bytesPerElement}function c(h,f){n.drawElements(i,f,r,h*o),e.update(f,i,1)}function a(h,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,h*o,d),e.update(f,i,d))}function u(h,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,d);let _=0;for(let p=0;p<d;p++)_+=f[p];e.update(_,i,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=a,this.renderMultiDraw=u}function Pv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,l){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=l*(r/3);break;case n.LINES:e.lines+=l*(r/2);break;case n.LINE_STRIP:e.lines+=l*(r-1);break;case n.LINE_LOOP:e.lines+=l*r;break;case n.POINTS:e.points+=l*r;break;default:Wt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Iv(n,t,e){let i=new WeakMap,s=new ze;function r(o,l,c){let a=o.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(l);if(f===void 0||f.count!==h){let O=function(){x.dispose(),i.delete(l),l.removeEventListener("dispose",O)};f!==void 0&&f.texture.dispose();let d=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],R=0;d===!0&&(R=1),g===!0&&(R=2),_===!0&&(R=3);let S=l.attributes.position.count*R,A=1;S>t.maxTextureSize&&(A=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let T=new Float32Array(S*A*4*h),x=new Jo(T,S,A,h);x.type=si,x.needsUpdate=!0;let b=R*4;for(let P=0;P<h;P++){let D=p[P],N=m[P],Y=y[P],C=S*A*4*P;for(let Z=0;Z<D.count;Z++){let Q=Z*b;d===!0&&(s.fromBufferAttribute(D,Z),T[C+Q+0]=s.x,T[C+Q+1]=s.y,T[C+Q+2]=s.z,T[C+Q+3]=0),g===!0&&(s.fromBufferAttribute(N,Z),T[C+Q+4]=s.x,T[C+Q+5]=s.y,T[C+Q+6]=s.z,T[C+Q+7]=0),_===!0&&(s.fromBufferAttribute(Y,Z),T[C+Q+8]=s.x,T[C+Q+9]=s.y,T[C+Q+10]=s.z,T[C+Q+11]=Y.itemSize===4?s.w:1)}}f={count:h,texture:x,size:new Bt(S,A)},i.set(l,f),l.addEventListener("dispose",O)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<a.length;_++)d+=a[_];let g=l.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",a)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Lv(n,t,e,i,s){let r=new WeakMap;function o(a){let u=s.render.frame,h=a.geometry,f=t.get(a,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),a.isInstancedMesh&&(a.hasEventListener("dispose",c)===!1&&a.addEventListener("dispose",c),r.get(a)!==u&&(e.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&e.update(a.instanceColor,n.ARRAY_BUFFER),r.set(a,u))),a.isSkinnedMesh){let d=a.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function l(){r=new WeakMap}function c(a){let u=a.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:l}}var Dv={[wu]:"LINEAR_TONE_MAPPING",[Au]:"REINHARD_TONE_MAPPING",[Ru]:"CINEON_TONE_MAPPING",[pa]:"ACES_FILMIC_TONE_MAPPING",[Pu]:"AGX_TONE_MAPPING",[Iu]:"NEUTRAL_TONE_MAPPING",[Cu]:"CUSTOM_TONE_MAPPING"};function Nv(n,t,e,i,s,r){let o=new qn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,a=null,u=new Mn;u.setAttribute("position",new Se([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Se([0,2,0,0,2,0],2));let h=new ql({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Et(u,h),d=new rc(-1,1,1,-1,0,1),g=null,_=null,p=!1,m,y=null,R=[],S=!1;this.setSize=function(A,T){o.setSize(A,T),l!==null&&l.setSize(A,T),c!==null&&c.setSize(A,T);for(let x=0;x<R.length;x++){let b=R[x];b.setSize&&b.setSize(A,T)}},this.setEffects=function(A){R=A,S=R.length>0&&R[0].isRenderPass===!0;let T=o.width,x=o.height;R.length>0&&l===null&&(l=new qn(T,x,{type:_i,depthBuffer:!1,stencilBuffer:!1}),c=new qn(T,x,{type:_i,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&R.some(O=>O.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&a===null&&(a=new Zi(T,x),r===!0&&(a.format=Qi,a.type=lr)),o.dispose(),o.depthTexture=b?a:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let O=0;O<R.length;O++){let P=R[O];P.setSize&&P.setSize(T,x),b&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(a)}},this.begin=function(A,T){if(p||A.toneMapping===Ii&&R.length===0)return!1;if(y=T,T!==null){let x=T.width,b=T.height;(o.width!==x||o.height!==b)&&this.setSize(x,b)}return S===!1&&A.setRenderTarget(o),m=A.toneMapping,A.toneMapping=Ii,!0},this.hasRenderPass=function(){return S},this.end=function(A,T){A.toneMapping=m,p=!0;let x=o,b=l;for(let O=0;O<R.length;O++){let P=R[O];P.enabled!==!1&&(P.render(A,b,x,T),P.needsSwap!==!1&&(x=b,b=b===l?c:l))}if(g!==A.outputColorSpace||_!==A.toneMapping){g=A.outputColorSpace,_=A.toneMapping,h.defines={},fe.getTransfer(g)===be&&(h.defines.SRGB_TRANSFER="");let O=Dv[_];O&&(h.defines[O]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(y),A.render(f,d),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var x0=new Dn,_0=new Zi(1,1),y0=new ra(1),v0=new Jo,M0=new Vl,S0=new sa,$p=[],Kp=[],Qp=new Float32Array(16),jp=new Float32Array(9),t0=new Float32Array(4);function io(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=$p[s];if(r===void 0&&(r=new Float32Array(s),$p[s]=r),t!==0){i.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,n[o].toArray(r,l)}return r}function rn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function on(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function th(n,t){let e=Kp[t];e===void 0&&(e=new Int32Array(t),Kp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Uv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2fv(this.addr,t),on(e,t)}}function Fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;n.uniform3fv(this.addr,t),on(e,t)}}function Bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4fv(this.addr,t),on(e,t)}}function kv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(rn(e,i))return;t0.set(i),n.uniformMatrix2fv(this.addr,!1,t0),on(e,i)}}function zv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(rn(e,i))return;jp.set(i),n.uniformMatrix3fv(this.addr,!1,jp),on(e,i)}}function Hv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(rn(e,i))return;Qp.set(i),n.uniformMatrix4fv(this.addr,!1,Qp),on(e,i)}}function Gv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Vv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2iv(this.addr,t),on(e,t)}}function Wv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;n.uniform3iv(this.addr,t),on(e,t)}}function Xv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4iv(this.addr,t),on(e,t)}}function qv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Yv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2uiv(this.addr,t),on(e,t)}}function Zv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;n.uniform3uiv(this.addr,t),on(e,t)}}function Jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4uiv(this.addr,t),on(e,t)}}function eh(n){return n.version===0&&(n.compareFunction=Hu,n.needsUpdate=!0),n}function $v(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=eh(_0):r=x0,e.setTexture2D(t||r,s)}function Kv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||M0,s)}function Qv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=eh(y0):r=S0,e.setTextureCube(t||r,s)}function jv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||v0,s)}function t1(n){switch(n){case 5126:return Uv;case 35664:return Ov;case 35665:return Fv;case 35666:return Bv;case 35674:return kv;case 35675:return zv;case 35676:return Hv;case 5124:case 35670:return Gv;case 35667:case 35671:return Vv;case 35668:case 35672:return Wv;case 35669:case 35673:return Xv;case 5125:return qv;case 36294:return Yv;case 36295:return Zv;case 36296:return Jv;case 35678:case 36198:case 36298:case 36306:case 35682:return $v;case 35679:case 36299:case 36307:return Kv;case 35680:case 36300:case 36308:case 36293:return Qv;case 36289:case 36303:case 36311:case 36292:return jv}}function e1(n,t){n.uniform1fv(this.addr,t)}function n1(n,t){let e=io(t,this.size,2);n.uniform2fv(this.addr,e)}function i1(n,t){let e=io(t,this.size,3);n.uniform3fv(this.addr,e)}function s1(n,t){let e=io(t,this.size,4);n.uniform4fv(this.addr,e)}function r1(n,t){let e=io(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function o1(n,t){let e=io(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function a1(n,t){let e=io(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function l1(n,t){n.uniform1iv(this.addr,t)}function c1(n,t){n.uniform2iv(this.addr,t)}function h1(n,t){n.uniform3iv(this.addr,t)}function u1(n,t){n.uniform4iv(this.addr,t)}function f1(n,t){n.uniform1uiv(this.addr,t)}function d1(n,t){n.uniform2uiv(this.addr,t)}function p1(n,t){n.uniform3uiv(this.addr,t)}function m1(n,t){n.uniform4uiv(this.addr,t)}function g1(n,t,e){let i=this.cache,s=t.length,r=th(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=eh(_0):o=x0;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function x1(n,t,e){let i=this.cache,s=t.length,r=th(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||M0,r[o])}function _1(n,t,e){let i=this.cache,s=t.length,r=th(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=eh(y0):o=S0;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function y1(n,t,e){let i=this.cache,s=t.length,r=th(e,s);rn(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||v0,r[o])}function v1(n){switch(n){case 5126:return e1;case 35664:return n1;case 35665:return i1;case 35666:return s1;case 35674:return r1;case 35675:return o1;case 35676:return a1;case 5124:case 35670:return l1;case 35667:case 35671:return c1;case 35668:case 35672:return h1;case 35669:case 35673:return u1;case 5125:return f1;case 36294:return d1;case 36295:return p1;case 36296:return m1;case 35678:case 36198:case 36298:case 36306:case 35682:return g1;case 35679:case 36299:case 36307:return x1;case 35680:case 36300:case 36308:case 36293:return _1;case 36289:case 36303:case 36311:case 36292:return y1}}var ef=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=t1(e.type)}},nf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=v1(e.type)}},sf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],i)}}},ju=/(\w+)(\])?(\[|\.)?/g;function e0(n,t){n.seq.push(t),n.map[t.id]=t}function M1(n,t,e){let i=n.name,s=i.length;for(ju.lastIndex=0;;){let r=ju.exec(i),o=ju.lastIndex,l=r[1],c=r[2]==="]",a=r[3];if(c&&(l=l|0),a===void 0||a==="["&&o+2===s){e0(e,a===void 0?new ef(l,n,t):new nf(l,n,t));break}else{let h=e.map[l];h===void 0&&(h=new sf(l),e0(e,h)),e=h}}}var no=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let l=t.getActiveUniform(e,o),c=t.getUniformLocation(e,l.name);M1(l,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],c=i[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function n0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var S1=37297,b1=0;function T1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;i.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return i.join(`
`)}var i0=new Zt;function E1(n){fe._getMatrix(i0,fe.workingColorSpace,n);let t=`mat3( ${i0.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(n)){case Xo:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function s0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+T1(n.getShaderSource(t),l)}else return r}function w1(n,t){let e=E1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var A1={[wu]:"Linear",[Au]:"Reinhard",[Ru]:"Cineon",[pa]:"ACESFilmic",[Pu]:"AgX",[Iu]:"Neutral",[Cu]:"Custom"};function R1(n,t){let e=A1[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Kc=new z;function C1(){fe.getLuminanceCoefficients(Kc);let n=Kc.x.toFixed(4),t=Kc.y.toFixed(4),e=Kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ba).join(`
`)}function I1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function L1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:l}}return e}function ba(n){return n!==""}function r0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function o0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var D1=/^[ \t]*#include +<([\w\d./]+)>/gm;function rf(n){return n.replace(D1,N1)}function N1(n,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return rf(e)}var U1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function a0(n){return n.replace(U1,O1)}function O1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function l0(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var F1={[sr]:"SHADOWMAP_TYPE_PCF",[Qr]:"SHADOWMAP_TYPE_VSM"};function B1(n){return F1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var k1={[to]:"ENVMAP_MODE_REFRACTION"};function z1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":k1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var H1={[Eu]:"ENVMAP_BLENDING_MULTIPLY",[bp]:"ENVMAP_BLENDING_MIX",[Tp]:"ENVMAP_BLENDING_ADD"};function G1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":H1[n.combine]||"ENVMAP_BLENDING_NONE"}function V1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,c=B1(e),a=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=z1(e),h=G1(e),f=P1(e),d=I1(r),g=s.createProgram(),_,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ba).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ba).join(`
`),p.length>0&&(p+=`
`)):(_=[l0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ba).join(`
`),p=[l0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+a:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?re.tonemapping_pars_fragment:"",e.toneMapping!==Ii?R1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,w1("linearToOutputTexel",e.outputColorSpace),C1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ba).join(`
`)),o=rf(o),o=r0(o,e),o=o0(o,e),l=rf(l),l=r0(l,e),l=o0(l,e),o=a0(o),l=a0(l),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===Vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=m+_+o,R=m+p+l,S=n0(s,s.VERTEX_SHADER,y),A=n0(s,s.FRAGMENT_SHADER,R);s.attachShader(g,S),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(P){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(S)||"",Y=s.getShaderInfoLog(A)||"",C=D.trim(),Z=N.trim(),Q=Y.trim(),E=!0,F=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(E=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,S,A);else{let I=s0(s,S,"vertex"),B=s0(s,A,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+C+`
`+I+`
`+B)}else C!==""?Vt("WebGLProgram: Program Info Log:",C):(Z===""||Q==="")&&(F=!1);F&&(P.diagnostics={runnable:E,programLog:C,vertexShader:{log:Z,prefix:_},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(S),s.deleteShader(A),x=new no(s,g),b=L1(s,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(g,S1)),O},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=b1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=A,this}var W1=0,of=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new af(t),e.set(t,i)),i}},af=class{constructor(t){this.id=W1++,this.code=t,this.usedTimes=0}};function X1(n){return n===Cs||n===va||n===Ma}function q1(n,t,e,i,s,r){let o=new $o,l=new of,c=new Set,a=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,b,O,P,D,N){let Y=P.fog,C=D.geometry,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,Q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,E=t.get(x.envMap||Z,Q),F=f[x.type],I=i.precision;x.precision!==null&&(I=i.getMaxPrecision(x.precision),I!==x.precision&&Vt("WebGLProgram.getParameters:",x.precision,"not supported, using",I,"instead."));let B=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,G=B!==void 0?B.length:0,st=0;C.morphAttributes.position!==void 0&&(st=1),C.morphAttributes.normal!==void 0&&(st=2),C.morphAttributes.color!==void 0&&(st=3);let vt,$,ot,ht;if(F){let St=Di[F];vt=St.vertexShader,$=St.fragmentShader}else{vt=x.vertexShader,$=x.fragmentShader;let St=l.getVertexShaderStage(x),Ee=l.getFragmentShaderStage(x);l.update(x,St,Ee),ot=St.id,ht=Ee.id}let Dt=n.getRenderTarget(),Mt=n.state.buffers.depth.getReversed(),jt=D.isInstancedMesh===!0,$e=D.isBatchedMesh===!0,Gt=!!x.map,Te=!!x.matcap,Pe=!!E,ce=Pe&&E.isPMREMTexture===!0,xn=!!x.aoMap,nn=!!x.lightMap,Bn=!!x.bumpMap&&x.wireframe===!1,Ve=!!x.normalMap,Ei=!!x.displacementMap,hn=!!x.emissiveMap,Qn=!!x.metalnessMap,jn=!!x.roughnessMap,ti=x.anisotropy>0,H=x.clearcoat>0,ei=x.diffuseRoughness>0,Be=x.dispersion>0,ke=x.retroreflectivity>0,yt=x.iridescence>0,sn=x.sheen>0,Ft=x.transmission>0,Jt=ti&&!!x.anisotropyMap,w=H&&!!x.clearcoatMap,v=H&&!!x.clearcoatNormalMap,W=H&&!!x.clearcoatRoughnessMap,at=ei&&!!x.diffuseRoughnessMap,it=yt&&!!x.iridescenceMap,ft=yt&&!!x.iridescenceThicknessMap,xt=sn&&!!x.sheenColorMap,tt=sn&&!!x.sheenRoughnessMap,et=!!x.specularMap,pt=!!x.specularColorMap,L=!!x.specularIntensityMap,nt=Ft&&!!x.transmissionMap,j=Ft&&!!x.thicknessMap,mt=!!x.gradientMap,ut=!!x.alphaMap,dt=x.alphaTest>0,Nt=!!x.alphaHash,se=!!x.extensions,lt=Ii;x.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(lt=n.toneMapping);let Ut=ce?E.isCompressedCubeTexture?E.image[0].mipmaps:E.mipmaps:null,ne={shaderID:F,shaderType:x.type,shaderName:x.name,vertexShader:vt,fragmentShader:$,defines:x.defines,customVertexShaderID:ot,customFragmentShaderID:ht,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:I,batching:$e,batchingColor:$e&&D._colorsTexture!==null,instancing:jt,instancingColor:jt&&D.instanceColor!==null,instancingMorph:jt&&D.morphTexture!==null,outputColorSpace:Dt===null?n.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Gt,matcap:Te,envMap:Pe,envMapMode:Pe&&E.mapping,envMapPMREM:ce,envMapMaxLod:ce?Ut.length-1:null,envMapSize:ce?Ut[0].width:null,aoMap:xn,lightMap:nn,bumpMap:Bn,normalMap:Ve,displacementMap:Ei,emissiveMap:hn,normalMapObjectSpace:Ve&&x.normalMapType===Ap,normalMapTangentSpace:Ve&&x.normalMapType===Zc,packedNormalMap:Ve&&x.normalMapType===Zc&&X1(x.normalMap.format),metalnessMap:Qn,roughnessMap:jn,anisotropy:ti,anisotropyMap:Jt,clearcoat:H,clearcoatMap:w,clearcoatNormalMap:v,clearcoatRoughnessMap:W,diffuseRoughness:ei,diffuseRoughnessMap:at,dispersion:Be,retroreflection:ke,iridescence:yt,iridescenceMap:it,iridescenceThicknessMap:ft,sheen:sn,sheenColorMap:xt,sheenRoughnessMap:tt,specularMap:et,specularColorMap:pt,specularIntensityMap:L,transmission:Ft,transmissionMap:nt,thicknessMap:j,gradientMap:mt,opaque:x.transparent===!1&&x.blending===jr&&x.alphaToCoverage===!1,alphaMap:ut,alphaTest:dt,alphaHash:Nt,combine:x.combine,mapUv:Gt&&d(x.map.channel),aoMapUv:xn&&d(x.aoMap.channel),lightMapUv:nn&&d(x.lightMap.channel),bumpMapUv:Bn&&d(x.bumpMap.channel),normalMapUv:Ve&&d(x.normalMap.channel),displacementMapUv:Ei&&d(x.displacementMap.channel),emissiveMapUv:hn&&d(x.emissiveMap.channel),metalnessMapUv:Qn&&d(x.metalnessMap.channel),roughnessMapUv:jn&&d(x.roughnessMap.channel),anisotropyMapUv:Jt&&d(x.anisotropyMap.channel),clearcoatMapUv:w&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:it&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:tt&&d(x.sheenRoughnessMap.channel),specularMapUv:et&&d(x.specularMap.channel),specularColorMapUv:pt&&d(x.specularColorMap.channel),specularIntensityMapUv:L&&d(x.specularIntensityMap.channel),transmissionMapUv:nt&&d(x.transmissionMap.channel),thicknessMapUv:j&&d(x.thicknessMap.channel),alphaMapUv:ut&&d(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Ve||ti),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!C.attributes.uv&&(Gt||ut),fog:!!Y,useFog:x.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&Ve===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Mt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:st,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:N.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:lt,decodeVideoTexture:Gt&&x.map.isVideoTexture===!0&&fe.getTransfer(x.map.colorSpace)===be,decodeVideoTextureEmissive:hn&&x.emissiveMap.isVideoTexture===!0&&fe.getTransfer(x.emissiveMap.colorSpace)===be,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ye,flipSided:x.side===Nn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:se&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&x.extensions.multiDraw===!0||$e)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ne.vertexUv1s=c.has(1),ne.vertexUv2s=c.has(2),ne.vertexUv3s=c.has(3),c.clear(),ne}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let O in x.defines)b.push(O),b.push(x.defines[O]);return x.isRawShaderMaterial===!1&&(p(b,x),m(b,x),b.push(n.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let b=f[x.type],O;if(b){let P=Di[b];O=Vp.clone(P.uniforms)}else O=x.uniforms;return O}function R(x,b){let O=u.get(b);return O!==void 0?++O.usedTimes:(O=new V1(n,b,x,s),a.push(O),u.set(b,O)),O}function S(x){if(--x.usedTimes===0){let b=a.indexOf(x);a[b]=a[a.length-1],a.pop(),u.delete(x.cacheKey),x.destroy()}}function A(x){l.remove(x)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:R,releaseProgram:S,releaseShaderCache:A,programs:a,dispose:T}}function Y1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let l=n.get(o);return l===void 0&&(l={},n.set(o,l)),l}function i(o){n.delete(o)}function s(o,l,c){n.get(o)[l]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Z1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function c0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function h0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function l(f,d,g,_,p,m){let y=n[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:p,group:m},n[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=g,y.materialVariant=o(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=p,y.group=m),t++,y}function c(f,d,g,_,p,m,y){y.reversedDepth===!0&&(p=-p);let R=l(f,d,g,_,p,m);g.transmission>0?i.push(R):g.transparent===!0?s.push(R):e.push(R)}function a(f,d,g,_,p,m){let y=l(f,d,g,_,p,m);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function u(f,d){e.length>1&&e.sort(f||Z1),i.length>1&&i.sort(d||c0),s.length>1&&s.sort(d||c0)}function h(){for(let f=t,d=n.length;f<d;f++){let g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:a,finish:h,sort:u}}function J1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new h0,n.set(i,[o])):s>=r.length?(o=new h0,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function $1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new $t};break;case"SpotLight":e={position:new z,direction:new z,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function K1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Q1=0;function j1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function tM(n){let t=new $1,e=K1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)i.probe.push(new z);let s=new z,r=new Me,o=new Me;function l(a){let u=0,h=0,f=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let d=0,g=0,_=0,p=0,m=0,y=0,R=0,S=0,A=0,T=0,x=0,b=0,O=0,P=0;a.sort(j1);for(let N=0,Y=a.length;N<Y;N++){let C=a[N],Z=C.color,Q=C.intensity,E=C.distance,F=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Cs?F=C.shadow.map.texture:F=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=Z.r*Q,h+=Z.g*Q,f+=Z.b*Q;else if(C.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(C.sh.coefficients[I],Q);P++}else if(C.isSunLight){let I=t.get(C);if(I.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let B=C.shadow,G=e.get(C);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[g]=G,i.sunShadowMap[g]=F;let st=B.getViewportCount();for(let vt=0;vt<st;vt++)i.sunShadowMatrix[_+vt]=B.getMatrix(vt),i.sunShadowCascade[_+vt]=B._cascadeData[vt];_+=st,g++}i.sun[d]=I,d++}else if(C.isDirectionalLight){let I=t.get(C);if(I.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let B=C.shadow,G=e.get(C);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,i.directionalShadow[p]=G,i.directionalShadowMap[p]=F,i.directionalShadowMatrix[p]=C.shadow.matrix,A++}i.directional[p]=I,p++}else if(C.isSpotLight){let I=t.get(C);I.position.setFromMatrixPosition(C.matrixWorld),I.color.copy(Z).multiplyScalar(Q),I.distance=E,I.coneCos=Math.cos(C.angle),I.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),I.decay=C.decay,i.spot[y]=I;let B=C.shadow;if(C.map&&(i.spotLightMap[b]=C.map,b++,B.updateMatrices(C),C.castShadow&&O++),i.spotLightMatrix[y]=B.matrix,C.castShadow){let G=e.get(C);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,i.spotShadow[y]=G,i.spotShadowMap[y]=F,x++}y++}else if(C.isRectAreaLight){let I=t.get(C);I.color.copy(Z).multiplyScalar(Q),I.halfWidth.set(C.width*.5,0,0),I.halfHeight.set(0,C.height*.5,0),i.rectArea[R]=I,R++}else if(C.isPointLight){let I=t.get(C);if(I.color.copy(C.color).multiplyScalar(C.intensity),I.distance=C.distance,I.decay=C.decay,C.castShadow){let B=C.shadow,G=e.get(C);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,G.shadowCameraNear=B.camera.near,G.shadowCameraFar=B.camera.far,i.pointShadow[m]=G,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=C.shadow.matrix,T++}i.point[m]=I,m++}else if(C.isHemisphereLight){let I=t.get(C);I.skyColor.copy(C.color).multiplyScalar(Q),I.groundColor.copy(C.groundColor).multiplyScalar(Q),i.hemi[S]=I,S++}}R>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let D=i.hash;(D.sunLength!==d||D.directionalLength!==p||D.pointLength!==m||D.spotLength!==y||D.rectAreaLength!==R||D.hemiLength!==S||D.numSunShadows!==g||D.numDirectionalShadows!==A||D.numPointShadows!==T||D.numSpotShadows!==x||D.numSpotMaps!==b||D.numLightProbes!==P)&&(i.sun.length=d,i.directional.length=p,i.spot.length=y,i.rectArea.length=R,i.point.length=m,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-O,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=O,i.numLightProbes=P,D.sunLength=d,D.directionalLength=p,D.pointLength=m,D.spotLength=y,D.rectAreaLength=R,D.hemiLength=S,D.numSunShadows=g,D.numDirectionalShadows=A,D.numPointShadows=T,D.numSpotShadows=x,D.numSpotMaps=b,D.numLightProbes=P,i.version=Q1++)}function c(a,u){let h=0,f=0,d=0,g=0,_=0,p=0,m=u.matrixWorldInverse;for(let y=0,R=a.length;y<R;y++){let S=a[y];if(S.isSunLight){let A=i.sun[h];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),h++}else if(S.isDirectionalLight){let A=i.directional[f];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),f++}else if(S.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(S.isRectAreaLight){let A=i.rectArea[_];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){let A=i.point[d];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let A=i.hemi[p];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:l,setupView:c,state:i}}function u0(n){let t=new tM(n),e=[],i=[],s=[];function r(h){u.camera=h,e.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function l(h){i.push(h)}function c(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function a(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:a,pushLight:o,pushShadow:l}}function eM(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new u0(n),t.set(s,[l])):r>=o.length?(l=new u0(n),o.push(l)):l=o[r],l}function i(){t=new WeakMap}return{get:e,dispose:i}}var nM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iM=`uniform sampler2D shadow_pass;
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
}`,sM=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],rM=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],f0=new Me,Sa=new z,tf=new z;function oM(n,t,e){let i=new Ss,s=new Bt,r=new Bt,o=new ze,l=new Yl,c=new Zl,a={},u=e.maxTextureSize,h={[Rs]:Nn,[Nn]:Rs,[Ye]:Ye},f=new Pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:nM,fragmentShader:iM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Mn;g.setAttribute("position",new kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Et(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sr;let m=this.type;this.render=function(T,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===sp&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sr);let O=n.getRenderTarget(),P=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),N=n.state;N.setBlending(rr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let Y=m!==this.type;Y&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(Z=>Z.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,Z=T.length;C<Z;C++){let Q=T[C],E=Q.shadow;if(E===void 0){Vt("WebGLShadowMap:",Q,"has no shadow.");continue}if(E.autoUpdate===!1&&E.needsUpdate===!1)continue;s.copy(E.mapSize);let F=E.getFrameExtents();s.multiply(F),r.copy(E.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/F.x),s.x=r.x*F.x,E.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/F.y),s.y=r.y*F.y,E.mapSize.y=r.y));let I=n.state.buffers.depth.getReversed();if(E.camera._reversedDepth=I,E.map===null||Y===!0){if(E.map!==null&&(E.map.depthTexture!==null&&(E.map.depthTexture.dispose(),E.map.depthTexture=null),E.map.dispose()),this.type===Qr){if(Q.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}E.map=new qn(s.x,s.y,{format:Cs,type:_i,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),E.map.texture.name=Q.name+".shadowMap",E.map.depthTexture=new Zi(s.x,s.y,si),E.map.depthTexture.name=Q.name+".shadowMapDepth",E.map.depthTexture.format=qi,E.map.depthTexture.compareFunction=null,E.map.depthTexture.minFilter=pn,E.map.depthTexture.magFilter=pn}else Q.isPointLight?(E.map=new Ta(s.x),E.map.depthTexture=new ra(s.x,xi)):(E.map=new qn(s.x,s.y),E.map.depthTexture=new Zi(s.x,s.y,xi)),E.map.depthTexture.name=Q.name+".shadowMap",E.map.depthTexture.format=qi,this.type===sr?(E.map.depthTexture.compareFunction=I?zu:ku,E.map.depthTexture.minFilter=Ln,E.map.depthTexture.magFilter=Ln):(E.map.depthTexture.compareFunction=null,E.map.depthTexture.minFilter=pn,E.map.depthTexture.magFilter=pn);E.camera.updateProjectionMatrix()}E.map.isWebGLCubeRenderTarget!==!0&&(E.map.width!==s.x||E.map.height!==s.y)&&E.map.setSize(s.x,s.y);let B=E.map.isWebGLCubeRenderTarget?6:E.getViewportCount();Q.isPointLight!==!0&&E.updateMatrices(Q,b);let G=(E.camera.layers.mask&4294967294)!==0?E.camera.layers:b.layers;for(let st=0;st<B;st++){let vt=E.getCamera(st);if(Q.isPointLight){let $=E.camera,ot=E.matrix,ht=Q.distance||$.far;ht!==$.far&&($.far=ht,$.updateProjectionMatrix()),Sa.setFromMatrixPosition(Q.matrixWorld),$.position.copy(Sa),tf.copy($.position),tf.add(sM[st]),$.up.copy(rM[st]),$.lookAt(tf),$.updateMatrixWorld(),ot.makeTranslation(-Sa.x,-Sa.y,-Sa.z),f0.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),E._frustum.setFromProjectionMatrix(f0,$.coordinateSystem,$.reversedDepth)}if(E.map.isWebGLCubeRenderTarget)n.setRenderTarget(E.map,st),n.clear();else{st===0&&(n.setRenderTarget(E.map),n.clear());let $=E.getViewport(st);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),N.viewport(o)}i=E.getFrustum(st),S(x,b,vt,Q,G,this.type)}E.isPointLightShadow!==!0&&this.type===Qr&&y(E,b),E.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(O,P,D)};function y(T,x){let b=t.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new qn(s.x,s.y,{format:Cs,type:_i}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,b,f,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,b,d,_,null)}function R(T,x,b,O){let P=null,D=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)P=D;else if(P=b.isPointLight===!0?c:l,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=P.uuid,Y=x.uuid,C=a[N];C===void 0&&(C={},a[N]=C);let Z=C[Y];Z===void 0&&(Z=P.clone(),C[Y]=Z,x.addEventListener("dispose",A)),P=Z}if(P.visible=x.visible,P.wireframe=x.wireframe,O===Qr?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:h[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let N=n.properties.get(P);N.light=b}return P}function S(T,x,b,O,P,D){if(T.visible===!1)return;if(T.layers.test(P)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===Qr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let C=t.update(T),Z=T.material;if(Array.isArray(Z)){let Q=C.groups;for(let E=0,F=Q.length;E<F;E++){let I=Q[E],B=Z[I.materialIndex];if(B&&B.visible){let G=R(T,B,O,D);T.onBeforeShadow(n,T,x,b,C,G,I),n.renderBufferDirect(b,null,C,G,T,I),T.onAfterShadow(n,T,x,b,C,G,I)}}}else if(Z.visible){let Q=R(T,Z,O,D);T.onBeforeShadow(n,T,x,b,C,Q,null),n.renderBufferDirect(b,null,C,Q,T,null),T.onAfterShadow(n,T,x,b,C,Q,null)}}let Y=T.children;for(let C=0,Z=Y.length;C<Z;C++)S(Y[C],x,b,O,P,D)}function A(T){T.target.removeEventListener("dispose",A);for(let b in a){let O=a[b],P=T.target.uuid;P in O&&(O[P].dispose(),delete O[P])}}}function aM(n,t){function e(){let L=!1,nt=new ze,j=null,mt=new ze(0,0,0,0);return{setMask:function(ut){j!==ut&&!L&&(n.colorMask(ut,ut,ut,ut),j=ut)},setLocked:function(ut){L=ut},setClear:function(ut,dt,Nt,se,lt){lt===!0&&(ut*=se,dt*=se,Nt*=se),nt.set(ut,dt,Nt,se),mt.equals(nt)===!1&&(n.clearColor(ut,dt,Nt,se),mt.copy(nt))},reset:function(){L=!1,j=null,mt.set(-1,0,0,0)}}}function i(){let L=!1,nt=!1,j=null,mt=null,ut=null;return{setReversed:function(dt){if(nt!==dt){let Nt=t.get("EXT_clip_control");dt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),nt=dt;let se=ut;ut=null,this.setClear(se)}},getReversed:function(){return nt},setTest:function(dt){dt?Mt(n.DEPTH_TEST):jt(n.DEPTH_TEST)},setMask:function(dt){j!==dt&&!L&&(n.depthMask(dt),j=dt)},setFunc:function(dt){if(nt&&(dt=Fp[dt]),mt!==dt){switch(dt){case Ll:n.depthFunc(n.NEVER);break;case Dl:n.depthFunc(n.ALWAYS);break;case Nl:n.depthFunc(n.LESS);break;case Vr:n.depthFunc(n.LEQUAL);break;case Ul:n.depthFunc(n.EQUAL);break;case Ol:n.depthFunc(n.GEQUAL);break;case Fl:n.depthFunc(n.GREATER);break;case Bl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}mt=dt}},setLocked:function(dt){L=dt},setClear:function(dt){ut!==dt&&(ut=dt,nt&&(dt=1-dt),n.clearDepth(dt))},reset:function(){L=!1,j=null,mt=null,ut=null,nt=!1}}}function s(){let L=!1,nt=null,j=null,mt=null,ut=null,dt=null,Nt=null,se=null,lt=null;return{setTest:function(Ut){L||(Ut?Mt(n.STENCIL_TEST):jt(n.STENCIL_TEST))},setMask:function(Ut){nt!==Ut&&!L&&(n.stencilMask(Ut),nt=Ut)},setFunc:function(Ut,ne,St){(j!==Ut||mt!==ne||ut!==St)&&(n.stencilFunc(Ut,ne,St),j=Ut,mt=ne,ut=St)},setOp:function(Ut,ne,St){(dt!==Ut||Nt!==ne||se!==St)&&(n.stencilOp(Ut,ne,St),dt=Ut,Nt=ne,se=St)},setLocked:function(Ut){L=Ut},setClear:function(Ut){lt!==Ut&&(n.clearStencil(Ut),lt=Ut)},reset:function(){L=!1,nt=null,j=null,mt=null,ut=null,dt=null,Nt=null,se=null,lt=null}}}let r=new e,o=new i,l=new s,c={},a=new WeakMap,u={},h={},f={},d=new WeakMap,g=[],_=null,p=!1,m=null,y=null,R=null,S=null,A=null,T=null,x=null,b=new $t(0,0,0),O=0,P=!1,D=null,N=null,Y=null,C=null,Z=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),E=!1,F=0,I=n.getParameter(n.VERSION);I.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(I)[1]),E=F>=1):I.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),E=F>=2);let B=null,G={},st=n.getParameter(n.SCISSOR_BOX),vt=n.getParameter(n.VIEWPORT),$=new ze().fromArray(st),ot=new ze().fromArray(vt);function ht(L,nt,j,mt){let ut=new Uint8Array(4),dt=n.createTexture();n.bindTexture(L,dt),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Nt=0;Nt<j;Nt++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(nt,0,n.RGBA,1,1,mt,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(nt+Nt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return dt}let Dt={};Dt[n.TEXTURE_2D]=ht(n.TEXTURE_2D,n.TEXTURE_2D,1),Dt[n.TEXTURE_CUBE_MAP]=ht(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[n.TEXTURE_2D_ARRAY]=ht(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Dt[n.TEXTURE_3D]=ht(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Mt(n.DEPTH_TEST),o.setFunc(Vr),Bn(!1),Ve(yu),Mt(n.CULL_FACE),xn(rr);function Mt(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function jt(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function $e(L,nt){return f[L]!==nt?(n.bindFramebuffer(L,nt),f[L]=nt,L===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=nt),L===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=nt),!0):!1}function Gt(L,nt){let j=g,mt=!1;if(L){j=d.get(nt),j===void 0&&(j=[],d.set(nt,j));let ut=L.textures;if(j.length!==ut.length||j[0]!==n.COLOR_ATTACHMENT0){for(let dt=0,Nt=ut.length;dt<Nt;dt++)j[dt]=n.COLOR_ATTACHMENT0+dt;j.length=ut.length,mt=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,mt=!0);mt&&n.drawBuffers(j)}function Te(L){return _!==L?(n.useProgram(L),_=L,!0):!1}let Pe={[or]:n.FUNC_ADD,[op]:n.FUNC_SUBTRACT,[ap]:n.FUNC_REVERSE_SUBTRACT};Pe[lp]=n.MIN,Pe[cp]=n.MAX;let ce={[hp]:n.ZERO,[up]:n.ONE,[fp]:n.SRC_COLOR,[bu]:n.SRC_ALPHA,[_p]:n.SRC_ALPHA_SATURATE,[gp]:n.DST_COLOR,[pp]:n.DST_ALPHA,[dp]:n.ONE_MINUS_SRC_COLOR,[Tu]:n.ONE_MINUS_SRC_ALPHA,[xp]:n.ONE_MINUS_DST_COLOR,[mp]:n.ONE_MINUS_DST_ALPHA,[yp]:n.CONSTANT_COLOR,[vp]:n.ONE_MINUS_CONSTANT_COLOR,[Mp]:n.CONSTANT_ALPHA,[Sp]:n.ONE_MINUS_CONSTANT_ALPHA};function xn(L,nt,j,mt,ut,dt,Nt,se,lt,Ut){if(L===rr){p===!0&&(jt(n.BLEND),p=!1);return}if(p===!1&&(Mt(n.BLEND),p=!0),L!==rp){if(L!==m||Ut!==P){if((y!==or||A!==or)&&(n.blendEquation(n.FUNC_ADD),y=or,A=or),Ut)switch(L){case jr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vu:n.blendFunc(n.ONE,n.ONE);break;case Mu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Su:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Wt("WebGLState: Invalid blending: ",L);break}else switch(L){case jr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Mu:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Su:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",L);break}R=null,S=null,T=null,x=null,b.set(0,0,0),O=0,m=L,P=Ut}return}ut=ut||nt,dt=dt||j,Nt=Nt||mt,(nt!==y||ut!==A)&&(n.blendEquationSeparate(Pe[nt],Pe[ut]),y=nt,A=ut),(j!==R||mt!==S||dt!==T||Nt!==x)&&(n.blendFuncSeparate(ce[j],ce[mt],ce[dt],ce[Nt]),R=j,S=mt,T=dt,x=Nt),(se.equals(b)===!1||lt!==O)&&(n.blendColor(se.r,se.g,se.b,lt),b.copy(se),O=lt),m=L,P=!1}function nn(L,nt){L.side===Ye?jt(n.CULL_FACE):Mt(n.CULL_FACE);let j=L.side===Nn;nt&&(j=!j),Bn(j),L.blending===jr&&L.transparent===!1?xn(rr):xn(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let mt=L.stencilWrite;l.setTest(mt),mt&&(l.setMask(L.stencilWriteMask),l.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),l.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),hn(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Mt(n.SAMPLE_ALPHA_TO_COVERAGE):jt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Bn(L){D!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),D=L)}function Ve(L){L!==np?(Mt(n.CULL_FACE),L!==N&&(L===yu?n.cullFace(n.BACK):L===ip?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):jt(n.CULL_FACE),N=L}function Ei(L){L!==Y&&(E&&n.lineWidth(L),Y=L)}function hn(L,nt,j){L?(Mt(n.POLYGON_OFFSET_FILL),(C!==nt||Z!==j)&&(C=nt,Z=j,o.getReversed()&&(nt=-nt,j=-j),n.polygonOffset(nt,j))):jt(n.POLYGON_OFFSET_FILL)}function Qn(L){L?Mt(n.SCISSOR_TEST):jt(n.SCISSOR_TEST)}function jn(L){L===void 0&&(L=n.TEXTURE0+Q-1),B!==L&&(n.activeTexture(L),B=L)}function ti(L,nt,j){j===void 0&&(B===null?j=n.TEXTURE0+Q-1:j=B);let mt=G[j];mt===void 0&&(mt={type:void 0,texture:void 0},G[j]=mt),(mt.type!==L||mt.texture!==nt)&&(B!==j&&(n.activeTexture(j),B=j),n.bindTexture(L,nt||Dt[L]),mt.type=L,mt.texture=nt)}function H(){let L=G[B];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ei(){try{n.compressedTexImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function Be(){try{n.compressedTexImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function ke(){try{n.texSubImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function yt(){try{n.texSubImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function sn(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function Ft(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function Jt(){try{n.texStorage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function w(){try{n.texStorage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function v(){try{n.texImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function W(){try{n.texImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function at(L){return h[L]!==void 0?h[L]:n.getParameter(L)}function it(L,nt){h[L]!==nt&&(n.pixelStorei(L,nt),h[L]=nt)}function ft(L){$.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),$.copy(L))}function xt(L){ot.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),ot.copy(L))}function tt(L,nt){let j=a.get(nt);j===void 0&&(j=new WeakMap,a.set(nt,j));let mt=j.get(L);mt===void 0&&(mt=n.getUniformBlockIndex(nt,L.name),n.uniformBlockBinding(nt,mt,mt),j.set(L,mt))}function et(L,nt,j){let ut=a.get(nt).get(L);c[ut]!==j&&(n.bindBufferBase(n.UNIFORM_BUFFER,ut,j),c[ut]=j)}function pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},B=null,G={},f={},c={},d=new WeakMap,g=[],_=null,p=!1,m=null,y=null,R=null,S=null,A=null,T=null,x=null,b=new $t(0,0,0),O=0,P=!1,D=null,N=null,Y=null,C=null,Z=null,$.set(0,0,n.canvas.width,n.canvas.height),ot.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:Mt,disable:jt,bindFramebuffer:$e,drawBuffers:Gt,useProgram:Te,setBlending:xn,setMaterial:nn,setFlipSided:Bn,setCullFace:Ve,setLineWidth:Ei,setPolygonOffset:hn,setScissorTest:Qn,activeTexture:jn,bindTexture:ti,unbindTexture:H,compressedTexImage2D:ei,compressedTexImage3D:Be,texImage2D:v,texImage3D:W,pixelStorei:it,getParameter:at,updateUBOMapping:tt,uniformBlockBinding:et,texStorage2D:Jt,texStorage3D:w,texSubImage2D:ke,texSubImage3D:yt,compressedTexSubImage2D:sn,compressedTexSubImage3D:Ft,scissor:ft,viewport:xt,reset:pt}}function lM(n,t,e,i,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),a=new Bt,u=new WeakMap,h=new Set,f,d=new WeakMap,g=new Set,_=new FinalizationRegistry(w=>g.delete(w)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,v){return p?new OffscreenCanvas(w,v):qo("canvas")}function y(w,v,W){let at=1,it=Jt(w);if((it.width>W||it.height>W)&&(at=W/Math.max(it.width,it.height)),at<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ft=Math.floor(at*it.width),xt=Math.floor(at*it.height);f===void 0&&(f=m(ft,xt));let tt=v?m(ft,xt):f;return tt.width=ft,tt.height=xt,tt.getContext("2d").drawImage(w,0,0,ft,xt),Vt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+ft+"x"+xt+")."),tt}else return"data"in w&&Vt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),w;return w}function R(w){return w.generateMipmaps}function S(w){n.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(w,v,W,at,it,ft=!1){if(w!==null){if(n[w]!==void 0)return n[w];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let xt;at&&(xt=t.get("EXT_texture_norm16"),xt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=v;if(v===n.RED&&(W===n.FLOAT&&(tt=n.R32F),W===n.HALF_FLOAT&&(tt=n.R16F),W===n.UNSIGNED_BYTE&&(tt=n.R8),W===n.UNSIGNED_SHORT&&xt&&(tt=xt.R16_EXT),W===n.SHORT&&xt&&(tt=xt.R16_SNORM_EXT)),v===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(tt=n.R8UI),W===n.UNSIGNED_SHORT&&(tt=n.R16UI),W===n.UNSIGNED_INT&&(tt=n.R32UI),W===n.BYTE&&(tt=n.R8I),W===n.SHORT&&(tt=n.R16I),W===n.INT&&(tt=n.R32I)),v===n.RG&&(W===n.FLOAT&&(tt=n.RG32F),W===n.HALF_FLOAT&&(tt=n.RG16F),W===n.UNSIGNED_BYTE&&(tt=n.RG8),W===n.UNSIGNED_SHORT&&xt&&(tt=xt.RG16_EXT),W===n.SHORT&&xt&&(tt=xt.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(tt=n.RG8UI),W===n.UNSIGNED_SHORT&&(tt=n.RG16UI),W===n.UNSIGNED_INT&&(tt=n.RG32UI),W===n.BYTE&&(tt=n.RG8I),W===n.SHORT&&(tt=n.RG16I),W===n.INT&&(tt=n.RG32I)),v===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),W===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),W===n.UNSIGNED_INT&&(tt=n.RGB32UI),W===n.BYTE&&(tt=n.RGB8I),W===n.SHORT&&(tt=n.RGB16I),W===n.INT&&(tt=n.RGB32I)),v===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),W===n.UNSIGNED_INT&&(tt=n.RGBA32UI),W===n.BYTE&&(tt=n.RGBA8I),W===n.SHORT&&(tt=n.RGBA16I),W===n.INT&&(tt=n.RGBA32I)),v===n.RGB&&(W===n.UNSIGNED_SHORT&&xt&&(tt=xt.RGB16_EXT),W===n.SHORT&&xt&&(tt=xt.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(tt=n.R11F_G11F_B10F)),v===n.RGBA){let et=ft?Xo:fe.getTransfer(it);W===n.FLOAT&&(tt=n.RGBA32F),W===n.HALF_FLOAT&&(tt=n.RGBA16F),W===n.UNSIGNED_BYTE&&(tt=et===be?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&xt&&(tt=xt.RGBA16_EXT),W===n.SHORT&&xt&&(tt=xt.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(w,v){let W;return w?v===null||v===xi||v===lr?W=n.DEPTH24_STENCIL8:v===si?W=n.DEPTH32F_STENCIL8:v===eo&&(W=n.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===xi||v===lr?W=n.DEPTH_COMPONENT24:v===si?W=n.DEPTH_COMPONENT32F:v===eo&&(W=n.DEPTH_COMPONENT16),W}function b(w,v){return R(w)===!0||w.isFramebufferTexture&&w.minFilter!==pn&&w.minFilter!==Ln?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function O(w){let v=new WeakRef(w);i.get(w).__ref=v,g.add(v),_.register(w,v,v)}function P(w){let v=i.get(w).__ref;v!==void 0&&(g.delete(v),_.unregister(v))}function D(w){Y(w.target)}function N(w){C(w.target)}function Y(w){w.removeEventListener("dispose",D),P(w),Q(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&h.delete(w)}function C(w){w.removeEventListener("dispose",N),P(w),F(w)}function Z(){for(let w of g){let v=w.deref();v!==void 0&&(v.isRenderTarget===!0?C(v):Y(v))}g.clear(),h.clear()}function Q(w){let v=i.get(w);if(v.__webglInit===void 0)return;let W=w.source,at=d.get(W);if(at){let it=at[v.__cacheKey];it.usedTimes--,it.usedTimes===0&&E(w),Object.keys(at).length===0&&d.delete(W)}i.remove(w)}function E(w){let v=i.get(w);n.deleteTexture(v.__webglTexture);let W=w.source,at=d.get(W);delete at[v.__cacheKey],o.memory.textures--}function F(w){let v=i.get(w);v.__depthDisposeCallback&&v.__depthDisposeCallback();let W=w.depthTexture;if(W&&W.renderTarget===w&&Y(W),w.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(v.__webglFramebuffer[it]))for(let ft=0;ft<v.__webglFramebuffer[it].length;ft++)n.deleteFramebuffer(v.__webglFramebuffer[it][ft]);else n.deleteFramebuffer(v.__webglFramebuffer[it]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[it])}else{if(Array.isArray(v.__webglFramebuffer))for(let it=0;it<v.__webglFramebuffer.length;it++)n.deleteFramebuffer(v.__webglFramebuffer[it]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let it=0;it<v.__webglColorRenderbuffer.length;it++)v.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[it]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let at=w.textures;for(let it=0,ft=at.length;it<ft;it++){let xt=i.get(at[it]);xt.__webglTexture&&(n.deleteTexture(xt.__webglTexture),o.memory.textures--),i.remove(at[it])}i.remove(w)}let I=0;function B(){I=0}function G(){return I}function st(w){I=w}function vt(){let w=I;return w>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,w}function $(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.mipmapsAutoUpdate),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function ot(w,v){let W=i.get(w);if(w.isVideoTexture&&sn(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&W.__version!==w.version){let at=w.image;if(at===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{nn(W,w,v);return}}else w.isExternalTexture&&(W.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+v)}function ht(w,v){let W=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&W.__version!==w.version){nn(W,w,v);return}else w.isExternalTexture&&(W.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+v)}function Dt(w,v){let W=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&W.__version!==w.version){nn(W,w,v);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+v)}function Mt(w,v){let W=i.get(w);if(w.version>0&&W.__version!==w.version){Bn(W,w,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+v)}let jt={[Wr]:n.REPEAT,[Ai]:n.CLAMP_TO_EDGE,[kl]:n.MIRRORED_REPEAT},$e={[pn]:n.NEAREST,[Ep]:n.NEAREST_MIPMAP_NEAREST,[ma]:n.NEAREST_MIPMAP_LINEAR,[Ln]:n.LINEAR,[hc]:n.LINEAR_MIPMAP_NEAREST,[Ki]:n.LINEAR_MIPMAP_LINEAR},Gt={[Cp]:n.NEVER,[Hu]:n.ALWAYS,[Pp]:n.LESS,[ku]:n.LEQUAL,[Ip]:n.EQUAL,[zu]:n.GEQUAL,[Lp]:n.GREATER,[Dp]:n.NOTEQUAL};function Te(w,v){if(v.type===si&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Ln||v.magFilter===hc||v.magFilter===ma||v.magFilter===Ki||v.minFilter===Ln||v.minFilter===hc||v.minFilter===ma||v.minFilter===Ki)&&Vt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,jt[v.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,jt[v.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,jt[v.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,$e[v.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,$e[v.minFilter]),v.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Gt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===pn||v.minFilter!==ma&&v.minFilter!==Ki||v.type===si&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(w,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Pe(w,v){let W=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",D),O(v));let at=v.source,it=d.get(at);it===void 0&&(it={},d.set(at,it));let ft=$(v);if(ft!==w.__cacheKey){it[ft]===void 0&&(it[ft]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),it[ft].usedTimes++;let xt=it[w.__cacheKey];xt!==void 0&&(it[w.__cacheKey].usedTimes--,xt.usedTimes===0&&E(v)),w.__cacheKey=ft,w.__webglTexture=it[ft].texture}return W}function ce(w,v,W){return Math.floor(Math.floor(w/W)/v)}function xn(w,v,W,at){let ft=w.updateRanges;if(ft.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,W,at,v.data);else{ft.sort((L,nt)=>L.start-nt.start);let xt=0;for(let L=1;L<ft.length;L++){let nt=ft[xt],j=ft[L],mt=nt.start+nt.count,ut=ce(j.start,v.width,4),dt=ce(nt.start,v.width,4);j.start<=mt+1&&ut===dt&&ce(j.start+j.count-1,v.width,4)===ut?nt.count=Math.max(nt.count,j.start+j.count-nt.start):(++xt,ft[xt]=j)}ft.length=xt+1;let tt=e.getParameter(n.UNPACK_ROW_LENGTH),et=e.getParameter(n.UNPACK_SKIP_PIXELS),pt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let L=0,nt=ft.length;L<nt;L++){let j=ft[L],mt=Math.floor(j.start/4),ut=Math.ceil(j.count/4),dt=mt%v.width,Nt=Math.floor(mt/v.width),se=ut,lt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(n.TEXTURE_2D,0,dt,Nt,se,lt,W,at,v.data)}w.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,tt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,et),e.pixelStorei(n.UNPACK_SKIP_ROWS,pt)}}function nn(w,v,W){let at=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(at=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(at=n.TEXTURE_3D);let it=Pe(w,v),ft=v.source;e.bindTexture(at,w.__webglTexture,n.TEXTURE0+W);let xt=i.get(ft);if(ft.version!==xt.__version||it===!0){if(e.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let lt=fe.getPrimaries(fe.workingColorSpace),Ut=v.colorSpace===ji?null:fe.getPrimaries(v.colorSpace),ne=v.colorSpace===ji||lt===Ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne)}e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let et=y(v.image,!1,s.maxTextureSize);et=Ft(v,et);let pt=r.convert(v.format,v.colorSpace),L=r.convert(v.type),nt=T(v.internalFormat,pt,L,v.normalized,v.colorSpace,v.isVideoTexture);Te(at,v);let j,mt=v.mipmaps,ut=v.isVideoTexture!==!0,dt=xt.__version===void 0||it===!0,Nt=ft.dataReady,se=b(v,et);if(v.isDepthTexture)nt=x(v.format===Qi,v.type),dt&&(ut?e.texStorage2D(n.TEXTURE_2D,1,nt,et.width,et.height):e.texImage2D(n.TEXTURE_2D,0,nt,et.width,et.height,0,pt,L,null));else if(v.isDataTexture)if(mt.length>0){ut&&dt&&e.texStorage2D(n.TEXTURE_2D,se,nt,mt[0].width,mt[0].height);for(let lt=0,Ut=mt.length;lt<Ut;lt++)j=mt[lt],ut?Nt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,j.width,j.height,pt,L,j.data):e.texImage2D(n.TEXTURE_2D,lt,nt,j.width,j.height,0,pt,L,j.data);v.generateMipmaps=!1}else ut?(dt&&e.texStorage2D(n.TEXTURE_2D,se,nt,et.width,et.height),Nt&&xn(v,et,pt,L)):e.texImage2D(n.TEXTURE_2D,0,nt,et.width,et.height,0,pt,L,et.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ut&&dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,se,nt,mt[0].width,mt[0].height,et.depth);for(let lt=0,Ut=mt.length;lt<Ut;lt++)if(j=mt[lt],v.format!==yi)if(pt!==null)if(ut){if(Nt)if(v.layerUpdates.size>0){let ne=Yu(j.width,j.height,v.format,v.type);for(let St of v.layerUpdates){let Ee=j.data.subarray(St*ne/j.data.BYTES_PER_ELEMENT,(St+1)*ne/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,St,j.width,j.height,1,pt,Ee)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,j.width,j.height,et.depth,pt,j.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,lt,nt,j.width,j.height,et.depth,0,j.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?Nt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,j.width,j.height,et.depth,pt,L,j.data):e.texImage3D(n.TEXTURE_2D_ARRAY,lt,nt,j.width,j.height,et.depth,0,pt,L,j.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ut&&dt&&e.texStorage2D(n.TEXTURE_2D,se,nt,mt[0].width,mt[0].height);for(let lt=0,Ut=mt.length;lt<Ut;lt++)j=mt[lt],v.format!==yi?pt!==null?ut?Nt&&e.compressedTexSubImage2D(n.TEXTURE_2D,lt,0,0,j.width,j.height,pt,j.data):e.compressedTexImage2D(n.TEXTURE_2D,lt,nt,j.width,j.height,0,j.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?Nt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,j.width,j.height,pt,L,j.data):e.texImage2D(n.TEXTURE_2D,lt,nt,j.width,j.height,0,pt,L,j.data)}else if(v.isDataArrayTexture)if(ut){if(dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,se,nt,et.width,et.height,et.depth),Nt)if(v.layerUpdates.size>0){let lt=Yu(et.width,et.height,v.format,v.type);for(let Ut of v.layerUpdates){let ne=et.data.subarray(Ut*lt/et.data.BYTES_PER_ELEMENT,(Ut+1)*lt/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ut,et.width,et.height,1,pt,L,ne)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,pt,L,et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,nt,et.width,et.height,et.depth,0,pt,L,et.data);else if(v.isData3DTexture)ut?(dt&&e.texStorage3D(n.TEXTURE_3D,se,nt,et.width,et.height,et.depth),Nt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,pt,L,et.data)):e.texImage3D(n.TEXTURE_3D,0,nt,et.width,et.height,et.depth,0,pt,L,et.data);else if(v.isFramebufferTexture){if(dt)if(ut)e.texStorage2D(n.TEXTURE_2D,se,nt,et.width,et.height);else{let lt=et.width,Ut=et.height;for(let ne=0;ne<se;ne++)e.texImage2D(n.TEXTURE_2D,ne,nt,lt,Ut,0,pt,L,null),lt>>=1,Ut>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){let lt=n.canvas;if(lt.hasAttribute("layoutsubtree")||lt.setAttribute("layoutsubtree","true"),et.parentNode!==lt){lt.appendChild(et),h.add(v),lt.onpaint=Ut=>{let ne=Ut.changedElements;for(let St of h)ne.includes(St.image)&&(St.needsUpdate=!0)},lt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,et);else{let ne=n.RGBA,St=n.RGBA,Ee=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ne,St,Ee,et)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(mt.length>0){if(ut&&dt){let lt=Jt(mt[0]);e.texStorage2D(n.TEXTURE_2D,se,nt,lt.width,lt.height)}for(let lt=0,Ut=mt.length;lt<Ut;lt++)j=mt[lt],ut?Nt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,pt,L,j):e.texImage2D(n.TEXTURE_2D,lt,nt,pt,L,j);v.generateMipmaps=!1}else if(ut){if(dt){let lt=Jt(et);e.texStorage2D(n.TEXTURE_2D,se,nt,lt.width,lt.height)}Nt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,pt,L,et)}else e.texImage2D(n.TEXTURE_2D,0,nt,pt,L,et);R(v)&&v.mipmapsAutoUpdate===!0&&S(at),xt.__version=ft.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Bn(w,v,W){if(v.image.length!==6)return;let at=Pe(w,v),it=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+W);let ft=i.get(it);if(it.version!==ft.__version||at===!0){e.activeTexture(n.TEXTURE0+W);let xt=fe.getPrimaries(fe.workingColorSpace),tt=v.colorSpace===ji?null:fe.getPrimaries(v.colorSpace),et=v.colorSpace===ji||xt===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let pt=v.isCompressedTexture||v.image[0].isCompressedTexture,L=v.image[0]&&v.image[0].isDataTexture,nt=[];for(let St=0;St<6;St++)!pt&&!L?nt[St]=y(v.image[St],!0,s.maxCubemapSize):nt[St]=L?v.image[St].image:v.image[St],nt[St]=Ft(v,nt[St]);let j=nt[0],mt=r.convert(v.format,v.colorSpace),ut=r.convert(v.type),dt=T(v.internalFormat,mt,ut,v.normalized,v.colorSpace),Nt=v.isVideoTexture!==!0,se=ft.__version===void 0||at===!0,lt=it.dataReady,Ut=b(v,j);Te(n.TEXTURE_CUBE_MAP,v);let ne;if(v.isDepthTexture){if(dt=x(v.format===Qi,v.type),se)if(Nt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,dt,j.width,j.height);else for(let St=0;St<6;St++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,dt,j.width,j.height,0,mt,ut,null)}else if(pt){Nt&&se&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,dt,j.width,j.height);for(let St=0;St<6;St++){ne=nt[St].mipmaps;for(let Ee=0;Ee<ne.length;Ee++){let un=ne[Ee];v.format!==yi?mt!==null?Nt?lt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ee,0,0,un.width,un.height,mt,un.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ee,dt,un.width,un.height,0,un.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ee,0,0,un.width,un.height,mt,ut,un.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ee,dt,un.width,un.height,0,mt,ut,un.data)}}}else{if(ne=v.mipmaps,Nt&&se){ne.length>0&&Ut++;let St=Jt(nt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,dt,St.width,St.height)}for(let St=0;St<6;St++)if(L){Nt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,nt[St].width,nt[St].height,mt,ut,nt[St].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,dt,nt[St].width,nt[St].height,0,mt,ut,nt[St].data);for(let Ee=0;Ee<ne.length;Ee++){let ds=ne[Ee].image[St].image;Nt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ee+1,0,0,ds.width,ds.height,mt,ut,ds.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ee+1,dt,ds.width,ds.height,0,mt,ut,ds.data)}}else{Nt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,mt,ut,nt[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,dt,mt,ut,nt[St]);for(let Ee=0;Ee<ne.length;Ee++){let un=ne[Ee];Nt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ee+1,0,0,mt,ut,un.image[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ee+1,dt,mt,ut,un.image[St])}}}R(v)&&v.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),ft.__version=it.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Ve(w,v,W,at,it,ft){let xt=r.convert(W.format,W.colorSpace),tt=r.convert(W.type),et=T(W.internalFormat,xt,tt,W.normalized,W.colorSpace),pt=i.get(v),L=i.get(W);if(L.__renderTarget=v,!pt.__hasExternalTextures){let nt=Math.max(1,v.width>>ft),j=Math.max(1,v.height>>ft);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,ft,et,nt,j,v.depth,0,xt,tt,null):e.texImage2D(it,ft,et,nt,j,0,xt,tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,w),yt(v)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,it,L.__webglTexture,0,ke(v)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,at,it,L.__webglTexture,ft),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ei(w,v,W){if(n.bindRenderbuffer(n.RENDERBUFFER,w),v.depthBuffer){let at=v.depthTexture,it=at&&at.isDepthTexture?at.type:null,ft=x(v.stencilBuffer,it),xt=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;yt(v)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ke(v),ft,v.width,v.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,ke(v),ft,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ft,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,w)}else{let at=v.textures;for(let it=0;it<at.length;it++){let ft=at[it],xt=r.convert(ft.format,ft.colorSpace),tt=r.convert(ft.type),et=T(ft.internalFormat,xt,tt,ft.normalized,ft.colorSpace);yt(v)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ke(v),et,v.width,v.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,ke(v),et,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,et,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function hn(w,v,W){let at=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(v.depthTexture);it.__renderTarget=v;let ft=at?v.depthTexture.image[0]:v.depthTexture.image;(!it.__webglTexture||ft.width!==v.width||ft.height!==v.height)&&(ft.width=v.width,ft.height=v.height,v.depthTexture.needsUpdate=!0),at?Mt(v.depthTexture,0):ot(v.depthTexture,0);let xt=it.__webglTexture,tt=ke(v),et=at?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,pt=v.depthTexture.format===Qi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===qi)yt(v)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,et,xt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,pt,et,xt,0);else if(v.depthTexture.format===Qi)yt(v)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,et,xt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,pt,et,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qn(w){let v=i.get(w),W=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let at=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),at){let it=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,at.removeEventListener("dispose",it)};at.addEventListener("dispose",it),v.__depthDisposeCallback=it}v.__boundDepthTexture=at}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(W)for(let at=0;at<6;at++)hn(v.__webglFramebuffer[at],w,at);else w.texture.mipmaps.length>0?hn(v.__webglFramebuffer[0],w,0):hn(v.__webglFramebuffer,w,0);else if(W){v.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[at]),v.__webglDepthbuffer[at]===void 0)v.__webglDepthbuffer[at]=n.createRenderbuffer(),Ei(v.__webglDepthbuffer[at],w,!1);else{let it=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=v.__webglDepthbuffer[at];n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,ft)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Ei(v.__webglDepthbuffer,w,!1);else{let it=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,ft)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function jn(w,v,W){let at=i.get(w);v!==void 0&&Ve(at.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Qn(w)}function ti(w){let v=w.texture,W=i.get(w),at=i.get(v);w.addEventListener("dispose",N),O(w);let it=w.textures,ft=w.isWebGLCubeRenderTarget===!0,xt=it.length>1;if(xt||(at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture()),at.__version=v.version,o.memory.textures++),ft){W.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(v.mipmaps.length>0){W.__webglFramebuffer[tt]=[];for(let et=0;et<v.mipmaps.length;et++)W.__webglFramebuffer[tt][et]=n.createFramebuffer()}else W.__webglFramebuffer[tt]=n.createFramebuffer()}else{if(v.mipmaps.length>0){W.__webglFramebuffer=[];for(let tt=0;tt<v.mipmaps.length;tt++)W.__webglFramebuffer[tt]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(xt)for(let tt=0,et=it.length;tt<et;tt++){let pt=i.get(it[tt]);pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&yt(w)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let tt=0;tt<it.length;tt++){let et=it[tt];W.__webglColorRenderbuffer[tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[tt]);let pt=r.convert(et.format,et.colorSpace),L=r.convert(et.type),nt=T(et.internalFormat,pt,L,et.normalized,et.colorSpace,w.isXRRenderTarget===!0),j=ke(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,nt,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,W.__webglColorRenderbuffer[tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Ei(W.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ft){e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture),Te(n.TEXTURE_CUBE_MAP,v);for(let tt=0;tt<6;tt++)if(v.mipmaps.length>0)for(let et=0;et<v.mipmaps.length;et++)Ve(W.__webglFramebuffer[tt][et],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else Ve(W.__webglFramebuffer[tt],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);R(v)?S(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let tt=0,et=it.length;tt<et;tt++){let pt=it[tt],L=i.get(pt),nt=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(nt=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,L.__webglTexture),Te(nt,pt),Ve(W.__webglFramebuffer,w,pt,n.COLOR_ATTACHMENT0+tt,nt,0),R(pt)&&S(nt)}e.unbindTexture()}else{let tt=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(tt=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,at.__webglTexture),Te(tt,v),v.mipmaps.length>0)for(let et=0;et<v.mipmaps.length;et++)Ve(W.__webglFramebuffer[et],w,v,n.COLOR_ATTACHMENT0,tt,et);else Ve(W.__webglFramebuffer,w,v,n.COLOR_ATTACHMENT0,tt,0);R(v)?S(tt):v.mipmaps.length>0&&n.texParameteri(tt,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&Qn(w)}function H(w){let v=w.textures;for(let W=0,at=v.length;W<at;W++){let it=v[W];if(R(it)&&it.mipmapsAutoUpdate===!0){let ft=A(w),xt=i.get(it).__webglTexture;e.bindTexture(ft,xt),S(ft),e.unbindTexture()}}}let ei=[];function Be(w){if(w.samples>0){if(yt(w)===!1){let v=w.textures,W=w.width,at=w.height,it=n.COLOR_BUFFER_BIT,ft=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=i.get(w),tt=v.length>1;if(tt)for(let pt=0;pt<v.length;pt++)e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let pt=0;pt<v.length;pt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xt.__webglColorRenderbuffer[pt]);let L=i.get(v[pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,L,0)}n.blitFramebuffer(0,0,W,at,0,0,W,at,it,n.NEAREST),c===!0&&(ei.length=0,ei.push(n.COLOR_ATTACHMENT0+pt),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&ei.push(ft),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ei))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),tt)for(let pt=0;pt<v.length;pt++){e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,xt.__webglColorRenderbuffer[pt]);let L=i.get(v[pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,L,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&c){let v=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function ke(w){return Math.min(s.maxSamples,w.samples)}function yt(w){let v=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function sn(w){let v=o.render.frame;u.get(w)!==v&&(u.set(w,v),w.update())}function Ft(w,v){let W=w.colorSpace,at=w.format,it=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||W!==Wo&&W!==ji&&(fe.getTransfer(W)===be?(at!==yi||it!==Hn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",W)),v}function Jt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(a.width=w.naturalWidth||w.width,a.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(a.width=w.displayWidth,a.height=w.displayHeight):(a.width=w.width,a.height=w.height),a}this.allocateTextureUnit=vt,this.resetTextureUnits=B,this.getTextureUnits=G,this.setTextureUnits=st,this.setTexture2D=ot,this.setTexture2DArray=ht,this.setTexture3D=Dt,this.setTextureCube=Mt,this.rebindTextures=jn,this.setupRenderTarget=ti,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=Qn,this.setupFrameBufferTexture=Ve,this.useMultisampledRTT=yt,this.dispose=Z}function cM(n,t){function e(i,s=ji){let r,o=fe.getTransfer(s);if(i===Hn)return n.UNSIGNED_BYTE;if(i===fc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===dc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Uu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ou)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Du)return n.BYTE;if(i===Nu)return n.SHORT;if(i===eo)return n.UNSIGNED_SHORT;if(i===uc)return n.INT;if(i===xi)return n.UNSIGNED_INT;if(i===si)return n.FLOAT;if(i===_i)return n.HALF_FLOAT;if(i===Fu)return n.ALPHA;if(i===Bu)return n.RGB;if(i===yi)return n.RGBA;if(i===qi)return n.DEPTH_COMPONENT;if(i===Qi)return n.DEPTH_STENCIL;if(i===pc)return n.RED;if(i===mc)return n.RED_INTEGER;if(i===Cs)return n.RG;if(i===gc)return n.RG_INTEGER;if(i===xc)return n.RGBA_INTEGER;if(i===ga||i===xa||i===_a||i===ya)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_c||i===yc||i===vc||i===Mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Sc||i===bc||i===Tc||i===Ec||i===wc||i===va||i===Ac)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Sc||i===bc)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Tc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ec)return r.COMPRESSED_R11_EAC;if(i===wc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===va)return r.COMPRESSED_RG11_EAC;if(i===Ac)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Rc||i===Cc||i===Pc||i===Ic||i===Lc||i===Dc||i===Nc||i===Uc||i===Oc||i===Fc||i===Bc||i===kc||i===zc||i===Hc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Rc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Cc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ic)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Dc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gc||i===Vc||i===Wc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Gc)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xc||i===qc||i===Ma||i===Yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===lr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var hM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uM=`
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

}`,lf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new oa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Pi({vertexShader:hM,fragmentShader:uM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Et(new _e(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cf=class extends Ri{constructor(t,e){super();let i=this,s=null,r=1,o=null,l="local-floor",c=1,a=null,u=null,h=null,f=null,d=null,g=null,_=typeof XRWebGLBinding<"u",p=new lf,m={},y=e.getContextAttributes(),R=null,S=null,A=[],T=[],x=new Bt,b=null,O=null,P=new yn;P.viewport=new ze;let D=new yn;D.viewport=new ze;let N=[P,D],Y=new oc,C=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ot=A[$];return ot===void 0&&(ot=new Zr,A[$]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function($){let ot=A[$];return ot===void 0&&(ot=new Zr,A[$]=ot),ot.getGripSpace()},this.getHand=function($){let ot=A[$];return ot===void 0&&(ot=new Zr,A[$]=ot),ot.getHandSpace()};function Q($){let ot=T.indexOf($.inputSource);if(ot===-1)return;let ht=A[ot];ht!==void 0&&(ht.update($.inputSource,$.frame,a||o),ht.dispatchEvent({type:$.type,data:$.inputSource}))}function E(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",E),s.removeEventListener("inputsourceschange",F);for(let $=0;$<A.length;$++){let ot=T[$];ot!==null&&(T[$]=null,A[$].disconnect(ot))}C=null,Z=null,p.reset();for(let $ in m)delete m[$];if(t.setRenderTarget(R),d=null,f=null,h=null,s=null,S=null,vt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),O!==null){let $=O.camera;$.fov=O.fov,$.zoom=O.zoom,$.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){l=$,i.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||o},this.setReferenceSpace=function($){a=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",E),s.addEventListener("inputsourceschange",F),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,Dt=null,Mt=null;y.depth&&(Mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=y.stencil?Qi:qi,Dt=y.stencil?lr:xi);let jt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(jt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new qn(f.textureWidth,f.textureHeight,{format:yi,type:Hn,depthTexture:new Zi(f.textureWidth,f.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ht={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new qn(d.framebufferWidth,d.framebufferHeight,{format:yi,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),a=null,o=await s.requestReferenceSpace(l),vt.setContext(s),vt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function F($){for(let ot=0;ot<$.removed.length;ot++){let ht=$.removed[ot],Dt=T.indexOf(ht);Dt>=0&&(T[Dt]=null,A[Dt].disconnect(ht))}for(let ot=0;ot<$.added.length;ot++){let ht=$.added[ot],Dt=T.indexOf(ht);if(Dt===-1){for(let jt=0;jt<A.length;jt++)if(jt>=T.length){T.push(ht),Dt=jt;break}else if(T[jt]===null){T[jt]=ht,Dt=jt;break}if(Dt===-1)break}let Mt=A[Dt];Mt&&Mt.connect(ht)}}function I($,ot){ot===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ot.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ot=$.near,ht=$.far;p.texture!==null&&(p.depthNear>0&&(ot=p.depthNear),p.depthFar>0&&(ht=p.depthFar)),Y.near=D.near=P.near=ot,Y.far=D.far=P.far=ht,(C!==Y.near||Z!==Y.far)&&(s.updateRenderState({depthNear:Y.near,depthFar:Y.far}),C=Y.near,Z=Y.far),Y.layers.mask=$.layers.mask|6,P.layers.mask=Y.layers.mask&-5,D.layers.mask=Y.layers.mask&-3;let Dt=$.parent,Mt=Y.cameras;I(Y,Dt);for(let jt=0;jt<Mt.length;jt++)I(Mt[jt],Dt);Y.projectionMatrix.copy(P.projectionMatrix),Y.projectionMatrixInverse.copy(P.projectionMatrixInverse),O===null&&$.isPerspectiveCamera&&(O={camera:$,fov:$.fov,zoom:$.zoom}),B($,Y,Dt)};function B($,ot,ht){ht===null?$.matrix.copy(ot.matrixWorld):($.matrix.copy(ht.matrixWorld),$.matrix.invert(),$.matrix.multiply(ot.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ot.projectionMatrix),$.projectionMatrixInverse.copy(ot.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Zo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(Y)},this.getCameraTexture=function($){return m[$]};let G=null;function st($,ot){if(u=ot.getViewerPose(a||o),g=ot,u!==null){let ht=u.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let Dt=!1;ht.length!==Y.cameras.length&&(Y.cameras.length=0,Dt=!0);for(let Gt=0;Gt<ht.length;Gt++){let Te=ht[Gt],Pe=null;if(d!==null)Pe=d.getViewport(Te);else{let xn=h.getViewSubImage(f,Te);Pe=xn.viewport,Gt===0&&(t.setRenderTargetTextures(S,xn.colorTexture,xn.depthStencilTexture),t.setRenderTarget(S))}let ce=N[Gt];ce===void 0&&(ce=new yn,ce.layers.enable(Gt),ce.viewport=new ze,N[Gt]=ce),ce.matrix.fromArray(Te.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(Te.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),Gt===0&&(Y.matrix.copy(ce.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),Dt===!0&&Y.cameras.push(ce)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();let Gt=h.getDepthInformation(ht[0]);Gt&&Gt.isValid&&Gt.texture&&p.init(Gt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&_){t.state.unbindTexture(),h=i.getBinding();for(let Gt=0;Gt<ht.length;Gt++){let Te=ht[Gt].camera;if(Te){let Pe=m[Te];Pe||(Pe=new oa,m[Te]=Pe);let ce=h.getCameraImage(Te);Pe.sourceTexture=ce}}}}for(let ht=0;ht<A.length;ht++){let Dt=T[ht],Mt=A[ht];Dt!==null&&Mt!==void 0&&Mt.update(Dt,ot,a||o)}G&&G($,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),g=null}let vt=new d0;vt.setAnimationLoop(st),this.setAnimationLoop=function($){G=$},this.dispose=function(){}}},fM=new Me,b0=new Zt;b0.set(-1,0,0,0,1,0,0,0,1);function dM(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Wu(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,R,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,S)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&l(p,m)):m.isPointsMaterial?c(p,m,y,R):m.isSpriteMaterial?a(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Nn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Nn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=t.get(m),R=y.envMap,S=y.envMapRotation;R&&(p.envMap.value=R,p.envMapRotation.value.setFromMatrix4(fM.makeRotationFromEuler(S)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(b0),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function l(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,y,R){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=R*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Nn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function pM(n,t,e,i){let s={},r={};function o(y,R){let S=R.program;i.uniformBlockBinding(y,S,s[y.id])}function l(y,R){let S=s[y.id];S===void 0&&(g(y),S=c(y),s[y.id]=S,y.addEventListener("dispose",p));let A=R.program;i.updateUBOMapping(y,A);let T=t.render.frame;r[y.id]!==T&&(a(y),r[y.id]=T)}function c(y){let R=n.createBuffer(),S=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,R),n.bufferData(n.UNIFORM_BUFFER,S,A),n.bindBuffer(n.UNIFORM_BUFFER,null),R}function a(y){let R=s[y.id],S=y.uniforms,A=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let T=0,x=S.length;T<x;T++){let b=S[T];if(Array.isArray(b))for(let O=0,P=b.length;O<P;O++)u(b[O],T,O,A);else u(b,T,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,R,S,A){if(f(y,R,S,A)===!0){let T=y.__offset,x=y.value;if(Array.isArray(x)){let b=0;for(let O=0;O<x.length;O++){let P=x[O],D=_(P,!0);h(P,y.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,y.__data)}}function h(y,R,S){typeof y=="number"||typeof y=="boolean"?R[S]=y:y.isMatrix3?(R[S]=y.elements[0],R[S+1]=y.elements[1],R[S+2]=y.elements[2],R[S+3]=0,R[S+4]=y.elements[3],R[S+5]=y.elements[4],R[S+6]=y.elements[5],R[S+7]=0,R[S+8]=y.elements[6],R[S+9]=y.elements[7],R[S+10]=y.elements[8],R[S+11]=0):ArrayBuffer.isView(y)?R.set(y.subarray(0,R.length-S),S):y.toArray(R,S)}function f(y,R,S,A){let T=y.value,x=R+"_"+S;if(Array.isArray(T)){A[x]===void 0&&(A[x]=[]);let b=A[x],O=!1;for(let P=0;P<T.length;P++)d(T[P],b,P)===!0&&(O=!0);return O}return d(T,A,x)}function d(y,R,S){if(R[S]===void 0)return typeof y=="number"||typeof y=="boolean"?R[S]=y:ArrayBuffer.isView(y)?R[S]=y.slice():R[S]=y.clone(),!0;{let A=R[S];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return R[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function g(y){let R=y.uniforms,S=0,A=16;for(let x=0,b=R.length;x<b;x++){let O=Array.isArray(R[x])?R[x]:[R[x]];for(let P=0,D=O.length;P<D;P++){let N=O[P],Y=Array.isArray(N.value)?N.value:[N.value],C=Array.isArray(R[x])||Array.isArray(N.value),Z=S;for(let E=0,F=Y.length;E<F;E++){let I=Y[E],B=_(I,C),G=S%A,st=G%B.boundary,vt=G+st;S+=st,vt!==0&&A-vt<B.storage&&(S+=A-vt),E===0&&(Z=S),S+=B.storage}let Q=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new Q((S-Z)/Float32Array.BYTES_PER_ELEMENT),N.__offset=Z}}let T=S%A;return T>0&&(S+=A-T),y.__size=S,y.__cache={},this}function _(y,R){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",y),R===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(y){let R=y.target;R.removeEventListener("dispose",p),n.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:l,dispose:m}}var mM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function gM(){return Li===null&&(Li=new na(mM,16,16,Cs,_i),Li.name="DFG_LUT",Li.minFilter=Ln,Li.magFilter=Ln,Li.wrapS=Ai,Li.wrapT=Ai,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var jc=class{constructor(t={}){let{canvas:e=Np(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:a=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Hn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let _=d,p=new Set([xc,gc,mc]),m=new Set([Hn,xi,eo,lr,fc,dc]),y=new Uint32Array(4),R=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},A=null,T=null,x=[],b=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,D=!1,N=null,Y=null,C=null,Z=null;this._outputColorSpace=In;let Q=0,E=0,F=null,I=-1,B=null,G=new ze,st=new ze,vt=null,$=new $t(0),ot=0,ht=e.width,Dt=e.height,Mt=1,jt=null,$e=null,Gt=new ze(0,0,ht,Dt),Te=new ze(0,0,ht,Dt),Pe=!1,ce=new Ss,xn=new Xl,nn=!1,Bn=!1,Ve=new Me,Ei=new z,hn=new ze,Qn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jn=!1;function ti(){return F===null?Mt:1}let H=i;function ei(M,U){return e.getContext(M,U)}let Be,ke,yt,sn,Ft,Jt,w,v,W,at,it,ft,xt,tt,et,pt,L,nt,j,mt,ut,dt,Nt;try{let M={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:a,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",ne,!1),e.addEventListener("webglcontextcreationerror",St,!1),H===null){let U="webgl2";if(H=ei(U,M),H===null)throw ei(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}se()}catch(M){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Wt("WebGLRenderer: "+M.message),M}function se(){Be=new Av(H),Be.init(),ut=new cM(H,Be),ke=new gv(H,Be,t,ut),yt=new aM(H,Be),ke.reversedDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),Y=H.createFramebuffer(),C=H.createFramebuffer(),Z=H.createFramebuffer(),sn=new Pv(H),Ft=new Y1,Jt=new lM(H,Be,yt,Ft,ke,ut,sn),w=new wv(P),v=new Lx(H),dt=new pv(H,v),W=new Rv(H,v,sn,dt),at=new Lv(H,W,v,dt,sn),nt=new Iv(H,ke,Jt),et=new xv(Ft),it=new q1(P,w,Be,ke,dt,et),ft=new dM(P,Ft),xt=new J1,tt=new eM(Be),L=new dv(P,w,yt,at,g,c),pt=new oM(P,at,ke),Nt=new pM(H,sn,ke,yt),j=new mv(H,Be,sn),mt=new Cv(H,Be,sn),sn.programs=it.programs,P.capabilities=ke,P.extensions=Be,P.properties=Ft,P.renderLists=xt,P.shadowMap=pt,P.state=yt,P.info=sn}_!==Hn&&(O=new Nv(_,e.width,e.height,l,s,r));let lt=new cf(P,H);this.xr=lt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let M=Be.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Be.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(M){M!==void 0&&(Mt=M,this.setSize(ht,Dt,!1))},this.getSize=function(M){return M.set(ht,Dt)},this.setSize=function(M,U,J=!0){if(lt.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=M,Dt=U,e.width=Math.floor(M*Mt),e.height=Math.floor(U*Mt),J===!0&&(e.style.width=M+"px",e.style.height=U+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(ht*Mt,Dt*Mt).floor()},this.setDrawingBufferSize=function(M,U,J){ht=M,Dt=U,Mt=J,e.width=Math.floor(M*J),e.height=Math.floor(U*J),this.setViewport(0,0,M,U)},this.setEffects=function(M){if(_===Hn){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let U=0;U<M.length;U++)if(M[U].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(G)},this.getViewport=function(M){return M.copy(Gt)},this.setViewport=function(M,U,J,V){M.isVector4?Gt.set(M.x,M.y,M.z,M.w):Gt.set(M,U,J,V),yt.viewport(G.copy(Gt).multiplyScalar(ti()).round())},this.getScissor=function(M){return M.copy(Te)},this.setScissor=function(M,U,J,V){M.isVector4?Te.set(M.x,M.y,M.z,M.w):Te.set(M,U,J,V),yt.scissor(st.copy(Te).multiplyScalar(ti()).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(M){yt.setScissorTest(Pe=M)},this.setOpaqueSort=function(M){jt=M},this.setTransparentSort=function(M){$e=M},this.getClearColor=function(M){return M.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,J=!0){let V=0;if(M){let X=!1;if(F!==null){let _t=F.texture.format;X=p.has(_t)}if(X){let _t=F.texture.type,wt=m.has(_t),gt=L.getClearColor(),Tt=L.getClearAlpha(),It=gt.r,Kt=gt.g,he=gt.b;wt?(y[0]=It,y[1]=Kt,y[2]=he,y[3]=Tt,H.clearBufferuiv(H.COLOR,0,y)):(R[0]=It,R[1]=Kt,R[2]=he,R[3]=Tt,H.clearBufferiv(H.COLOR,0,R))}else V|=H.COLOR_BUFFER_BIT}U&&(V|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(V|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&H.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),N=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",St,!1),L.dispose(),xt.dispose(),tt.dispose(),Jt.dispose(),Ft.dispose(),w.dispose(),at.dispose(),W.dispose(),dt.dispose(),Nt.dispose(),it.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",_d),lt.removeEventListener("sessionend",yd),Xs.stop()};function Ut(M){M.preventDefault(),Yo("WebGLRenderer: Context Lost."),D=!0}function ne(){Yo("WebGLRenderer: Context Restored."),D=!1;let M=sn.autoReset,U=pt.enabled,J=pt.autoUpdate,V=pt.needsUpdate,X=pt.type;se(),sn.autoReset=M,pt.enabled=U,pt.autoUpdate=J,pt.needsUpdate=V,pt.type=X}function St(M){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ee(M){let U=M.target;U.removeEventListener("dispose",Ee),un(U)}function un(M){ds(M),Ft.remove(M)}function ds(M){let U=Ft.get(M).programs;U!==void 0&&(U.forEach(function(J){it.releaseProgram(J)}),M.isShaderMaterial&&it.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,J,V,X,_t){U===null&&(U=Qn);let wt=X.isMesh&&X.matrixWorld.determinantAffine()<0,gt=Bg(M,U,J,V,X);yt.setMaterial(V,wt);let Tt=J.index,It=1;if(V.wireframe===!0){if(Tt=W.getWireframeAttribute(J),Tt===void 0)return;It=2}let Kt=J.drawRange,he=J.attributes.position,Ct=Kt.start*It,ue=(Kt.start+Kt.count)*It;_t!==null&&(Ct=Math.max(Ct,_t.start*It),ue=Math.min(ue,(_t.start+_t.count)*It)),Tt!==null?(Ct=Math.max(Ct,0),ue=Math.min(ue,Tt.count)):he!=null&&(Ct=Math.max(Ct,0),ue=Math.min(ue,he.count));let Ke=ue-Ct;if(Ke<0||Ke===1/0)return;dt.setup(X,V,gt,J,Tt);let De,Ie=j;if(Tt!==null&&(De=v.get(Tt),Ie=mt,Ie.setIndex(De)),X.isMesh)V.wireframe===!0?(yt.setLineWidth(V.wireframeLinewidth*ti()),Ie.setMode(H.LINES)):Ie.setMode(H.TRIANGLES);else if(X.isLine){let bn=V.linewidth;bn===void 0&&(bn=1),yt.setLineWidth(bn*ti()),X.isLineSegments?Ie.setMode(H.LINES):X.isLineLoop?Ie.setMode(H.LINE_LOOP):Ie.setMode(H.LINE_STRIP)}else X.isPoints?Ie.setMode(H.POINTS):X.isSprite&&Ie.setMode(H.TRIANGLES);if(X.isBatchedMesh)if(Be.get("WEBGL_multi_draw"))Ie.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let bn=X._multiDrawStarts,Pt=X._multiDrawCounts,Cn=X._multiDrawCount,ve=Tt?v.get(Tt).bytesPerElement:1,qs=Ft.get(V).currentProgram.getUniforms();for(let Tn=0;Tn<Cn;Tn++)qs.setValue(H,"_gl_DrawID",Tn),Ie.render(bn[Tn]/ve,Pt[Tn])}else if(X.isInstancedMesh)Ie.renderInstances(Ct,Ke,X.count);else if(J.isInstancedBufferGeometry){let bn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Pt=Math.min(J.instanceCount,bn);Ie.renderInstances(Ct,Ke,Pt)}else Ie.render(Ct,Ke)};function xd(M,U,J,V){N!==null&&M.isNodeMaterial&&N.setObject(V,M),nn===!0&&et.setState(M,J,!1),M.transparent===!0&&M.side===Ye&&M.forceSinglePass===!1?(M.side=Nn,M.needsUpdate=!0,Do(M,U,V),M.side=Rs,M.needsUpdate=!0,Do(M,U,V),M.side=Ye):Do(M,U,V)}this.compile=function(M,U,J=null){J===null&&(J=M),N!==null&&N.renderStart(M,U,J),T=tt.get(J),T.init(U),b.push(T),J.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),M!==J&&M.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),T.setupLights(),N!==null&&N.updateLights(T.state.lightsArray),Bn=this.localClippingEnabled,nn=et.init(this.clippingPlanes,Bn),nn===!0&&et.setGlobalState(this.clippingPlanes,U),N!==null&&pt.render(T.state.shadowsArray,J,U);let V=new Set;return M.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let _t=X.material;if(_t)if(Array.isArray(_t))for(let wt=0;wt<_t.length;wt++){let gt=_t[wt];xd(gt,J,U,X),V.add(gt)}else xd(_t,J,U,X),V.add(_t)}),T=b.pop(),N!==null&&N.renderEnd(),V},this.compileAsync=function(M,U,J=null){let V=this.compile(M,U,J);return new Promise(X=>{function _t(){if(V.forEach(function(wt){let Tt=Ft.get(wt).currentProgram;(Tt===void 0||Tt.isReady())&&V.delete(wt)}),V.size===0){X(M);return}setTimeout(_t,10)}Be.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let zh=null;function Og(M){zh&&zh(M)}function _d(){Xs.stop()}function yd(){Xs.start()}let Xs=new d0;Xs.setAnimationLoop(Og),typeof self<"u"&&Xs.setContext(self),this.setAnimationLoop=function(M){zh=M,lt.setAnimationLoop(M),M===null?Xs.stop():Xs.start()},lt.addEventListener("sessionstart",_d),lt.addEventListener("sessionend",yd),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;N!==null&&N.renderStart(M,U);let J=lt.enabled===!0&&lt.isPresenting===!0,V=O!==null&&(F===null||J)&&O.begin(P,F);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(U),U=lt.getCamera()),M.isScene===!0&&M.onBeforeRender(P,M,U,F),T=tt.get(M,b.length),T.init(U),T.state.textureUnits=Jt.getTextureUnits(),b.push(T),Ve.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?xn.setFromArrayCamera(U):ce.setFromProjectionMatrix(Ve,ii,U.reversedDepth),Bn=this.localClippingEnabled,nn=et.init(this.clippingPlanes,Bn),A=xt.get(M,x.length),A.init(),x.push(A),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let wt=P.xr.getDepthSensingMesh();wt!==null&&Hh(wt,U,-1/0,P.sortObjects)}Hh(M,U,0,P.sortObjects),A.finish(),N!==null&&N.updateLights(T.state.lightsArray),P.sortObjects===!0&&A.sort(jt,$e),jn=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,jn&&L.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),nn===!0&&et.beginShadows();let X=T.state.shadowsArray;if(pt.render(X,M,U),nn===!0&&et.endShadows(),(V&&O.hasRenderPass())===!1){let wt=A.opaque,gt=A.transmissive;if(T.setupLights(),U.isArrayCamera){let Tt=U.cameras;if(gt.length>0)for(let It=0,Kt=Tt.length;It<Kt;It++){let he=Tt[It];Md(wt,gt,M,he)}jn&&L.render(M);for(let It=0,Kt=Tt.length;It<Kt;It++){let he=Tt[It];vd(A,M,he,he.viewport)}}else gt.length>0&&Md(wt,gt,M,U),jn&&L.render(M),vd(A,M,U)}F!==null&&E===0&&(Jt.updateMultisampleRenderTarget(F),Jt.updateRenderTargetMipmap(F)),V&&O.end(P),M.isScene===!0&&M.onAfterRender(P,M,U),dt.resetDefaultState(),I=-1,B=null,b.pop(),b.length>0?(T=b[b.length-1],Jt.setTextureUnits(T.state.textureUnits),nn===!0&&et.setGlobalState(P.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,N!==null&&N.renderEnd()};function Hh(M,U,J,V){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)J=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)T.pushLight(M),M.castShadow&&T.pushShadow(M);else if(M.isSprite){let wt=U.isArrayCamera?xn:ce;if(!M.frustumCulled||M.intersectsFrustum(wt)){V&&hn.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ve);let gt=at.update(M),Tt=M.material;Tt.visible&&A.push(M,gt,Tt,J,hn.z,null,U)}}else if(M.isMesh||M.isLine||M.isPoints){let wt=U.isArrayCamera?xn:ce;if(!M.frustumCulled||M.intersectsFrustum(wt)){let gt=at.update(M),Tt=M.material;if(V&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),hn.copy(M.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),hn.copy(gt.boundingSphere.center)),hn.applyMatrix4(M.matrixWorld).applyMatrix4(Ve)),Array.isArray(Tt)){let It=gt.groups;for(let Kt=0,he=It.length;Kt<he;Kt++){let Ct=It[Kt],ue=Tt[Ct.materialIndex];ue&&ue.visible&&A.push(M,gt,ue,J,hn.z,Ct,U)}}else Tt.visible&&A.push(M,gt,Tt,J,hn.z,null,U)}}}let _t=M.children;for(let wt=0,gt=_t.length;wt<gt;wt++)Hh(_t[wt],U,J,V)}function vd(M,U,J,V){let{opaque:X,transmissive:_t,transparent:wt}=M;T.setupLightsView(J),nn===!0&&et.setGlobalState(P.clippingPlanes,J),V&&yt.viewport(G.copy(V)),X.length>0&&sl(X,U,J),_t.length>0&&sl(_t,U,J),wt.length>0&&sl(wt,U,J),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Md(M,U,J,V){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[V.id]===void 0){let Ct=Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[V.id]=new qn(1,1,{generateMipmaps:!0,type:Ct?_i:Hn,minFilter:Ki,samples:Math.max(4,ke.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let _t=T.state.transmissionRenderTarget[V.id],wt=V.viewport||G;_t.setSize(wt.z*P.transmissionResolutionScale,wt.w*P.transmissionResolutionScale);let gt=P.getRenderTarget(),Tt=P.getActiveCubeFace(),It=P.getActiveMipmapLevel();P.setRenderTarget(_t),P.getClearColor($),ot=P.getClearAlpha(),ot<1&&P.setClearColor(16777215,.5),P.clear(),jn&&L.render(J);let Kt=P.toneMapping;P.toneMapping=Ii;let he=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),T.setupLightsView(V),nn===!0&&et.setGlobalState(P.clippingPlanes,V),sl(M,J,V),Jt.updateMultisampleRenderTarget(_t),Jt.updateRenderTargetMipmap(_t),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let ue=0,Ke=U.length;ue<Ke;ue++){let De=U[ue],{object:Ie,geometry:bn,material:Pt,group:Cn}=De;if(Pt.side===Ye&&Ie.layers.test(V.layers)){let ve=Pt.side;Pt.side=Nn,Pt.needsUpdate=!0,Sd(Ie,J,V,bn,Pt,Cn),Pt.side=ve,Pt.needsUpdate=!0,Ct=!0}}Ct===!0&&(Jt.updateMultisampleRenderTarget(_t),Jt.updateRenderTargetMipmap(_t))}P.setRenderTarget(gt,Tt,It),P.setClearColor($,ot),he!==void 0&&(V.viewport=he),P.toneMapping=Kt}function sl(M,U,J){let V=U.isScene===!0?U.overrideMaterial:null;for(let X=0,_t=M.length;X<_t;X++){let wt=M[X],{object:gt,geometry:Tt,group:It}=wt,Kt=wt.material;Kt.allowOverride===!0&&V!==null&&(Kt=V),gt.layers.test(J.layers)&&Sd(gt,U,J,Tt,Kt,It)}}function Sd(M,U,J,V,X,_t){N!==null&&X.isNodeMaterial&&N.setObject(M,X),M.onBeforeRender(P,U,J,V,X,_t),M.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),X.onBeforeRender(P,U,J,V,M,_t),X.transparent===!0&&X.side===Ye&&X.forceSinglePass===!1?(X.side=Nn,X.needsUpdate=!0,P.renderBufferDirect(J,U,V,X,M,_t),X.side=Rs,X.needsUpdate=!0,P.renderBufferDirect(J,U,V,X,M,_t),X.side=Ye):P.renderBufferDirect(J,U,V,X,M,_t),M.onAfterRender(P,U,J,V,X,_t)}function bd(M){let U=0;for(let J of M)J.texture!==null&&U++;return U}function Do(M,U,J){U.isScene!==!0&&(U=Qn);let V=Ft.get(M),X=T.state.lights,_t=T.state.shadowsArray,wt=X.state.version,gt=it.getParameters(M,X.state,_t,U,J,T.state.lightProbeGridArray),Tt=it.getProgramCacheKey(gt),It=V.programs;V.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let Kt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;V.envMap=w.get(M.envMap||V.environment,Kt),V.envMapRotation=V.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,It===void 0&&(M.addEventListener("dispose",Ee),It=new Map,V.programs=It,V.programVariants=new Map);let he=It.get(Tt);if(he!==void 0){if(V.currentProgram===he&&V.lightsStateVersion===wt)return Ed(M,gt),he}else gt.uniforms=it.getUniforms(M),N!==null&&M.isNodeMaterial&&N.build(M,J,gt),M.onBeforeCompile(gt,P),he=it.acquireProgram(gt,Tt),It.set(Tt,he),V.uniforms=gt.uniforms;let Ct=V.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ct.clippingPlanes=et.uniform),Ed(M,gt),V.needsLights=zg(M),V.lightsStateVersion=wt,V.needsLights&&(Ct.ambientLightColor.value=X.state.ambient,Ct.lightProbe.value=X.state.probe,Ct.sunLights.value=X.state.sun,Ct.sunLightShadows.value=X.state.sunShadow,Ct.directionalLights.value=X.state.directional,Ct.directionalLightShadows.value=X.state.directionalShadow,Ct.spotLights.value=X.state.spot,Ct.spotLightShadows.value=X.state.spotShadow,Ct.rectAreaLights.value=X.state.rectArea,Ct.ltc_1.value=X.state.rectAreaLTC1,Ct.ltc_2.value=X.state.rectAreaLTC2,Ct.pointLights.value=X.state.point,Ct.pointLightShadows.value=X.state.pointShadow,Ct.hemisphereLights.value=X.state.hemi,Ct.sunShadowMatrix.value=X.state.sunShadowMatrix,Ct.sunShadowCascade.value=X.state.sunShadowCascade,Ct.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ct.spotLightMatrix.value=X.state.spotLightMatrix,Ct.spotLightMap.value=X.state.spotLightMap,Ct.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=bd(T.state.lightProbeGridArray),V.currentProgram=he,V.uniformsList=null,he}function Fg(M,U,J,V,X){let _t=Ft.get(M),wt=_t.currentProgram.id+","+V+","+X,gt=_t.programVariants.get(wt);return gt===void 0?(gt=Do(M,U,J),_t.programVariants.set(wt,gt)):(_t.currentProgram=gt,_t.uniformsList=null,_t.outputColorSpace=V,_t.toneMapping=X),gt}function Td(M){if(M.uniformsList===null){let U=M.currentProgram.getUniforms();M.uniformsList=no.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function Ed(M,U){let J=Ft.get(M);J.outputColorSpace=U.outputColorSpace,J.batching=U.batching,J.batchingColor=U.batchingColor,J.instancing=U.instancing,J.instancingColor=U.instancingColor,J.instancingMorph=U.instancingMorph,J.skinning=U.skinning,J.morphTargets=U.morphTargets,J.morphNormals=U.morphNormals,J.morphColors=U.morphColors,J.morphTargetsCount=U.morphTargetsCount,J.numClippingPlanes=U.numClippingPlanes,J.numIntersection=U.numClipIntersection,J.vertexAlphas=U.vertexAlphas,J.vertexTangents=U.vertexTangents,J.toneMapping=U.toneMapping}function Bg(M,U,J,V,X){U.isScene!==!0&&(U=Qn),Jt.resetTextureUnits();let _t=U.fog,wt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,gt=F===null?P.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:fe.workingColorSpace,Tt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,It=w.get(V.envMap||wt,Tt),Kt=V.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,he=!!J.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ct=!!J.morphAttributes.position,ue=!!J.morphAttributes.normal,Ke=!!J.morphAttributes.color,De=Ii;V.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(De=P.toneMapping);let Ie=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,bn=Ie!==void 0?Ie.length:0,Pt=Ft.get(V),Cn=T.state.lights;if(nn===!0&&(Bn===!0||M!==B)){let We=M===B&&V.id===I;et.setState(V,M,We)}let ve=!1,qs=!1;V.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==Cn.state.version||X.isBatchedMesh&&Pt.batching===!1||!X.isBatchedMesh&&Pt.batching===!0||X.isBatchedMesh&&Pt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Pt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Pt.instancing===!1||!X.isInstancedMesh&&Pt.instancing===!0||X.isSkinnedMesh&&Pt.skinning===!1||!X.isSkinnedMesh&&Pt.skinning===!0||X.isInstancedMesh&&Pt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Pt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Pt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Pt.instancingMorph===!1&&X.morphTexture!==null||Pt.envMap!==It||V.fog===!0&&Pt.fog!==_t||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==et.numPlanes||Pt.numIntersection!==et.numIntersection)||Pt.vertexAlphas!==Kt||Pt.vertexTangents!==he||Pt.morphTargets!==Ct||Pt.morphNormals!==ue||Pt.morphColors!==Ke||Pt.morphTargetsCount!==bn||Pt.numLightProbeGrids!==bd(T.state.lightProbeGridArray)?ve=!0:(Pt.outputColorSpace!==gt||Pt.toneMapping!==De)&&(qs=!0):(ve=!0,Pt.__version=V.version);let Tn=Pt.currentProgram;(ve===!0||qs===!0)&&(Tn=qs===!0?Fg(V,U,X,gt,De):Do(V,U,X),N&&V.isNodeMaterial&&N.onUpdateProgram(V,Tn,Pt));let rl=!1,ps=!1,Ys=!1,ge=Tn.getUniforms(),_n=Pt.uniforms;if(yt.useProgram(Tn.program)&&(rl=!0,ps=!0,Ys=!0),V.id!==I&&(I=V.id,ps=!0),rl||B!==M){yt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ge.setValue(H,"projectionMatrix",M.projectionMatrix),ge.setValue(H,"viewMatrix",M.matrixWorldInverse);let fn=ge.map.cameraPosition;fn!==void 0&&fn.setValue(H,Ei.setFromMatrixPosition(M.matrixWorld)),ke.logarithmicDepthBuffer&&ge.setValue(H,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ge.setValue(H,"isOrthographic",M.isOrthographicCamera===!0),B!==M&&(B=M,ps=!0,Ys=!0)}if(Pt.needsLights&&(Cn.state.sunShadowMap.length>0&&ge.setValue(H,"sunShadowMap",Cn.state.sunShadowMap,Jt),Cn.state.directionalShadowMap.length>0&&ge.setValue(H,"directionalShadowMap",Cn.state.directionalShadowMap,Jt),Cn.state.spotShadowMap.length>0&&ge.setValue(H,"spotShadowMap",Cn.state.spotShadowMap,Jt),Cn.state.pointShadowMap.length>0&&ge.setValue(H,"pointShadowMap",Cn.state.pointShadowMap,Jt)),X.isSkinnedMesh){ge.setOptional(H,X,"bindMatrix"),ge.setOptional(H,X,"bindMatrixInverse");let We=X.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),ge.setValue(H,"boneTexture",We.boneTexture,Jt))}X.isBatchedMesh&&(ge.setOptional(H,X,"batchingTexture"),ge.setValue(H,"batchingTexture",X._matricesTexture,Jt),ge.setOptional(H,X,"batchingIdTexture"),ge.setValue(H,"batchingIdTexture",X._indirectTexture,Jt),ge.setOptional(H,X,"batchingColorTexture"),X._colorsTexture!==null&&ge.setValue(H,"batchingColorTexture",X._colorsTexture,Jt));let ui=J.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&nt.update(X,J,Tn),(ps||Pt.receiveShadow!==X.receiveShadow)&&(Pt.receiveShadow=X.receiveShadow,ge.setValue(H,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(_n.envMapIntensity.value=U.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=gM()),ps){if(ge.setValue(H,"toneMappingExposure",P.toneMappingExposure),Pt.needsLights&&kg(_n,Ys),_t&&V.fog===!0&&ft.refreshFogUniforms(_n,_t),ft.refreshMaterialUniforms(_n,V,Mt,Dt,T.state.transmissionRenderTarget[M.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let We=S,fn=0;for(let Bi of T.state.lightProbeGridArray)Bi.texture!==null&&(We.textures[fn]=Bi.texture,We.min[fn]=Bi.boundingBox.min,We.max[fn]=Bi.boundingBox.max,We.resolution[fn]=Bi.resolution,fn++);for(let Bi in We)We[Bi].length=fn;_n.probesSH.value=We.textures,_n.probesMin.value=We.min,_n.probesMax.value=We.max,_n.probesResolution.value=We.resolution}no.upload(H,Td(Pt),_n,Jt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(no.upload(H,Td(Pt),_n,Jt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ge.setValue(H,"center",X.center),ge.setValue(H,"modelViewMatrix",X.modelViewMatrix),ge.setValue(H,"normalMatrix",X.normalMatrix),ge.setValue(H,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){let We=V.uniformsGroups;for(let fn=0,Bi=We.length;fn<Bi;fn++){let Ad=We[fn];Nt.update(Ad,Tn),Nt.bind(Ad,Tn)}}return Tn}function kg(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.sunLights.needsUpdate=U,M.sunLightShadows.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function zg(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(M,U,J){let V=Ft.get(M);V.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ft.get(M.texture).__webglTexture=U,Ft.get(M.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:J,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,U){let J=Ft.get(M);J.__webglFramebuffer=U,J.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(M,U=0,J=0){F=M,Q=U,E=J;let V=null,X=!1,_t=!1;if(M){let gt=Ft.get(M);if(gt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(H.FRAMEBUFFER,gt.__webglFramebuffer),G.copy(M.viewport),st.copy(M.scissor),vt=M.scissorTest,yt.viewport(G),yt.scissor(st),yt.setScissorTest(vt),I=-1;return}else if(gt.__webglFramebuffer===void 0)Jt.setupRenderTarget(M);else if(gt.__hasExternalTextures)Jt.rebindTextures(M,Ft.get(M.texture).__webglTexture,Ft.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Kt=M.depthTexture;if(gt.__boundDepthTexture!==Kt){if(Kt!==null&&Ft.has(Kt)&&(M.width!==Kt.image.width||M.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(M)}}let Tt=M.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(_t=!0);let It=Ft.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(It[U])?V=It[U][J]:V=It[U],X=!0):M.samples>0&&Jt.useMultisampledRTT(M)===!1?V=Ft.get(M).__webglMultisampledFramebuffer:Array.isArray(It)?V=It[J]:V=It,G.copy(M.viewport),st.copy(M.scissor),vt=M.scissorTest}else G.copy(Gt).multiplyScalar(Mt).floor(),st.copy(Te).multiplyScalar(Mt).floor(),vt=Pe;if(J!==0&&(V=Y),yt.bindFramebuffer(H.FRAMEBUFFER,V)&&yt.drawBuffers(M,V),yt.viewport(G),yt.scissor(st),yt.setScissorTest(vt),X){let gt=Ft.get(M.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+U,gt.__webglTexture,J)}else if(_t){let gt=U;for(let Tt=0;Tt<M.textures.length;Tt++){let It=Ft.get(M.textures[Tt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Tt,It.__webglTexture,J,gt)}}else if(M!==null&&J!==0){let gt=Ft.get(M.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,gt.__webglTexture,J)}I=-1};function wd(M){let U=Ft.get(M);return(U.__readFormat!==M.format||U.__readType!==M.type)&&(U.__readFormat=M.format,U.__readType=M.type,U.__formatReadable=ke.textureFormatReadable(M.format),U.__typeReadable=ke.textureTypeReadable(M.type)),U}this.readRenderTargetPixels=function(M,U,J,V,X,_t,wt,gt=0){if(!(M&&M.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Ft.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&wt!==void 0&&(Tt=Tt[wt],Array.isArray(Tt)&&(Tt=Tt[0])),Tt){yt.bindFramebuffer(H.FRAMEBUFFER,Tt);try{let It=M.textures[gt],Kt=It.format,he=It.type;M.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+gt);let Ct=wd(It);if(Ct.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-V&&J>=0&&J<=M.height-X&&H.readPixels(U,J,V,X,ut.convert(Kt),ut.convert(he),_t)}finally{let It=F!==null?Ft.get(F).__webglFramebuffer:null;yt.bindFramebuffer(H.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(M,U,J,V,X,_t,wt,gt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Ft.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&wt!==void 0&&(Tt=Tt[wt],Array.isArray(Tt)&&(Tt=Tt[0])),Tt)if(U>=0&&U<=M.width-V&&J>=0&&J<=M.height-X){yt.bindFramebuffer(H.FRAMEBUFFER,Tt);let It=M.textures[gt],Kt=It.format,he=It.type;M.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+gt);let Ct=wd(It);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ue=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ue),H.bufferData(H.PIXEL_PACK_BUFFER,_t.byteLength,H.STREAM_READ),H.readPixels(U,J,V,X,ut.convert(Kt),ut.convert(he),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Ke=F!==null?Ft.get(F).__webglFramebuffer:null;yt.bindFramebuffer(H.FRAMEBUFFER,Ke);let De=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Op(H,De,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ue),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,_t),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ue),H.deleteSync(De),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,U=null,J=0){let V=Math.pow(2,-J),X=Math.floor(M.image.width*V),_t=Math.floor(M.image.height*V),wt=U!==null?U.x:0,gt=U!==null?U.y:0;Jt.setTexture2D(M,0),H.copyTexSubImage2D(H.TEXTURE_2D,J,0,0,wt,gt,X,_t),yt.unbindTexture()},this.copyTextureToTexture=function(M,U,J=null,V=null,X=0,_t=0){let wt,gt,Tt,It,Kt,he,Ct,ue,Ke,De=M.isCompressedTexture?M.mipmaps[_t]:M.image;if(J!==null)wt=J.max.x-J.min.x,gt=J.max.y-J.min.y,Tt=J.isBox3?J.max.z-J.min.z:1,It=J.min.x,Kt=J.min.y,he=J.isBox3?J.min.z:0;else{let ge=Math.pow(2,-X);wt=Math.floor(De.width*ge),gt=Math.floor(De.height*ge),M.isDataArrayTexture?Tt=De.depth:M.isData3DTexture?Tt=Math.floor(De.depth*ge):Tt=1,It=0,Kt=0,he=0}V!==null?(Ct=V.x,ue=V.y,Ke=V.z):(Ct=0,ue=0,Ke=0);let Ie=ut.convert(U.format),bn=ut.convert(U.type),Pt;U.isData3DTexture?(Jt.setTexture3D(U,0),Pt=H.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Jt.setTexture2DArray(U,0),Pt=H.TEXTURE_2D_ARRAY):(Jt.setTexture2D(U,0),Pt=H.TEXTURE_2D),yt.activeTexture(H.TEXTURE0),yt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,U.flipY),yt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),yt.pixelStorei(H.UNPACK_ALIGNMENT,U.unpackAlignment);let Cn=yt.getParameter(H.UNPACK_ROW_LENGTH),ve=yt.getParameter(H.UNPACK_IMAGE_HEIGHT),qs=yt.getParameter(H.UNPACK_SKIP_PIXELS),Tn=yt.getParameter(H.UNPACK_SKIP_ROWS),rl=yt.getParameter(H.UNPACK_SKIP_IMAGES);yt.pixelStorei(H.UNPACK_ROW_LENGTH,De.width),yt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,De.height),yt.pixelStorei(H.UNPACK_SKIP_PIXELS,It),yt.pixelStorei(H.UNPACK_SKIP_ROWS,Kt),yt.pixelStorei(H.UNPACK_SKIP_IMAGES,he);let ps=M.isDataArrayTexture||M.isData3DTexture,Ys=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){let ge=Ft.get(M),_n=Ft.get(U),ui=Ft.get(ge.__renderTarget),We=Ft.get(_n.__renderTarget);yt.bindFramebuffer(H.READ_FRAMEBUFFER,ui.__webglFramebuffer),yt.bindFramebuffer(H.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let fn=0;fn<Tt;fn++)ps&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ft.get(M).__webglTexture,X,he+fn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ft.get(U).__webglTexture,_t,Ke+fn)),H.blitFramebuffer(It,Kt,It+wt,Kt+gt,Ct,ue,Ct+wt,ue+gt,H.DEPTH_BUFFER_BIT,H.NEAREST);yt.bindFramebuffer(H.READ_FRAMEBUFFER,null),yt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(X!==0||M.isRenderTargetTexture||Ft.has(M)){let ge=Ft.get(M),_n=Ft.get(U);yt.bindFramebuffer(H.READ_FRAMEBUFFER,C),yt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Z);for(let ui=0;ui<Tt;ui++)ps?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ge.__webglTexture,X,he+ui):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ge.__webglTexture,X),Ys?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,_n.__webglTexture,_t,Ke+ui):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,_n.__webglTexture,_t),X!==0?H.blitFramebuffer(It,Kt,It+wt,Kt+gt,Ct,ue,Ct+wt,ue+gt,H.COLOR_BUFFER_BIT,H.NEAREST):Ys?H.copyTexSubImage3D(Pt,_t,Ct,ue,Ke+ui,It,Kt,wt,gt):H.copyTexSubImage2D(Pt,_t,Ct,ue,It,Kt,wt,gt);yt.bindFramebuffer(H.READ_FRAMEBUFFER,null),yt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ys?M.isDataTexture||M.isData3DTexture?H.texSubImage3D(Pt,_t,Ct,ue,Ke,wt,gt,Tt,Ie,bn,De.data):U.isCompressedArrayTexture?H.compressedTexSubImage3D(Pt,_t,Ct,ue,Ke,wt,gt,Tt,Ie,De.data):H.texSubImage3D(Pt,_t,Ct,ue,Ke,wt,gt,Tt,Ie,bn,De):M.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,_t,Ct,ue,wt,gt,Ie,bn,De.data):M.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,_t,Ct,ue,De.width,De.height,Ie,De.data):H.texSubImage2D(H.TEXTURE_2D,_t,Ct,ue,wt,gt,Ie,bn,De);yt.pixelStorei(H.UNPACK_ROW_LENGTH,Cn),yt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ve),yt.pixelStorei(H.UNPACK_SKIP_PIXELS,qs),yt.pixelStorei(H.UNPACK_SKIP_ROWS,Tn),yt.pixelStorei(H.UNPACK_SKIP_IMAGES,rl),_t===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&H.generateMipmap(Pt),yt.unbindTexture()},this.initRenderTarget=function(M){Ft.get(M).__webglFramebuffer===void 0&&Jt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Jt.setTextureCube(M,0):M.isData3DTexture?Jt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Jt.setTexture2DArray(M,0):Jt.setTexture2D(M,0),yt.unbindTexture()},this.resetState=function(){Q=0,E=0,F=null,yt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};function nh(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},l=n[0].morphTargetsRelative,c=new Mn;c.morphTargetsRelative=l;let a=0;for(let u=0;u<n.length;++u){let h=n[u],f=0,d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in h.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(h.attributes[g]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in h.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(h.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(a,g,u),a+=g}}if(e){let u=0,h=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=n[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=T0(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][f]);let g=T0(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}}return c}function T0(n){let t,e,i,s=-1,r=0;for(let a=0;a<n.length;++a){let u=n[a];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),l=new kn(o,e,i),c=0;for(let a=0;a<n.length;++a){let u=n[a];if(u.isInterleavedBufferAttribute){let h=c/e;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<e;g++){let _=u.getComponent(f,g);l.setComponent(f+h,g,_)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(l.gpuType=s),l}var K=Math.random;function te(n,t,e,{repeat:i=[1,1],srgb:s=!0,aniso:r=4}={}){let o=document.createElement("canvas");o.width=n,o.height=t;let l=o.getContext("2d");e(l,n,t);let c=new tr(o);return c.wrapS=c.wrapT=Wr,c.repeat.set(i[0],i[1]),s&&(c.colorSpace=In),c.anisotropy=r,c}function Ae(n,t,e,i){let s=n.getImageData(0,0,t,e),r=s.data;for(let o=0;o<r.length;o+=4){if(r[o+3]===0)continue;let l=(K()-.5)*i;r[o]+=l,r[o+1]+=l,r[o+2]+=l}n.putImageData(s,0,0)}function je(n,t,e,i,s,r=.12,o=.25){for(let l=0;l<i;l++){let c=K()*t,a=K()*e,u=(.03+K()*o)*Math.max(t,e),h=n.createRadialGradient(c,a,0,c,a,u);h.addColorStop(0,`rgba(${s},${K()*r})`),h.addColorStop(1,`rgba(${s},0)`),n.fillStyle=h,n.fillRect(c-u,a-u,u*2,u*2)}}var uf=()=>te(256,512,(n,t,e)=>{n.fillStyle="#cbc4ae",n.fillRect(0,0,t,e);let i=e*.6;n.fillStyle="#6f9184",n.fillRect(0,i,t,e-i),n.fillStyle="#41544c",n.fillRect(0,i-6,t,7),n.fillStyle="#2e2a24",n.fillRect(0,e-14,t,14),je(n,t,e,18,"60,50,30",.1,.3);let s=n.createLinearGradient(0,e-90,0,e);s.addColorStop(0,"rgba(30,25,15,0)"),s.addColorStop(1,"rgba(30,25,15,.35)"),n.fillStyle=s,n.fillRect(0,e-90,t,90);for(let r=0;r<6;r++){n.strokeStyle=`rgba(40,30,20,${K()*.15})`,n.lineWidth=1,n.beginPath();let o=K()*t;n.moveTo(o,K()*i),n.lineTo(o+(K()-.5)*30,i+K()*40),n.stroke()}Ae(n,t,e,18)}),ih=()=>te(256,256,(n,t,e)=>{for(let i=0;i<2;i++)for(let s=0;s<2;s++){let r=140+K()*14;n.fillStyle=`rgb(${r-4},${r},${r-10})`,n.fillRect(s*128,i*128,128,128)}for(let i=0;i<1600;i++){let s=K()*2.2;n.fillStyle=K()<.5?"rgba(70,72,66,.55)":"rgba(220,220,210,.45)",n.fillRect(K()*t,K()*e,s,s)}je(n,t,e,10,"40,35,25",.18,.2);for(let i=0;i<8;i++){n.strokeStyle="rgba(20,20,20,.15)",n.lineWidth=1+K()*2,n.beginPath();let s=K()*t,r=K()*e;n.moveTo(s,r),n.lineTo(s+(K()-.5)*60,r+(K()-.5)*20),n.stroke()}n.strokeStyle="rgba(30,30,28,.6)",n.lineWidth=2,n.strokeRect(1,1,127,127),n.strokeRect(129,1,126,127),n.strokeRect(1,129,127,126),n.strokeRect(129,129,126,126),Ae(n,t,e,14)}),ff=()=>te(256,256,(n,t,e)=>{let i=e/4;for(let s=0;s<4;s++){let r=K()*t,o=95+K()*30;n.fillStyle=`rgb(${o+30},${o},${o-35})`,n.fillRect(0,s*i,t,i);for(let l=0;l<22;l++){n.strokeStyle=`rgba(50,30,10,${.08+K()*.12})`,n.lineWidth=1,n.beginPath();let c=s*i+K()*i;n.moveTo(0,c),n.bezierCurveTo(t*.3,c+(K()-.5)*6,t*.6,c+(K()-.5)*6,t,c+(K()-.5)*4),n.stroke()}n.fillStyle="rgba(25,15,5,.7)",n.fillRect(0,s*i,t,2),n.fillRect(r%t,s*i,2,i)}je(n,t,e,10,"20,10,0",.2,.2),Ae(n,t,e,16)}),df=()=>te(256,256,(n,t,e)=>{n.fillStyle="#8f9590",n.fillRect(0,0,t,e);let i=8,s=t/i;for(let r=0;r<i;r++)for(let o=0;o<i;o++){let l=200+K()*25;n.fillStyle=`rgb(${l},${l+3},${l+2})`,n.fillRect(o*s+1.5,r*s+1.5,s-3,s-3)}je(n,t,e,14,"90,80,40",.22,.18),Ae(n,t,e,10)}),sh=()=>te(256,256,(n,t,e)=>{n.fillStyle="#b9b6aa",n.fillRect(0,0,t,e);for(let i=0;i<2600;i++)n.fillStyle="rgba(60,58,50,.5)",n.fillRect(K()*t,K()*e,1.4,1.4);je(n,t,e,5,"110,80,30",.25,.2),n.strokeStyle="#6d6a60",n.lineWidth=3,n.strokeRect(0,0,t/2,e/2),n.strokeRect(t/2,0,t/2,e/2),n.strokeRect(0,e/2,t/2,e/2),n.strokeRect(t/2,e/2,t/2,e/2),Ae(n,t,e,10)}),E0=()=>te(256,128,(n,t,e)=>{n.fillStyle="#b8935f",n.fillRect(0,0,t,e);for(let i=0;i<40;i++){n.strokeStyle=`rgba(90,55,20,${.08+K()*.15})`,n.lineWidth=1+K(),n.beginPath();let s=K()*e;n.moveTo(0,s),n.bezierCurveTo(t*.3,s+(K()-.5)*10,t*.7,s+(K()-.5)*10,t,s+(K()-.5)*8),n.stroke()}for(let i=0;i<5;i++){n.strokeStyle=`rgba(30,30,60,${.2+K()*.3})`,n.lineWidth=1,n.beginPath();let s=K()*t,r=K()*e;n.moveTo(s,r),n.lineTo(s+K()*30,r+(K()-.5)*8),n.stroke()}Ae(n,t,e,12)}),Ps=(n="#7c8288")=>te(128,128,(t,e,i)=>{t.fillStyle=n,t.fillRect(0,0,e,i);for(let s=0;s<60;s++){t.strokeStyle=`rgba(255,255,255,${K()*.06})`,t.beginPath();let r=K()*i;t.moveTo(0,r),t.lineTo(e,r+(K()-.5)*3),t.stroke()}je(t,e,i,6,"60,40,20",.15,.3),Ae(t,e,i,14)}),w0=()=>te(128,256,(n,t,e)=>{n.fillStyle="#5d6a73",n.fillRect(0,0,t,e),n.strokeStyle="#2f363b",n.lineWidth=3,n.strokeRect(4,4,t-8,e-8),n.fillStyle="#262c30";for(let i=0;i<6;i++)n.fillRect(28,20+i*9,t-56,4);n.fillStyle="#9aa3a8",n.fillRect(t-28,e*.48,8,34),n.fillStyle="#ddd",n.fillRect(30,e*.36,40,16),n.fillStyle="#333",n.font="bold 12px sans-serif",n.fillText(String(10+(K()*40|0)),36,e*.36+12),je(n,t,e,8,"80,50,20",.2,.25),Ae(n,t,e,16)}),A0=n=>te(1024,256,(t,e,i)=>{t.fillStyle="#20382c",t.fillRect(0,0,e,i);for(let s=0;s<30;s++)t.fillStyle=`rgba(200,220,210,${K()*.05})`,t.beginPath(),t.ellipse(K()*e,K()*i,60+K()*120,10+K()*25,K()-.5,0,7),t.fill();t.fillStyle="rgba(235,240,230,.92)",t.font='bold 54px "Nanum Pen Script", "Comic Sans MS", cursive, sans-serif',t.textAlign="center",t.fillText(n,e/2,i/2+18),t.font="30px sans-serif",t.fillStyle="rgba(235,240,230,.5)",t.fillText("\uC8FC\uBC88: ____   \uACB0\uC11D: 31\uBA85",e*.82,i-28),Ae(t,e,i,10)},{aniso:8}),R0=()=>te(256,192,(n,t,e)=>{n.fillStyle="#a07a4c",n.fillRect(0,0,t,e);for(let s=0;s<1500;s++)n.fillStyle=K()<.5?"rgba(70,45,20,.5)":"rgba(200,160,110,.4)",n.fillRect(K()*t,K()*e,2,2);let i=[["\uAC00\uC815\uD1B5\uC2E0\uBB38","#eee"],["\uAE09\uC2DD \uC2DD\uB2E8\uD45C","#f4f0d0"],["\uC2E4\uC885","#ddd"],["\uAD50\uCE59 \uC81C1\uC870","#e8e8e8"]];for(let[s,r]of i){let o=10+K()*(t-90),l=10+K()*(e-80);n.save(),n.translate(o,l),n.rotate((K()-.5)*.15),n.fillStyle=r,n.fillRect(0,0,70,60),n.fillStyle="#333",n.font="11px sans-serif",n.fillText(s,6,16);for(let c=0;c<4;c++)n.fillRect(6,24+c*8,40+K()*18,2);n.fillStyle="#c33",n.beginPath(),n.arc(35,3,3,0,7),n.fill(),n.restore()}Ae(n,t,e,10)}),rh=(n,t="#e8e4d8",e="#1d2a4a")=>te(256,96,(i,s,r)=>{i.fillStyle=t,i.fillRect(0,0,s,r),i.strokeStyle="#3a3a3a",i.lineWidth=6,i.strokeRect(3,3,s-6,r-6),i.fillStyle=e,i.font="bold 44px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(n,s/2,r/2+2),je(i,s,r,4,"60,50,20",.2,.4),Ae(i,s,r,10)}),pf=()=>te(256,96,(n,t,e)=>{n.fillStyle="#19b35a",n.fillRect(0,0,t,e),n.fillStyle="#fff",n.fillRect(16,16,46,64),n.fillStyle="#19b35a",n.fillRect(26,22,30,56),n.fillStyle="#fff",n.beginPath(),n.arc(90,26,9,0,7),n.fill(),n.lineWidth=8,n.strokeStyle="#fff",n.lineCap="round",n.beginPath(),n.moveTo(88,38),n.lineTo(80,60),n.lineTo(66,76),n.moveTo(80,60),n.lineTo(96,76),n.moveTo(86,44),n.lineTo(72,52),n.moveTo(88,44),n.lineTo(104,50),n.stroke(),n.font="bold 34px sans-serif",n.textBaseline="middle",n.fillText("\uBE44\uC0C1\uAD6C",120,50)}),oh=()=>te(128,160,(n,t,e)=>{n.fillStyle="#e6dfc8",n.fillRect(0,0,t,e),n.strokeStyle="rgba(90,120,170,.35)";for(let i=24;i<e;i+=12)n.beginPath(),n.moveTo(0,i),n.lineTo(t,i),n.stroke();n.strokeStyle="rgba(40,40,60,.75)",n.lineWidth=1.5;for(let i=34;i<e-20;i+=12){n.beginPath(),n.moveTo(10,i);let s=10;for(;s<t-14-K()*30;)s+=4+K()*6,n.lineTo(s,i+(K()-.5)*2);n.stroke()}je(n,t,e,4,"120,90,40",.25,.3),Ae(n,t,e,12)}),C0=()=>te(64,128,(n,t,e)=>{n.fillStyle="#fff",n.fillRect(0,0,t,e),n.fillStyle="rgba(0,0,0,.25)",n.fillRect(0,10,t,4),n.fillRect(0,e-20,t,4),n.fillStyle="rgba(255,255,255,.4)",n.fillRect(8,30,t-16,40),Ae(n,t,e,20)});var mf=n=>te(512,512,(t,e,i)=>{t.clearRect(0,0,e,i);let s=e/2,r=2,o=(l,c,a,u,h)=>{let f=t.createRadialGradient(l,c,0,l,c,Math.max(a,u));f.addColorStop(0,h),f.addColorStop(1,"rgba(0,0,0,0)"),t.save(),t.translate(l,c),t.scale(a/Math.max(a,u),u/Math.max(a,u)),t.translate(-l,-c),t.fillStyle=f,t.beginPath(),t.arc(l,c,Math.max(a,u),0,7),t.fill(),t.restore()};for(let l of[-1,1]){let c=s+l*44*r,a=112*r;o(c,a+4,34*r,22*r,n?"rgba(40,10,10,.55)":"rgba(90,50,40,.28)"),o(s+l*52*r,150*r,26*r,16*r,n?"rgba(160,40,40,.22)":"rgba(200,110,100,.12)"),t.strokeStyle="rgba(25,16,10,.9)",t.lineCap="round";for(let g=0;g<9;g++){t.lineWidth=(6-Math.abs(g-3)*.6)*r*.6,t.beginPath();let _=s+l*(20+g*5)*r;t.moveTo(_,(88-(n?10:0)+Math.abs(g-3)*.6)*r),t.lineTo(_+l*6*r,(86-(n?12:0)+Math.abs(g-3)*.6)*r),t.stroke()}let u=19*r,h=(n?17:7.5)*r;t.fillStyle=n?"#050303":"#e9e2d6",t.beginPath(),t.ellipse(c,a,u,h,0,0,7),t.fill(),t.save(),t.beginPath(),t.ellipse(c,a,u,h,0,0,7),t.clip();let f=c+(n?l*-4*r:l*-3*r),d=(n?2.2:8.5)*r;if(n)t.fillStyle="#f4f0e6",t.beginPath(),t.arc(f,a,d,0,7),t.fill();else{let g=t.createRadialGradient(f,a,0,f,a,d);g.addColorStop(0,"#1a0f08"),g.addColorStop(.45,"#3d2617"),g.addColorStop(1,"#22150c"),t.fillStyle=g,t.beginPath(),t.arc(f,a,d,0,7),t.fill()}n||(t.fillStyle="#030303",t.beginPath(),t.arc(f,a,3.8*r,0,7),t.fill()),n||(t.fillStyle="rgba(255,255,255,.8)",t.beginPath(),t.arc(f+3*r,a-3*r,1.6*r,0,7),t.fill()),t.fillStyle="rgba(0,0,0,.25)",t.fillRect(c-u,a-h,u*2,h*.5),t.restore(),t.strokeStyle="#140c07",t.lineWidth=3*r,t.beginPath(),t.ellipse(c,a,u,h,0,Math.PI*1.02,Math.PI*1.98),t.stroke(),t.strokeStyle="rgba(70,40,30,.45)",t.lineWidth=1.5*r,t.beginPath(),t.ellipse(c,a-5*r,u*.95,h+3*r,0,Math.PI*1.1,Math.PI*1.9),t.stroke(),t.strokeStyle="rgba(80,45,35,.35)",t.lineWidth=1.2*r,t.beginPath(),t.ellipse(c,a+1*r,u*.95,h,0,.15,Math.PI-.15),t.stroke()}o(s,140*r,12*r,26*r,"rgba(120,70,55,.15)"),t.strokeStyle="rgba(110,60,45,.45)",t.lineWidth=2*r,t.beginPath(),t.moveTo(s-6*r,118*r),t.quadraticCurveTo(s-9*r,140*r,s-12*r,152*r),t.stroke(),t.fillStyle="rgba(70,35,28,.55)";for(let l of[-1,1])t.beginPath(),t.ellipse(s+l*7*r,156*r,4*r,2.4*r,l*.3,0,7),t.fill();t.strokeStyle="rgba(110,60,45,.35)",t.lineWidth=1.5*r,t.beginPath(),t.moveTo(s-14*r,154*r),t.quadraticCurveTo(s,162*r,s+14*r,154*r),t.stroke(),t.strokeStyle="rgba(110,60,45,.2)",t.lineWidth=1.5*r;for(let l of[-1,1])t.beginPath(),t.moveTo(s+l*3*r,163*r),t.lineTo(s+l*4*r,176*r),t.stroke();if(!n)t.fillStyle="#a5625a",t.beginPath(),t.moveTo(s-22*r,184*r),t.quadraticCurveTo(s-8*r,177*r,s,180*r),t.quadraticCurveTo(s+8*r,177*r,s+22*r,184*r),t.quadraticCurveTo(s,186*r,s-22*r,184*r),t.fill(),t.fillStyle="#b4706a",t.beginPath(),t.moveTo(s-20*r,185*r),t.quadraticCurveTo(s,198*r,s+20*r,185*r),t.fill(),t.strokeStyle="#5a2a26",t.lineWidth=1.8*r,t.beginPath(),t.moveTo(s-22*r,184.5*r),t.quadraticCurveTo(s,187*r,s+22*r,184.5*r),t.stroke(),o(s,205*r,18*r,7*r,"rgba(90,50,40,.2)");else{for(let l of[-1,1])ur(t,s+l*44*r,124*r,70*r,5*r,"rgba(8,0,0,.8)");t.fillStyle="#120303",t.beginPath(),t.moveTo(s-84*r,156*r),t.quadraticCurveTo(s,262*r,s+84*r,156*r),t.quadraticCurveTo(s,196*r,s-84*r,156*r),t.fill();for(let l=-7;l<=7;l++){let c=s+l*10.5*r,a=(172+(1-Math.abs(l)/8)*16)*r,u=t.createLinearGradient(0,a,0,a+13*r);u.addColorStop(0,"#e9dfc6"),u.addColorStop(1,"#b9a98a"),t.fillStyle=u,t.beginPath(),t.roundRect?t.roundRect(c-4.5*r,a,9*r,13*r,2*r):t.rect(c-4.5*r,a,9*r,13*r),t.fill()}for(let l=-6;l<=6;l++){let c=s+l*10.5*r,a=(205+(1-Math.abs(l)/7)*18)*r;t.fillStyle="#cbbd9e",t.fillRect(c-4*r,a,8*r,9*r)}t.strokeStyle="#6a1414",t.lineWidth=3*r,t.beginPath(),t.moveTo(s-86*r,156*r),t.quadraticCurveTo(s,264*r,s+86*r,156*r),t.stroke(),t.strokeStyle="rgba(60,10,10,.5)",t.lineWidth=2*r;for(let l of[-1,1])t.beginPath(),t.moveTo(s+l*86*r,156*r),t.lineTo(s+l*96*r,146*r),t.stroke()}},{aniso:8});var P0=()=>te(64,64,(n,t,e)=>{n.fillStyle="#16171a",n.fillRect(0,0,t,e);for(let i=0;i<e;i+=3)for(let s=0;s<t;s+=4)n.fillStyle=`rgba(255,255,255,${.02+K()*.03})`,n.fillRect(s,i,2,2)}),ah=()=>te(64,64,(n,t,e)=>{n.fillStyle="#4a4d52",n.fillRect(0,0,t,e),n.strokeStyle="rgba(30,30,35,.5)",n.lineWidth=1;for(let i=0;i<t;i+=6)n.beginPath(),n.moveTo(i,0),n.lineTo(i,e),n.stroke(),n.beginPath(),n.moveTo(0,i),n.lineTo(t,i),n.stroke();Ae(n,t,e,16)},{repeat:[3,6]});var I0=()=>te(512,256,(n,t,e)=>{n.clearRect(0,0,t,e),n.strokeStyle="rgba(255,255,255,.75)";let i=t*(.3+K()*.4),s=e*.5;for(let r=0;r<18;r++){n.lineWidth=1+K()*2,n.beginPath();let o=i,l=s;n.moveTo(o,l);let c=K()*7;for(let a=0;a<6;a++)o+=Math.cos(c+(K()-.5))*40,l+=Math.sin(c+(K()-.5))*30,n.lineTo(o,l);n.stroke()}for(let r=20;r<90;r+=25){n.lineWidth=1,n.beginPath();for(let o=0;o<7;o+=.6)n.lineTo(i+Math.cos(o)*r*(.8+K()*.4),s+Math.sin(o)*r*.6);n.closePath(),n.stroke()}});var lh=(n=0,t=!1)=>te(256,400,(e,i,s)=>{e.clearRect(0,0,i,s);let r=n*9301+49297,o=()=>(r=(r*9301+49297)%233280,r/233280),l=t?{top:"#1b1b20",sh:"#f0f0f0",pants:"#5a5d63",skin:"#e8b896"}:[{top:"#2a3f7a",sh:"#f2f2f2",pants:"#2a2a40",skin:"#e9b593"},{top:"#7a1f2a",sh:"#f2f2f2",pants:"#3a2a20",skin:"#e3a985"},{top:"#2f5a3a",sh:"#efefe6",pants:"#33363a",skin:"#efc3a2"}][n%3],c=(S,A,T=60,x=2)=>{e.strokeStyle=A,e.lineCap="round";let b=S.map(C=>C[0]),O=S.map(C=>C[1]),P=Math.min(...b),D=Math.max(...b),N=Math.min(...O),Y=Math.max(...O);e.save(),e.beginPath(),S.forEach(([C,Z],Q)=>Q?e.lineTo(C,Z):e.moveTo(C,Z)),e.closePath(),e.clip();for(let C=0;C<T;C++){e.globalAlpha=.25+o()*.4,e.lineWidth=x*(.6+o()),e.beginPath();let Z=N+o()*(Y-N),Q=P-10;e.moveTo(Q,Z),e.lineTo(D+10,Z+(o()-.3)*30),e.stroke()}e.restore(),e.globalAlpha=1},a=(S,A="#151010",T=2.2)=>{for(let x=0;x<2;x++)e.strokeStyle=A,e.globalAlpha=.7,e.lineWidth=T,e.beginPath(),S.forEach(([b,O],P)=>{let D=()=>(o()-.5)*2.5;P?e.lineTo(b+D(),O+D()):e.moveTo(b+D(),O+D())}),e.closePath(),e.stroke();e.globalAlpha=1},u=S=>S.map(([A,T])=>[i/2-A,T]),h=S=>S.map(([A,T])=>[i/2+A,T]),f=o()*30-15,d=120+o()*80,g=20+o()*40,_=60,p=_+40+g;for(let S of[u,h]){let A=S([[8,p+110],[26,p+110],[30+f*.3,s-14],[16,s-12]]);c(A,l.pants,40),a(A)}let m=[[i/2-38,p],[i/2+38,p],[i/2+34,p+115],[i/2-34,p+115]];c(m,l.sh,40),c(t?[[i/2-38,p],[i/2-6,p+60],[i/2+6,p+60],[i/2+38,p],[i/2+34,p+105],[i/2-34,p+105]]:m,l.top,70),a(m),t&&(e.strokeStyle="#eee",e.lineWidth=3,e.beginPath(),e.moveTo(i/2-34,p),e.lineTo(i/2,p+64),e.lineTo(i/2+34,p),e.stroke(),c([[i/2-5,p],[i/2+5,p],[i/2+6,p+55],[i/2-6,p+55]],"#3b4250",20));for(let S of[-1,1]){let A=i/2+S*38,T=[[A,p+4],[A+S*14,p+4],[A+S*(30+f*S),p+d],[A+S*(16+f*S),p+d+6]];c(T,l.sh,30),a(T);let x=A+S*(24+f*S),b=p+d+8;e.strokeStyle="#2a1a14",e.lineWidth=2;for(let O=0;O<5;O++)e.beginPath(),e.moveTo(x,b),e.lineTo(x+S*(O-2)*6,b+18+o()*16),e.stroke()}let y=[[i/2-7,_+30],[i/2+7,_+30],[i/2+7,p],[i/2-7,p]];c(y,l.skin,20),a(y,"#2a1a14",1.5);let R=[];for(let S=0;S<6.28;S+=.3)R.push([i/2+Math.cos(S)*34,_+Math.sin(S)*40]);c(R,l.skin,50),a(R),e.fillStyle="#120a0a";for(let S=0;S<40;S++)e.globalAlpha=.5,e.fillRect(i/2-36+o()*72,_-44+o()*26,2,10+o()*14);e.globalAlpha=1;for(let S of[-1,1])e.fillStyle="#050505",e.beginPath(),e.ellipse(i/2+S*13,_-2,8,11,0,0,7),e.fill(),e.strokeStyle="#7a0a0a",e.lineWidth=2,e.beginPath(),e.moveTo(i/2+S*13,_+8),e.lineTo(i/2+S*14,_+26+o()*30),e.stroke();e.fillStyle="#120505",e.beginPath(),e.moveTo(i/2-22,_+20),e.quadraticCurveTo(i/2,_+42,i/2+22,_+20),e.quadraticCurveTo(i/2,_+28,i/2-22,_+20),e.fill(),e.fillStyle="rgba(120,10,10,.75)",e.font='bold 18px "Nanum Pen Script", cursive, sans-serif',e.save(),e.translate(14,s-30),e.rotate(-.08),e.fillText(t?"\uB108":["\uC0B4\uB824\uC918","\uC5EC\uAE30 \uC788\uC5B4","\uC870\uC6A9\uD788 \uD574"][n%3],0,0),e.restore()});var L0=(n=0)=>te(256,128,(t,e,i)=>{t.fillStyle=["#c8651e","#e9e6dc","#d8d1b0"][n%3],t.fillRect(0,0,e,i),t.strokeStyle="rgba(20,10,5,.7)",t.lineWidth=3,t.beginPath(),t.moveTo(0,i/2),t.lineTo(e,i/2),t.moveTo(e/4,0),t.lineTo(e/4,i),t.moveTo(e*3/4,0),t.lineTo(e*3/4,i),t.stroke();let s=e/2;t.fillStyle="#100808";for(let r of[-1,1])t.beginPath(),t.ellipse(s+r*14,50,6,9,0,0,7),t.fill();t.beginPath(),t.ellipse(s,80,12,18,0,0,7),t.fill(),t.fillStyle="rgba(20,10,5,.8)";for(let r=0;r<30;r++)t.fillRect(s-24+K()*48,18+K()*10,2,8);Ae(t,e,i,16)});var D0=()=>te(256,256,(n,t,e)=>{for(let i=0;i<8;i++){let s=150+K()*30;n.fillStyle=`rgb(${s+40},${s+10},${s-40})`,n.fillRect(0,i*32,t,32),n.fillStyle="rgba(60,30,0,.4)",n.fillRect(0,i*32,t,1),n.fillRect(K()*t,i*32,1,32)}for(let i=0;i<40;i++){n.strokeStyle=`rgba(90,50,10,${K()*.15})`,n.beginPath();let s=K()*e;n.moveTo(0,s),n.lineTo(t,s+(K()-.5)*4),n.stroke()}Ae(n,t,e,12)}),Aa=()=>te(128,256,(n,t,e)=>{n.fillStyle="#1d2a4f",n.fillRect(0,0,t,e),n.fillStyle="#e8e8e8",n.fillRect(8,0,6,e),n.fillRect(t-14,0,6,e),Ae(n,t,e,10)}),N0=()=>te(512,512,(n,t,e)=>{n.fillStyle="#e4dfcc",n.fillRect(0,0,t,e);for(let i=0;i<260;i++){n.strokeStyle=`rgba(35,40,30,${.06+K()*.16})`,n.lineWidth=1+K()*1.2,n.beginPath();let s=K()*t,r=K()*e,o=.6+(K()-.5)*.3;n.moveTo(s,r),n.lineTo(s+Math.cos(o)*60,r+Math.sin(o)*60),n.stroke()}for(let i=0;i<6;i++)n.strokeStyle="rgba(30,30,30,.35)",n.lineWidth=2,n.beginPath(),n.moveTo(K()*t,0),n.bezierCurveTo(K()*t,e*.3,K()*t,e*.7,K()*t,e),n.stroke();je(n,t,e,8,"90,80,50",.15,.25),Ae(n,t,e,12)}),U0=()=>te(256,512,(n,t,e)=>{n.fillStyle="#b9bf8c",n.fillRect(0,0,t,e);let i=e*.6;n.fillStyle="#7f8d63",n.fillRect(0,i,t,e-i),n.fillStyle="#4f5a3c",n.fillRect(0,i-5,t,6),n.fillStyle="#2e3324",n.fillRect(0,e-14,t,14);for(let r=0;r<t;r+=16)n.fillStyle="rgba(80,90,50,.12)",n.fillRect(r,0,2,i-6);je(n,t,e,22,"70,60,20",.14,.3);let s=n.createLinearGradient(0,e-100,0,e);s.addColorStop(0,"rgba(30,25,10,0)"),s.addColorStop(1,"rgba(30,25,10,.4)"),n.fillStyle=s,n.fillRect(0,e-100,t,100),Ae(n,t,e,16)}),O0=()=>te(256,256,(n,t,e)=>{n.fillStyle="#8c8a5a",n.fillRect(0,0,t,e);for(let i=0;i<9e3;i++){let s=100+K()*70;n.fillStyle=`rgba(${s},${s-4},${s-50},.35)`,n.fillRect(K()*t,K()*e,1.5,1.5)}je(n,t,e,12,"50,40,20",.25,.25),Ae(n,t,e,10)}),F0=()=>te(128,256,(n,t,e)=>{n.fillStyle="#5a1818",n.fillRect(0,0,t,e),n.strokeStyle="#2a0a0a",n.lineWidth=4,n.strokeRect(10,10,t-20,e-20),n.strokeRect(20,30,t-40,80),n.fillStyle="#b8b0a0",n.fillRect(t-26,e*.52,10,22),n.fillStyle="#eee",n.font="bold 20px sans-serif",n.textAlign="center",n.fillText("\u25BC \uC544\uB798\uB85C",t/2,76),je(n,t,e,10,"20,0,0",.3,.3),Ae(n,t,e,14)}),gf=(n={})=>te(512,256,(t,e,i)=>{t.fillStyle=n.base||"#16171a",t.fillRect(0,0,e,i);for(let l=0;l<i;l+=3)for(let c=0;c<e;c+=4)t.fillStyle=`rgba(255,255,255,${.02+K()*.03})`,t.fillRect(c,l,2,2);let s=e/2,r=e*.085,o=i*.5;t.fillStyle="#eef0f2",t.beginPath(),t.moveTo(s-r,0),t.lineTo(s,o),t.lineTo(s+r,0),t.fill(),n.noTie||(t.fillStyle=n.tie||"#3b4250",t.beginPath(),t.moveTo(s-6,0),t.lineTo(s+6,0),t.lineTo(s+9,o*.9),t.lineTo(s,o*.98),t.lineTo(s-9,o*.9),t.fill()),n.ribbon&&(t.fillStyle="#b01828",t.beginPath(),t.moveTo(s,18),t.lineTo(s-24,6),t.lineTo(s-24,30),t.closePath(),t.moveTo(s,18),t.lineTo(s+24,6),t.lineTo(s+24,30),t.closePath(),t.fill()),t.strokeStyle="#e4e4e4",t.lineWidth=5,t.beginPath(),t.moveTo(s-r-4,0),t.lineTo(s,o+6),t.lineTo(s+r+4,0),t.stroke(),t.strokeStyle=n.base||"#16171a",t.lineWidth=4,t.beginPath(),t.moveTo(s-r-9,0),t.lineTo(s,o+12),t.lineTo(s+r+9,0),t.stroke(),t.strokeStyle="#d6d6d6",t.lineWidth=3,t.beginPath(),t.moveTo(s-r-13,0),t.lineTo(s,o+17),t.lineTo(s+r+13,0),t.stroke(),t.fillStyle="rgba(255,255,255,.07)";for(let l=0;l<e;l+=6)t.fillRect(l,i-22,3,22);t.fillStyle="#e4e4e4",t.fillRect(0,i-26,e,3)}),B0=()=>te(256,128,(n,t,e)=>{n.fillStyle="#1b2850",n.fillRect(0,0,t,e),n.fillStyle="#e8e8e8",n.fillRect(t*.25-4,0,5,e),n.fillRect(t*.75,0,5,e),n.fillRect(t/2-2,0,3,e*.6),Ae(n,t,e,10)}),k0=()=>te(512,256,(n,t,e)=>{n.fillStyle="#2b2d33",n.fillRect(0,0,t,e);let i=t/2;n.fillStyle="#e4e2da",n.beginPath(),n.moveTo(i-34,0),n.lineTo(i,e*.5),n.lineTo(i+34,0),n.fill(),n.fillStyle="#7a1414",n.fillRect(i-6,0,12,e*.45),n.strokeStyle="#18191d",n.lineWidth=5,n.beginPath(),n.moveTo(i-40,0),n.lineTo(i,e*.55),n.lineTo(i,e),n.moveTo(i+40,0),n.lineTo(i,e*.55),n.stroke(),Ae(n,t,e,10)});var z0=(n=7)=>te(256,420,(t,e,i)=>{t.clearRect(0,0,e,i);let s=document.createElement("canvas");s.width=e/2,s.height=i;let r=s.getContext("2d"),o=lh(n,!0).image;r.drawImage(o,0,10,e,i-20),r.globalAlpha=.85;let l=(a,u,h)=>{r.fillStyle="rgba(10,6,6,.85)",r.beginPath();for(let f=0;f<6.3;f+=.4){let d=h*(.6+K()*.6);r.lineTo(a+Math.cos(f)*d,u+Math.sin(f)*d)}r.fill()};for(let a=0;a<18;a++)l(e/2-K()*40,60+K()*(i-100),2+K()*9);r.strokeStyle="rgba(10,6,6,.8)",r.lineWidth=2;for(let a=0;a<8;a++)r.beginPath(),r.moveTo(e/2-10-K()*50,60+K()*200),r.lineTo(e/2-70-K()*50,100+K()*280),r.stroke();t.drawImage(s,0,0),t.save(),t.translate(e,0),t.scale(-1,1),t.drawImage(s,0,0),t.restore();let c=t.createLinearGradient(e/2-6,0,e/2+6,0);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(.5,"rgba(20,10,10,.6)"),c.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=c,t.fillRect(e/2-6,0,12,i),t.fillStyle="rgba(130,10,10,.85)",t.font='bold 22px "Nanum Pen Script", cursive, sans-serif',t.fillText("\uAE40\uB3C4\uC724",12,i-14)}),wa=(n,t,e,i,s,r=1.4)=>{for(let o=0;o<i;o++){let l=K()*t,c=K()*e,a=K()*6.28;n.strokeStyle=s;for(let u=0;u<3;u++){n.lineWidth=r*(1-u*.25),n.beginPath(),n.moveTo(l,c);for(let h=0;h<6;h++)a+=(K()-.5)*.9,l+=Math.cos(a)*9,c+=Math.sin(a)*9,n.lineTo(l,c);n.stroke()}}},xM=(n,t,e,i,s)=>{n.fillStyle=s,n.beginPath();for(let r=0;r<6.3;r+=.3){let o=i*(.5+K()*.7);n.lineTo(t+Math.cos(r)*o,e+Math.sin(r)*o)}n.fill();for(let r=0;r<8;r++)n.beginPath(),n.arc(t+(K()-.5)*i*4,e+(K()-.5)*i*4,1+K()*i*.25,0,7),n.fill()},ur=(n,t,e,i,s,r)=>{n.fillStyle=r,n.beginPath(),n.moveTo(t-s/2,e),n.lineTo(t+s/2,e),n.lineTo(t+s*.3,e+i),n.arc(t,e+i,s*.45,0,Math.PI),n.lineTo(t-s*.3,e+i),n.fill()},ch=(n="#c8c3ba")=>te(256,256,(t,e,i)=>{t.fillStyle=n,t.fillRect(0,0,e,i),je(t,e,i,14,"90,70,110",.22,.2),je(t,e,i,8,"120,110,60",.18,.25),wa(t,e,i,16,"rgba(60,60,110,.35)"),wa(t,e,i,10,"rgba(90,30,40,.25)",1),Ae(t,e,i,18)}),xf=()=>te(512,256,(n,t,e)=>{n.drawImage(gf({base:"#dcdad2",noTie:!0,ribbon:!0}).image,0,0,t,e);for(let i=0;i<14;i++)xM(n,t/2+(K()-.5)*160,30+K()*160,4+K()*14,`rgba(${90+K()*40},6,8,${.6+K()*.35})`);for(let i=0;i<10;i++)ur(n,t/2+(K()-.5)*140,40+K()*80,30+K()*90,4+K()*5,"rgba(110,8,10,.8)");je(n,t,e,10,"60,50,30",.25,.3),Ae(n,t,e,14)}),_f=n=>te(512,512,(t,e,i)=>{t.clearRect(0,0,e,i);let s=e/2;for(let r of[-1,1]){let o=s+r*70,l=228,c=t.createRadialGradient(o,l,4,o,l,n?46:38);c.addColorStop(0,"#000"),c.addColorStop(.75,"#060404"),c.addColorStop(1,"rgba(40,0,0,0)"),t.fillStyle=c,t.beginPath(),t.ellipse(o,l,n?36:30,n?44:36,0,0,7),t.fill(),t.fillStyle="#fff",t.beginPath(),t.arc(o+r*-6,l+6,3.5,0,7),t.fill();for(let a=0;a<2;a++)ur(t,o+(K()-.5)*30,l+30,60+K()*90,6,"rgba(10,0,0,.85)");t.strokeStyle="#151515",t.lineWidth=5,t.lineCap="round",t.beginPath(),t.moveTo(s+r*40,168),t.quadraticCurveTo(s+r*70,150,s+r*104,178),t.stroke(),t.fillStyle="rgba(235,100,115,.42)",t.beginPath(),t.ellipse(s+r*108,300,30,15,0,0,7),t.fill()}if(n){t.fillStyle="#140202",t.beginPath(),t.moveTo(s-170,270),t.quadraticCurveTo(s,500,s+170,270),t.quadraticCurveTo(s,330,s-170,270),t.fill(),t.fillStyle="#e9e1cc";for(let r=-10;r<=10;r++){let o=s+r*15,l=1-(r/10)**2;t.beginPath(),t.moveTo(o-6,284+l*40),t.lineTo(o+6,284+l*40),t.lineTo(o,306+l*44),t.fill(),t.beginPath(),t.moveTo(o-6,300+l*150),t.lineTo(o+6,300+l*150),t.lineTo(o,280+l*140),t.fill()}for(let r=0;r<6;r++)ur(t,s+(K()-.5)*220,320+K()*60,40+K()*80,5,"rgba(120,6,8,.85)")}else{t.strokeStyle="#1a0606",t.lineWidth=4,t.beginPath(),t.moveTo(s-150,282),t.quadraticCurveTo(s,372,s+150,282),t.stroke(),t.fillStyle="#e9e1cc";for(let r=-8;r<=8;r++){let o=s+r*15,l=282+(1-(r/8)**2)*44;t.beginPath(),t.moveTo(o-5,l-1),t.lineTo(o+5,l-1),t.lineTo(o,l+9),t.fill()}}},{aniso:8}),H0=()=>te(512,512,(n,t,e)=>{n.clearRect(0,0,t,e);let i=t/2;for(let s of[-1,1]){let r=i+s*78,o=205,l=n.createRadialGradient(r,o,0,r,o,70);l.addColorStop(0,"rgba(255,250,235,1)"),l.addColorStop(.55,"rgba(240,235,215,1)"),l.addColorStop(.62,"rgba(160,20,20,.9)"),l.addColorStop(.8,"rgba(80,0,0,0)"),n.fillStyle=l,n.beginPath(),n.ellipse(r,o,64,70,s*.15,0,7),n.fill(),n.fillStyle="#000",n.beginPath(),n.arc(r-s*8,o+4,7,0,7),n.fill(),n.strokeStyle="rgba(170,20,20,.8)",n.lineWidth=1.5;for(let c=0;c<9;c++){n.beginPath();let a=K()*6.28;n.moveTo(r+Math.cos(a)*52,o+Math.sin(a)*56),n.lineTo(r+Math.cos(a)*26,o+Math.sin(a)*28),n.stroke()}}n.fillStyle="rgba(40,0,0,.9)",n.beginPath(),n.moveTo(i-210,300),n.quadraticCurveTo(i,470,i+210,300),n.quadraticCurveTo(i,360,i-210,300),n.fill(),n.fillStyle="#efe8d6";for(let s=-13;s<=13;s++){let r=i+s*15,o=1-(s/13)**2;n.beginPath(),n.moveTo(r-6,312+o*34),n.lineTo(r+6,312+o*34),n.lineTo(r,340+o*40),n.fill(),n.beginPath(),n.moveTo(r-6,318+o*120),n.lineTo(r+6,318+o*120),n.lineTo(r,296+o*112),n.fill()}},{aniso:8}),yf=(n=0)=>te(512,256,(t,e,i)=>{t.fillStyle=["#c9a080","#d8b494","#bf9373"][n%3],t.fillRect(0,0,e,i),je(t,e,i,12,"110,40,40",.25,.2),wa(t,e,i,14,"rgba(80,40,80,.3)"),t.strokeStyle="rgba(40,10,10,.85)",t.lineWidth=3;for(let r of[e*.12,e*.62]){t.beginPath(),t.moveTo(r,0),t.bezierCurveTo(r+40,i*.3,r-40,i*.7,r,i),t.stroke();for(let o=10;o<i;o+=14)t.beginPath(),t.moveTo(r-7,o),t.lineTo(r+7,o+4),t.stroke()}let s=e*.37;for(let r of[-1,1])t.fillStyle="#f2ead8",t.beginPath(),t.ellipse(s+r*32,96,20,14,0,0,7),t.fill(),t.fillStyle="rgba(160,20,20,.5)",t.beginPath(),t.ellipse(s+r*32,104,18,6,0,0,7),t.fill(),t.fillStyle="#3a2010",t.beginPath(),t.arc(s+r*32,84,6,0,Math.PI),t.fill();t.fillStyle="#140404",t.beginPath(),t.ellipse(s,168,30,44,0,0,7),t.fill(),t.fillStyle="#e6dcc4";for(let r=-2;r<=2;r++)t.fillRect(s+r*10-4,126,8,12),t.fillRect(s+r*10-4,200,8,10);for(let r=0;r<4;r++)ur(t,s+(K()-.5)*60,200,30+K()*30,4,"rgba(110,8,8,.8)");Ae(t,e,i,16)}),G0=()=>te(256,256,(n,t,e)=>{n.fillStyle="#c3c9a6",n.fillRect(0,0,t,e);for(let i=0;i<220;i++){n.strokeStyle=`rgba(25,30,20,${.08+K()*.22})`,n.lineWidth=1,n.beginPath();let s=K()*t,r=K()*e;n.moveTo(s,r),n.lineTo(s+16,r+22),n.stroke()}wa(n,t,e,12,"rgba(50,60,90,.45)",2.2),wa(n,t,e,8,"rgba(90,40,50,.3)",1.2),n.strokeStyle="rgba(30,25,15,.55)",n.lineWidth=1.3;for(let i=0;i<26;i++){let s=K()*e,r=K()*t;n.beginPath(),n.moveTo(r,s),n.quadraticCurveTo(r+10,s-4,r+22,s),n.stroke()}je(n,t,e,10,"80,70,40",.25,.2),Ae(n,t,e,16)}),V0=()=>te(256,256,(n,t,e)=>{n.fillStyle="#e4e2da",n.fillRect(0,0,t,e),je(n,t,e,18,"40,50,80",.35,.18),je(n,t,e,10,"90,60,20",.3,.2);for(let i=0;i<6;i++){let s=K()*t,r=K()*e,o=n.createRadialGradient(s,r,0,s,r,22);o.addColorStop(0,"rgba(20,10,0,.9)"),o.addColorStop(.6,"rgba(80,40,10,.5)"),o.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=o,n.fillRect(s-22,r-22,44,44)}for(let i=0;i<10;i++)ur(n,K()*t,K()*e*.6,20+K()*60,4,"rgba(30,40,70,.6)");Ae(n,t,e,12)}),W0=(n=0)=>te(128,128,(t,e,i)=>{t.clearRect(0,0,e,i);for(let s=0;s<16;s++){let r=e/2+(K()-.5)*50,o=i/2+(K()-.5)*50,l=20+K()*26,c=t.createRadialGradient(r,o,0,r,o,l);c.addColorStop(0,"rgba(200,200,205,.35)"),c.addColorStop(1,"rgba(200,200,205,0)"),t.fillStyle=c,t.fillRect(0,0,e,i)}t.globalCompositeOperation="destination-out";for(let s of[-1,1])t.beginPath(),t.ellipse(e/2+s*15,i/2-10,8,11,s*.3,0,7),t.fill();t.beginPath(),t.ellipse(e/2,i/2+20,10,16+n%3*3,0,0,7),t.fill()}),X0=()=>te(256,256,(n,t,e)=>{n.fillStyle="#d9d2bd",n.fillRect(0,0,t,e),n.strokeStyle="#9e0c14",n.lineWidth=16,n.beginPath(),n.arc(t/2,e/2,100,0,7),n.stroke(),n.fillStyle="#9e0c14",n.font="bold 76px serif",n.textAlign="center",n.textBaseline="middle",n.fillText("\uBC8C\uC810",t/2,e/2-4);for(let i=0;i<10;i++)ur(n,40+K()*(t-80),e/2+K()*60,30+K()*70,6,"rgba(140,8,14,.9)");for(let i=0;i<300;i++)n.fillStyle="rgba(217,210,189,.9)",n.fillRect(K()*t,K()*e,2,2)});var Ra=new z;function ri(n,t,e,i,s,r){let o=2*Math.PI*s/4,l=Math.max(r-2*s,0),c=Math.PI/4;Ra.copy(t),Ra[i]=0,Ra.normalize();let a=.5*o/(o+l),u=1-Ra.angleTo(n)/c;return Math.sign(Ra[e])===1?u*a:l/(o+l)+a+a*(1-u)}var fr=class n extends oe{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let c=new z,a=new z,u=new z(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,_=new z,p=.5/o;for(let m=0,y=0;m<h.length;m+=3,y+=2)switch(c.fromArray(h,m),a.copy(c),a.x-=Math.sign(a.x)*p,a.y-=Math.sign(a.y)*p,a.z-=Math.sign(a.z)*p,a.normalize(),h[m+0]=u.x*Math.sign(c.x)+a.x*r,h[m+1]=u.y*Math.sign(c.y)+a.y*r,h[m+2]=u.z*Math.sign(c.z)+a.z*r,f[m+0]=a.x,f[m+1]=a.y,f[m+2]=a.z,Math.floor(m/g)){case 0:_.set(1,0,0),d[y+0]=ri(_,a,"z","y",r,i),d[y+1]=1-ri(_,a,"y","z",r,e);break;case 1:_.set(-1,0,0),d[y+0]=1-ri(_,a,"z","y",r,i),d[y+1]=1-ri(_,a,"y","z",r,e);break;case 2:_.set(0,1,0),d[y+0]=1-ri(_,a,"x","z",r,t),d[y+1]=ri(_,a,"z","x",r,i);break;case 3:_.set(0,-1,0),d[y+0]=1-ri(_,a,"x","z",r,t),d[y+1]=1-ri(_,a,"z","x",r,i);break;case 4:_.set(0,0,1),d[y+0]=1-ri(_,a,"x","y",r,t),d[y+1]=1-ri(_,a,"y","x",r,e);break;case 5:_.set(0,0,-1),d[y+0]=ri(_,a,"x","y",r,t),d[y+1]=1-ri(_,a,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var ct=n=>new Ts(n),Y0={},zt=(n,t)=>Y0[n]||(Y0[n]=t()),Ht={skin:()=>zt("skin",()=>ct({color:14202274,roughness:.5})),hair:()=>zt("hair",()=>ct({color:1511693,roughness:.55})),shirt:()=>zt("shirt",()=>ct({color:15659250,roughness:.75})),knit:()=>zt("knit",()=>ct({map:P0(),roughness:.95})),pants:()=>zt("pants",()=>ct({map:ah(),roughness:.85})),shoeBlk:()=>zt("shoeBlk",()=>ct({color:1315860,roughness:.9})),shoeWht:()=>zt("shoeWht",()=>ct({color:15328991,roughness:.7})),suit:()=>zt("suit",()=>ct({color:1776672,roughness:.8})),paleSkin:()=>zt("pale",()=>ct({color:13222840,roughness:.4})),steel:()=>zt("steel",()=>ct({color:9146518,metalness:.8,roughness:.35})),darkSteel:()=>zt("dsteel",()=>ct({map:Ps("#55595e"),metalness:.6,roughness:.5})),laminate:()=>zt("lam",()=>ct({map:E0(),roughness:.55})),plywood:()=>zt("ply",()=>ct({color:10253382,roughness:.7})),locker:()=>zt("locker",()=>ct({map:w0(),metalness:.5,roughness:.55})),lockerSide:()=>zt("lockerSide",()=>ct({map:Ps("#56626b"),metalness:.5,roughness:.55})),ceramic:()=>zt("cer",()=>ct({color:15330282,roughness:.15,metalness:.05})),partition:()=>zt("part",()=>ct({color:9214624,roughness:.6})),blackTop:()=>zt("btop",()=>ct({color:1710618,roughness:.3})),whiteCab:()=>zt("wcab",()=>ct({color:14210766,roughness:.6})),shelfWood:()=>zt("shelf",()=>ct({color:7227948,roughness:.75})),piano:()=>zt("piano",()=>ct({color:723723,roughness:.15,metalness:.1})),plastic:()=>zt("plas",()=>ct({color:4020864,roughness:.5})),canvas:()=>zt("canv",()=>ct({color:15262936,roughness:.9})),monitorBlk:()=>zt("mon",()=>ct({color:1381653,roughness:.4})),doorWood:()=>zt("door",()=>ct({color:8016435,roughness:.7})),paper:()=>zt("paper",()=>ct({map:oh(),roughness:.9,side:Ye})),red:()=>zt("red",()=>ct({color:11541018,roughness:.4,metalness:.2}))},Lt=(n,t,e=0,i=0,s=0,r=!0)=>{let o=new Et(n,t);return o.position.set(e,i,s),o.castShadow=r,o.receiveShadow=!0,o},ee=(n,t,e,i,s,r,o)=>Lt(new oe(n,t,e),i,s,r,o),tn=(n,t,e,i,s,r,o,l=12)=>Lt(new He(n,t,e,l),i,s,r,o),hh=(n,t,e,i,s,r)=>Lt(new er(n,t,6,12),e,i,s,r),Ca=(n,t,e,i,s=14)=>{let r=Lt(new He(t,n,e,s,1),i);return r.position.y=-e/2,r},Pa=(n,t)=>Lt(new Ne(n,14,10),t);function uh(n={}){let t=new Ot,e=(n.height||1.72)/1.72,i=.84*e*(n.legMul||1),s=(n.armMul||1)*e,r=!!n.girl,o=n.thin||1,l=(n.neckLen||0)*e,c=n.skinMat||Ht.skin(),a=n.sleeveMat||Ht.shirt(),u=n.torsoMat||zt("vestWrap",()=>ct({map:gf(),roughness:.92})),h=n.lowerMat||(r?zt("skirtM",()=>ct({map:ah(),color:8095400,roughness:.85,side:Ye})):Ht.pants()),f=n.legMat||(r?c:h),d=r?zt("sock",()=>ct({color:15658734,roughness:.8})):f,g=n.shoeMat||Ht.shoeBlk(),_=Ht.shoeWht(),p=i+.05*e,m=[],y=[],R=new Ot;R.position.y=p,t.add(R);for(let I of[-1,1]){let B=new Ot;B.position.set(I*.095*e,p,0),t.add(B),B.add(Pa(.088*e*o,f)),B.add(Ca(.088*e*o,.062*e*o,i*.5,f));let G=new Ot;G.position.y=-i*.5,B.add(G),G.add(Pa(.06*e*o,r?d:f)),G.add(Ca(.06*e*o,.045*e*o,i*.47,r?d:f));let st=new Ot;st.position.y=-i*.49,G.add(st),st.add(Lt(new fr(.1*e,.075*e,.26*e,3,.03*e),g,0,-.01,.045*e)),st.add(Lt(new fr(.105*e,.028*e,.27*e,2,.012*e),_,0,-.045*e,.045*e)),m.push(B),y.push(G)}let S=Lt(new Ne(.16*e,18,12),h,0,p+.02*e,0);if(S.scale.set(1.05,.75,.72),t.add(S),r){let I=Lt(new He(.16*e,.27*e,.4*e,22,1,!0),h,0,p-.1*e,0);t.add(I)}let A=r?.9:1,T=[[.13,0],[.128,.06],[.135,.16],[.155,.28],[.17,.38],[.172,.45],[.155,.51],[.1,.55],[.055,.565]].map(([I,B])=>new Bt(I*e*A,B*e)),x=Lt(new aa(T,28,Math.PI,Math.PI*2),u,0,.04*e,0);x.scale.set(o,1,.66*o),R.add(x);let b=.04*e+.55*e;for(let I of[-1,1]){let B=ee(.075*e,.03*e,.05*e,a,I*.045*e,b+.015*e,.05*e);B.rotation.z=I*-.55,R.add(B)}R.add(Lt(new He(.046*e*o,.054*e*o,.11*e+l,14),c,0,b+.045*e+l/2,0));let O=[],P=[];for(let I of[-1,1]){let B=new Ot;B.position.set(I*.19*e*A*o,b-.055*e,0),B.rotation.z=I*.07,R.add(B),B.add(Pa(.058*e*o,a)),B.add(Ca(.056*e*o,.046*e*o,.29*s,a));let G=new Ot;G.position.y=-.29*s,G.rotation.x=-.12,B.add(G),G.add(Pa(.046*e*o,a)),G.add(Ca(.045*e*o,.034*e*o,.25*s,a));let st=new Ot;st.position.y=-.25*s,st.scale.setScalar(n.handMul||1),G.add(st),st.add(Pa(.032*e,c)),st.add(Lt(new fr(.075*e,.085*e,.03*e,2,.012*e),c,0,-.05*e,0));let vt=n.claws?.13:n.fingerLen||.065;for(let ot=0;ot<4;ot++){let ht=(-.027+ot*.018)*e,Dt=Lt(new er(.0085*e,vt*e,3,6),c,ht,-.1*e-vt*e/2,.004);if(Dt.rotation.x=.15,st.add(Dt),n.claws){let Mt=Lt(new $i(.008*e,.07*e,6),zt("nail",()=>ct({color:1709076,roughness:.3})),ht,-.1*e-vt*e-.04*e,.01);Mt.rotation.x=Math.PI,st.add(Mt)}}let $=Lt(new er(.01*e,.045*e,3,6),c,I*-.04*e,-.045*e,.015*e);$.rotation.z=I*.6,st.add($),O.push(B),P.push(G)}let D=new Ot;D.position.set(0,b+.19*e+l,.005*e),R.add(D);let N=e*(n.headMul||1),Y=Lt(new Ne(.105*N,28,20),n.headMat||c);Y.scale.set(.9,1.06,1),D.add(Y);let C=Lt(new Ne(.08*N,20,14),n.headMat||c,0,-.06*N,.018*N);if(C.scale.set(.95,.72,.92),D.add(C),!n.noFaceParts){for(let B of[-1,1]){let G=Lt(new Ne(.022*N,10,8),c,B*.094*N,-.012*N,-.005);G.scale.set(.5,1,.8),D.add(G)}let I=Lt(new Ne(.016*N,10,8),c,0,-.02*N,.1*N);I.scale.set(.9,1.3,1),D.add(I)}let Z=n.faceTex||mf(!1),Q=n.faceTexG||mf(!0),E=n.faceBasic?new An({map:Z,transparent:!0,depthWrite:!1}):ct({map:Z,transparent:!0,roughness:.6,depthWrite:!1}),F=Lt(new Ne(.1065*N,28,20,Math.PI/2-.95,1.9,.68,1.55),E,0,0,0,!1);if(F.scale.copy(Y.scale),D.add(F),n.hair!==!1){let I=n.hairColor?ct({color:n.hairColor,roughness:.55}):Ht.hair(),B=r?2.35:1.7,G=Lt(new Ne(.116*N,28,18,Math.PI/2+1.05,Math.PI*2-2.1,0,B),I);G.scale.set(r?1:.93,1.1,1.05),G.position.set(0,.008*N,-.006*N),D.add(G);let st=Lt(new Ne(.1165*N,24,12,Math.PI/2-1.1,2.2,0,1),I);if(st.scale.copy(G.scale),st.position.set(0,.008*N,-.002),D.add(st),r)for(let vt of[-1,1]){let $=Lt(new Ne(.117*N,14,10,Math.PI/2+vt*1.15-.22,.44,.9,1.35),I);$.scale.copy(G.scale),$.position.y=.008*N,D.add($)}if(n.strands)for(let vt=0;vt<n.strands;vt++){let $=(vt%2?1:-1)*(.55+Math.random()*.9),ot=(.14+Math.random()*.2)*N,ht=Lt(new He(.0035*N,.0012*N,ot,5),I,Math.sin($)*.1*N,.03*N-ot/2,Math.cos($)*.1*N+.012);ht.rotation.z=(Math.random()-.5)*.25,D.add(ht)}}if(n.glasses){let I=zt("glass",()=>ct({color:1118481,roughness:.3,metalness:.6}));for(let B of[-1,1])D.add(Lt(new bs(.024*N,.0035*N,6,16),I,B*.04*N,.01*N,.1*N,!1));D.add(ee(.028*N,.004,.004,I,0,.012*N,.104*N))}if(n.ribbon){let I=ct({color:11540520,roughness:.5});for(let B of[-1,1]){let G=ee(.07*N,.05*N,.02,I,B*.04*N,.03*N,-.118*N);G.rotation.z=B*.4,D.add(G)}}if(n.cast){let I=ct({color:15921902,roughness:.9});P[0].add(Ca(.06*e,.05*e,.24*s,I))}return n.hunch&&(R.rotation.x=n.hunch),t.userData={legs:m,knees:y,arms:O,elbows:P,head:D,upper:R,faceMat:E,faceN:Z,faceG:Q,faceY:p+D.position.y,hipY:p,skull:Y},t}function so(n={}){return uh(n)}function vf(n){let t=n.userData;for(let e of t.legs)e.rotation.x=-Math.PI/2;for(let e of t.knees)e.rotation.x=Math.PI/2;for(let e of t.arms)e.rotation.x=-.75;for(let e of t.elbows||[])e.rotation.x=-.6;n.position.y-=t.hipY-.47}function Z0(){let n=zt("corpse",()=>ct({map:ch(),roughness:.7})),t=uh({girl:!0,ribbon:!0,hairColor:394244,height:1.95,armMul:2.5,claws:!0,headMul:1.15,thin:.78,neckLen:.16,hunch:.32,strands:10,handMul:1.35,skinMat:n,legMat:n,sleeveMat:zt("bloodSleeve",()=>ct({map:xf(),roughness:.85})),torsoMat:zt("girlTopB",()=>ct({map:xf(),roughness:.85})),lowerMat:zt("skirtDark",()=>ct({map:ah(),color:3817560,roughness:.9,side:Ye})),faceTex:_f(!1),faceTexG:_f(!0),noFaceParts:!0}),e=t.userData;for(let i of e.arms)i.rotation.z*=.3;return e.head.rotation.z=.55,e.scary="girl",t}function J0(){let n=new Ot,t=zt("handSkin",()=>ct({map:G0(),roughness:.8})),e=Lt(new fr(.85,.2,.8,4,.08),t,0,0,0);n.add(e);let i=[],s=[-.31,-.105,.105,.31],r=[.78,.95,.92,.7];for(let h=0;h<4;h++){let f=new Ot;f.position.set(s[h],0,.38),n.add(f);let d=f,g=[];for(let p=0;p<3;p++){let m=r[h]*[.45,.32,.25][p],y=.075-p*.012,R=hh(y,m,t,0,0,m/2);R.rotation.x=Math.PI/2,f.add(R),f.add(Lt(new Ne(y*1.25,10,8),t));let S=new Ot;S.position.set(0,0,m+y*.6),f.add(S),g.push(f),f=S}let _=Lt(new $i(.045,.2,8),zt("handNail",()=>ct({color:6971456,roughness:.35})),0,.02,.06);_.rotation.x=Math.PI/2,_.scale.set(1,1,.35),f.add(_),i.push({base:d,segs:g})}let o=new Ot;o.position.set(.45,0,.02),o.rotation.y=.9,n.add(o);let l=hh(.085,.26,t,0,0,.13);l.rotation.x=Math.PI/2,o.add(l);let c=new Ot;c.position.set(0,0,.3),o.add(c);let a=hh(.07,.2,t,0,0,.1);a.rotation.x=Math.PI/2,c.add(a);let u=hh(.24,.5,t,0,.02,-.55);u.rotation.x=Math.PI/2,n.add(u),n.scale.setScalar(1.9);for(let h=0;h<4;h++){let f=Lt(new He(.012,.016,.5,6),t,s[h]*.8,.09,-.1);f.rotation.x=Math.PI/2-.12,n.add(f)}return n.userData={fingers:i,thumb:[o,c],skin:t,faceY:.15},n}function Mf(n,t,e,i){n.userData.fingers.forEach((s,r)=>{let o=e?Math.sin(t*9+r*1.6)*.5:0;s.segs[0].rotation.x=-.15+o*.6+i*.9,s.segs[1].rotation.x=.2+Math.max(0,o)*.5+i*1.2,s.segs[2].rotation.x=.15+i*1}),n.userData.thumb[0].rotation.x=i*.8,n.userData.thumb[1].rotation.x=i*.9}function $0(){let n=new Ot,t=zt("glassM",()=>new nr({color:13625070,roughness:.05,metalness:0,transparent:!0,opacity:.35,side:Ye})),e=zt("liqM",()=>ct({color:2042436,roughness:.1,transparent:!0,opacity:.85})),i=Ht.steel();for(let p=0;p<3;p++){let m=p/3*Math.PI*2,y=tn(.014,.02,1.25,i,Math.cos(m)*.3,.55,Math.sin(m)*.3,8);y.rotation.set(Math.sin(m)*.45,0,-Math.cos(m)*.45),n.add(y)}let s=Lt(new bs(.2,.015,8,24),i,0,1,0);s.rotation.x=Math.PI/2,n.add(s),n.add(Lt(new Ne(.17,20,14),t,0,1.15,0)),n.add(Lt(new Ne(.15,16,12,0,Math.PI*2,Math.PI/2,Math.PI/2),ct({color:9089240,transparent:!0,opacity:.7}),0,1.15,0)),n.add(tn(.03,.03,.08,ct({color:1911}),0,1.33,0));let r=Lt(new $i(.05,.22,12),new An({color:16754240,transparent:!0,opacity:.9}),0,1.48,0,!1);n.add(r);let o=Lt(new $i(.025,.12,10),new An({color:6990079}),0,1.43,0,!1);n.add(o);let l=new Zn(16751168,1.6,4,2);l.position.set(0,1.5,0),n.add(l);let c=zt("coatS",()=>ct({map:V0(),roughness:.85,side:Ye})),a=Lt(new He(.33,.46,1.15,24,1,!0,.35,Math.PI*2-.7),c,0,1.35,0);n.add(a),n.add(Lt(new He(.36,.33,.12,24,1,!0),c,0,1.95,0));let u=Lt(new He(.07,.32,.55,28,1,!0),t,0,2.2,0);n.add(u),n.add(Lt(new He(.06,.27,.32,24),e,0,2.08,0)),n.add(Lt(new He(.07,.07,.25,16,1,!0),t,0,2.6,0));let h=new Ot;h.position.set(.05,2.05,.02),n.add(h);let f=ct({color:920072,roughness:.7});h.add(Lt(new Ne(.07,10,8),f,0,0,0,!1));for(let p=0;p<18;p++){let m=Lt(new He(.004,.001,.12+Math.random()*.1,4),f,0,0,0,!1);m.rotation.set(Math.random()*6,Math.random()*6,Math.random()*6),m.translateY(.06),h.add(m)}for(let p=0;p<8;p++)n.add(Lt(new Ne(.015+Math.random()*.015,6,5),t,(Math.random()-.5)*.3,1.95+Math.random()*.2,(Math.random()-.5)*.2,!1));let d=[];for(let p=0;p<3;p++){let m=new js(new Ms({map:W0(p),transparent:!0,depthWrite:!1,opacity:0}));m.position.set(0,2.8,0),m.scale.setScalar(.5),n.add(m),d.push({sp:m,t:p/3})}let g=[];for(let p of[-1,1]){let m=new Ot;m.position.set(p*.36,1.85,0),n.add(m);let y=tn(.045,.045,.75,t,0,-.4,0,12);m.add(y),m.add(tn(.04,.04,.35,e,0,-.62,0,10)),m.add(Lt(new Ne(.045,10,8,0,Math.PI*2,Math.PI/2,Math.PI/2),t,0,-.77,0)),g.push(m)}let _=Lt(new Ji(1.1,28),ct({color:1712694,roughness:.05,metalness:.2,transparent:!0,opacity:.9,depthWrite:!1}),0,.006,0,!1);return _.rotation.x=-Math.PI/2,n.add(_),n.userData={flame:r,inner:o,light:l,arms:g,smokes:d,hairBall:h,faceY:2.2},n}function K0(){let n=zt("trackW",()=>ct({map:B0(),roughness:.8})),t=zt("peSkin",()=>ct({map:ch("#b8a898"),roughness:.7})),e=uh({height:2.5,armMul:1.75,legMul:1.08,headMul:1.12,thin:.82,neckLen:.1,hunch:.38,handMul:1.7,fingerLen:.11,torsoMat:n,sleeveMat:n,lowerMat:n,shoeMat:Ht.shoeWht(),skinMat:t,hairColor:328965,headMat:zt("voidHead",()=>new An({color:0})),faceTex:H0(),faceBasic:!0,noFaceParts:!0}),i=e.userData;i.faceMat.depthWrite=!1;let s=ee(.055,.03,.06,new An({color:13636628}),0,-.07,.125);i.head.add(s),i.head.add(tn(.003,.003,.32,ct({color:546}),.03,-.22,.09,6));let r=new Ot;r.position.set(0,-.32,.05),i.elbows[0].children[2]?i.elbows[0].add(r):i.arms[0].add(r),r.position.y=-.62;for(let l=0;l<4;l++){let c=Lt(new Ne(.11,18,12),ct({map:yf(l),roughness:.6}),(l%2-.5)*.2,-.12-Math.floor(l/2)*.2,l%2*.05);c.rotation.y=l*1.7,r.add(c)}let o=Lt(new Ne(.26,10,8),ct({color:13421772,wireframe:!0}),0,-.22,.02,!1);return o.scale.set(1,1.15,.8),r.add(o),i.scary="pe",e}function Q0(){let n=zt("suitW",()=>ct({map:k0(),roughness:.8})),t=zt("suitD",()=>ct({color:2303275,roughness:.8})),e=uh({height:2.2,armMul:1.4,thin:1.15,hunch:.3,handMul:1.4,torsoMat:n,sleeveMat:t,lowerMat:t,hair:!1,noFaceParts:!0,skinMat:zt("hakSkin",()=>ct({map:ch("#a8968a"),roughness:.7})),headMat:zt("stampH",()=>ct({color:5913120,roughness:.7}))}),i=e.userData;i.head.clear(),i.head.add(tn(.06,.07,.26,ct({color:5912608,roughness:.6}),0,.03,0,16)),i.head.add(Lt(new Ne(.075,14,10),ct({color:5912608,roughness:.6}),0,.17,0));let s=Lt(new He(.22,.22,.09,32),[ct({color:7998480,roughness:.5}),ct({map:X0(),roughness:.55}),ct({color:7998480})],0,-.15,.03);s.rotation.x=Math.PI/2-.2,i.head.add(s);for(let o=0;o<7;o++){let l=Lt(new He(.008,.012,.12+Math.random()*.25,6),ct({color:9046544,roughness:.2}),(Math.random()-.5)*.3,-.3-Math.random()*.1,.1+Math.random()*.03);i.head.add(l)}i.arms[0].add(ee(.14,.07,.14,ct({color:12589080,roughness:.6}),0,-.1,0));let r=new Ot;r.position.set(0,-.3,.05),r.rotation.x=.35,i.elbows[1].add(r),r.add(tn(.022,.03,1.15,ct({color:6964774,roughness:.7}),0,-.55,0,8));for(let o=0;o<9;o++){let l=Lt(new $i(.008,.07,5),Ht.steel(),Math.cos(o*2.4)*.03,-.75-o*.04,Math.sin(o*2.4)*.03);l.rotation.set(Math.sin(o*2.4)*1.5,0,-Math.cos(o*2.4)*1.5),r.add(l)}return r.add(Lt(new He(.031,.031,.3,8),ct({color:6949386,roughness:.3}),0,-.95,0)),i.faceY=i.hipY+i.head.position.y-.15,i.scary="hak",e}function j0(n){let t=new Ot,e=Lt(new Ne(.24,28,20),ct({map:yf(n),roughness:.55}),0,.24,0);t.add(e);let i=zt("ballHair",()=>ct({color:1314314,roughness:.6})),s=Lt(new Ne(.245,20,10,0,Math.PI*2,0,.9),i);e.add(s),s.rotation.x=-.5;for(let r=0;r<10;r++){let o=Lt(new He(.008,.002,.18,4),i,(Math.random()-.5)*.25,.2,-.1+(Math.random()-.5)*.2);o.rotation.set(-.8+Math.random()*.5,0,(Math.random()-.5)*.8),e.add(o)}return t.userData={ball:e,faceY:.24},t}function Sf(){let n=new Ot;n.add(ee(1.8,1.05,.04,ct({color:15658734,roughness:.3,transparent:!0,opacity:.85}),0,3-.6,0)),n.add(ee(.6,.45,.045,ct({color:16777215,roughness:.3}),0,2.35,.005));let t=Lt(new bs(.23,.012,8,24),ct({color:13783066,metalness:.5,roughness:.4}),0,2.05,.28);return t.rotation.x=Math.PI/2,n.add(t),n}function tm(){let n=new Ot;n.add(ee(.9,.6,.6,ct({map:Ps("#555c62"),metalness:.6,roughness:.5,wireframe:!1}),0,.5,0));for(let t=0;t<6;t++)n.add(Lt(new Ne(.12,14,10),ct({map:L0(t),roughness:.6}),-.3+t%3*.3,.88,-.12+Math.floor(t/3)*.24));return n}function em(){let n=new Ot;n.add(ee(.6,.4,.45,ct({color:10254924,roughness:.9}),0,.2,0));let t=ee(.5,.08,.38,zt("track",()=>ct({map:Aa(),roughness:.8})),0,.42,0);return t.rotation.y=.2,n.add(t),n}function fh(){let n=new Ot,t=tn(.014,.014,1.2,ct({color:9071162,roughness:.7}),0,.03,0);return t.rotation.z=Math.PI/2,n.add(t),n.add(ee(.06,.1,.32,ct({color:12032602,roughness:.95}),.62,.05,0)),n}function Is(n,t){let e=n.userData;e.faceMat.map=t?e.faceG:e.faceN,e.faceMat.needsUpdate=!0}function Ia(n,t,e,i=.5){let s=n.userData;if(!s.legs)return;let r=Math.sin(t*e)*i;s.legs[0].rotation.x=r,s.legs[1].rotation.x=-r,s.arms&&(s.arms[0].rotation.x=-r*.3,s.arms[1].rotation.x=r*.3)}function La(){let n=new Ot;n.add(ee(.62,.025,.44,Ht.laminate(),0,.72,0)),n.add(ee(.58,.12,.38,Ht.darkSteel(),0,.64,-.02));for(let[i,s]of[[-.28,-.18],[.28,-.18],[-.28,.18],[.28,.18]])n.add(tn(.012,.012,.7,Ht.steel(),i,.35,s,8));n.add(ee(.56,.015,.015,Ht.steel(),0,.12,-.18));let t=new Ot;t.position.set(0,0,.42),t.rotation.y=(Math.random()-.5)*.4,n.add(t),t.add(ee(.4,.02,.38,Ht.plywood(),0,.44,0));let e=ee(.38,.22,.015,Ht.plywood(),0,.68,.2);e.rotation.x=-.1,t.add(e);for(let[i,s]of[[-.18,-.17],[.18,-.17],[-.18,.17],[.18,.17]])t.add(tn(.011,.011,.44,Ht.steel(),i,.22,s,8));if(t.add(tn(.011,.011,.32,Ht.steel(),-.18,.6,.19,8)),t.add(tn(.011,.011,.32,Ht.steel(),.18,.6,.19,8)),Math.random()<.4){let i=ee(.21,.03,.28,ct({color:[8006186,2771578,3828282][Math.random()*3|0],roughness:.7}),(Math.random()-.5)*.3,.75,0);i.rotation.y=Math.random(),n.add(i)}return n}function nm(){let n=new Ot;return n.add(ee(1.8,.04,.75,Ht.laminate(),0,.78,0)),n.add(ee(1.76,.74,.04,Ht.plywood(),0,.38,.33)),n.add(ee(.5,.74,.7,Ht.plywood(),-.62,.38,0)),n.add(ee(.5,.74,.7,Ht.plywood(),.62,.38,0)),n.add(ee(.3,.04,.22,ct({color:820,roughness:.6}),.3,.82,-.05)),n}function bf(){let n=new Ot;for(let t of[-1,1])n.add(Lt(new oe(.56,1.85,.5),[Ht.lockerSide(),Ht.lockerSide(),Ht.lockerSide(),Ht.lockerSide(),Ht.locker(),Ht.lockerSide()],t*.29,.925,0));return n}function im(){let n=new Ot;n.add(ee(1.1,.04,.7,ct({color:9145480,roughness:.5}),0,.74,0)),n.add(ee(.4,.7,.65,ct({color:7303534,roughness:.5}),.33,.36,0)),n.add(ee(.5,.32,.03,Ht.monitorBlk(),-.1,1,-.2)),n.add(ee(.06,.12,.06,Ht.monitorBlk(),-.1,.81,-.2)),n.add(ee(.42,.02,.14,Ht.monitorBlk(),-.1,.77,.05));for(let e=0;e<4;e++){let i=ee(.21,.004,.29,ct({color:15657696,roughness:.9}),-.3+Math.random()*.2,.765+e*.004,.15);i.rotation.y=Math.random()-.5,n.add(i)}let t=new Ot;return t.position.set(-.1,0,.55),n.add(t),t.add(tn(.22,.22,.07,ct({color:546,roughness:.8}),0,.48,0,16)),t.add(tn(.02,.02,.4,Ht.steel(),0,.25,0)),t.add(ee(.42,.5,.06,ct({color:546,roughness:.8}),0,.82,.22)),n}function sm(){let n=new Ot;n.add(ee(1.2,.04,.9,Ht.blackTop(),0,.88,0)),n.add(ee(1.14,.84,.84,Ht.whiteCab(),0,.43,0));for(let t=-1;t<=1;t++)n.add(ee(.005,.7,.8,ct({color:2457,roughness:.6}),t*.38,.43,.425));return Math.random()<.5&&(n.add(tn(.05,.07,.15,ct({color:13625583,transparent:!0,opacity:.5,roughness:.05}),.2,.98,.1)),n.add(tn(.012,.012,.3,Ht.steel(),-.4,1.05,-.35))),n}function rm(n){let t=new Ot;t.add(ee(n,.06,.5,ct({color:5987936,roughness:.3}),0,.82,.25)),t.add(ee(n,.78,.04,ct({color:4869456,roughness:.5}),0,.4,.48));for(let e=0;e<3;e++){let i=-n/2+n*(e+.5)/3,s=Lt(new He(.2,.14,.12,20,1,!0),Ht.ceramic(),i,.8,.25);s.material.side=Ye,t.add(s),t.add(tn(.015,.015,.18,Ht.steel(),i,.94,.05));let r=tn(.012,.012,.14,Ht.steel(),i,1.02,.11);r.rotation.x=Math.PI/2,t.add(r)}return t}function om(){let n=new Ot;n.add(ee(.03,2,1.4,Ht.partition(),-.6,1.1,0));let t=ee(.75,1.8,.03,Ht.partition(),-.15,1.05,.7);return t.rotation.y=-.6,t.position.x=.05,n.add(t),n.add(ee(.38,.4,.5,Ht.ceramic(),.2,.2,-.35)),n.add(ee(.4,.05,.55,Ht.ceramic(),.2,.42,-.33)),n.add(ee(.42,.35,.18,Ht.ceramic(),.2,.62,-.62)),n}function am(){let n=new Ot;return n.add(tn(.08,.08,.48,Ht.red(),0,.26,0,16)),n.add(tn(.03,.05,.08,Ht.monitorBlk(),0,.54,0)),n.add(ee(.12,.03,.03,Ht.monitorBlk(),.04,.6,0)),n}function lm(){let n=new Ot,t=ct({color:13214247,metalness:.9,roughness:.3}),e=Lt(new bs(.03,.007,8,16),t);e.rotation.x=Math.PI/2,n.add(e),n.add(ee(.09,.006,.012,t,.07,0,0)),n.add(ee(.012,.006,.025,t,.1,0,.012));let i=ee(.05,.004,.08,ct({color:10491928,roughness:.6}),-.06,0,.03);return i.rotation.y=.4,n.add(i),n}var vi=Object.create(null);vi.open="0";vi.close="1";vi.ping="2";vi.pong="3";vi.message="4";vi.upgrade="5";vi.noop="6";var Da=Object.create(null);Object.keys(vi).forEach(n=>{Da[vi[n]]=n});var Na={type:"error",data:"parser error"};var um=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",fm=typeof ArrayBuffer=="function",dm=n=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(n):n&&n.buffer instanceof ArrayBuffer,Ua=({type:n,data:t},e,i)=>um&&t instanceof Blob?e?i(t):cm(t,i):fm&&(t instanceof ArrayBuffer||dm(t))?e?i(t):cm(new Blob([t]),i):i(vi[n]+(t||"")),cm=(n,t)=>{let e=new FileReader;return e.onload=function(){let i=e.result.split(",")[1];t("b"+(i||""))},e.readAsDataURL(n)};function hm(n){return n instanceof Uint8Array?n:n instanceof ArrayBuffer?new Uint8Array(n):new Uint8Array(n.buffer,n.byteOffset,n.byteLength)}var Tf;function pm(n,t){if(um&&n.data instanceof Blob)return n.data.arrayBuffer().then(hm).then(t);if(fm&&(n.data instanceof ArrayBuffer||dm(n.data)))return t(hm(n.data));Ua(n,!1,e=>{Tf||(Tf=new TextEncoder),t(Tf.encode(e))})}var mm="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Oa=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let n=0;n<mm.length;n++)Oa[mm.charCodeAt(n)]=n;var gm=n=>{let t=n.length*.75,e=n.length,i,s=0,r,o,l,c;n[n.length-1]==="="&&(t--,n[n.length-2]==="="&&t--);let a=new ArrayBuffer(t),u=new Uint8Array(a);for(i=0;i<e;i+=4)r=Oa[n.charCodeAt(i)],o=Oa[n.charCodeAt(i+1)],l=Oa[n.charCodeAt(i+2)],c=Oa[n.charCodeAt(i+3)],u[s++]=r<<2|o>>4,u[s++]=(o&15)<<4|l>>2,u[s++]=(l&3)<<6|c&63;return a};var yM=typeof ArrayBuffer=="function",Fa=(n,t)=>{if(typeof n!="string")return{type:"message",data:xm(n,t)};let e=n.charAt(0);return e==="b"?{type:"message",data:vM(n.substring(1),t)}:Da[e]?n.length>1?{type:Da[e],data:n.substring(1)}:{type:Da[e]}:Na},vM=(n,t)=>{if(yM){let e=gm(n);return xm(e,t)}else return{base64:!0,data:n}},xm=(n,t)=>t==="blob"?n instanceof Blob?n:new Blob([n]):n instanceof ArrayBuffer?n:n.buffer;var _m="",ym=(n,t)=>{let e=n.length,i=new Array(e),s=0;n.forEach((r,o)=>{Ua(r,!1,l=>{i[o]=l,++s===e&&t(i.join(_m))})})},vm=(n,t)=>{let e=n.split(_m),i=[];for(let s=0;s<e.length;s++){let r=Fa(e[s],t);if(i.push(r),r.type==="error")break}return i};function Mm(){return new TransformStream({transform(n,t){pm(n,e=>{let i=e.length,s;if(i<126)s=new Uint8Array(1),new DataView(s.buffer).setUint8(0,i);else if(i<65536){s=new Uint8Array(3);let r=new DataView(s.buffer);r.setUint8(0,126),r.setUint16(1,i)}else{s=new Uint8Array(9);let r=new DataView(s.buffer);r.setUint8(0,127),r.setBigUint64(1,BigInt(i))}n.data&&typeof n.data!="string"&&(s[0]|=128),t.enqueue(s),t.enqueue(e)})}})}var Ef;function dh(n){return n.reduce((t,e)=>t+e.length,0)}function ph(n,t){if(n[0].length===t)return n.shift();let e=new Uint8Array(t),i=0;for(let s=0;s<t;s++)e[s]=n[0][i++],i===n[0].length&&(n.shift(),i=0);return n.length&&i<n[0].length&&(n[0]=n[0].slice(i)),e}function Sm(n,t){Ef||(Ef=new TextDecoder);let e=[],i=0,s=-1,r=!1;return new TransformStream({transform(o,l){for(e.push(o);;){if(i===0){if(dh(e)<1)break;let c=ph(e,1);r=(c[0]&128)===128,s=c[0]&127,s<126?i=3:s===126?i=1:i=2}else if(i===1){if(dh(e)<2)break;let c=ph(e,2);s=new DataView(c.buffer,c.byteOffset,c.length).getUint16(0),i=3}else if(i===2){if(dh(e)<8)break;let c=ph(e,8),a=new DataView(c.buffer,c.byteOffset,c.length),u=a.getUint32(0);if(u>Math.pow(2,21)-1){l.enqueue(Na);break}s=u*Math.pow(2,32)+a.getUint32(4),i=3}else{if(dh(e)<s)break;let c=ph(e,s);l.enqueue(Fa(r?c:Ef.decode(c),t)),i=0}if(s===0||s>n){l.enqueue(Na);break}}}})}var wf=4;function Ue(n){if(n)return MM(n)}function MM(n){for(var t in Ue.prototype)n[t]=Ue.prototype[t];return n}Ue.prototype.on=Ue.prototype.addEventListener=function(n,t){return this._callbacks=this._callbacks||{},(this._callbacks["$"+n]=this._callbacks["$"+n]||[]).push(t),this};Ue.prototype.once=function(n,t){function e(){this.off(n,e),t.apply(this,arguments)}return e.fn=t,this.on(n,e),this};Ue.prototype.off=Ue.prototype.removeListener=Ue.prototype.removeAllListeners=Ue.prototype.removeEventListener=function(n,t){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var e=this._callbacks["$"+n];if(!e)return this;if(arguments.length==1)return delete this._callbacks["$"+n],this;for(var i,s=0;s<e.length;s++)if(i=e[s],i===t||i.fn===t){e.splice(s,1);break}return e.length===0&&delete this._callbacks["$"+n],this};Ue.prototype.emit=function(n){this._callbacks=this._callbacks||{};for(var t=new Array(arguments.length-1),e=this._callbacks["$"+n],i=1;i<arguments.length;i++)t[i-1]=arguments[i];if(e){e=e.slice(0);for(var i=0,s=e.length;i<s;++i)e[i].apply(this,t)}return this};Ue.prototype.emitReserved=Ue.prototype.emit;Ue.prototype.listeners=function(n){return this._callbacks=this._callbacks||{},this._callbacks["$"+n]||[]};Ue.prototype.hasListeners=function(n){return!!this.listeners(n).length};var ts=typeof Promise=="function"&&typeof Promise.resolve=="function"?t=>Promise.resolve().then(t):(t,e)=>e(t,0),Un=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),bm="arraybuffer";function mh(n,...t){return t.reduce((e,i)=>(n.hasOwnProperty(i)&&(e[i]=n[i]),e),{})}var SM=Un.setTimeout,bM=Un.clearTimeout;function es(n,t){t.useNativeTimers?(n.setTimeoutFn=SM.bind(Un),n.clearTimeoutFn=bM.bind(Un)):(n.setTimeoutFn=Un.setTimeout.bind(Un),n.clearTimeoutFn=Un.clearTimeout.bind(Un))}var TM=1.33;function Tm(n){return typeof n=="string"?EM(n):Math.ceil((n.byteLength||n.size)*TM)}function EM(n){let t=0,e=0;for(let i=0,s=n.length;i<s;i++)t=n.charCodeAt(i),t<128?e+=1:t<2048?e+=2:t<55296||t>=57344?e+=3:(i++,e+=4);return e}function gh(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function Em(n){let t="";for(let e in n)n.hasOwnProperty(e)&&(t.length&&(t+="&"),t+=encodeURIComponent(e)+"="+encodeURIComponent(n[e]));return t}function wm(n){let t={},e=n.split("&");for(let i=0,s=e.length;i<s;i++){let r=e[i].split("=");t[decodeURIComponent(r[0])]=decodeURIComponent(r.slice(1).join("="))}return t}var xh=class extends Error{constructor(t,e,i){super(t),this.description=e,this.context=i,this.type="TransportError"}},ns=class extends Ue{constructor(t){super(),this.writable=!1,es(this,t),this.opts=t,this.query=t.query,this.socket=t.socket,this.supportsBinary=!t.forceBase64}onError(t,e,i){return super.emitReserved("error",new xh(t,e,i)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(t){this.readyState==="open"&&this.write(t)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(t){let e=Fa(t,this.socket.binaryType);this.onPacket(e)}onPacket(t){super.emitReserved("packet",t)}onClose(t){this.readyState="closed",super.emitReserved("close",t)}pause(t){}createUri(t,e={}){return t+"://"+this._hostname()+this._port()+this.opts.path+this._query(e)}_hostname(){let t=this.opts.hostname;return t.indexOf(":")===-1?t:"["+t+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(t){let e=Em(t);return e.length?"?"+e:""}};var Ba=class extends ns{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(t){this.readyState="pausing";let e=()=>{this.readyState="paused",t()};if(this._polling||!this.writable){let i=0;this._polling&&(i++,this.once("pollComplete",function(){--i||e()})),this.writable||(i++,this.once("drain",function(){--i||e()}))}else e()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(t){let e=i=>{if(this.readyState==="opening"&&i.type==="open"&&this.onOpen(),i.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(i)};vm(t,this.socket.binaryType).forEach(e),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){let t=()=>{this.write([{type:"close"}])};this.readyState==="open"?t():this.once("open",t)}write(t){this.writable=!1,ym(t,e=>{this.doWrite(e,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){let t=this.opts.secure?"https":"http",e=this.query||{};return this.opts.timestampRequests!==!1&&(e[this.opts.timestampParam]=gh()),!this.supportsBinary&&!e.sid&&(e.b64=1),this.createUri(t,e)}};var Am=!1;try{Am=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}var Rm=Am;function wM(){}var Af=class extends Ba{constructor(t){if(super(t),typeof location<"u"){let e=location.protocol==="https:",i=location.port;i||(i=e?"443":"80"),this.xd=typeof location<"u"&&t.hostname!==location.hostname||i!==t.port}}doWrite(t,e){let i=this.request({method:"POST",data:t});i.on("success",e),i.on("error",(s,r)=>{this.onError("xhr post error",s,r)})}doPoll(){let t=this.request();t.on("data",this.onData.bind(this)),t.on("error",(e,i)=>{this.onError("xhr poll error",e,i)}),this.pollXhr=t}},Ls=class n extends Ue{constructor(t,e,i){super(),this.createRequest=t,es(this,i),this._opts=i,this._method=i.method||"GET",this._uri=e,this._data=i.data!==void 0?i.data:null,this._create()}_create(){var t;let e=mh(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");e.xdomain=!!this._opts.xd;let i=this._xhr=this.createRequest(e);try{i.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){i.setDisableHeaderCheck&&i.setDisableHeaderCheck(!0);for(let s in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(s)&&i.setRequestHeader(s,this._opts.extraHeaders[s])}}catch{}if(this._method==="POST")try{i.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{i.setRequestHeader("Accept","*/*")}catch{}(t=this._opts.cookieJar)===null||t===void 0||t.addCookies(i),"withCredentials"in i&&(i.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(i.timeout=this._opts.requestTimeout),i.onreadystatechange=()=>{var s;i.readyState===3&&((s=this._opts.cookieJar)===null||s===void 0||s.parseCookies(i.getResponseHeader("set-cookie"))),i.readyState===4&&(i.status===200||i.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof i.status=="number"?i.status:0)},0))},i.send(this._data)}catch(s){this.setTimeoutFn(()=>{this._onError(s)},0);return}typeof document<"u"&&(this._index=n.requestsCount++,n.requests[this._index]=this)}_onError(t){this.emitReserved("error",t,this._xhr),this._cleanup(!0)}_cleanup(t){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=wM,t)try{this._xhr.abort()}catch{}typeof document<"u"&&delete n.requests[this._index],this._xhr=null}}_onLoad(){let t=this._xhr.responseText;t!==null&&(this.emitReserved("data",t),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}};Ls.requestsCount=0;Ls.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",Cm);else if(typeof addEventListener=="function"){let n="onpagehide"in Un?"pagehide":"unload";addEventListener(n,Cm,!1)}}function Cm(){for(let n in Ls.requests)Ls.requests.hasOwnProperty(n)&&Ls.requests[n].abort()}var AM=(function(){let n=Pm({xdomain:!1});return n&&n.responseType!==null})(),Ds=class extends Af{constructor(t){super(t);let e=t&&t.forceBase64;this.supportsBinary=AM&&!e}request(t={}){return Object.assign(t,{xd:this.xd},this.opts),new Ls(Pm,this.uri(),t)}};function Pm(n){let t=n.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!t||Rm))return new XMLHttpRequest}catch{}if(!t)try{return new Un[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}var Im=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative",Cf=class extends ns{get name(){return"websocket"}doOpen(){let t=this.uri(),e=this.opts.protocols,i=Im?{}:mh(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(i.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(t,e,i)}catch(s){return this.emitReserved("error",s)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=t=>this.onClose({description:"websocket connection closed",context:t}),this.ws.onmessage=t=>this.onData(t.data),this.ws.onerror=t=>this.onError("websocket error",t)}write(t){this.writable=!1;for(let e=0;e<t.length;e++){let i=t[e],s=e===t.length-1;Ua(i,this.supportsBinary,r=>{try{this.doWrite(i,r)}catch{}s&&ts(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){let t=this.opts.secure?"wss":"ws",e=this.query||{};return this.opts.timestampRequests&&(e[this.opts.timestampParam]=gh()),this.supportsBinary||(e.b64=1),this.createUri(t,e)}},Rf=Un.WebSocket||Un.MozWebSocket,Ns=class extends Cf{createSocket(t,e,i){return Im?new Rf(t,e,i):e?new Rf(t,e):new Rf(t)}doWrite(t,e){this.ws.send(e)}};var ro=class extends ns{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(t){return this.emitReserved("error",t)}this._transport.closed.then(()=>{this.onClose()}).catch(t=>{this.onError("webtransport error",t)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(t=>{let e=Sm(Number.MAX_SAFE_INTEGER,this.socket.binaryType),i=t.readable.pipeThrough(e).getReader(),s=Mm();s.readable.pipeTo(t.writable),this._writer=s.writable.getWriter();let r=()=>{i.read().then(({done:l,value:c})=>{l||(this.onPacket(c),r())}).catch(l=>{})};r();let o={type:"open"};this.query.sid&&(o.data=`{"sid":"${this.query.sid}"}`),this._writer.write(o).then(()=>this.onOpen())})})}write(t){this.writable=!1;for(let e=0;e<t.length;e++){let i=t[e],s=e===t.length-1;this._writer.write(i).then(()=>{s&&ts(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var t;(t=this._transport)===null||t===void 0||t.close()}};var Pf={websocket:Ns,webtransport:ro,polling:Ds};var RM=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,CM=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function oo(n){if(n.length>8e3)throw"URI too long";let t=n,e=n.indexOf("["),i=n.indexOf("]");e!=-1&&i!=-1&&(n=n.substring(0,e)+n.substring(e,i).replace(/:/g,";")+n.substring(i,n.length));let s=RM.exec(n||""),r={},o=14;for(;o--;)r[CM[o]]=s[o]||"";return e!=-1&&i!=-1&&(r.source=t,r.host=r.host.substring(1,r.host.length-1).replace(/;/g,":"),r.authority=r.authority.replace("[","").replace("]","").replace(/;/g,":"),r.ipv6uri=!0),r.pathNames=PM(r,r.path),r.queryKey=IM(r,r.query),r}function PM(n,t){let e=/\/{2,9}/g,i=t.replace(e,"/").split("/");return(t.slice(0,1)=="/"||t.length===0)&&i.splice(0,1),t.slice(-1)=="/"&&i.splice(i.length-1,1),i}function IM(n,t){let e={};return t.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(i,s,r){s&&(e[s]=r)}),e}var If=typeof addEventListener=="function"&&typeof removeEventListener=="function",_h=[];If&&addEventListener("offline",()=>{_h.forEach(n=>n())},!1);var dr=class n extends Ue{constructor(t,e={}){var i,s;if(super(),this.binaryType=bm,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,t&&typeof t=="object"&&(e=t,t=null),t){let r=oo(t);e.hostname=r.host,e.secure=r.protocol==="https"||r.protocol==="wss",e.port=r.port,r.query&&(e.query=r.query)}else e.host&&(e.hostname=oo(e.host).host);if(es(this,e),this.secure=e.secure!=null?e.secure:typeof location<"u"&&location.protocol==="https:",e.hostname&&!e.port&&(e.port=this.secure?"443":"80"),this.hostname=e.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=e.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),e.transportImplementations&&e.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");e.transportImplementations||!((i=e.transports)===null||i===void 0)&&i.length&&typeof e.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((s=e.transportImplementations)!==null&&s!==void 0?s:e.transports).forEach(r=>{let o=r.prototype.name;this.transports.push(o),this._transportsByName[o]=r})):(this.transports=e.transports?[...e.transports]:["polling","websocket","webtransport"],this._transportsByName=Pf),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},e),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=wm(this.opts.query)),If&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},_h.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(t){let e=Object.assign({},this.opts.query);e.EIO=wf,e.transport=t,this.id&&(e.sid=this.id);let i=Object.assign({},this.opts,{query:e,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[t]);return new this._transportsByName[t](i)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}let t=this.opts.rememberUpgrade&&n.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";let e=this.createTransport(t);e.open(),this.setTransport(e)}setTransport(t){this.transport&&this.transport.removeAllListeners(),this.transport=t,t.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",e=>this._onClose("transport close",e))}_probe(t){let e=this.createTransport(t),i=!1;n.priorWebsocketSuccess=!1;let s=()=>{i||(e.send([{type:"ping",data:"probe"}]),e.once("packet",h=>{if(!i)if(h.type==="pong"&&h.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",e),!e)return;n.priorWebsocketSuccess=e.name==="websocket",this.transport.pause(()=>{i||this.readyState!=="closed"&&(u(),this.setTransport(e),e.send([{type:"upgrade"}]),this.emitReserved("upgrade",e),e=null,this.upgrading=!1,this.flush())})}else{let f=new Error("probe error");f.transport=e.name,this.emitReserved("upgradeError",f)}}))};function r(){i||(i=!0,u(),e.close(),e=null)}let o=h=>{let f=new Error("probe error: "+h);f.transport=e.name,r(),this.emitReserved("upgradeError",f)};function l(){o("transport closed")}function c(){o("socket closed")}function a(h){e&&h.name!==e.name&&r()}let u=()=>{e.removeListener("open",s),e.removeListener("error",o),e.removeListener("close",l),this.off("close",c),this.off("upgrading",a)};e.once("open",s),e.once("error",o),e.once("close",l),this.once("close",c),this.once("upgrading",a),this._upgrades.indexOf("webtransport")!==-1&&t!=="webtransport"?this.setTimeoutFn(()=>{i||e.open()},200):e.open()}onOpen(){if(this.readyState="open",n.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let t=0;t<this._upgrades.length;t++)this._probe(this._upgrades[t])}_onPacket(t){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",t),this.emitReserved("heartbeat"),t.type){case"open":this.onHandshake(JSON.parse(t.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":let e=new Error("server error");e.code=t.data,this._onError(e);break;case"message":this.emitReserved("data",t.data),this.emitReserved("message",t.data);break}}onHandshake(t){this.emitReserved("handshake",t),this.id=t.sid,this.transport.query.sid=t.sid,this._upgrades=this._filterUpgrades(t.upgrades),this._pingInterval=t.pingInterval,this._pingTimeout=t.pingTimeout,this._maxPayload=t.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);let t=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+t,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},t),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){let t=this._getWritablePackets();this.transport.send(t),this._prevBufferLen=t.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let e=1;for(let i=0;i<this.writeBuffer.length;i++){let s=this.writeBuffer[i].data;if(s&&(e+=Tm(s)),i>0&&e>this._maxPayload)return this.writeBuffer.slice(0,i);e+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;let t=Date.now()>this._pingTimeoutTime;return t&&(this._pingTimeoutTime=0,ts(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),t}write(t,e,i){return this._sendPacket("message",t,e,i),this}send(t,e,i){return this._sendPacket("message",t,e,i),this}_sendPacket(t,e,i,s){if(typeof e=="function"&&(s=e,e=void 0),typeof i=="function"&&(s=i,i=null),this.readyState==="closing"||this.readyState==="closed")return;i=i||{},i.compress=i.compress!==!1;let r={type:t,data:e,options:i};this.emitReserved("packetCreate",r),this.writeBuffer.push(r),s&&this.once("flush",s),this.flush()}close(){let t=()=>{this._onClose("forced close"),this.transport.close()},e=()=>{this.off("upgrade",e),this.off("upgradeError",e),t()},i=()=>{this.once("upgrade",e),this.once("upgradeError",e)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?i():t()}):this.upgrading?i():t()),this}_onError(t){if(n.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",t),this._onClose("transport error",t)}_onClose(t,e){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),If&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){let i=_h.indexOf(this._offlineEventListener);i!==-1&&_h.splice(i,1)}this.readyState="closed",this.id=null,this.emitReserved("close",t,e),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(t){let e=[];for(let i=0;i<t.length;i++)~this.transports.indexOf(t[i])&&e.push(t[i]);return e}};dr.protocol=wf;var a2=dr.protocol;function Lm(n,t="",e){let i=n;e=e||typeof location<"u"&&location,n==null&&(n=e.protocol+"//"+e.host),typeof n=="string"&&(n.charAt(0)==="/"&&(n.charAt(1)==="/"?n=e.protocol+n:n=e.host+n),/^(https?|wss?):\/\//.test(n)||(typeof e<"u"?n=e.protocol+"//"+n:n="https://"+n),i=oo(n)),i.port||(/^(http|ws)$/.test(i.protocol)?i.port="80":/^(http|ws)s$/.test(i.protocol)&&(i.port="443")),i.path=i.path||"/";let r=i.host.indexOf(":")!==-1?"["+i.host+"]":i.host;return i.id=i.protocol+"://"+r+":"+i.port+t,i.href=i.protocol+"://"+r+(e&&e.port===i.port?"":":"+i.port),i}var Of={};Gg(Of,{Decoder:()=>Nf,Encoder:()=>Df,PacketType:()=>ie,isPacketValid:()=>zM,protocol:()=>Fm});var DM=typeof ArrayBuffer=="function",NM=n=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(n):n.buffer instanceof ArrayBuffer,Dm=Object.prototype.toString,UM=typeof Blob=="function"||typeof Blob<"u"&&Dm.call(Blob)==="[object BlobConstructor]",OM=typeof File=="function"||typeof File<"u"&&Dm.call(File)==="[object FileConstructor]";function za(n){return DM&&(n instanceof ArrayBuffer||NM(n))||UM&&n instanceof Blob||OM&&n instanceof File}function ka(n,t){if(!n||typeof n!="object")return!1;if(Array.isArray(n)){for(let e=0,i=n.length;e<i;e++)if(ka(n[e]))return!0;return!1}if(za(n))return!0;if(n.toJSON&&typeof n.toJSON=="function"&&arguments.length===1)return ka(n.toJSON(),!0);for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e)&&ka(n[e]))return!0;return!1}function Nm(n){let t=[],e=n.data,i=n;return i.data=yh(e,t),i.attachments=t.length,{packet:i,buffers:t}}function yh(n,t,e){if(!n)return n;if(za(n)){let i={_placeholder:!0,num:t.length};return t.push(n),i}else if(Array.isArray(n)){let i=new Array(n.length);for(let s=0;s<n.length;s++)i[s]=yh(n[s],t);return i}else if(typeof n=="object"&&!(n instanceof Date)){if(n.toJSON&&typeof n.toJSON=="function"&&!e)return yh(n.toJSON(),t,!0);let i={};for(let s in n)Object.prototype.hasOwnProperty.call(n,s)&&(i[s]=yh(n[s],t));return i}return n}function Um(n,t){return n.data=Lf(n.data,t),delete n.attachments,n}function Lf(n,t){if(!n)return n;if(n&&n._placeholder===!0){if(typeof n.num=="number"&&n.num>=0&&n.num<t.length)return t[n.num];throw new Error("illegal attachments")}else if(Array.isArray(n))for(let e=0;e<n.length;e++)n[e]=Lf(n[e],t);else if(typeof n=="object")for(let e in n)Object.prototype.hasOwnProperty.call(n,e)&&(n[e]=Lf(n[e],t));return n}var Om=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"],Fm=5,ie;(function(n){n[n.CONNECT=0]="CONNECT",n[n.DISCONNECT=1]="DISCONNECT",n[n.EVENT=2]="EVENT",n[n.ACK=3]="ACK",n[n.CONNECT_ERROR=4]="CONNECT_ERROR",n[n.BINARY_EVENT=5]="BINARY_EVENT",n[n.BINARY_ACK=6]="BINARY_ACK"})(ie||(ie={}));var Df=class{constructor(t){this.replacer=t}encode(t){return(t.type===ie.EVENT||t.type===ie.ACK)&&ka(t)?this.encodeAsBinary({type:t.type===ie.EVENT?ie.BINARY_EVENT:ie.BINARY_ACK,nsp:t.nsp,data:t.data,id:t.id}):[this.encodeAsString(t)]}encodeAsString(t){let e=""+t.type;return(t.type===ie.BINARY_EVENT||t.type===ie.BINARY_ACK)&&(e+=t.attachments+"-"),t.nsp&&t.nsp!=="/"&&(e+=t.nsp+","),t.id!=null&&(e+=t.id),t.data!=null&&(e+=JSON.stringify(t.data,this.replacer)),e}encodeAsBinary(t){let e=Nm(t),i=this.encodeAsString(e.packet),s=e.buffers;return s.unshift(i),s}},Nf=class n extends Ue{constructor(t){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof t=="function"?{reviver:t}:t)}add(t){let e;if(typeof t=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");e=this.decodeString(t);let i=e.type===ie.BINARY_EVENT;i||e.type===ie.BINARY_ACK?(e.type=i?ie.EVENT:ie.ACK,this.reconstructor=new Uf(e)):super.emitReserved("decoded",e)}else if(za(t)||t.base64)if(this.reconstructor)e=this.reconstructor.takeBinaryData(t),e&&(this.reconstructor=null,super.emitReserved("decoded",e));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+t)}decodeString(t){let e=0,i={type:Number(t.charAt(0))};if(ie[i.type]===void 0)throw new Error("unknown packet type "+i.type);if(i.type===ie.BINARY_EVENT||i.type===ie.BINARY_ACK){let r=e+1;for(;t.charAt(++e)!=="-"&&e!=t.length;);let o=t.substring(r,e);if(o!=Number(o)||t.charAt(e)!=="-")throw new Error("Illegal attachments");let l=Number(o);if(!Bm(l)||l<1)throw new Error("Illegal attachments");if(l>this.opts.maxAttachments)throw new Error("too many attachments");i.attachments=l}if(t.charAt(e+1)==="/"){let r=e+1;for(;++e&&!(t.charAt(e)===","||e===t.length););i.nsp=t.substring(r,e)}else i.nsp="/";let s=t.charAt(e+1);if(s!==""&&Number(s)==s){let r=e+1;for(;++e;){let o=t.charAt(e);if(o==null||Number(o)!=o){--e;break}if(e===t.length)break}i.id=Number(t.substring(r,e+1))}if(t.charAt(++e)){let r=this.tryParse(t.substr(e));if(n.isPayloadValid(i.type,r))i.data=r;else throw new Error("invalid payload")}return i}tryParse(t){try{return JSON.parse(t,this.opts.reviver)}catch{return!1}}static isPayloadValid(t,e){switch(t){case ie.CONNECT:return vh(e);case ie.DISCONNECT:return e===void 0;case ie.CONNECT_ERROR:return typeof e=="string"||vh(e);case ie.EVENT:case ie.BINARY_EVENT:return Array.isArray(e)&&(typeof e[0]=="number"||typeof e[0]=="string"&&Om.indexOf(e[0])===-1);case ie.ACK:case ie.BINARY_ACK:return Array.isArray(e)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}},Uf=class{constructor(t){this.packet=t,this.buffers=[],this.reconPack=t}takeBinaryData(t){if(this.buffers.push(t),this.buffers.length===this.reconPack.attachments){let e=Um(this.reconPack,this.buffers);return this.finishedReconstruction(),e}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}};function FM(n){return typeof n=="string"}var Bm=Number.isInteger||function(n){return typeof n=="number"&&isFinite(n)&&Math.floor(n)===n};function BM(n){return n===void 0||Bm(n)}function vh(n){return Object.prototype.toString.call(n)==="[object Object]"}function kM(n,t){switch(n){case ie.CONNECT:return t===void 0||vh(t);case ie.DISCONNECT:return t===void 0;case ie.EVENT:return Array.isArray(t)&&(typeof t[0]=="number"||typeof t[0]=="string"&&Om.indexOf(t[0])===-1);case ie.ACK:return Array.isArray(t);case ie.CONNECT_ERROR:return typeof t=="string"||vh(t);default:return!1}}function zM(n){return FM(n.nsp)&&BM(n.id)&&kM(n.type,n.data)}function Jn(n,t,e){return n.on(t,e),function(){n.off(t,e)}}var HM=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1}),ao=class extends Ue{constructor(t,e,i){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=t,this.nsp=e,i&&i.auth&&(this.auth=i.auth),this._opts=Object.assign({},i),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;let t=this.io;this.subs=[Jn(t,"open",this.onopen.bind(this)),Jn(t,"packet",this.onpacket.bind(this)),Jn(t,"error",this.onerror.bind(this)),Jn(t,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...t){return t.unshift("message"),this.emit.apply(this,t),this}emit(t,...e){var i,s,r;if(HM.hasOwnProperty(t))throw new Error('"'+t.toString()+'" is a reserved event name');if(e.unshift(t),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(e),this;let o={type:ie.EVENT,data:e};if(o.options={},o.options.compress=this.flags.compress!==!1,typeof e[e.length-1]=="function"){let u=this.ids++,h=e.pop();this._registerAckCallback(u,h),o.id=u}let l=(s=(i=this.io.engine)===null||i===void 0?void 0:i.transport)===null||s===void 0?void 0:s.writable,c=this.connected&&!(!((r=this.io.engine)===null||r===void 0)&&r._hasPingExpired());return this.flags.volatile&&!l||(c?(this.notifyOutgoingListeners(o),this.packet(o)):this.sendBuffer.push(o)),this.flags={},this}_registerAckCallback(t,e){var i;let s=(i=this.flags.timeout)!==null&&i!==void 0?i:this._opts.ackTimeout;if(s===void 0){this.acks[t]=e;return}let r=this.io.setTimeoutFn(()=>{delete this.acks[t];for(let l=0;l<this.sendBuffer.length;l++)this.sendBuffer[l].id===t&&this.sendBuffer.splice(l,1);e.call(this,new Error("operation has timed out"))},s),o=(...l)=>{this.io.clearTimeoutFn(r),e.apply(this,l)};o.withError=!0,this.acks[t]=o}emitWithAck(t,...e){return new Promise((i,s)=>{let r=(o,l)=>o?s(o):i(l);r.withError=!0,e.push(r),this.emit(t,...e)})}_addToQueue(t){let e;typeof t[t.length-1]=="function"&&(e=t.pop());let i={id:this._queueSeq++,tryCount:0,pending:!1,args:t,flags:Object.assign({fromQueue:!0},this.flags)};t.push((s,...r)=>(this._queue[0],s!==null?i.tryCount>this._opts.retries&&(this._queue.shift(),e&&e(s)):(this._queue.shift(),e&&e(null,...r)),i.pending=!1,this._drainQueue())),this._queue.push(i),this._drainQueue()}_drainQueue(t=!1){if(!this.connected||this._queue.length===0)return;let e=this._queue[0];e.pending&&!t||(e.pending=!0,e.tryCount++,this.flags=e.flags,this.emit.apply(this,e.args))}packet(t){t.nsp=this.nsp,this.io._packet(t)}onopen(){typeof this.auth=="function"?this.auth(t=>{this._sendConnectPacket(t)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(t){this.packet({type:ie.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},t):t})}onerror(t){this.connected||this.emitReserved("connect_error",t)}onclose(t,e){this.connected=!1,delete this.id,this.emitReserved("disconnect",t,e),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(t=>{if(!this.sendBuffer.some(i=>String(i.id)===t)){let i=this.acks[t];delete this.acks[t],i.withError&&i.call(this,new Error("socket has been disconnected"))}})}onpacket(t){if(t.nsp===this.nsp)switch(t.type){case ie.CONNECT:t.data&&t.data.sid?this.onconnect(t.data.sid,t.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case ie.EVENT:case ie.BINARY_EVENT:this.onevent(t);break;case ie.ACK:case ie.BINARY_ACK:this.onack(t);break;case ie.DISCONNECT:this.ondisconnect();break;case ie.CONNECT_ERROR:this.destroy();let i=new Error(t.data.message);i.data=t.data.data,this.emitReserved("connect_error",i);break}}onevent(t){let e=t.data||[];t.id!=null&&e.push(this.ack(t.id)),this.connected?this.emitEvent(e):this.receiveBuffer.push(Object.freeze(e))}emitEvent(t){if(this._anyListeners&&this._anyListeners.length){let e=this._anyListeners.slice();for(let i of e)i.apply(this,t)}super.emit.apply(this,t),this._pid&&t.length&&typeof t[t.length-1]=="string"&&(this._lastOffset=t[t.length-1])}ack(t){let e=this,i=!1;return function(...s){i||(i=!0,e.packet({type:ie.ACK,id:t,data:s}))}}onack(t){let e=this.acks[t.id];typeof e=="function"&&(delete this.acks[t.id],e.withError&&t.data.unshift(null),e.apply(this,t.data))}onconnect(t,e){this.id=t,this.recovered=e&&this._pid===e,this._pid=e,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(t=>this.emitEvent(t)),this.receiveBuffer=[],this.sendBuffer.forEach(t=>{this.notifyOutgoingListeners(t),this.packet(t)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(t=>t()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:ie.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(t){return this.flags.compress=t,this}get volatile(){return this.flags.volatile=!0,this}timeout(t){return this.flags.timeout=t,this}onAny(t){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(t),this}prependAny(t){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(t),this}offAny(t){if(!this._anyListeners)return this;if(t){let e=this._anyListeners;for(let i=0;i<e.length;i++)if(t===e[i])return e.splice(i,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(t){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(t),this}prependAnyOutgoing(t){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(t),this}offAnyOutgoing(t){if(!this._anyOutgoingListeners)return this;if(t){let e=this._anyOutgoingListeners;for(let i=0;i<e.length;i++)if(t===e[i])return e.splice(i,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(t){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){let e=this._anyOutgoingListeners.slice();for(let i of e)i.apply(this,t.data)}}};function pr(n){n=n||{},this.ms=n.min||100,this.max=n.max||1e4,this.factor=n.factor||2,this.jitter=n.jitter>0&&n.jitter<=1?n.jitter:0,this.attempts=0}pr.prototype.duration=function(){var n=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var t=Math.random(),e=Math.floor(t*this.jitter*n);n=(Math.floor(t*10)&1)==0?n-e:n+e}return Math.min(n,this.max)|0};pr.prototype.reset=function(){this.attempts=0};pr.prototype.setMin=function(n){this.ms=n};pr.prototype.setMax=function(n){this.max=n};pr.prototype.setJitter=function(n){this.jitter=n};var lo=class extends Ue{constructor(t,e){var i;super(),this.nsps={},this.subs=[],t&&typeof t=="object"&&(e=t,t=void 0),e=e||{},e.path=e.path||"/socket.io",this.opts=e,es(this,e),this.reconnection(e.reconnection!==!1),this.reconnectionAttempts(e.reconnectionAttempts||1/0),this.reconnectionDelay(e.reconnectionDelay||1e3),this.reconnectionDelayMax(e.reconnectionDelayMax||5e3),this.randomizationFactor((i=e.randomizationFactor)!==null&&i!==void 0?i:.5),this.backoff=new pr({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(e.timeout==null?2e4:e.timeout),this._readyState="closed",this.uri=t;let s=e.parser||Of;this.encoder=new s.Encoder,this.decoder=new s.Decoder,this._autoConnect=e.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(t){return arguments.length?(this._reconnection=!!t,t||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(t){return t===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=t,this)}reconnectionDelay(t){var e;return t===void 0?this._reconnectionDelay:(this._reconnectionDelay=t,(e=this.backoff)===null||e===void 0||e.setMin(t),this)}randomizationFactor(t){var e;return t===void 0?this._randomizationFactor:(this._randomizationFactor=t,(e=this.backoff)===null||e===void 0||e.setJitter(t),this)}reconnectionDelayMax(t){var e;return t===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=t,(e=this.backoff)===null||e===void 0||e.setMax(t),this)}timeout(t){return arguments.length?(this._timeout=t,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(t){if(~this._readyState.indexOf("open"))return this;this.engine=new dr(this.uri,this.opts);let e=this.engine,i=this;this._readyState="opening",this.skipReconnect=!1;let s=Jn(e,"open",function(){i.onopen(),t&&t()}),r=l=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",l),t?t(l):this.maybeReconnectOnOpen()},o=Jn(e,"error",r);if(this._timeout!==!1){let l=this._timeout,c=this.setTimeoutFn(()=>{s(),r(new Error("timeout")),e.close()},l);this.opts.autoUnref&&c.unref(),this.subs.push(()=>{this.clearTimeoutFn(c)})}return this.subs.push(s),this.subs.push(o),this}connect(t){return this.open(t)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");let t=this.engine;this.subs.push(Jn(t,"ping",this.onping.bind(this)),Jn(t,"data",this.ondata.bind(this)),Jn(t,"error",this.onerror.bind(this)),Jn(t,"close",this.onclose.bind(this)),Jn(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(t){try{this.decoder.add(t)}catch(e){this.onclose("parse error",e)}}ondecoded(t){ts(()=>{this.emitReserved("packet",t)},this.setTimeoutFn)}onerror(t){this.emitReserved("error",t)}socket(t,e){let i=this.nsps[t];return i?this._autoConnect&&!i.active&&i.connect():(i=new ao(this,t,e),this.nsps[t]=i),i}_destroy(t){let e=Object.keys(this.nsps);for(let i of e)if(this.nsps[i].active)return;this._close()}_packet(t){let e=this.encoder.encode(t);for(let i=0;i<e.length;i++)this.engine.write(e[i],t.options)}cleanup(){this.subs.forEach(t=>t()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(t,e){var i;this.cleanup(),(i=this.engine)===null||i===void 0||i.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",t,e),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;let t=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{let e=this.backoff.duration();this._reconnecting=!0;let i=this.setTimeoutFn(()=>{t.skipReconnect||(this.emitReserved("reconnect_attempt",t.backoff.attempts),!t.skipReconnect&&t.open(s=>{s?(t._reconnecting=!1,t.reconnect(),this.emitReserved("reconnect_error",s)):t.onreconnect()}))},e);this.opts.autoUnref&&i.unref(),this.subs.push(()=>{this.clearTimeoutFn(i)})}}onreconnect(){let t=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",t)}};var Ha={};function Ga(n,t){typeof n=="object"&&(t=n,n=void 0),t=t||{};let e=Lm(n,t.path||"/socket.io"),i=e.source,s=e.id,r=e.path,o=Ha[s]&&r in Ha[s].nsps,l=t.forceNew||t["force new connection"]||t.multiplex===!1||o,c;return l?c=new lo(i,t):(Ha[s]||(Ha[s]=new lo(i,t)),c=Ha[s]),e.query&&!t.query&&(t.query=e.queryKey),c.socket(e.path,t)}Object.assign(Ga,{Manager:lo,Socket:ao,io:Ga,connect:Ga});var GM="44\uAD50\uC2DC \uC0DD\uC874\uC218\uC5C5",eg=new URLSearchParams(location.search).get("srv")||(location.hostname.endsWith("onrender.com")?"":"https://random-football-cflg.onrender.com"),So={bell:{text:"\uC218\uC5C5 \uC885\uC774 \uC6B8\uB9AC\uBA74 \uBC18\uB4DC\uC2DC \uAD50\uC2E4 \uC548\uC5D0 \uC788\uC744 \uAC83. \uAD6D\uC5B4\uCC45 \uAD34\uBB3C\uC740 \uC218\uC5C5 \uC2DC\uAC04\uC5D0 \uB3CC\uC544\uB2E4\uB2C8\uB294 \uC0AC\uB78C\uB9CC \uC8FD\uC778\uB2E4.",why:'\uC218\uC5C5 \uC2DC\uAC04\uC5D0 \uBCF5\uB3C4\uC5D0 \uC788\uC5C8\uB2E4. "\uC218\uC5C5 \uC2DC\uAC04\uC5D0 \uB3CC\uC544\uB2E4\uB154\uC5B4!!"'},run:{text:"\uBCF5\uB3C4\uC5D0\uC11C\uB294 \uB5A0\uB4E4\uC9C0 \uB9D0 \uAC83. \uB370\uCE7C\uCF54\uB9C8\uB2C8\uB294 \uB208\uC774 \uC5C6\uB294 \uB300\uC2E0 \uC18C\uB9AC\uB97C \uB4E3\uACE0, \uBCBD\uACFC \uBC14\uB2E5\uC744 \uC811\uC5B4 \uC0AC\uB78C\uC744 \uADF8\uB9BC\uC73C\uB85C \uB9CC\uB4E0\uB2E4.",why:'"\uB370\uCE7C\uCF54\uB9C8\uB2C8?" \uBCBD\uC774 \uC811\uD614\uB2E4. \uB098\uB294 \uBCBD\uC5D0 \uADF8\uB824\uC9C4 \uADF8\uB9BC\uC774 \uB418\uC5C8\uB2E4.'},mirror:{text:"\uD654\uC7A5\uC2E4 \uAC70\uC6B8 \uC18D\uC758 \uB098\uC640 \uC624\uB798 \uB208\uC744 \uB9C8\uC8FC\uCE58\uC9C0 \uB9D0 \uAC83. \uB3C4\uD50C\uAC31\uC5B4\uB294 \uD654\uC7A5\uC2E4 \uBC16\uC73C\uB85C\uB294 \uBABB \uB098\uC628\uB2E4.",why:"\uAC70\uC6B8 \uC18D\uC758 \uB0B4\uAC00 \uC6C3\uC5C8\uB2E4. \uADF8\uB9AC\uACE0 \uB098\uB97C \uAC70\uC6B8 \uC18D\uC73C\uB85C \uB04C\uACE0 \uB4E4\uC5B4\uAC00 \uB0B4 \uBAB8\uC744 \uCC28\uC9C0\uD588\uB2E4."},sci:{text:"\uACFC\uD559 \uC2E4\uD5D8\uC2E4 \uC548\uC804 \uC218\uCE59: \uC2E4\uD5D8 \uC911 \uC7A5\uB09C\uC744 \uCE58\uAC70\uB098 \uC790\uB9AC\uB97C \uBE44\uC6B0\uC9C0 \uC54A\uB294\uB2E4. \uACFC\uD559\uC2E4 \uAD34\uBB3C \uC55E\uC5D0\uC11C \uB4F1\uC744 \uB3CC\uB824 \uB3C4\uB9DD\uCE58\uC9C0 \uB9D0 \uAC83. \uC0AC\uACE0\uAC00 \uB098\uBA74 \uD070 \uC18C\uB9AC\uB85C \uC54C\uB9B0\uB2E4 \u2014 \u300C\uC120\uC0DD\uB2D8!\u300D",why:"\uB4F1\uC744 \uB3CC\uB824 \uB3C4\uB9DD\uCCE4\uB2E4. \uC2DC\uD5D8\uAD00\uC774 \uB098\uB97C \uAC00\uB9AC\uD0A4\uC790 \uBAB8\uC774 \uAD73\uC5C8\uACE0, \uD50C\uB77C\uC2A4\uD06C \uC18D\uC73C\uB85C \uBE68\uB824 \uB4E4\uC5B4\uAC00 \uC54C\uCF54\uC62C\uB7A8\uD504 \uBD88\uAF43\uC5D0 \uB179\uC544\uB0B4\uB838\uB2E4."},bc:{text:"\uBC29\uC1A1 \uAD34\uB2F4: \uBC29\uC1A1\uC774 \uB098\uC624\uBA74 \uADC0\uB97C \uB9C9\uC744 \uAC83. \uBC29\uC1A1\uC744 \uB530\uB77C\uAC00\uBA74 \uB3CC\uC544\uC624\uC9C0 \uBABB\uD55C\uB2E4.",why:"\uBC29\uC1A1\uC744 \uB05D\uAE4C\uC9C0 \uB4E4\uC5B4 \uBC84\uB838\uB2E4. \uC815\uC2E0\uC744 \uCC28\uB838\uC744 \uB550 \uC774\uBBF8 \uBC29\uC1A1\uC2E4 \uBB38 \uC55E\uC774\uC5C8\uB2E4. \uADF8\uB9AC\uACE0 \uB2E4\uC2DC\uB294 \uB3CC\uC544\uC624\uC9C0 \uBABB\uD588\uB2E4."},hall:{text:"\uBCF5\uB3C4\uC5D0\uC11C \uB6F0\uC9C0 \uC54A\uB294\uB2E4. \uB6F0\uBA74 \uD559\uC0DD\uC8FC\uC784\uC774 \uC628\uB2E4. \uAD50\uC2E4\uC774\uB098 \uC0AC\uBB3C\uD568\uC73C\uB85C \uD53C\uD560 \uAC83.",why:'\uBCF5\uB3C4\uC5D0\uC11C \uB6F0\uC5C8\uB2E4. "\uBC8C\uC810." \uCEE4\uB2E4\uB780 \uB3C4\uC7A5\uC774 \uB0B4 \uC704\uB85C \uCF85 \uD558\uACE0 \uCC0D\uD614\uB2E4.'},phone:{text:"\uAD50\uB0B4\uC5D0\uC11C \uD734\uB300\uD3F0 \uC0AC\uC6A9 \uAE08\uC9C0. \uD734\uB300\uD3F0\uC744 \uAEBC\uB0B4\uBA74 \uD559\uC0DD\uC8FC\uC784\uC774 \uC628\uB2E4.",why:"\uD734\uB300\uD3F0\uC744 \uAEBC\uB0C8\uB2E4. \uD559\uC0DD\uC8FC\uC784\uC774 \uD734\uB300\uD3F0\uACFC \uD568\uAED8 \uB098\uB97C \uC555\uC218\uD588\uB2E4."},gym:{text:"\uCCB4\uC721\uAD00 \uC548\uC5D0\uC11C\uB294 \uBC18\uB4DC\uC2DC \uCCB4\uC721\uBCF5\uC744 \uC785\uC744 \uAC83. \uD638\uB8E8\uB77C\uAE30\uAC00 \uC6B8\uB9AC\uBA74 \uACF5\uC774 \uB2EC\uB824\uB4E0\uB2E4.",why:"\uAD50\uBCF5\uC744 \uC785\uC740 \uCC44 \uCCB4\uC721\uAD00\uC5D0 \uB4E4\uC5B4\uAC14\uB2E4. \uC091\u2014 \uD638\uB8E8\uB77C\uAE30 \uC18C\uB9AC\uC640 \uD568\uAED8 \uB098\uB3C4 \uACF5\uC774 \uB418\uC5C8\uB2E4."}},fo={n1:{t:"\uCE60\uD310",b:'"\uC885\uC774 \uC6B8\uB9AC\uBA74 \uBC18\uB4DC\uC2DC \uC790\uB9AC\uC5D0 \uC549\uC744 \uAC83."'},n2:{t:"\uD654\uC7A5\uC2E4 \uBCBD \uB099\uC11C",b:`\uAC70\uC6B8 \uC18D \uC560\uB4E4\uC740 \uB2E8\uCD94\uAC00 \uBC18\uB300\uCABD\uC5D0 \uB2EC\uB824 \uC788\uC5B4.
\uACC4\uC18D \uBCF4\uACE0 \uC788\uC73C\uBA74 \uBA48\uCDC4\uB2E4\uAC00\u2026 \uC6C3\uC5B4.
\uC6C3\uC73C\uBA74 \uD654\uC7A5\uC2E4 \uBC16\uC73C\uB85C \uB3C4\uB9DD\uCCD0. \uAC54\uB294 \uD654\uC7A5\uC2E4 \uBC16\uC73C\uB85C\uB294 \uBABB \uB098\uC640.`},n3:{t:"1\uD559\uB144 3\uBC18 \uCABD\uC9C0",b:`3\uBC18\uC740 \uB2E4 \uB05D\uB0AC\uC5B4.
"\uB370\uCE7C\uCF54\uB9C8\uB2C8?" \uD558\uB294 \uC18C\uB9AC\uAC00 \uB4E4\uB9AC\uBA74 \uC228\uB3C4 \uC26C\uC9C0 \uB9C8.
\uAC54\uB294 \uB208\uC774 \uC5C6\uC5B4. \uC18C\uB9AC \uB098\uB294 \uACF3\uC744 \uBCBD\uC9F8\uB85C \uC811\uC5B4 \uBC84\uB824.
\uBB3C\uAC74\uC744 \uB358\uC9C0\uBA74 \uADF8\uCABD\uC73C\uB85C \uAC00. \uBE57\uC790\uB8E8\uB4E0 \uD578\uB4DC\uD3F0\uC774\uB4E0.`},n4:{t:"\uAD50\uBB34\uC2E4 \uBA54\uBAA8",b:`[\uCCB4\uC721\uAD00 \uAD50\uCE59] \uCCB4\uC721\uAD00 \uC548\uC5D0\uC11C\uB294 \uBC18\uB4DC\uC2DC \uCCB4\uC721\uBCF5 \uCC29\uC6A9.
\uBD84\uC2E4\uBB3C \uC0C1\uC790\uC5D0 \uCCB4\uC721\uBCF5 \uD55C \uBC8C \uC788\uC74C.
\uC9C0\uD558 \uACC4\uB2E8 \uCCA0\uBB38 \uC5F4\uC1E0 \u2014 \uCCB4\uC721\uAD00 \uB18D\uAD6C \uACE8\uB300 \uC544\uB798 \uBCF4\uAD00.`},n5:{t:"\uACFC\uD559 \uC2E4\uD5D8\uC2E4 \uC548\uC804 \uC218\uCE59 (\uBCBD\uC5D0 \uBD99\uC740 \uC885\uC774)",b:`1. \uC0AC\uACE0\uAC00 \uBC1C\uC0DD\uD558\uBA74 \uD070 \uC18C\uB9AC\uB85C \uC54C\uB9B0\uB2E4.
2. \uC2E4\uD5D8 \uC911 \uC7A5\uB09C\uC744 \uCE58\uAC70\uB098 \uC790\uB9AC\uB97C \uBE44\uC6B0\uC9C0 \uC54A\uB294\uB2E4.
3. \uC2E4\uD5D8 \uAE30\uAD6C\uC640 \uC57D\uD488\uC744 \uBC16\uC73C\uB85C \uAC00\uC838\uAC00\uC9C0 \uC54A\uB294\uB2E4.
4. \uC2E4\uD5D8 \uC804\xB7\uD6C4\uC5D0 \uC2E4\uD5D8\uB300 \uC8FC\uBCC0\uC744 \uC815\uB9AC\uC815\uB3C8\uD55C\uB2E4.
5. \uC548\uC804\uC7A5\uAD6C\uB97C \uCC29\uC6A9\uD558\uACE0 \uAE34 \uBA38\uB9AC\uB294 \uBB36\uB294\uB2E4.

\uC544\uB798\uC5D0 \uBCFC\uD39C\uC73C\uB85C: \uB4F1 \uB3CC\uB9AC\uC9C0 \uB9C8. \uB6F0\uC9C0 \uB9C8. \uC7A1\uD788\uBA74 \uC120\uC0DD\uB2D8 \uBD88\uB7EC.`},n7:{t:"\uACFC\uD559\uC2E4 \uCABD\uC9C0",b:`\uC0AC\uBB3C\uD568\uC5D0 \uC228\uC73C\uBA74 \uB370\uCE7C\uCF54\uB9C8\uB2C8\uD55C\uD14C \uC548 \uB4E4\uCF1C.
\uADFC\uB370 \uC548\uC740 \uC881\uC544\uC11C 8\uCD08 \uC774\uC0C1\uC740 \uBABB \uBC84\uD168.
\uAD6D\uC5B4\uCC45 \uAD34\uBB3C\uC740 \uC218\uC5C5 \uC2DC\uAC04\uC5D0\uB9CC \uB098\uC640. \uAD50\uC2E4 \uC548\uC5D0\uB9CC \uC788\uC73C\uBA74 \uC6C3\uC73C\uBA74\uC11C \uBCF4\uAE30\uB9CC \uD574.`},n6:{t:"1\uD559\uB144 1\uBC18 \uCC45\uC0C1 \uC704 \uC2E0\uBB38 \uC2A4\uD06C\uB7A9",b:`\u300C\uC138\uACC4 \uACF3\uACF3\uC5D0 \uC815\uCCB4\uBD88\uBA85\uC758 '\uAC80\uC740 \uC6D0' \uBC1C\uC0DD\u2026 \uC2E4\uC885\uC790 \uCC9C \uBA85 \uB118\uC5B4\u300D

\uC5EC\uBC31\uC5D0 \uC801\uD78C \uAE00\uC528:
\uC548\uC5D0\uC11C\uC758 1\uB144\uC740 \uBC16\uC5D0\uC11C\uC758 \uD558\uB8E8.
\uCD9C\uAD6C\uB294 \uB9E8 \uC544\uB798\uC5D0 \uC788\uB2E4.`}},VM=[{name:"\uCD5C\uC6D0\uADE0 (A\uC870)",x:3,y:7,o:{},big:!0,lines:["\uB098, \uB098\uB294 \uC5EC\uAE30\uC11C \uC548 \uB098\uAC08 \uAC70\uC57C\u2026","\uCCAB \uD0D0\uC0C9 \uB54C \uD63C\uC790 \uB3C4\uB9DD\uCCD0\uC11C\u2026 \uBBF8\uC548\uD588\uC5B4, \uB3C4\uC724\uC544."]},{name:"\uC784\uC120\uC544 (A\uC870)",x:5,y:7,o:{girl:!0,hairColor:2759186},lines:["\uBCF5\uB3C4\uC5D0\uC120 \uC808\uB300 \uC18C\uB9AC \uB0B4\uC9C0 \uB9C8. 3\uBC18\uC774\u2026 \uC804\uBD80 \uBCBD\uC5D0 \uADF8\uB824\uC838 \uC788\uC5C8\uC5B4.","\uB370\uCE7C\uCF54\uB9C8\uB2C8\uD55C\uD14C \uCAD3\uAE30\uBA74 \uBB50\uB4E0 \uB358\uC838. \uC18C\uB9AC \uB098\uB294 \uCABD\uC73C\uB85C \uAC00\uB2C8\uAE4C."]},{name:"\uCD5C\uC11C\uC815 (A\uC870)",x:11,y:7,o:{girl:!0,hairColor:5913122},big:!0,lines:["\uD654\uC7A5\uC2E4\uC5D0\uC11C \uB098\uC628 \uC608\uB9BC\uC774 \uC190\uC774\u2026 \uC774\uC0C1\uD588\uC5B4. \uC9C4\uC9DC \uC608\uB9BC\uC774\uB294 \uAC70\uC6B8 \uC18D\uC5D0\uC11C \uC0B4\uB824 \uB2EC\uB77C\uACE0 \uD588\uACE0."]},{name:"\uAE40\uD0DC\uD604 (B\uC870)",x:3,y:3,o:{hairColor:13148232,cast:!0},lines:["\uD314\uC740 \uC2E0\uACBD \uC4F0\uC9C0 \uB9C8. \uCCB4\uC721\uAD00 \uAC08 \uB550 \uCCB4\uC721\uBCF5 \uAF2D \uCC59\uACA8. \uC0C1\uC758\uB4E0 \uD558\uC758\uB4E0 \uD558\uB098\uB9CC \uC785\uC5B4\uB3C4 \uB41C\uB300."]},{name:"\uB0A8\uC815\uC6B0 (B\uC870)",x:5,y:5,o:{glasses:!0},lines:["\uB3C4\uC724\uC544, \uC885 \uCE58\uAE30 \uC804\uC5D0 \uBB34\uC870\uAC74 \uAD50\uC2E4\uB85C \uB3CC\uC544\uC640. \uC120\uC0DD\uB2D8\uCC98\uB7FC \uB418\uAE30 \uC2EB\uC73C\uBA74.","\uC870\uBCC4\uB85C \uAD6C\uC5ED \uB098\uB220\uC11C \uC9C0\uB3C4 \uB9CC\uB4E4\uACE0 \uC788\uC5B4. \uB10C A\uC870\uC57C. \uAC00\uBC29\uC5D0 \uC9C0\uB3C4 \uB123\uC5B4 \uB1A8\uC5B4.","\uAD50\uBB34\uC2E4 \uBD84\uC2E4\uBB3C \uC0C1\uC790\uC5D0 \uCCB4\uC721\uBCF5 \uC0C1\uC758\uAC00 \uC788\uC5C8\uACE0, \uAD50\uC2E4 \uB4A4 \uC0AC\uBB3C\uD568 \uCABD\uC5D0 \uD558\uC758\uAC00 \uC788\uC744 \uAC70\uC57C."]},{name:"\uD55C\uC218\uC9C4 (B\uC870)",x:9,y:5,o:{girl:!0,hairColor:3810328},lines:["\uAD34\uBB3C\uB4E4\uC740 \uB2E4 \uAD50\uCE59\uC774\uB791 \uAD00\uB828 \uC788\uB294 \uAC83 \uAC19\uC544. \uAD50\uCE59\uB9CC \uC9C0\uD0A4\uBA74 \uC0B4 \uC218 \uC788\uC5B4.","\uAD6D\uC5B4\uCC45 \uAD34\uBB3C\uC740 \uAD50\uC2E4 \uC548\uAE4C\uC9C0\uB294 \uC548 \uB4E4\uC5B4\uC640. \uC218\uC5C5 \uC2DC\uAC04\uC5D4 \uBB34\uC870\uAC74 \uC5EC\uAE30 \uC788\uC5B4."]},{name:"\uCD5C\uB098\uB9AC (B\uC870)",x:11,y:5,o:{girl:!0,hairColor:2233616},lines:["3\uBC18\uC5D0 \uCE5C\uAD6C \uC788\uC5C8\uB294\uB370\u2026 \uC5F0\uB77D\uC774 \uC548 \uB3FC. \uD578\uB4DC\uD3F0\uC740 \uCF1C\uC9C0\uB294\uB370 \uC2E0\uD638\uAC00 \uD558\uB098\uB3C4 \uC548 \uC7A1\uD600."]},{name:"\uC774\uC18C\uD55C (C\uC870)",x:9,y:3,o:{hairColor:2763312},lines:["\uC6B0\uB9AC \uC0BC\uCD0C\uC740 \uAC80\uC740 \uC6D0\uC5D0\uC11C \uB098\uC628 \uC801 \uC788\uC5B4. \uCD9C\uAD6C\uB294 \uB9E8 \uC544\uB798\uB798.","\uC548\uC5D0\uC11C\uC758 1\uB144\uC774 \uBC16\uC5D0\uC11C\uB294 \uD558\uB8E8\uB798. \uADF8\uB7EC\uB2C8\uAE4C \uAD76\uC5B4 \uC8FD\uC744 \uAC71\uC815\uC740 \uC5C6\uC5B4.","\uACFC\uD559\uC2E4 \uAD34\uBB3C \uC55E\uC5D0\uC11C\uB294 \uC808\uB300 \uB4F1 \uB3CC\uB9AC\uC9C0 \uB9C8."]},{name:"\uAE40\uC9C0\uC740 (C\uC870)",x:11,y:3,o:{girl:!0,glasses:!0,hairColor:6965802},lines:["\uACFC\uD559\uC2E4 \uAD34\uBB3C\uD55C\uD14C \uC7A1\uD788\uBA74 \uD06C\uAC8C \uC18C\uB9AC\uCCD0. \u300C\uC120\uC0DD\uB2D8!\u300D \uD558\uACE0. \uC0AC\uACE0\uAC00 \uB098\uBA74 \uD070 \uC18C\uB9AC\uB85C \uC54C\uB9AC\uB77C\uB294 \uC218\uCE59\uC774 \uC788\uAC70\uB4E0.","\uADFC\uB370 \uC18C\uB9AC\uCE58\uBA74\u2026 \uB370\uCE7C\uCF54\uB9C8\uB2C8\uAC00 \uB4E4\uC744 \uAC70\uC57C."]},{name:"\uCD5C\uD604\uC900 (D\uC870)",x:3,y:5,o:{hairColor:8022672},lines:["\uD654\uC7A5\uC2E4\uC5D0\uC11C \uB098\uC628 \uC560 \uC190\uC744 \uBD24\uC5B4. \uB2E8\uCD94\uAC00 \uBC18\uB300\uCABD\uC774\uC5C8\uC5B4. \uAC70\uC6B8 \uC18D \uC560\uB4E4\uC740 \uD654\uC7A5\uC2E4 \uBC16\uC73C\uB860 \uBABB \uB098\uC640."]},{name:"\uC591\uC18C\uC5F0 (D\uC870)",x:9,y:7,o:{girl:!0,hairColor:9079438},lines:["\uBC29\uC1A1 \uB098\uC624\uBA74 \uBB34\uC870\uAC74 \uADC0 \uB9C9\uC544. 2\uD559\uB144 \uC120\uBC30\uB4E4\uC774 \uBC29\uC1A1 \uB4E3\uACE0 \uC120\uC0DD\uB2D8 \uB530\uB77C \uB2E4 \uB098\uAC00 \uBC84\uB838\uB300."]},{name:"\uC804\uC11D\uC624 (D\uC870)",x:5,y:3,o:{},lines:["\uAD34\uBB3C\uC774\uB4E0 \uBB50\uB4E0 \uB2E4 \uAC19\uC774 \uB36E\uCE58\uBA74 \uC774\uAE38 \uC218 \uC788\uC744 \uC904 \uC54C\uC558\uB294\uB370\u2026","\uD654\uC7A5\uC2E4 \uAC70\uC6B8 \uC624\uB798 \uBCF4\uC9C0 \uB9C8. \uC9C4\uC9DC\uC57C."]}],Th={decal:"\uBCF5\uB3C4\uC5D0\uC11C \uB5A0\uB4E4\uC9C0 \uC54A\uB294\uB2E4",sci:"\uC2E4\uD5D8 \uC911 \uC7A5\uB09C\uC744 \uCE58\uAC70\uB098 \uC790\uB9AC\uB97C \uBE44\uC6B0\uC9C0 \uC54A\uB294\uB2E4",bc:"\uBC29\uC1A1\uC774 \uB098\uC624\uBA74 \uD558\uB358 \uC77C\uC744 \uBA48\uCD94\uACE0 \uADC0\uB97C \uB9C9\uB294\uB2E4",run:"\uBCF5\uB3C4\uC5D0\uC11C \uB6F0\uC9C0 \uC54A\uB294\uB2E4",phone:"\uAD50\uB0B4\uC5D0\uC11C \uD734\uB300\uD3F0\uC744 \uC0AC\uC6A9\uD558\uC9C0 \uC54A\uB294\uB2E4"},WM=[{name:"\uAE40\uB3C4\uD604 (2-1, \uB204\uB098)",o:{girl:!0,hairColor:2758672},lines:["\uB3C4\uC724\uC544\u2026! \uB108 \uC0B4\uC544 \uC788\uC5C8\uAD6C\uB098. \uB09C \uADF8\uB54C \uBCF4\uAC74\uC2E4\uC5D0 \uC788\uC5B4\uC11C \uC0B4\uC558\uC5B4.","\uC6B0\uB9AC \uBC18 \uC808\uBC18\uC740 \uBC29\uC1A1 \uB4E3\uACE0 \uB2F4\uC784 \uC120\uC0DD\uB2D8 \uB530\uB77C \uB098\uAC14\uC5B4. \uBC29\uC1A1 \uB098\uC624\uBA74 \uBB34\uC870\uAC74 \uADC0 \uB9C9\uC544.","\uAC19\uC774 \uB0B4\uB824\uAC00\uC790. \uCD9C\uAD6C\uB294 \uB9E8 \uC544\uB798\uC57C."]},{name:"2\uD559\uB144 1\uBC18 \uBC18\uC7A5",o:{glasses:!0},lines:["\uC5EC\uAE30 \uAD50\uC2E4\uB3C4 \uC774\uC81C \uC548\uC804\uD558\uC9C0 \uC54A\uC744 \uAC70\uC57C\u2026","\uCCB4\uC721\uAD00\uC5D0\uC11C \uC14B\uC774\uB098 \uB2F9\uD588\uC5B4. \uCCB4\uC721\uBCF5 \uC548 \uC785\uC740 \uCC44\uB85C."]},{name:"\uAE40\uC728 (2-1)",o:{},lines:["\uBC29\uC1A1\uC774 \uB05D\uB0A0 \uB54C\uAE4C\uC9C0 \uADC0\uB9CC \uB9C9\uACE0 \uC788\uC73C\uBA74 \uAD1C\uCC2E\uC544."]},{name:"2\uD559\uB144 \uD559\uC0DD",o:{girl:!0,hairColor:3811866},lines:["\u2026\uC9D1\uC5D0 \uAC00\uACE0 \uC2F6\uC5B4."]},{name:"2\uD559\uB144 \uD559\uC0DD",o:{},lines:["\uACC4\uB2E8 \uCC3E\uC73C\uBA74 \uC6B0\uB9AC\uB3C4 \uB370\uB824\uAC00 \uC918."]}],k=1.2,gn=3,de=58,Re=27,Us=0,Gn=1,Lh=3,Dh=4,bo=5,Nh=6,Ja=7,xo=8,Vn=new Uint8Array(de*Re).fill(Gn),xr=new Uint8Array(de*Re),kt=(n,t)=>t*de+n,Io=(n,t)=>n<0||t<0||n>=de||t>=Re?Gn:Vn[kt(n,t)],Je=(n,t)=>n<0||t<0||n>=de||t>=Re?0:xr[kt(n,t)];function fs(n,t,e,i,s){for(let r=t;r<=i;r++)for(let o=n;o<=e;o++)Vn[kt(o,r)]=Us,xr[kt(o,r)]=s}var ng=["\uBCF5\uB3C4","1-4","\uD654\uC7A5\uC2E4","1-3","\uAD50\uBB34\uC2E4","\uACC4\uB2E8","\uCCB4\uC721\uAD00","\uACFC\uD559\uC2E4","1-1"];fs(1,11,56,14,0);fs(1,1,13,9,1);fs(15,1,22,9,2);fs(24,1,35,9,3);fs(37,1,46,9,4);fs(48,1,56,9,5);fs(1,16,16,25,6);fs(18,16,34,25,7);fs(36,16,56,25,8);var ig=[[7,10,1],[18,10,2],[29,10,3],[41,10,4],[8,15,6],[26,15,7],[46,15,8]];for(let[n,t]of ig)Vn[kt(n,t)]=Lh;Vn[kt(52,10)]=Dh;for(let n=16;n<=21;n++)Vn[kt(n,0)]=Ja;for(let n=51;n<=53;n++)for(let t=2;t<=3;t++)Vn[kt(n,t)]=bo;var Uh=[[3,3],[5,3],[9,3],[11,3],[3,5],[5,5],[9,5],[11,5],[3,7],[5,7],[9,7],[11,7],[6,2],[7,2],[8,2],[26,3],[29,3],[32,3],[26,6],[32,6],[39,3],[40,3],[43,3],[44,3],[39,6],[40,6],[43,6],[44,6],[2,24],[20,18],[21,18],[22,18],[26,18],[27,18],[28,18],[31,18],[32,18],[20,22],[21,22],[22,22],[26,22],[27,22],[28,22],[31,22],[32,22]];for(let n of[18,21,24])for(let t of[38,40,43,49,51,54])Uh.push([t,n]);for(let n=5;n<=9;n++)for(let t of[21,22])Uh.push([t,n]);for(let[n,t]of Uh)Vn[kt(n,t)]=xo;var tl=[[4,11],[11,11],[21,11],[33,11],[45,11],[13,14],[20,14],[31,14],[39,14],[53,14]].map(([n,t])=>[n,t,0,t===11?1:-1]);for(let[n,t]of tl)Vn[kt(n,t)]=Nh;var gr=!1,Kn=(n,t)=>{let e=Io(n,t);return e===Gn||e===xo||e===Nh||e===Ja||e===Dh&&!gr},sg=(n,t)=>!Kn(n,t)&&Je(n,t)!==1,Eh={n2:[16.5,8.5],n3:[28.5,1.6],n4:[45.5,2.5],n5:[33.5,24.5],n6:[55.5,16.5],n7:[19.5,16.6]},XM=[8.5,25.3],wh=[12.5,9.3],To=[38.5,8.3],km=[8.5,21.5],qM=[[2.5,13.6],[23.5,13.6],[47.5,11.5]],Ce={notes:["n1"],rules:[],deaths:0,clears:0,best:0},Ti=localStorage.getItem("hor_tok")||"",Kf="";try{let n=JSON.parse(localStorage.getItem("hor_save")||"null");n&&(Ce=Object.assign(Ce,n))}catch{}var zm=n=>[...new Set(n)],YM=(n,t)=>({notes:zm([...n.notes||[],...t.notes||[]]),rules:zm([...n.rules||[],...t.rules||[]]),deaths:Math.max(n.deaths||0,t.deaths||0),clears:Math.max(n.clears||0,t.clears||0),best:[n.best,t.best].filter(e=>e>0).sort((e,i)=>e-i)[0]||0}),Hm=0;function el(){localStorage.setItem("hor_save",JSON.stringify(Ce)),Ti&&(clearTimeout(Hm),Hm=setTimeout(()=>Qf("/api/horror/save",{save:Ce}).catch(()=>{}),800))}async function Qf(n,t){let e=await fetch(eg+n,{method:t?"POST":"GET",headers:Object.assign({"Content-Type":"application/json"},Ti?{Authorization:"Bearer "+Ti}:{}),body:t?JSON.stringify(t):void 0}),i=await e.json().catch(()=>({}));if(!e.ok){let s=new Error(i.error||"http_"+e.status);throw s.status=e.status,s}return i}async function rg(){let n=await Qf("/api/horror/save");Kf=n.nick||"",n.save&&(Ce=YM(Ce,n.save)),el()}var rt=n=>document.getElementById(n),rs=rt("cv"),Oi=new jc({canvas:rs,antialias:!0,powerPreference:"high-performance"});Oi.setPixelRatio(Math.min(1.5,window.devicePixelRatio||1));Oi.shadowMap.enabled=!0;Oi.shadowMap.type=sr;Oi.toneMapping=pa;Oi.toneMappingExposure=1.15;var Rt=new Qo;Rt.background=new $t(0);Rt.fog=new Ko(658189,.022);var we=new yn(72,1,.04,70);Rt.add(we);function jf(){Oi.setSize(innerWidth,innerHeight,!1),we.aspect=innerWidth/innerHeight,we.fov=innerWidth<innerHeight?80:70,we.updateProjectionMatrix()}addEventListener("resize",jf);jf();Rt.add(new ca(12107980,3814444,1.5));Rt.add(new da(10133672,.55));var ZM=new Set(Rt.children),hi=new fa(16773334,30,22,.6,.6,1.6);hi.position.set(.1,-.13,-.5);hi.castShadow=!0;hi.shadow.mapSize.set(1024,1024);hi.shadow.camera.near=.15;hi.shadow.camera.far=22;hi.shadow.bias=-8e-4;we.add(hi);hi.target.position.set(0,-.8,-6);we.add(hi.target);var Ff=new Ot,JM=new Zn(16770760,.5,3.2,2);we.add(JM);var Xt=n=>new Ts(n),$M=Xt({map:uf(),roughness:.85}),os={vinyl:Xt({map:ih(),roughness:.55}),vinylWarm:Xt({map:ih(),color:14207152,roughness:.6}),vinylCold:Xt({map:ih(),color:11584712,roughness:.5}),wood:Xt({map:ff(),roughness:.6}),woodDark:Xt({map:ff(),color:10125424,roughness:.7}),tile:Xt({map:df(),roughness:.25}),gym:Xt({map:D0(),roughness:.35})},og=(n,t)=>{let e=Io(n,t);return e===Lh||e===Dh?"vinyl":["vinyl","wood","tile","wood","vinylWarm","vinyl","gym","vinylCold","wood"][Je(n,t)]},Fs={walls:[]};for(let n in os)Fs[n]=[];var Bs=(n,t,e,i)=>(n.translate(t,e,i),n);for(let n=0;n<Re;n++)for(let t=0;t<de;t++){let e=Vn[kt(t,n)],i=(t+.5)*k,s=(n+.5)*k;if(e===Gn){let r=!1;for(let o=-1;o<=1;o++)for(let l=-1;l<=1;l++){let c=Io(t+l,n+o);c!==Gn&&c!==Ja&&(r=!0)}r&&Fs.walls.push(Bs(new oe(k,gn,k),i,gn/2,s));continue}if(e===Ja){Fs.walls.push(Bs(new oe(k,1,k),i,.5,s)),Fs.walls.push(Bs(new oe(k,.75,k),i,gn-.375,s));continue}if(e!==bo){let r=new _e(k,k);r.rotateX(-Math.PI/2),Fs[og(t,n)].push(Bs(r,i,0,s))}(e===Lh||e===Dh)&&Fs.walls.push(Bs(new oe(k,.75,k),i,gn-.375,s))}var ag=(n,t,e=!0)=>{if(!n.length)return;let i=new Et(nh(n),t);return i.receiveShadow=!0,i.castShadow=e,Rt.add(i),i};ag(Fs.walls,$M);for(let n in os)ag(Fs[n],os[n],!1);{let n=sh();n.repeat.set(de,Re);let t=new Et(new _e(de*k,Re*k),Xt({map:n,roughness:.95}));t.rotation.x=Math.PI/2,t.position.set(de*k/2,gn,Re*k/2),t.receiveShadow=!0,Rt.add(t)}var td=new Ot;Rt.add(td);var oi=(n,t,e,i=0,s=0)=>(n.position.set(t*k,s,e*k),n.rotation.y=i,n.traverse(r=>{r.isMesh&&(r.receiveShadow=!0)}),td.add(n),n);function lg(n,t=Rt){n.updateMatrixWorld(!0);let e=new Map,i=[];n.traverse(s=>{if(!s.isMesh)return;if(Array.isArray(s.material)||s.isInstancedMesh){i.push(s);return}let r=s.geometry.clone().applyMatrix4(s.matrixWorld);r.index&&(r=r.toNonIndexed());for(let l of Object.keys(r.attributes))["position","normal","uv"].includes(l)||r.deleteAttribute(l);if(!r.attributes.uv)return;e.has(s.material)||e.set(s.material,{list:[],cast:!1});let o=e.get(s.material);o.list.push(r),o.cast=o.cast||s.castShadow});for(let s of i){let r=s.matrixWorld.clone();s.removeFromParent(),r.decompose(s.position,s.quaternion,s.scale),t.add(s)}for(let[s,r]of e){let o=new Et(nh(r.list),s);o.castShadow=r.cast,o.receiveShadow=!0,t.add(o)}n.removeFromParent()}for(let[n,t]of Uh){let e=Je(n,t),i=n+.5,s=t+.5;if(e===1&&t!==2)oi(La(),i,s-.15);else if(e===3){let r=oi(La(),i,s,(Math.random()-.5)*2.4);Math.random()<.4&&(r.rotation.z=Math.PI/2,r.position.y=.36)}else if(e===4)oi(im(),i,s,t===3?0:Math.PI);else if(e===6)oi(tm(),i,s,.3);else if(e===7)oi(sm(),i,s);else if(e===8){let r=oi(La(),i,s,(Math.random()-.5)*2);Math.random()<.5&&(r.rotation.z=Math.PI/2,r.position.y=.36)}}oi(nm(),7.5,2.5);{let n=te(512,640,(e,i,s)=>{e.clearRect(0,0,i,s),e.strokeStyle="rgba(240,240,240,.8)",e.lineWidth=5,e.strokeRect(10,10,i-20,s-20),e.beginPath(),e.moveTo(10,s/2),e.lineTo(i-10,s/2),e.stroke(),e.beginPath(),e.arc(i/2,s/2,60,0,7),e.stroke();for(let r of[10,s-10])e.beginPath(),e.arc(i/2,r,140,r<s/2?0:Math.PI,r<s/2?Math.PI:7),e.stroke()}),t=new Et(new _e(15*k,9.6*k),Xt({map:n,transparent:!0,depthWrite:!1,roughness:.4}));t.rotation.x=-Math.PI/2,t.position.set(9*k,.005,21*k),Rt.add(t)}oi(Sf(),8.5,16.08);oi(Sf(),8.5,25.92,Math.PI);oi(em(),To[0],To[1]+.3);for(let[n,t,e]of[[41.5,19.5,.9],[46.5,22.5,1.2],[52.5,17.5,.8],[45.5,13.5,.7],[37.5,23.5,.6]]){let i=new Et(new Ji(e,24),Xt({color:1712694,roughness:.05,metalness:.2,transparent:!0,opacity:.85,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.set(n*k,.005,t*k),Rt.add(i)}{let n=new Et(new Ji(.9,24),Xt({map:te(256,256,(t,e,i)=>{t.clearRect(0,0,e,i);for(let s=0;s<30;s++){let r=t.createRadialGradient(128+(Math.random()-.5)*120,128+(Math.random()-.5)*120,0,128,128,30+Math.random()*40);r.addColorStop(0,"rgba(70,5,5,.7)"),r.addColorStop(1,"rgba(70,5,5,0)"),t.fillStyle=r,t.fillRect(0,0,e,i)}}),transparent:!0,depthWrite:!1,roughness:.2}));n.rotation.x=-Math.PI/2,n.position.set(7.5*k,.004,12.2*k),Rt.add(n)}{let n=[],e=new ia(new oe(1,1,1),Xt({map:C0(),roughness:.8}),1),i=new Me,s=new zn,r=new gi,o=new $t,l=0,c=[8006186,2768746,3103290,6969898,4860506,9075306,2039583,10111530];for(let[a,u]of n)for(let h=0;h<4;h++)for(let f of[-1,1]){let d=-.55;for(;d<.53&&l<1;){let g=.025+Math.random()*.04,_=.2+Math.random()*.14;if(Math.random()<.06){d+=.08;continue}let p=Math.random()<.05?.25:0;r.set(0,0,p),s.setFromEuler(r),i.compose(new z((a+.5)*k+d+g/2,.1+h*.48+_/2,(u+.5)*k+f*.16),s,new z(g,_,.2)),e.setMatrixAt(l,i),e.setColorAt(l,o.setHex(c[Math.random()*c.length|0]).multiplyScalar(.7+Math.random()*.4)),l++,d+=g+.002}}e.count=l,e.castShadow=!0,e.receiveShadow=!0,Rt.add(e)}for(let[n,t]of tl)oi(bf(),n+.5,t===11?11+.25:15-.25,t===11?0:Math.PI);{let n=new Et(new _e(9*k,1.25),Xt({map:A0("\uC885\uC774 \uC6B8\uB9AC\uBA74 \uBC18\uB4DC\uC2DC \uC790\uB9AC\uC5D0 \uC549\uC744 \uAC83"),roughness:.9}));n.position.set(7.5*k,1.7,k+.025),n.receiveShadow=!0,Rt.add(n);let t=Xt({color:5914664,roughness:.7}),e=new Et(new oe(9*k,.04,.1),t);e.position.set(7.5*k,1.07,k+.06),Rt.add(e);let i=new Et(new oe(9*k+.1,.06,.06),t);i.position.set(7.5*k,2.35,k+.03),Rt.add(i);let s=new Et(new Ji(.17,32),Xt({map:te(128,128,r=>{r.fillStyle="#eee",r.beginPath(),r.arc(64,64,62,0,7),r.fill(),r.strokeStyle="#222",r.lineWidth=5,r.stroke(),r.lineWidth=4,r.beginPath(),r.moveTo(64,64),r.lineTo(64,22),r.moveTo(64,64),r.lineTo(92,74),r.stroke();for(let o=0;o<12;o++){let l=o/12*6.283;r.fillStyle="#222",r.fillRect(64+Math.cos(l)*52-2,64+Math.sin(l)*52-2,4,4)}}),roughness:.4}));s.position.set(7.5*k,2.65,k+.02),Rt.add(s)}for(let[n,t,e]of[[25.5,11,0],[42.5,15,Math.PI],[5,15,Math.PI]]){let i=new Et(new _e(2.2,1),Xt({map:R0(),roughness:.9}));i.position.set(n*k,1.55,t*k+(e?-.02:.02)),i.rotation.y=e,Rt.add(i)}for(let[n,t,e]of[[15.5,11,0],[34.5,11,0],[17.5,15,Math.PI],[35.5,15,Math.PI]])oi(am(),n,t+(e?-.1:.1),e,0);lg(td);var KM=Xt({color:4863008,roughness:.7});for(let[n,t,e]of ig){let i=(t+(t===10?1:0))*k,s=t===10?1:-1;for(let c of[0,1]){let a=new Et(new oe(.07,2.25,k+.04),KM);a.position.set((n+c)*k+(c?-.035:.035),1.125,(t+.5)*k),a.receiveShadow=!0,Rt.add(a)}let r=new Et(new oe(.95,2.1,.04),Ht.doorWood());r.position.set((n+1)*k+.5,1.07,i+s*.03),r.castShadow=r.receiveShadow=!0,Rt.add(r);let o=new Et(new _e(.5,.6),Xt({color:658448,roughness:.1,metalness:.3}));o.position.set((n+1)*k+.5,1.6,i+s*.052),s<0&&(o.rotation.y=Math.PI),Rt.add(o);let l=new Et(new _e(.5,.19),Xt({map:rh(ng[e]),roughness:.7,side:Ye}));l.position.set(n*k+.05,2.5,i+s*.27),l.rotation.y=Math.PI/2,Rt.add(l)}var bi=new Et(new oe(k-.04,2.25,.07),Xt({map:Ps("#4b5a50"),metalness:.6,roughness:.45}));bi.position.set(52.5*k,1.125,10.5*k+.3);bi.castShadow=bi.receiveShadow=!0;Rt.add(bi);{let n=new Et(new oe(.8,.05,.06),Ht.steel());n.position.set(0,0,.06),bi.add(n)}{let n=new Et(new oe(.62,.23,.06),[0,0,0,0,0,0].map((e,i)=>i===4?new An({map:pf()}):Xt({color:14540253})));n.position.set(52.5*k,2.6,11*k+.05),Rt.add(n);let t=new Zn(3211136,.25,2,2);t.position.set(52.5*k,2.45,11*k+.3),Rt.add(t)}{let n=new Et(new _e(.5,.19),Xt({map:rh("\uC9C0\uD558","#7a1515","#fff"),roughness:.7,side:Ye}));n.position.set(52*k+.05,2.5,11*k+.27),n.rotation.y=Math.PI/2,Rt.add(n)}{let n=Xt({map:Ps("#6c6a64"),roughness:.8}),t=Xt({color:657930,roughness:1});for(let i=0;i<9;i++){let s=new Et(new oe(3*k,.18,.3),n);s.position.set(52.5*k,-.09-.18*i,4*k-.15-i*.3),s.receiveShadow=!0,Rt.add(s)}for(let i of[51,54]){let s=new Et(new oe(.05,2,2.4),t);s.position.set(i*k,-1,3*k),Rt.add(s)}let e=new Et(new oe(3*k,2,.05),t);e.position.set(52.5*k,-1,2*k),Rt.add(e)}var cg=Xt({color:13421772,emissive:15659775,emissiveIntensity:1.4}),ed=Xt({color:1911,emissive:546,emissiveIntensity:.1,roughness:.4}),hg=new oe(1.2,.05,.28),ug=[],fg=[];for(let n=3;n<56;n+=4){let t=n===11||n===31||n===47,e=new Et(hg,t?cg.clone():ed);if(e.position.set(n*k,gn-.03,12.5*k),Rt.add(e),t){let i=new Zn(14674175,5,9,2);i.position.set(n*k,gn-.25,12.5*k),Rt.add(i),ug.push({l:e,p:i,base:5,t:Math.random()*5})}}for(let[n,t]of[[4,3.5],[11,3.5],[4,7],[11,7]]){let e=new Et(hg,ed.clone());e.position.set(n*k,gn-.03,t*k),Rt.add(e),fg.push(e)}var Ah=new Zn(16773853,0,14,1.6);Ah.position.set(7.5*k,2.6,5.5*k);Rt.add(Ah);function dg(n,t){let e=rm(6*k-.1);e.position.set(19*k,0,k),n.add(e);for(let i=0;i<3;i++){let s=om();s.position.set(22*k-.05,0,5*k+.95+i*1.95),s.rotation.y=-Math.PI/2,n.add(s)}if(t){let i=df();i.repeat.set(8,9);let s=new Et(new _e(8*k,9*k),Xt({map:i,roughness:.25}));s.rotation.x=-Math.PI/2,s.position.set(19*k,.001,5.5*k),s.receiveShadow=!0,n.add(s);let r=sh();r.repeat.set(8,9);let o=new Et(new _e(8*k,9*k),Xt({map:r,roughness:.95}));o.rotation.x=Math.PI/2,o.position.set(19*k,gn,5.5*k),n.add(o);let l=f=>{let d=uf();return d.repeat.set(f,1),Xt({map:d,roughness:.85})},c=new Et(new _e(9*k,gn),l(9));c.position.set(15*k,gn/2,5.5*k),c.rotation.y=Math.PI/2,n.add(c);let a=c.clone();a.position.x=23*k,a.rotation.y=-Math.PI/2,n.add(a);let u=new Et(new _e(8*k,gn),l(8));u.position.set(19*k,gn/2,10*k),u.rotation.y=Math.PI,n.add(u);let h=new Et(new _e(k,2.25),new An({color:0}));h.position.set(18.5*k,1.125,10*k-.01),h.rotation.y=Math.PI,n.add(h),n.traverse(f=>{f.isMesh&&(f.receiveShadow=!0)})}}dg(Rt,!1);var Oh=new Ot;Oh.position.z=2*k;Oh.scale.z=-1;Rt.add(Oh);dg(Oh,!0);var QM=I0(),jM=new nr({color:10466496,roughness:.04,metalness:.1,transparent:!0,opacity:.16}),nd=new Et(new _e(6*k,1.25),jM);nd.position.set(19*k,1.625,k+.002);Rt.add(nd);var Eo=new Et(new _e(6*k,1.25),new An({map:QM,transparent:!0,depthWrite:!1}));Eo.position.set(19*k,1.625,k+.004);Eo.visible=!1;Rt.add(Eo);{let n=Ht.steel();for(let[t,e,i,s]of[[6*k+.06,.03,19*k,2.25],[6*k+.06,.03,19*k,1],[.03,1.25,16*k,1.625],[.03,1.25,22*k,1.625]]){let r=new Et(new oe(t,e,.03),n);r.position.set(i,s,k+.01),Rt.add(r)}}var Mi=so();Rt.add(Mi);Mi.visible=!1;var id=new Ot;Rt.add(id);var tS=[[25.5,1,0],[27.3,1,0],[30.5,1,0],[32.4,1,0],[34.4,1,0],[24,4,3],[24,7.5,3],[36,3,2],[36,6.5,2],[26.5,10,1],[32,10,1],[27.3,11,0],[31,11,0],[36.5,11,0],[24,15,1],[29,15,1]];var Rh={};function eS(n,t,e,i){let s=new Et(new _e(.95,1.5),Xt({map:n,transparent:!0,roughness:.9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1})),r=e*k;s.position.set(t*k,.42+.75+(Math.random()-.5)*.15,i===0?r+.012:i===1?r-.012:r),i===1&&(s.rotation.y=Math.PI),i===2&&(s.rotation.y=-Math.PI/2,s.position.x=t*k-.012),i===3&&(s.rotation.y=Math.PI/2,s.position.x=t*k+.012),s.rotation.z=(Math.random()-.5)*.12,id.add(s)}function nS(){id.clear(),tS.forEach(([n,t,e],i)=>eS(Rh[i]||(Rh[i]=lh(i+1,!1)),n,t,e))}var _r={};for(let n in Eh){let[t,e]=Eh[n],i=new Et(new _e(.21,.28),Xt({map:oh(),roughness:.9,emissive:2762776,side:Ye}));i.rotation.x=-Math.PI/2,i.rotation.z=Math.random()*3,i.position.set(t*k,.006,e*k),i.receiveShadow=!0,Rt.add(i),_r[n]=i}var $a=lm();Rt.add($a);var sd=[],wo=new Et(new oe(.5,.07,.38),Xt({map:Aa(),roughness:.8}));wo.position.set(To[0]*k,.45,(To[1]+.3)*k);wo.rotation.y=.2;Rt.add(wo);var Ao=new Et(new oe(.45,.06,.32),Xt({map:Aa(),roughness:.8}));Ao.position.set(wh[0]*k,.03,wh[1]*k);Ao.rotation.y=-.4;Rt.add(Ao);var pg=qM.map(([n,t])=>{let e=fh();return e.position.set(n*k,0,t*k),e.rotation.y=Math.random()*3,e.userData.x=n,e.userData.y=t,Rt.add(e),e});for(let n of VM){let t=so(n.o);n.big&&t.scale.set(1.12,1.03,1.12);let e=(n.y+.5-.15)*k+.42;t.position.set((n.x+.5)*k,0,e),t.rotation.y=Math.PI,vf(t),t.traverse(i=>{i.isMesh&&(i.castShadow=!0)}),Rt.add(t),sd.push({model:t,px:n.x+.5,py:n.y+.85,name:n.name,lines:n.lines,i:0})}var nl=new Ot;for(let n of Rt.children.slice())ZM.has(n)||nl.add(n);Rt.add(nl);var il={depth:0,T:Vn,RM:xr,LOCKERS:tl,start:[7.5,8.5],group:nl,rules:["decal","mirror","sci","gym","bc"]},_o={},iS=n=>{let t=n>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},sS=Xt({map:U0(),roughness:.9}),mg=Xt({map:O0(),roughness:.95}),rS=Xt({map:F0(),roughness:.6});function gg(n){if(_o[n])return _o[n];let t=iS(n*7919+13),e=new Uint8Array(de*Re).fill(Gn),i=new Uint8Array(de*Re),s=[];for(let E=0;E<400&&s.length<14;E++){let F=4+(t()*8|0),I=3+(t()*5|0),B=1+(t()*(de-F-2)|0),G=1+(t()*(Re-I-2)|0);s.some(st=>B<st.x+st.w+2&&B+F+2>st.x&&G<st.y+st.h+2&&G+I+2>st.y)||s.push({x:B,y:G,w:F,h:I})}s.forEach((E,F)=>{E.type=F<3?1:F===3||F===7?3:0;for(let I=E.y;I<E.y+E.h;I++)for(let B=E.x;B<E.x+E.w;B++)e[kt(B,I)]=Us,i[kt(B,I)]=E.type});let r=E=>E.x+(E.w>>1),o=E=>E.y+(E.h>>1),l=(E,F)=>{if(E<1||F<1||E>=de-1||F>=Re-1)return;let I=kt(E,F);e[I]===Gn&&(e[I]=Us,i[I]=0)},c=(E,F)=>{let I=r(E),B=o(E),G=r(F),st=o(F),vt=t()<.5?2:3,$=()=>{for(;I!==G;){for(let ht=0;ht<vt;ht++)l(I,B+ht);I+=Math.sign(G-I)}},ot=()=>{for(;B!==st;){for(let ht=0;ht<vt;ht++)l(I+ht,B);B+=Math.sign(st-B)}};t()<.5?($(),ot()):(ot(),$());for(let ht=0;ht<vt;ht++)for(let Dt=0;Dt<vt;Dt++)l(I+ht,B+Dt)};for(let E=1;E<s.length;E++){let F=0,I=1e9;for(let B=0;B<E;B++){let G=Math.hypot(r(s[E])-r(s[B]),o(s[E])-o(s[B]));G<I&&(I=G,F=B)}c(s[E],s[F])}for(let E=0;E<4;E++){let F=s[t()*s.length|0],I=s[t()*s.length|0];F!==I&&c(F,I)}for(let E of s){if(E.type===0&&E.w>=7&&E.h>=5)for(let F=E.y+2;F<E.y+E.h-2;F+=3)for(let I=E.x+2;I<E.x+E.w-2;I+=3)e[kt(I,F)]=Gn;if(E.type===1&&E.w>=6&&E.h>=5)for(let F=E.y+1;F<E.y+E.h-1;F+=2)for(let I=E.x+1;I<E.x+E.w-1;I+=2)e[kt(I,F)]=xo}let a=[s[0].x+(s[0].w>>1)+.5,s[0].y+s[0].h-.5],u=[Vn,xr];Vn=e,xr=i;let h=new Int32Array(de*Re).fill(-1),f=[kt(s[0].x,s[0].y)];h[f[0]]=0;for(let E=0;E<f.length;E++){let F=f[E],I=F%de,B=F/de|0;for(let[G,st]of[[1,0],[-1,0],[0,1],[0,-1]]){let vt=kt(I+G,B+st);Kn(I+G,B+st)||h[vt]>=0||(h[vt]=h[F]+1,f.push(vt))}}let d=s.slice(1).filter(E=>E.type!==1&&h[kt(r(E),o(E))]>0).sort((E,F)=>h[kt(r(F),o(F))]-h[kt(r(E),o(E))]),g=d[0]||s[s.length-1],_=d[1]||s[1],p=[r(g),o(g)];for(let E=p[1];E<=p[1]+1;E++)for(let F=p[0];F<=p[0]+1;F++)F<g.x+g.w&&E<g.y+g.h&&(e[kt(F,E)]=bo);let m=[r(_),_.y],y=[];for(let E=0;E<400&&y.length<7;E++){let F=2+(t()*(de-4)|0),I=2+(t()*(Re-4)|0);if(e[kt(F,I)]!==Us||i[kt(F,I)]!==0)continue;let B=e[kt(F,I-1)]===Gn,G=e[kt(F,I+1)]===Gn;if(B===G||e[kt(F-1,I)]!==Us||e[kt(F+1,I)]!==Us)continue;let st=B?1:-1;e[kt(F,I+st)]!==Us||e[kt(F,I+2*st)]!==Us||(e[kt(F,I)]=Nh,y.push([F,I,0,st]))}let R=[];for(let E=0;E<Re;E++)for(let F=0;F<de;F++)!Kn(F,E)&&i[kt(F,E)]===0&&h[kt(F,E)]>12&&R.push([F+.5,E+.5]);Vn=u[0],xr=u[1];let S=new Ot;S.visible=!1,Rt.add(S);let A=[],T={carpet:[],wood:[],woodDark:[]},x=[];for(let E=0;E<Re;E++)for(let F=0;F<de;F++){let I=e[kt(F,E)],B=(F+.5)*k,G=(E+.5)*k;if(I===Gn){let st=!1;for(let vt=-1;vt<=1;vt++)for(let $=-1;$<=1;$++){let ot=F+$,ht=E+vt;ot>=0&&ht>=0&&ot<de&&ht<Re&&e[kt(ot,ht)]!==Gn&&(st=!0)}st&&A.push(Bs(new oe(k,gn,k),B,gn/2,G));continue}if(I!==bo){let st=new _e(k,k);st.rotateX(-Math.PI/2),T[i[kt(F,E)]===1?"wood":i[kt(F,E)]===3?"woodDark":"carpet"].push(Bs(st,B,0,G))}F%3===1&&E%3===1&&x.push(Bs(new oe(1.1,.05,.5),B,gn-.03,G))}let b=(E,F,I=!0)=>{if(!E.length)return null;let B=new Et(nh(E),F);return B.receiveShadow=!0,B.castShadow=I,S.add(B),B};b(A,sS),b(T.carpet,mg,!1),b(T.wood,os.wood,!1),b(T.woodDark,os.woodDark,!1);let O=Xt({color:15658717,emissive:16052424,emissiveIntensity:1.2});b(x,O,!1);{let E=sh();E.repeat.set(de,Re);let F=new Et(new _e(de*k,Re*k),Xt({map:E,color:14210224,roughness:.95}));F.rotation.x=Math.PI/2,F.position.set(de*k/2,gn,Re*k/2),S.add(F)}let P=new Ot;S.add(P);for(let E=0;E<Re;E++)for(let F=0;F<de;F++)if(e[kt(F,E)]===xo){let I=La();I.position.set((F+.5)*k,0,(E+.35)*k),t()<.25&&(I.rotation.z=Math.PI/2,I.position.y=.36),I.rotation.y=(t()-.5)*.6,P.add(I)}for(let[E,F,,I]of y){let B=bf();B.position.set((E+.5)*k,0,(F+(I>0?.25:.75))*k),B.rotation.y=I>0?0:Math.PI,P.add(B)}lg(P,S);{let E=Xt({map:Ps("#6c6a64"),roughness:.8}),F=Xt({color:328965,roughness:1});for(let st=0;st<7;st++){let vt=new Et(new oe(2*k,.18,.32),E);vt.position.set((p[0]+1)*k,-.09-.18*st,(p[1]+2)*k-.16-.32*st),S.add(vt)}let I=new Et(new oe(2*k,.02,2*k),F);I.position.set((p[0]+1)*k,-1.4,(p[1]+1)*k),S.add(I);let B=new Et(new oe(.62,.23,.06),[0,0,0,0,0,0].map((st,vt)=>vt===4||vt===5?new An({map:pf()}):Xt({color:14540253})));B.position.set((p[0]+1)*k,2.55,(p[1]+1)*k),S.add(B);let G=new Zn(3211136,1.2,4,2);G.position.set((p[0]+1)*k,2.2,(p[1]+1)*k),S.add(G)}{let E=new Et(new _e(1,2.1),rS);E.position.set((m[0]+.5)*k,1.05,m[1]*k+.012),S.add(E);let F=new Zn(16724e3,1,4,2);F.position.set((m[0]+.5)*k,2.2,m[1]*k+.6),S.add(F)}let D=[];for(let E of s.filter(F=>F.type===3))for(let F=E.x;F<E.x+E.w;F+=2)e[kt(F,E.y-1)]===Gn&&D.push([F+.5,E.y,0]);D.slice(0,10).forEach(([E,F,I],B)=>{let G=new Et(new _e(.95,1.5),Xt({map:Rh[B]||(Rh[B]=lh(B+1,!1)),transparent:!0,roughness:.9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));G.position.set(E*k,1.15,F*k+.012),G.rotation.z=(t()-.5)*.15,S.add(G)});let N=[];for(let E=0;E<Math.min(5,x.length);E++){let F=t()*x.length|0,I=x[F].boundingBox||(x[F].computeBoundingBox(),x[F].boundingBox),B=new z;I.getCenter(B);let G=new Zn(16773824,4,10,2);G.position.set(B.x,gn-.3,B.z),S.add(G),N.push({p:G,base:4,t:t()*4,l:null})}let Y=[];if(n===1){let E=s[1],F=[];for(let B=E.y;B<E.y+E.h;B++)for(let G=E.x;G<E.x+E.w;G++)e[kt(G,B)]===xo&&F.push([G,B]);WM.forEach((B,G)=>{let st=F[G],vt=st?st[0]+.5:E.x+1.5+G,$=st?st[1]+.85:E.y+E.h-1.5,ot=so(B.o);ot.position.set(vt*k,0,($-.35)*k+.42-.18),ot.rotation.y=Math.PI,st?vf(ot):ot.userData.standing=!0,ot.traverse(ht=>{ht.isMesh&&(ht.castShadow=!0)}),S.add(ot),Y.push({model:ot,px:vt,py:$,name:B.name,lines:B.lines,i:0})});let I=new Et(new _e(.5,.19),Xt({map:rh("2-1"),roughness:.7,side:Ye}));I.position.set((E.x+E.w/2)*k,2.5,E.y*k+.02),S.add(I)}let C=["decal","sci","bc","run","phone"];for(let E=C.length-1;E>0;E--){let F=t()*(E+1)|0;[C[E],C[F]]=[C[F],C[E]]}let Z=C.slice(0,n<3?1:n<6?2:3),Q={depth:n,T:e,RM:i,LOCKERS:y,start:a,group:S,spawn:R,stair:p,door:m,flick:N,npcs:Y,rooms:s,rules:Z};return _o[n]=Q,Q}var Yt=0,xe=il,yo=!1;function Fh(n){Vn=n.T,xr=n.RM,tl=n.LOCKERS,nl.visible=n===il;for(let t in _o)_o[t].group.visible=_o[t]===n;xe=n,Yt=n.depth,Rt.fog.color.set(Yt?1315852:658189)}var Lo=n=>n===0?"1\uCE35":"\uC9C0\uD558 "+n+"\uCE35";function Ch(){yo||(yo=!0,Ka(0),Co(null),rt("fade").classList.add("show"),Ge(1.2,.5,150,0,1),setTimeout(()=>{let n=gg(Yt+1);Fh(n),Ce.deep=Math.max(Ce.deep||0,Yt),el(),br(!0),rt("floorBig").textContent=Lo(Yt),rt("floorBig").classList.add("show"),setTimeout(()=>{rt("fade").classList.remove("show"),yo=!1},400),setTimeout(()=>rt("floorBig").classList.remove("show"),2600)},700))}var Sn={},Fe=0,Gs=0;addEventListener("keydown",n=>{let t=n.key.toLowerCase();Sn[t]=!0,t==="c"&&vg(),t==="e"&&Lg(),(t==="f"||t==="q")&&hd(),t==="g"&&Ag(),t==="h"&&(Mr=!0,rt("earB").classList.add("on")),(t==="i"||t==="b")&&pd(),t==="m"&&md()});addEventListener("keyup",n=>{Sn[n.key.toLowerCase()]=!1,n.key.toLowerCase()==="h"&&(Mr=!1,rt("earB").classList.remove("on"))});var an={id:null,ox:0,oy:0,x:0,y:0},rd=new Map;rs.addEventListener("pointerdown",n=>{if(Fi(),n.pointerType==="mouse"){Fn&&!yr()&&!document.pointerLockElement&&rs.requestPointerLock&&rs.requestPointerLock();return}an.id===null&&n.clientX<innerWidth*.45?(an.id=n.pointerId,an.ox=n.clientX,an.oy=n.clientY,an.x=an.y=0):rd.set(n.pointerId,{x:n.clientX,y:n.clientY}),rs.setPointerCapture(n.pointerId)});rs.addEventListener("pointermove",n=>{if(n.pointerType==="mouse"){document.pointerLockElement===rs&&Gm(n.movementX*.0024,n.movementY*.0024);return}if(n.pointerId===an.id){let e=n.clientX-an.ox,i=n.clientY-an.oy,s=Math.hypot(e,i),r=55;s>r&&(e*=r/s,i*=r/s),an.x=e/r,an.y=i/r;return}let t=rd.get(n.pointerId);t&&(Gm((n.clientX-t.x)*.0055,(n.clientY-t.y)*.0055),t.x=n.clientX,t.y=n.clientY)});var xg=n=>{n.pointerId===an.id&&(an.id=null,an.x=an.y=0),rd.delete(n.pointerId)};rs.addEventListener("pointerup",xg);rs.addEventListener("pointercancel",xg);function Gm(n,t){!Fn||!en||pe||(Fe-=n,Gs=Math.max(-1.2,Math.min(1.2,Gs-t)))}var od=!1,Ui=!1,vo=rt("runB"),_g=rt("sneakB"),Wf=rt("hideB");vo.addEventListener("pointerdown",n=>{n.preventDefault(),Fi(),od=!0,vo.classList.add("on"),vo.setPointerCapture(n.pointerId)});var yg=()=>{od=!1,vo.classList.remove("on")};vo.addEventListener("pointerup",yg);vo.addEventListener("pointercancel",yg);function vg(){Ui=!Ui,_g.classList.toggle("on",Ui)}_g.addEventListener("pointerdown",n=>{n.preventDefault(),Fi(),vg()});Wf.addEventListener("pointerdown",n=>{n.preventDefault(),Lg()});rt("throwB").addEventListener("pointerdown",n=>{n.preventDefault(),hd()});rt("shoutB").addEventListener("pointerdown",n=>{n.preventDefault(),Ag()});var oS=n=>{n.preventDefault(),Mr=!0,rt("earB").classList.add("on")},ad=()=>{Mr=!1,rt("earB").classList.remove("on")};rt("earB").addEventListener("pointerdown",oS);rt("earB").addEventListener("pointerup",ad);rt("earB").addEventListener("pointercancel",ad);rt("earB").addEventListener("pointerleave",ad);var Vm=0;function me(n,t=2400){let e=rt("toast");e.innerHTML=n,e.style.opacity=1,clearTimeout(Vm),Vm=setTimeout(()=>e.style.opacity=0,t)}var Le=(n,t)=>{rt(n).classList.toggle("show",t),t&&document.pointerLockElement&&document.exitPointerLock()},yr=()=>document.querySelector(".modal.show"),qt=null,as=null,Ph=null,mr=null,Va=null;var Bf=0;function Fi(){if(qt){qt.state==="suspended"&&qt.resume();return}try{qt=new(window.AudioContext||window.webkitAudioContext)}catch{return}as=qt.createGain(),as.gain.value=.85,as.connect(qt.destination);let n=qt.createOscillator(),t=qt.createGain(),e=qt.createOscillator(),i=qt.createGain(),s=qt.createBiquadFilter();n.type="sawtooth",n.frequency.value=46,t.gain.value=.03,e.frequency.value=.13,i.gain.value=5,s.type="lowpass",s.frequency.value=170,e.connect(i),i.connect(n.frequency),n.connect(s),s.connect(t),t.connect(as),n.start(),e.start(),fetch("steps.mp3").then(r=>r.arrayBuffer()).then(r=>qt.decodeAudioData(r)).then(r=>{Ph=r}).catch(()=>{})}function zs(n,t,e,i=.2,s="sine"){if(!qt)return;let r=qt.createOscillator(),o=qt.createGain();r.type=s,r.frequency.value=n,o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(i,t+.02),o.gain.exponentialRampToValueAtTime(1e-4,t+e),r.connect(o),o.connect(as),r.start(t),r.stop(t+e+.05)}function Ro(n=1){if(!qt)return;let t=qt.currentTime;[659,523,587,392,392,587,659,523].forEach((e,i)=>{zs(e*n,t+i*.42,1.5,.15),zs(e*2*n,t+i*.42,.6,.03),zs(e*n*1.01,t+i*.42,1.5,.05)})}function Mg(){if(!qt)return;let n=qt.currentTime;zs(880,n,.8,.12),zs(880,n+.35,.8,.12)}function Ge(n,t,e=1200,i=0,s=1){if(!qt)return;let r=qt.createBufferSource(),o=qt.createBuffer(1,Math.max(1,qt.sampleRate*n),qt.sampleRate),l=o.getChannelData(0);for(let h=0;h<l.length;h++)l[h]=(Math.random()*2-1)*(1-h/l.length);r.buffer=o;let c=qt.createBiquadFilter();c.type="bandpass",c.frequency.value=e,c.Q.value=s;let a=qt.createGain();a.gain.value=t;let u=a;if(r.connect(c),c.connect(a),qt.createStereoPanner){let h=qt.createStereoPanner();h.pan.value=i,a.connect(h),u=h}u.connect(as),r.start()}var aS=n=>Ge(.07,n,350+Math.random()*200,0,2);function lS(){if(!qt)return;let n=qt.currentTime;zs(55,n,.18,.35),zs(50,n+.22,.2,.28)}function cS(){if(!qt)return;let n=qt.currentTime;Ge(1.3,1.3,1800,0,.7);let t=qt.createOscillator(),e=qt.createGain();t.type="sawtooth",t.frequency.setValueAtTime(950,n),t.frequency.exponentialRampToValueAtTime(130,n+1.1),e.gain.setValueAtTime(.42,n),e.gain.exponentialRampToValueAtTime(.001,n+1.2),t.connect(e),e.connect(as),t.start(n),t.stop(n+1.25)}var hS=()=>{Ge(.9,1,5e3,0,.5),Ge(.4,.6,2500,0,1)},Wm=-1;function Ka(n){if(!qt||!Ph||(mr||(mr=qt.createBufferSource(),mr.buffer=Ph,mr.loop=!0,Va=qt.createGain(),Va.gain.value=0,mr.connect(Va),Va.connect(as),mr.start()),n===Wm))return;Wm=n;let t=n===2?1:n===1?.6:n===.5?.12:0,e=n===2?1.75:n===1?1.15:.7;Va.gain.setTargetAtTime(t,qt.currentTime,n?.04:.08),n&&mr.playbackRate.setTargetAtTime(e,qt.currentTime,.05)}var Mh=0;function Co(n){if(!n){Mh=0;return}if(Mh-=1/60,Mh>0)return;Mh=.55;let t=Math.hypot(n.x-q.x,n.y-q.y),e=Math.max(.03,Math.min(1.2,2.2/(1+t*.3))),i=li(n.x,n.y);Ge(.05,e,3200,i,3),Ge(.09,e*.7,260,i,2)}function li(n,t){let e=n-q.x,i=t-q.y,s=Math.cos(Fe),r=-Math.sin(Fe),o=Math.hypot(e,i)||1;return Math.max(-1,Math.min(1,(e*s+i*r)/o))}var q,cn,ln,mn,ci,ld,pe,Qa,en,Fn=!1,On=null,Si=0,Hs=!1,Mo,Wa=0,Xa=1.6,Qt={st:"normal",t:0,hist:[],pose:null,cd:0,chaser:null},qe={phone:1,broom:0,peTop:!1,peBottom:!1,map:!0},vr="broom",hs=!1,ye=null,Mr=!1,Xf=1,Po=!1;var ja=[],bh=null,uo=0,qa=!1;var co=null,Xm=(n,t)=>!Kn(n,t)&&(Je(n,t)===2||n===18&&t===10),uS=(n,t)=>!Kn(n,t)&&Je(n,t)===6,Bh=n=>Math.max(35,62-n*5),Sg=22,fS=new He(.2,.23,1,10,1,!0),dS=0;function ai(n,t,e){let i=n==="hak"?Q0():n==="sci"?$0():n==="doll"?J0():n==="monitor"?Z0():n==="pe"?K0():n==="ball"?j0(Math.random()*3|0):so();n==="mirror"&&Is(i,!0),i.traverse(r=>{r.isMesh&&(r.castShadow=!0)}),Rt.add(i);let s={kind:n,x:t,y:e,path:[],pathT:0,state:"wander",alertT:0,target:null,rustleT:0,model:i,life:13,fx:0,fy:1,nid:++dS};if(n==="doll"){s.trailG=new Ot,Rt.add(s.trailG),s.trail=[];for(let r=0;r<26;r++){let o=new Et(fS,i.userData.skin);o.castShadow=!0,o.visible=!1,s.trailG.add(o)}}return cn.push(s),s}function po(n){Rt.remove(n.model),n.trailG&&Rt.remove(n.trailG),cn=cn.filter(t=>t!==n)}function Vs(){let n=xe.spawn,t=n[0],e=-1;for(let i=0;i<40;i++){let s=n[Math.random()*n.length|0],r=Math.hypot(s[0]-q.x,s[1]-q.y);r>e&&(e=r,t=s)}return t}function br(){if(ss=null,cn)for(let n of cn.slice())po(n);q={x:xe.start[0],y:xe.start[1]},Fe=0,Gs=0,cn=[],ln="break",ci=1,mn=Bh(1),pe=null,Qa=0,en=!0,On=null,Si=0,hs=!1,Yf(),Xf=2+(Math.random()*2|0);for(let n of ja)Rt.remove(n.obj);if(ja=[],us=[],Ze&&Cg(),rt("vent").classList.remove("show"),Yt===0){ld=0,$n()&&(ai("doll",30.5,5.5),ai("sci",46.5,20.5)),bh=ai("pe",km[0],km[1]),bh.state="idle",gr=!1,bi.visible=!0,bi.position.y=1.125,Hs=!1,Po=!1,qe={phone:1,broom:0,peTop:!1,peBottom:!1,map:!0},uo=0,qa=!1,Ao.visible=!0,Mo=XM,$a.visible=!0,$a.position.set(Mo[0]*k,.008,Mo[1]*k),wo.visible=!0;for(let n of pg)n.visible=!0;for(let n in _r)_r[n].visible=!Ce.notes.includes(n);Qt={st:"normal",t:0,hist:[],pose:null,cd:0,chaser:null},Is(Mi,!1),Eo.visible=!1,nd.visible=!0,nS()}else{if(bh=null,qe.broom=Math.max(qe.broom,1),$n()){if(xe.rules.includes("decal")){let n=Vs();ai("doll",n[0],n[1])}if(xe.rules.includes("sci")){let n=Vs();ai("sci",n[0],n[1])}}Jf()}ls(),Co(null),Ka(0),rt("floorChip").textContent=Lo(Yt)}function ls(){Po=qe.peTop||qe.peBottom;let n=qe.phone+qe.broom;rt("keyChip").textContent=(Hs?"\u{1F511} \uC5F4\uC1E0":"\u{1F511} \uC5C6\uC74C")+" \xB7 "+(Po?"\u{1F455} \uCCB4\uC721\uBCF5":"\u{1F454} \uAD50\uBCF5"),rt("keyChip").classList.toggle("got",Hs);let t=qe[vr]>0?vr:qe.broom>0?"broom":"phone";rt("throwB").innerHTML="<span>"+(n?t==="broom"?"\u{1F9F9}":"\u{1F4F1}":"\u270B")+"</span>\uB358\uC9C0\uAE30 "+n,rt("throwB").style.opacity=n?1:.4}function Ni(n,t,e,i,s=sg){if(n|=0,t|=0,e|=0,i|=0,n===e&&t===i)return[];let r=new Int32Array(de*Re).fill(-1),o=[kt(n,t)];r[kt(n,t)]=kt(n,t);for(let a=0;a<o.length;a++){let u=o[a],h=u%de,f=u/de|0;if(h===e&&f===i)break;for(let[d,g]of[[1,0],[-1,0],[0,1],[0,-1]]){let _=h+d,p=f+g;if(!s(_,p))continue;let m=kt(_,p);r[m]===-1&&(r[m]=u,o.push(m))}}let l=kt(e,i);if(r[l]===-1)return null;let c=[];for(let a=l;a!==kt(n,t);a=r[a])c.push([a%de+.5,(a/de|0)+.5]);return c.reverse()}function bg(){for(let n=0;n<200;n++){let t=Math.random()*de|0,e=Math.random()*Re|0;if(sg(t,e)&&(Je(t,e)===0||Math.random()<.5))return[t,e]}return[28,12]}function Os(n,t,e){if(!n.path||!n.path.length)return!0;let[i,s]=n.path[0],r=i-n.x,o=s-n.y,l=Math.hypot(r,o),c=t*e;return l<=c?(n.x=i,n.y=s,n.path.shift()):(n.x+=r/l*c,n.y+=o/l*c,n.fx=r/l,n.fy=o/l),!n.path.length}var mo=()=>Je(q.x|0,q.y|0)===1;function qm(){if(cn.some(e=>e.kind==="monitor"))return;let n=Yt?[Vs(),Vs()]:[[1.5,12.5],[56.5,12.5]].sort((e,i)=>Math.hypot(i[0]-q.x,i[1]-q.y)-Math.hypot(e[0]-q.x,e[1]-q.y)),t=ai("monitor",n[0][0],n[0][1]);t.state="patrol",t.target=n[1],me("\u{1F514} \uC218\uC5C5 \uC2DC\uAC04\uC774\uB2E4. \uBCF5\uB3C4\uC5D0\uC11C \uBC1C\uC18C\uB9AC\uAC00 \uB4E4\uB9B0\uB2E4\u2026",2600)}function pS(n){ld+=n;let t=mn;if(mn-=n,$n()){if(ln==="break"&&t>10&&mn<=10&&(Mg(),me("\u26A0\uFE0F \uACE7 \uC218\uC5C5 \uC885\uC774 \uC6B8\uB824\uC694! \uAD50\uC2E4\uB85C \uB3CC\uC544\uAC00\uC138\uC694")),mn<=0)if(ln==="break")ln="class",mn=Sg,Ro(),qm();else{ln="break",ci++,mn=Bh(ci),Ro(1.06);for(let a of cn.filter(u=>u.kind==="monitor"))po(a);Co(null),ci===3&&cn.filter(a=>a.kind==="doll").length<2?(ai("doll",20.5,24.5),me("\u{1F58D}\uFE0F \uBCF5\uB3C4 \uC5B4\uB518\uAC00\uC5D0\uC11C \uBCBD\uC774 \uC811\uD788\uB294 \uC18C\uB9AC\uAC00 \uD558\uB098 \uB354 \uB4E4\uB9B0\uB2E4\u2026",3e3)):me(ci+"\uAD50\uC2DC \uC26C\uB294 \uC2DC\uAC04")}ln==="class"&&qm()}let e=an.x,i=an.y;(Sn.w||Sn.arrowup)&&(i=-1),(Sn.s||Sn.arrowdown)&&(i=1),(Sn.a||Sn.arrowleft)&&(e=-1),(Sn.d||Sn.arrowright)&&(e=1);let s=0,r=(od||Sn.shift)&&!Ui&&i<.3,o=Math.hypot(e,i)*(hs||ye&&ye.pulled?0:1);if(ye&&ye.pulled){(!ye.path||!ye.path.length||(ye.pt-=n)<0)&&(ye.pt=1,ye.path=Ni(q.x,q.y,ye.tx,ye.ty,(d,g)=>!Kn(d,g))||[]);let a=ye.path[0]||[ye.tx,ye.ty];Math.hypot(a[0]-q.x,a[1]-q.y)<.3&&ye.path.shift();let u=a[0]-q.x,h=a[1]-q.y,f=Math.hypot(u,h)||1;e=0,i=0,$f(u/f*1.5*n,h/f*1.5*n),Fe+=((Math.atan2(-u,-h)-Fe+Math.PI*3)%(Math.PI*2)-Math.PI)*n*2}if(hs&&(e=0,i=0),pe)Qa+=n,Qa>8&&(dd(),me("\uC228\uC774 \uB9C9\uD600\uC11C \uB6F0\uCCD0\uB098\uC654\uB2E4!"),s=6);else if(o>.15){let a=-Math.sin(Fe),u=-Math.cos(Fe),h=Math.cos(Fe),f=-Math.sin(Fe),d=(r?3.9:Ui?1.1:2.2)*(Mr?.5:1),g=d*n*Math.min(1,o)/o;$f((a*-i+h*e)*g,(u*-i+f*e)*g),s=r?7.5:Ui?.6:3;let _=Wa;Wa+=n*(r?11:Ui?4.5:7.5),!Ph&&Math.floor(_/Math.PI)!==Math.floor(Wa/Math.PI)&&aS(r?.55:Ui?.04:.2),Ka(r?2:Ui?.5:1)}if((pe||o<=.15)&&Ka(0),q.noise=s,Zf-=n,r&&o>.15&&Yt&&Je(q.x|0,q.y|0)===0&&kh("run"),Yt===0){for(let a in Eh)if(_r[a].visible){let[u,h]=Eh[a];Math.hypot(u-q.x,h-q.y)<.75&&(_r[a].visible=!1,Ce.notes.includes(a)||(Ce.notes.push(a),el()),IS(a))}!Hs&&Math.hypot(Mo[0]-q.x,Mo[1]-q.y)<.75&&(Hs=!0,$a.visible=!1,ls(),Ge(.4,.5,4e3,0,3),q.noise=6,me("\u{1F511} \uC9C0\uD558 \uACC4\uB2E8 \uC5F4\uC1E0\uB97C \uC8FC\uC6E0\uB2E4! <br>\uCC30\uB791\u2014 \uC18C\uB9AC\uAC00 \uC6B8\uB838\uB2E4\u2026")),wo.visible&&Math.hypot(To[0]-q.x,To[1]-q.y)<.9&&(qe.peTop=!0,wo.visible=!1,ls(),me("\u{1F455} \uBD84\uC2E4\uBB3C \uC0C1\uC790\uC5D0\uC11C \uCCB4\uC721\uBCF5 \uC0C1\uC758\uB97C \uAEBC\uB0B4 \uC785\uC5C8\uB2E4")),Ao.visible&&Math.hypot(wh[0]-q.x,wh[1]-q.y)<.8&&(qe.peBottom=!0,Ao.visible=!1,ls(),me("\u{1F456} \uAD50\uC2E4 \uB4A4\uC5D0\uC11C \uCCB4\uC721\uBCF5 \uD558\uC758\uB97C \uCC3E\uC544 \uC785\uC5C8\uB2E4"));for(let a of pg)a.visible&&Math.hypot(a.userData.x-q.x,a.userData.y-q.y)<.8&&(a.visible=!1,qe.broom++,ls(),me("\u{1F9F9} \uBE57\uC790\uB8E8\uB97C \uC8FC\uC6E0\uB2E4 (\uAC00\uBC29\uC5D0 \uB123\uC74C)",1500));!gr&&Math.hypot(52.5-q.x,11.5-q.y)<1.3&&(Hs?(gr=!0,Ge(.8,.6,600,0,2),me("\uCCA0\uBB38\uC774 \uC5F4\uB838\uB2E4. \uC544\uB798\uB85C \uB0B4\uB824\uAC00\uB294 \uACC4\uB2E8\uC774\uB2E4\u2026")):me("\u{1F512} \uC9C0\uD558 \uACC4\uB2E8 \uCCA0\uBB38\uC774 \uC7A0\uACA8 \uC788\uB2E4. \uC5F4\uC1E0\uAC00 \uD544\uC694\uD558\uB2E4",1200)),gr&&bi.position.y<3.4&&(bi.position.y+=n*1.5),gr&&bi.position.y>=3.4&&(bi.visible=!1)}if(Io(q.x|0,q.y|0)===bo){if($n())return Ch();q.askedDown||(q.askedDown=!0,Ws({t:"stairs",lv:Yt}),me("\u{1F465} \uACC4\uB2E8\uC744 \uCC3E\uC558\uB2E4! \uB2E4 \uAC19\uC774 \uB0B4\uB824\uAC04\uB2E4\u2026",2e3))}if(Yt&&xe.door&&Math.hypot(xe.door[0]+.5-q.x,xe.door[1]+.45-q.y)<.75){if($n())return me("\uBE68\uAC04 \uBB38\uC744 \uC5F4\uC5C8\uB2E4\u2026"),Ch();q.askedDown||(q.askedDown=!0,Ws({t:"stairs",lv:Yt}),me("\u{1F465} \uBE68\uAC04 \uBB38\uC744 \uC5F4\uC5C8\uB2E4! \uB2E4 \uAC19\uC774 \uB0B4\uB824\uAC04\uB2E4\u2026",2e3))}Wf.style.visibility=pe||Ig()?"visible":"hidden",rt("shoutB").style.visibility=hs||cn.some(a=>a.kind==="sci"&&a.state!=="retreat"&&Math.hypot(a.x-q.x,a.y-q.y)<10)?"visible":"hidden",Wf.innerHTML=pe?"<span>\u{1F6AA}</span>\uB098\uAC00\uAE30":"<span>\u{1F6AA}</span>\uC228\uAE30";{let a=xe.seen||(xe.seen=new Uint8Array(de*Re));for(let u=Math.max(0,(q.y|0)-4);u<=Math.min(Re-1,(q.y|0)+4);u++)for(let h=Math.max(0,(q.x|0)-4);h<=Math.min(de-1,(q.x|0)+4);h++)a[kt(h,u)]=1}if(vS(n),!en||(Yt===0&&RS(n),!en)||(Pg(n),!en))return;let l=99,c=null;for(let a of cn.slice()){a.pathT-=n;let u=Math.hypot(a.x-q.x,a.y-q.y);if(a.remote){if(a.tx!=null&&(a.x+=(a.tx-a.x)*Math.min(1,n*8),a.y+=(a.ty-a.y)*Math.min(1,n*8)),a.kind==="monitor"&&(c=a,ln==="class"&&!mo()&&u<(pe?1.2:.65)))return ks("bell",a);if(a.kind==="sci"&&$m(a,u,n))return;l=Math.min(l,u);continue}if(a.kind==="doll"){if(Ze&&Ze.m===a){l=Math.min(l,u);continue}let h=(d,g)=>{a.state!=="hunt"&&(Ge(.5,.6,700,li(a.x,a.y),1.5),u<18&&Sr("\uB370\uCE7C\uCF54\uB9C8\uB2C8?",.2,.75,Math.max(.25,1-u/18))),a.state="hunt",a.alertT=2.5,a.target=[d|0,g|0],a.pathT=Math.min(a.pathT,0)};for(let d of us)Math.hypot(d.x-a.x,d.y-a.y)<d.r&&h(d.x,d.y);!pe&&q.noise>0&&u<q.noise&&Je(q.x|0,q.y|0)!==1&&h(q.x,q.y);for(let d of At.others.values())qf(d)&&!d.c&&d.n>0&&Math.hypot(d.x-a.x,d.y-a.y)<d.n&&h(d.x,d.y);(a.pathT<=0||!a.path||!a.path.length)&&(a.pathT=a.state==="hunt"?.3:3,a.state==="wander"&&(!a.path||!a.path.length)&&(a.target=bg()),a.target&&(a.path=Ni(a.x,a.y,a.target[0],a.target[1])||[]));let f=Os(a,a.state==="hunt"?3.3:1,n);if(a.state==="hunt"&&(a.alertT-=n,f&&!Ze?Gf(a):f&&a.alertT<=0&&(a.state="wander",a.path=[])),a.rustleT-=n,a.rustleT<=0&&(a.rustleT=1.6+Math.random()*2,u<14&&Ge(.35,.3*(1-u/14),250+Math.random()*150,li(a.x,a.y),3)),!pe&&u<.7&&!Ze&&(a.target=[q.x,q.y],Gf(a)),!Ze){for(let d of At.others.values())if(qf(d)&&Math.hypot(d.x-a.x,d.y-a.y)<.7){a.target=[d.x,d.y],Gf(a);break}}}else if(a.kind==="monitor"){c=a;let h=!mo()&&en?pe?[pe[0]+pe[2],pe[1]+pe[3]]:[q.x,q.y]:null,f=h?u:1e9;for(let g of At.others.values())if(g.lv===Yt&&g.a&&!g.c){let _=Math.hypot(g.x-a.x,g.y-a.y);_<f&&(f=_,h=[g.x,g.y])}let d=!!h;if(d&&a.state!=="chase"&&(a.state="chase",Is(a.model,!0),u<30&&Sr("\uC218\uC5C5 \uC2DC\uAC04\uC5D0 \uB3CC\uC544\uB2E4\uB154\uC5B4!!",1.7,1.1,1)),!d&&a.state==="chase"&&(a.state="patrol",Is(a.model,!1),a.path=[]),a.state==="chase"?(a.pathT<=0&&(a.pathT=.25,a.path=Ni(a.x,a.y,h[0],h[1])||[]),Os(a,3.15,n)):((!a.path||!a.path.length)&&(a.target=Yt?Vs():a.x<28?[56,12]:[1,12],a.path=Ni(a.x,a.y,a.target[0],a.target[1])||[]),Os(a,1.1,n)),a.state==="chase"&&!mo()&&u<(pe?1.2:.65))return ks("bell",a)}else if(a.kind==="mirror"){if(a.life-=n,a.pathT<=0&&(a.pathT=.2,a.path=pe?[]:Ni(a.x,a.y,q.x,q.y,Xm)||[],!a.path.length&&!pe&&(a.path=Ni(a.x,a.y,18,10,Xm)||[])),Os(a,3.6,n),a.life<=0){po(a),Qt.chaser=null,me("\uADF8 \uC560\uAC00\u2026 \uC0AC\uB77C\uC84C\uB2E4",1800);continue}if(!pe&&u<.6)return ks("mirror",a)}else if(a.kind==="sci"){if($m(a,u,n))return}else if(a.kind==="hak"){if(a.life-=n,a.pathT<=0&&(a.pathT=.3,a.path=pe||mo()?[]:Ni(a.x,a.y,q.x,q.y)||[]),Os(a,2.9,n),a.rustleT-=n,a.rustleT<=0&&(a.rustleT=.5,Ge(.06,Math.min(.8,2/(1+u*.3)),2600,li(a.x,a.y),3)),a.life<=0){po(a),me("\uD559\uC0DD\uC8FC\uC784\uC774 \uB3CC\uC544\uAC14\uB2E4\u2026",1500);continue}if(!pe&&u<.65)return ks(a.why||"hall",a)}else if(a.kind==="pe"){let h=Je(q.x|0,q.y|0)===6;if(h){a.fx=q.x-a.x,a.fy=q.y-a.y;let f=Math.hypot(a.fx,a.fy)||1;a.fx/=f,a.fy/=f}if(h&&!Po){if(uo+=n,uo>1&&!qa){qa=!0,MS(),me("\uC091\u2014 \uC090\uC775\u2014!",1500);for(let f=0;f<3;f++){let d=ai("ball",2.5+f*.4,23.5+f%2);d.state="chase"}}}else h&&Po&&uo===0&&(uo=.01,me("\uCCB4\uC721 \uC120\uC0DD\uB2D8\uC774 \uCCB4\uC721\uBCF5\uC744 \uBCF4\uB354\uB2C8 \uACE0\uAC1C\uB97C \uB3CC\uB838\uB2E4\u2026",2200));h||(uo=0,qa=!1);continue}else if(a.kind==="ball"){if(Je(q.x|0,q.y|0)!==6&&(a.life-=n*4,a.life<=0)){po(a);continue}a.pathT<=0&&(a.pathT=.2,a.path=Ni(a.x,a.y,q.x,q.y,uS)||[]);let h=a.x,f=a.y;if(Os(a,3.7,n),a.roll=(a.roll||0)+Math.hypot(a.x-h,a.y-f)*k/.24,a.rustleT-=n,a.rustleT<=0&&(a.rustleT=.8+Math.random(),Ge(.3,.4,900+Math.random()*600,li(a.x,a.y),6)),u<.55)return ks("gym",bh)}l=Math.min(l,u)}us=us.filter(a=>(a.t-=n)>0),SS(n),bS(n),Co(c),Bf-=n,l<8&&Bf<=0&&(lS(),Bf=.35+l/8*.9)}var Ym={doll:1,monitor:2,sci:3},mS=["","doll","monitor","sci"],Tg=["wander","hunt","patrol","chase","lock","retreat","idle"],At={on:!1,host:!0,code:"",me:"",slot:0,roster:[],others:new Map,sendT:0,monT:0,lastS:"",lastSt:0,lastM:"",lastMt:0},le=null,$n=()=>!At.on||At.host,qf=n=>n.lv===Yt&&n.a&&!n.h;function Eg(n){let t=document.createElement("canvas");t.width=256,t.height=64;let e=t.getContext("2d");e.fillStyle="rgba(0,0,0,.55)",e.beginPath(),e.roundRect?e.roundRect(8,10,240,44,12):e.rect(8,10,240,44),e.fill(),e.fillStyle="#fff",e.font="bold 28px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(n,128,33);let i=new js(new Ms({map:new tr(t),depthTest:!1,transparent:!0}));return i.scale.set(.9,.225,1),i.renderOrder=10,i}function Zm(n,t){let e=At.others.get(n);if(!e){let i=so({hairColor:[1971472,3810328,2763312,5913122][At.others.size%4]});i.traverse(r=>{r.isMesh&&(r.castShadow=!0)}),Rt.add(i);let s=Eg(t||"\uCE5C\uAD6C");s.position.y=2.05,i.add(s),e={id:n,nick:t,model:i,tag:s,x:0,y:0,rx:0,ry:0,yaw:0,e:1.6,lv:-1,a:1,h:0,n:0,c:0,walk:0,bub:null,bubT:0},At.others.set(n,e)}return e}function Jm(n){let t=At.others.get(n);t&&(Rt.remove(t.model),At.others.delete(n))}function wg(n){if(le){n&&le.emit("join",n);return}rt("mpMsg").textContent="\uC11C\uBC84\uC5D0 \uC5F0\uACB0 \uC911\u2026 (\uCC98\uC74C\uC5D4 1\uBD84\uCBE4 \uAC78\uB9B4 \uC218 \uC788\uC5B4\uC694)",le=Ga(eg+"/horror",{auth:{token:Ti},transports:["websocket","polling"],reconnectionAttempts:20}),le.on("connect",()=>{At.wantCode&&le.emit("join",At.wantCode)}),le.on("connect_error",()=>{rt("mpMsg").textContent="\uC11C\uBC84\uC5D0 \uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uD574 \uBCF4\uC138\uC694"}),le.on("rooms",t=>{rt("mpRooms").innerHTML=t.length?t.map(e=>'<button class="g" data-c="'+e.code+'">\uBC29 '+e.code+" \xB7 "+e.n+"\uBA85 \u2014 \uCC38\uAC00</button>").join(""):'<p class="muted">\uC9C0\uAE08 \uC5F4\uB9B0 \uBC29\uC774 \uC5C6\uC5B4\uC694. \uC0C8\uB85C \uB9CC\uB4E4\uC5B4 \uBCF4\uC138\uC694!</p>'}),le.on("joinErr",t=>{rt("mpMsg").textContent=t==="full"?"\uBC29\uC774 \uAF49 \uCC3C\uC5B4\uC694 (\uCD5C\uB300 6\uBA85)":"\uBC29 \uBC88\uD638\uB294 \uC22B\uC790 4\uC790\uB9AC\uC608\uC694"}),le.on("joined",t=>{At.on=!0,At.code=t.code,At.me=t.me,At.slot=t.s,At.host=!!t.host,At.nick=t.nick,Le("mp",!1),Le("intro",!1),Fi(),Fn||(At.host||Fh(il),br(),Fn=!0,Ro(1.06)),me("\u{1F465} \uBC29 "+t.code+"\uC5D0 \uB4E4\uC5B4\uC654\uC5B4\uC694"+(At.host?" (\uBC29\uC7A5)":"")+"<br>\uCE5C\uAD6C\uC5D0\uAC8C \uBC29 \uBC88\uD638\uB97C \uC54C\uB824 \uC8FC\uC138\uC694",3500),kf()}),le.on("roster",t=>{At.roster=t;let e=t.find(i=>i.id===At.me);e&&(At.host=!!e.host);for(let i of[...At.others.keys()])t.some(s=>s.s===i)||Jm(i);for(let i of t)i.id!==At.me&&Zm(i.s,i.nick);kf()}),le.on("host",()=>{At.host=!0,me("\u{1F451} \uBC29\uC7A5\uC774 \uB418\uC5C8\uB2E4 \u2014 \uC774\uC81C \uAD34\uBB3C\uC740 \uB0B4 \uD654\uBA74\uC5D0\uC11C \uACC4\uC0B0\uB41C\uB2E4",2500),kf()}),le.on("gone",t=>Jm(t)),le.on("p",t=>{let[e,i,s,r,o,l,c]=t;if(e===At.slot)return;let a=Zm(e,(At.roster.find(u=>u.s===e)||{}).nick);Object.assign(a,{rx:s/10,ry:r/10,yaw:o/100,lv:i,a:l&1,h:l>>1&1,e:l&4?1.1:1.6,c:l>>3&1,n:c/10}),!a.x&&!a.y&&(a.x=a.rx,a.y=a.ry)}),le.on("m",t=>_S(t)),le.on("ev",t=>gS(t)),le.on("chat",t=>{me("\u{1F4AC} <b>"+Ya(t.nick)+"</b>: "+Ya(t.t),3500);let e=At.others.get(t.s);e&&(e.bub&&e.model.remove(e.bub),e.bub=Eg("\u{1F4AC} "+t.t.slice(0,14)),e.bub.position.y=2.35,e.model.add(e.bub),e.bubT=4)}),le.on("disconnect",()=>{At.on&&me("\uC11C\uBC84 \uC5F0\uACB0\uC774 \uB04A\uACBC\uC5B4\uC694\u2026 \uB2E4\uC2DC \uC5F0\uACB0\uD558\uB294 \uC911",2500)})}var Ya=n=>String(n).replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]);function kf(){rt("mpChip").style.display=At.on?"":"none",rt("mpChip").textContent="\u{1F465} \uBC29 "+At.code+" \xB7 "+At.roster.length+"\uBA85"+(At.host?" \u{1F451}":""),rt("restartB").style.display=At.on&&!At.host?"none":""}function Ws(n){At.on&&le&&le.emit("ev",n)}function gS(n){let t=At.others.get(n.f),e=t?t.nick:"\uB204\uAD70\uAC00";if(n.t==="noise"&&$n())us.push({x:n.x,y:n.y,r:n.r,t:.3});else if(n.t==="shout"){if($n()){us.push({x:n.x,y:n.y,r:15,t:.3});for(let i of cn)i.kind==="sci"&&Math.hypot(i.x-n.x,i.y-n.y)<10&&(i.state="retreat",i.retreatT=18,i.pathT=0,i.path=[])}n.lv===Yt&&me("\u{1F4E2} "+Ya(e)+": \u300C\uC120\uC0DD\uB2D8!\u300D",1500)}else if(n.t==="fold"&&!$n()&&n.lv===Yt){let i=cn.find(s=>s.remote&&s.nid===n.mid);i&&Rg(i,n.p)}else if(n.t==="bc"&&!$n()&&!ye)cd();else if(n.t==="stairs"&&$n()&&n.lv===Yt)me("\u{1F465} "+Ya(e)+" \uB2D8\uC774 \uACC4\uB2E8\uC744 \uCC3E\uC558\uB2E4! \uBAA8\uB450 \uD568\uAED8 \uB0B4\uB824\uAC04\uB2E4",2500),Ch();else if(n.t==="dead")me("\u2620\uFE0F "+Ya(e)+" \u2014 "+(So[n.rule]?So[n.rule].why.slice(0,40)+"\u2026":"\uC8FD\uC5C8\uB2E4"),3e3);else if(n.t==="thrown"&&n.lv===Yt){let i=n.k==="broom"?fh():new Et(new oe(.07,.015,.14),Xt({color:546}));Rt.add(i),ja.push({obj:i,sx:n.sx,sy:n.sy,ex:n.ex,ey:n.ey,t:0,dur:n.dur,landed:!1,remote:!0})}}function xS(n){if(!At.on||!le)return;let t=performance.now();if(At.sendT-=n,At.sendT<=0){At.sendT=.2;let e=(en?1:0)|(pe?2:0)|(Xa<1.3?4:0)|(mo()?8:0),i=[Yt,Math.round(q.x*10),Math.round(q.y*10),Math.round(Fe*100)%629,e,Math.round((q.noise||0)*10)],s=i.join();(s!==At.lastS||t-At.lastSt>3e3)&&(At.lastS=s,At.lastSt=t,le.volatile.emit("s",i))}if(At.host&&(At.monT-=n,At.monT<=0)){At.monT=.25;let e=[Yt,ln==="class"?1:0,Math.ceil(mn),ci];for(let s of cn)Ym[s.kind]&&e.push(s.nid,Ym[s.kind],Math.round(s.x*10),Math.round(s.y*10),(Math.round(Math.atan2(s.fx,s.fy)/(Math.PI*2)*64)+64)%64,Tg.indexOf(s.kind==="sci"&&s.state==="lock"?"wander":s.state));let i=e.join();(i!==At.lastM||t-At.lastMt>2e3)&&(At.lastM=i,At.lastMt=t,le.volatile.emit("m",e))}}function _S(n){if($n()||!Fn)return;let t={lv:n[0],ph:n[1],pt:n[2],pd:n[3],m:[]};for(let s=4;s+5<n.length;s+=6){let r=n[s+4]/64*Math.PI*2;t.m.push([n[s],n[s+1],n[s+2]/10,n[s+3]/10,Math.sin(r),Math.cos(r),n[s+5]])}if(t.lv!==Yt&&!yo){yo=!0,rt("fade").classList.add("show"),setTimeout(()=>{Fh(t.lv?gg(t.lv):il),Ce.deep=Math.max(Ce.deep||0,Yt),el(),br(),rt("floorBig").textContent=Lo(Yt),rt("floorBig").classList.add("show"),setTimeout(()=>{rt("fade").classList.remove("show"),yo=!1},400),setTimeout(()=>rt("floorBig").classList.remove("show"),2600)},700);return}let e=t.ph?"class":"break";e!==ln&&(e==="class"?Ro():(Ro(1.06),Co(null))),ln==="break"&&mn>10&&t.pt<=10&&e==="break"&&(Mg(),me("\u26A0\uFE0F \uACE7 \uC218\uC5C5 \uC885\uC774 \uC6B8\uB824\uC694! \uAD50\uC2E4\uB85C \uB3CC\uC544\uAC00\uC138\uC694")),ln=e,Math.abs(mn-t.pt)>1.2&&(mn=t.pt),ci=t.pd;let i=new Set;for(let[s,r,o,l,c,a,u]of t.m){i.add(s);let h=cn.find(d=>d.remote&&d.nid===s);h||(h=ai(mS[r],o,l),h.nid=s,h.remote=!0),h.tx=o,h.ty=l,h.fx=c,h.fy=a;let f=Tg[u]||"wander";h.kind==="monitor"&&f!==h.state&&Is(h.model,f==="chase"),h.kind==="doll"&&f==="hunt"&&h.state!=="hunt"&&Math.hypot(o-q.x,l-q.y)<18&&Sr("\uB370\uCE7C\uCF54\uB9C8\uB2C8?",.2,.75,.7),h.kind==="sci"&&h.state==="lock"||(h.state=f)}for(let s of cn.slice())s.remote&&!i.has(s.nid)&&po(s)}function yS(n){for(let t of At.others.values()){let e=qf(t);if(t.model.visible=e,!e)continue;let i=t.x,s=t.y;t.x+=(t.rx-t.x)*Math.min(1,n*10),t.y+=(t.ry-t.y)*Math.min(1,n*10);let r=Math.hypot(t.x-i,t.y-s)/Math.max(n,.001);t.walk+=n*Math.min(14,r*4),t.model.position.set(t.x*k,t.e<1.3?-.35:0,t.y*k),t.model.rotation.y=t.yaw+Math.PI,Ia(t.model,t.walk,1,r>.3?.5:0),t.model.userData.head.rotation.x=0,t.bub&&(t.bubT-=n,t.bubT<=0&&(t.model.remove(t.bub),t.bub=null))}}var zf=(n,t)=>!Kn(n,t)&&Je(n,t)!==1&&(Yt||Je(n,t)===7||Je(n,t)===8||Je(n,t)===0&&n>24||Io(n,t)===Lh);function $m(n,t,e){let i=n.model.userData;if(!(n.remote&&n.state!=="lock")){if(n.state==="retreat"){if(n.retreatT-=e,n.pathT<=0){n.pathT=1;let s=Yt?Vs():[50.5,22.5];n.path=Ni(n.x,n.y,s[0],s[1],zf)||[]}return Os(n,.9,e),n.retreatT<=0&&(n.state="wander"),!1}}if(n.state==="lock"){n.lockT+=e,hs=!0,n.fx=q.x-n.x,n.fy=q.y-n.y;let s=Math.hypot(n.fx,n.fy)||1;if(n.fx/=s,n.fy/=s,n.lockT>1.1){let r=Math.min(1,(n.lockT-1.1)*.8);$f(-n.fx*1.6*e*r,-n.fy*1.6*e*r)}return n.lockT>3.4||t<.7?(hs=!1,ks("sci",n),!0):!1}if(!n.remote&&(n.pathT<=0||!n.path||!n.path.length)){n.pathT=4;let s=bg();zf(s[0],s[1])&&(n.path=Ni(n.x,n.y,s[0],s[1],zf)||[])}if(n.remote||Os(n,.55,e),n.state==="retreat")return!1;if(t<6.5&&!pe&&en){let s=-Math.sin(Fe),r=-Math.cos(Fe),o=(n.x-q.x)/(t||1),l=(n.y-q.y)/(t||1),c=s*o+r*l<-.35,a=q.noise>.7;(c&&a||q.noise>5)&&(n.state="lock",n.lockT=0,hs=!0,n.remote&&(n.localLock=!0),Ge(.4,.6,1800,li(n.x,n.y),8),me("\u{1F9EA} \uC2DC\uD5D8\uAD00\uC774 \uB098\uB97C \uAC00\uB9AC\uCF30\uB2E4\u2026 \uBAB8\uC774 \uC6C0\uC9C1\uC774\uC9C0 \uC54A\uB294\uB2E4!<br><b>\u{1F4E2} \uC120\uC0DD\uB2D8! \uC744 \uC678\uCCD0!</b>",2600))}return!1}function Ag(){if(!Fn||!en||yr())return;Fi(),Sr("\uC120\uC0DD\uB2D8!",1.1,1.05,1),us.push({x:q.x,y:q.y,r:15,t:.3}),q.noise=8,Ws({t:"shout",x:q.x,y:q.y,lv:Yt});let n=!1;for(let t of cn)t.kind==="sci"&&Math.hypot(t.x-q.x,t.y-q.y)<10&&t.state!=="retreat"&&(t.state="retreat",t.retreatT=18,t.pathT=0,t.path=[],n=!0);n&&(hs=!1,me("\uBD88\uAF43\uC774 \uAEBC\uC9C0\uB354\uB2C8\u2026 \uACFC\uD559\uC2E4 \uAD34\uBB3C\uC774 \uB4F1\uC744 \uB3CC\uB824 \uC0AC\uB77C\uC84C\uB2E4",2400))}function cd(){let n=Yt?Vs():[1.5,12.5];if(ye={t:0,exp:0,tx:n[0],ty:n[1],pulled:!1},$n()&&Ws({t:"bc"}),qt){let t=qt.currentTime;[523,659,784,1047].forEach((e,i)=>zs(e,t+i*.35,1.2,.12))}setTimeout(()=>{ye&&Sr("\uD559\uC0DD \uC5EC\uB7EC\uBD84\uAED8 \uC54C\uB9BD\uB2C8\uB2E4. \uC9C0\uAE08 \uC989\uC2DC \uD558\uB358 \uC77C\uC744 \uBA48\uCD94\uACE0, \uB2F4\uC784 \uC120\uC0DD\uB2D8\uC744 \uB530\uB77C \uBC29\uC1A1\uC2E4\uB85C \uBAA8\uC5EC \uC8FC\uC2ED\uC2DC\uC624.",.6,.8,1)},1500),rt("earB").style.display="flex",document.body.classList.add("bcast")}function Yf(){if(ye=null,rt("earB").style.display="none",document.body.classList.remove("bcast"),window.speechSynthesis)try{speechSynthesis.cancel()}catch{}}function vS(n){if(!ye){$n()&&xe.rules.includes("bc")&&ln==="break"&&ci>=Xf&&mn<Bh(ci)-12&&mn>14&&(Xf=ci+2+(Math.random()*2|0),cd());return}if(ye.t+=n,ye.t>1.5&&!Mr?ye.exp+=n:ye.exp=Math.max(0,ye.exp-n*.5),ye.pulled=ye.exp>1.6,rt("bcTxt").textContent=Mr?"\u{1F649} \uADC0\uB97C \uB9C9\uC558\uB2E4\u2026 (\uBC29\uC1A1 "+Math.max(0,12-ye.t).toFixed(0)+"\uCD08)":ye.pulled?"\u2026\uBC29\uC1A1\uC2E4\uB85C\u2026 \uAC00\uC57C \uD574\u2026":"\u{1F4E2} \uC9C0\uC9C0\uC9C1\u2026 \uBC29\uC1A1\uC774 \uB098\uC628\uB2E4! \uADC0\uB97C \uB9C9\uC544!",ye.exp>5){Yf(),ks("bc",null);return}ye.t>12&&(Yf(),me("\uBC29\uC1A1\uC774 \uB05D\uB0AC\uB2E4\u2026",1500))}var Zf=0;function kh(n){if(!xe.rules||!xe.rules.includes(n)||Zf>0||!en)return;Zf=18;let t=Vs(),e=ai("hak",t[0],t[1]);e.life=16,e.why=n==="run"?"hall":"phone",Sr("\uAC70\uAE30! \uAD50\uCE59 \uC704\uBC18\uC774\uB2E4!",.5,.9,1),me("\u{1F4E2} \u300C"+Th[n]+"\u300D \uC704\uBC18!<br>\uD559\uC0DD\uC8FC\uC784\uC774 \uC628\uB2E4 \u2014 \uAD50\uC2E4\uC774\uB098 \uC0AC\uBB3C\uD568\uC73C\uB85C \uD53C\uD574!",3e3)}function Jf(){let n=["\uC218\uC5C5 \uC885\uC774 \uC6B8\uB9AC\uBA74 \uBC18\uB4DC\uC2DC \uAD50\uC2E4 \uC548\uC5D0 \uC788\uB294\uB2E4"].concat((xe.rules||[]).filter(t=>Th[t]).map(t=>Th[t]));rt("ruleBoard").innerHTML="<b>\u{1F4CB} "+Lo(Yt)+"\uC758 \uAD50\uCE59</b>"+n.map((t,e)=>"<div>"+(e+1)+". "+t+"</div>").join(""),rt("ruleBoard").classList.add("show"),clearTimeout(Jf.t),Jf.t=setTimeout(()=>rt("ruleBoard").classList.remove("show"),6500)}var us=[],Km=0;function Sr(n,t,e,i){if(me("\u300C"+n+"\u300D",1600),!(!window.speechSynthesis||performance.now()-Km<1500)){Km=performance.now();try{let s=new SpeechSynthesisUtterance(n);s.lang="ko-KR",s.pitch=t,s.rate=e,s.volume=i,speechSynthesis.cancel(),speechSynthesis.speak(s)}catch{}}}function MS(){if(!qt)return;let n=qt.currentTime;for(let[t,e]of[[0,.35],[.5,1.2]]){let i=qt.createOscillator(),s=qt.createGain(),r=qt.createOscillator(),o=qt.createGain();i.frequency.value=2900,r.frequency.value=38,o.gain.value=180,r.connect(o),o.connect(i.frequency),s.gain.setValueAtTime(0,n+t),s.gain.linearRampToValueAtTime(.35,n+t+.03),s.gain.setValueAtTime(.35,n+e-.05),s.gain.linearRampToValueAtTime(0,n+e),i.connect(s),s.connect(as),i.start(n+t),r.start(n+t),i.stop(n+e+.05),r.stop(n+e+.05)}}function hd(){if(!Fn||!en||yr()||pe||hs||qe.phone+qe.broom<=0)return;let n=qe[vr]>0?vr:qe.broom>0?"broom":"phone";qe[n]--,ls(),Fi(),n==="phone"&&Yt&&kh("phone");let t=-Math.sin(Fe),e=-Math.cos(Fe),i=.5;for(;i<8;)if(i+=.1,Kn(Math.floor(q.x+t*i),Math.floor(q.y+e*i))){i-=.3;break}let s=n==="broom"?fh():new Et(new oe(.07,.015,.14),Xt({color:546,roughness:.3,metalness:.4}));s.castShadow=!0,Rt.add(s),ja.push({obj:s,sx:q.x,sy:q.y,ex:q.x+t*i,ey:q.y+e*i,t:0,dur:.25+i*.06,landed:!1}),Ws({t:"thrown",k:n,sx:q.x,sy:q.y,ex:q.x+t*i,ey:q.y+e*i,dur:.25+i*.06,lv:Yt}),Ge(.15,.2,500,0,2)}function SS(n){for(let t of ja){if(t.landed)continue;t.t+=n;let e=Math.min(1,t.t/t.dur);t.obj.position.set((t.sx+(t.ex-t.sx)*e)*k,1.4*(1-e)+Math.sin(e*Math.PI)*.8+.01,(t.sy+(t.ey-t.sy)*e)*k),t.obj.rotation.x+=n*12,t.obj.rotation.y+=n*7,e>=1&&(t.landed=!0,t.obj.rotation.set(0,Math.random()*3,0),t.obj.position.y=.01,Ge(.25,.9,1800,li(t.ex,t.ey),1.5),Ge(.2,.6,400,li(t.ex,t.ey),2),us.push({x:t.ex,y:t.ey,r:14,t:.3}),t.remote||Ws({t:"noise",x:t.ex,y:t.ey,r:14}))}}var Hf=0;function bS(n){Hf-=n,Hf<=0&&rt("talk").classList.remove("show");for(let t of Yt===0?sd:xe.npcs||[]){let e=Math.hypot(t.px-q.x,t.py-q.y);if(t.model.userData.standing&&e<6){let r=Math.atan2(q.x-t.px,q.y-t.py);t.model.rotation.y+=((r-t.model.rotation.y+Math.PI*3)%(Math.PI*2)-Math.PI)*Math.min(1,n*4)}let i=t.model.userData.head,s=e<3.5?Math.max(-1,Math.min(1,Math.atan2(t.px-q.x,t.py-q.y))):0;if(i.rotation.y+=(s-i.rotation.y)*Math.min(1,n*3),e<1.4&&co!==t){co=t;let r=t.lines[t.i++%t.lines.length];rt("talkN").textContent=t.name,rt("talkB").textContent=r,rt("talk").classList.add("show"),Hf=5}}co&&Math.hypot(co.px-q.x,co.py-q.y)>2.2&&(co=null)}function go(n,t){return n.tw=(n.tw||0)-t,n.tw<=0&&Math.random()<t*.7&&(n.tw=.18+Math.random()*.25),n.tw>0?Math.sin(Xe*55+n.nid)*.35:0}var Qm=new z,TS=new z(0,1,0),Z2=new zn;function ES(n,t,e){let i=t.userData;Ze&&Ze.m===n&&Ze.grip?(t.position.copy(Ze.grip),t.lookAt(Ze.hingeMid),Mf(t,Xe,!1,Math.min(1,Ze.t*3))):(t.position.set(n.x*k,.3+(n.state==="hunt"?Math.abs(Math.sin(Xe*14))*.2:0),n.y*k),t.rotation.set(0,Math.atan2(n.fx,n.fy),0),Mf(t,Xe*(n.state==="hunt"?2.2:.8)+go(n,e)*3,!0,Math.max(0,go(n,0)*1.5)));let s=t.localToWorld(Qm.set(0,.05,-.8)).clone(),r=n.trail;if(!r.length||r[0].distanceTo(s)>.5?(r.unshift(s.clone()),r.length>27&&r.pop()):r[0].copy(s),r.length===1)for(let o=1;o<6;o++)r.push(s.clone().add(new z(-Math.sin(t.rotation.y),.05*o,-Math.cos(t.rotation.y)).multiplyScalar(.4*o)));n.trailG.children.forEach((o,l)=>{let c=r[l],a=r[l+1];if(!c||!a){o.visible=!1;return}let u=c.distanceTo(a);if(u<.01){o.visible=!1;return}o.visible=!0,o.position.copy(c).add(a).multiplyScalar(.5),o.position.y=Math.max(o.position.y,.42+l*.02),o.quaternion.setFromUnitVectors(TS,Qm.copy(a).sub(c).normalize()),o.scale.set(1.9+l*.03,u+.15,1.9+l*.03)})}var Ze=null,ho=Xt({map:N0(),roughness:.9}),is=new Ot;is.visible=!1;Rt.add(is);var ud=4,Ih=[],fd=[];{let n=is;for(let t=0;t<ud;t++){let e=new Ot;n.add(e);let i=new Et(new oe(1,.05,1),[ho,ho,ho,ho,ho,ho]);i.castShadow=i.receiveShadow=!0,e.add(i),Ih.push(e),fd.push(i),n=e}}var cs=new Et(new _e(1,1),new An({color:131586}));cs.rotation.x=-Math.PI/2;cs.visible=!1;Rt.add(cs);function wS(n,t){if(Yt){let e=Je(n,t);return e===1?os.wood:e===3?os.woodDark:mg}return os[og(n,t)]||os.vinyl}function Gf(n){let t=Math.floor(n.target?n.target[0]:n.x),e=Math.floor(n.target?n.target[1]:n.y),i=(c,a)=>{let u=0;for(;u<6&&!Kn(t+c*(u+1),e+a*(u+1));)u++;return u},s=i(1,0)+i(-1,0)>=i(0,1)+i(0,-1),r,o;if(s?(r=e-i(0,-1),o=e+i(0,1)):(r=t-i(-1,0),o=t+i(1,0)),o-r>4){let c=s?e:t;r=Math.max(r,c-2),o=Math.min(o,c+2)}let l={axisX:s,a0:r,a1:o,c:(s?t:e)+.5,sgn:Math.random()<.5?1:-1,tx:t,ty:e};Ws({t:"fold",mid:n.nid,p:l,lv:Yt}),Rg(n,l)}function Rg(n,t){let{axisX:e,a0:i,a1:s,tx:r,ty:o,sgn:l}=t,c=3.4,a=t.c,u=a-l*c/2,h=(i+s+1)/2,f=(s-i+1)*k,d=c*k/ud;e?(is.position.set(u*k,.03,h*k),is.rotation.set(0,l*Math.PI/2,0)):(is.position.set(h*k,.03,u*k),is.rotation.set(0,l>0?0:Math.PI,0)),is.visible=!0;let g=wS(r,o);Ih.forEach((p,m)=>{p.position.set(0,0,m?d:0),p.rotation.set(0,0,0)}),fd.forEach(p=>{p.scale.set(f,1,d),p.position.set(0,0,d/2),p.material[2]=g}),cs.scale.set(e?c*k:f,e?f:c*k,1),cs.visible=!1,cs.position.set(e?a*k:h*k,.004,e?h*k:a*k),cs.rotation.set(-Math.PI/2,0,0);let _=e?new z(u*k,.4,h*k):new z(h*k,.4,u*k);Ze={m:n,t:0,killed:!1,axisX:e,a0:i,a1:s,c:a,L:c,x:r+.5,y:o+.5,hingeMid:_,grip:null,start:n.model.position.clone()},Sr("\uB370\uCE7C\uCF54\uB9C8\uB2C8?",.2,.75,1)}function Cg(){if(is.visible=!1,cs.visible=!1,Ze){let n=Ze.m;n.state="wander",n.path=[],n.alertT=0,n.target=null}Ze=null}function Pg(n){if(!Ze)return;let t=Ze;t.t+=n;let e=t.t,i=Math.hypot(t.x-q.x,t.y-q.y),s=e<.45?0:e<.8?(e-.45)/.35:e<1.6?1:e<2.3?1-(e-1.6)/.7:0,r=s*s*(3-2*s),o=r*2.3,l=[.42,.25,.18,.15];Ih.forEach((a,u)=>{a.rotation.x=-o*l[u]-(e<.45?Math.sin(e*60)*.015:0)}),cs.visible=o>.08;let c=Ih[ud-1];if(t.grip=c.localToWorld(new z(0,.12,fd[0].scale.z)),e<.45){let a=t.grip.clone();t.grip=t.start.clone().lerp(a,Math.min(1,e/.3))}if(e>.3&&e-n<=.3&&(Ge(.25,1.3,140,li(t.x,t.y),1.2),Ge(.15,.8,2200,li(t.x,t.y),1),i<14&&(AS(),Za=.25)),e>.45&&e-n<=.45&&(Ge(.7,.9,600,li(t.x,t.y),.5),Ge(.5,.6,3500,li(t.x,t.y),.7)),!t.killed&&o>1){t.killed=!0,Za=i<10?.4:0;let a=t.axisX?q.y:q.x,u=t.axisX?q.x:q.y;if(!pe&&a>t.a0-.2&&a<t.a1+1.2&&Math.abs(u-t.c)<t.L/2+.3){ks("run",null);return}}e>2.35&&Cg()}function AS(){let n=rt("tak");n.classList.remove("show"),n.offsetWidth,n.classList.add("show")}var Za=0;function $f(n,t){let i=(s,r)=>Kn(Math.floor(s-.28),Math.floor(r-.28))||Kn(Math.floor(s+.28),Math.floor(r-.28))||Kn(Math.floor(s-.28),Math.floor(r+.28))||Kn(Math.floor(s+.28),Math.floor(r+.28))||Je(s|0,r|0)===2&&r<1.75&&s>15.9&&s<22.1;i(q.x+n,q.y)||(q.x+=n),i(q.x,q.y+t)||(q.y+=t)}function Ig(){for(let n of tl)if(Math.hypot(n[0]+.5+n[2]*.6-q.x,n[1]+.5+n[3]*.6-q.y)<1)return n;return null}function Lg(){if(!en||yr()||!Fn)return;if(pe)return dd();let n=Ig();n&&(pe=n,Qa=0,q.back=[q.x,q.y,Fe],q.x=n[0]+.5-n[2]*.25,q.y=n[1]+.5-n[3]*.25,Fe=Math.atan2(-n[2],-n[3]),Gs=0,Ge(.15,.35,300),rt("vent").classList.add("show"))}function dd(){pe&&(q.x=q.back[0],q.y=q.back[1],pe=null,Ge(.15,.35,300),rt("vent").classList.remove("show"))}function RS(n){let t=Je(q.x|0,q.y|0)===2||q.x>15&&q.x<23&&q.y<11&&q.y>9.5,e=-Math.cos(Fe),i=Je(q.x|0,q.y|0)===2&&q.y<7&&e<-.6&&Math.abs(Gs)<.55&&!pe;if(Qt.hist.push({x:q.x,y:q.y,yaw:Fe,eye:Xa}),Qt.hist.length>90&&Qt.hist.shift(),Qt.st==="broken"){Qt.cd-=n,Mi.visible=!1,Qt.cd<=0&&!t&&(Qt.st="normal",Qt.t=0,Eo.visible=!1,Is(Mi,!1));return}if(Mi.visible=t,Qt.st==="normal"||Qt.st==="lag"){Qt.t=i?Qt.t+n:Math.max(0,Qt.t-n*1.5),Qt.st=Qt.t>1.3?"lag":"normal";let o=Qt.st==="lag"?Qt.hist[Math.max(0,Qt.hist.length-1-24)]:Qt.hist[Qt.hist.length-1];Qt.pose=o,Qt.t>2.7&&(Qt.st="stare",Qt.t=0)}else Qt.t+=n;let s=Qt.pose;Mi.position.set(s.x*k,0,(2-s.y)*k),Mi.rotation.y=-s.yaw;let r=Mi.userData.head;if(Qt.st==="stare"||Qt.st==="grin"){let o=new z;if(we.getWorldPosition(o),r.lookAt(o),Qt.st==="grin"&&r.rotateZ(Math.sin(Qt.t*3)*.08+.25),Qt.st==="stare"&&Qt.t>.9)Qt.st="grin",Qt.t=0,Is(Mi,!0),Ge(.6,.25,900,0,4);else if(Qt.st==="grin"&&Qt.t>.9){Qt.st="broken",Qt.cd=45,Eo.visible=!0,hS(),Mi.visible=!1;let l=ai("mirror",Math.min(21.5,Math.max(16.5,s.x)),1.9);Qt.chaser=l,me("\uAC70\uC6B8\uC774 \uAE68\uC84C\uB2E4! \uB3C4\uB9DD\uCCD0!",2200)}}else r.rotation.set(-Gs*.6,0,0)}function ks(n,t){en=!1,On={rule:n,m:t},Si=0,rt("toast").style.opacity=0,cS(),navigator.vibrate&&navigator.vibrate([200,80,300]),pe&&dd(),Co(null),Ws({t:"dead",rule:n});let e=!Ce.rules.includes(n);e&&Ce.rules.push(n),Ce.deaths++,n==="run"&&(Ce.folds=(Ce.folds||0)+1),el(),Ka(0),n==="run"&&Ze&&PS(),On.show=()=>{rt("deadWhy").textContent=So[n].why,rt("deadRule").textContent="\u{1F4D3} "+So[n].text,rt("deadNew").textContent=e?"\uC0C8 \uADDC\uCE59\uC774 \uC218\uCCA9\uC5D0 \uC801\uD614\uB2E4.":"\uC774\uBBF8 \uC54C\uACE0 \uC788\uB358 \uADDC\uCE59\uC774\uB2E4\u2026",Le("dead",!0)},On.at=n==="run"&&ss?3:1.4}var ss=null,CS=()=>Xt({map:z0(7+(Ce.folds||0)),transparent:!0,roughness:.9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});function PS(){let n=Ze,t=Yt?xe.group:nl,e=CS(),i,s,r;if(n.axisX){let a=q.y-n.a0<n.a1+1-q.y;i=new z(q.x*k,1,(a?n.a0:n.a1+1)*k+(a?.015:-.015)),s=a?0:Math.PI,r=new z(0,0,a?1:-1)}else{let a=q.x-n.a0<n.a1+1-q.x;i=new z((a?n.a0:n.a1+1)*k+(a?.015:-.015),1,q.y*k),s=a?Math.PI/2:-Math.PI/2,r=new z(a?1:-1,0,0)}let o=new Et(new _e(1.15,1.9),e);o.position.copy(i),o.rotation.y=s,o.rotation.z=(Math.random()-.5)*.1,t.add(o);let l=new Et(new _e(1.15,1.9),e);l.rotation.set(-Math.PI/2,0,s),l.position.set(i.x+r.x*1,.012,i.z+r.z*1),t.add(l);let c=n.axisX?new z(1,0,0):new z(0,0,1);c.dot(new z(-Math.sin(Fe),0,-Math.cos(Fe)))>0&&c.negate(),ss={from:we.position.clone(),to:i.clone().addScaledVector(r,3.4).addScaledVector(c,.8).setY(1.55),look:i.clone().setY(.95),q0:we.quaternion.clone()}}var Dg=n=>Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0");function IS(n){rt("noteT").textContent=fo[n].t,rt("noteB").textContent=fo[n].b,Le("note",!0)}var Xe=0,jm=performance.now(),tg=!1,Vf=0,Sh=0;function Ng(){let n=performance.now(),t=Math.min(.05,(n-jm)/1e3);if(jm=n,Xe+=t,Fn&&en&&!yr()&&pS(t),Fn&&!en){if(Si+=t,On&&On.show&&Si>=On.at){let e=On.show;On.show=null,e()}Ze&&On&&On.rule==="run"&&Pg(t)}if(q){Xa+=((pe?1.55:Ui?1.12:1.6)-Xa)*Math.min(1,t*8);let i=Math.hypot(an.x,an.y)>.15||Sn.w||Sn.a||Sn.s||Sn.d||Sn.arrowup||Sn.arrowdown,s=i&&!pe?Math.sin(Wa*2)*.025:0;Za>0&&(Za-=t);let r=Za>0?(Math.random()-.5)*.05:0;if(we.position.set(q.x*k+r,Xa+s+r,q.y*k),we.rotation.set(0,0,0),we.rotateY(Fe),we.rotateX(Gs),ss&&!en){let h=Math.min(1,Math.max(0,(Si-.6)/1.3)),f=h*h*(3-2*h);we.position.lerpVectors(ss.from,ss.to,f);let d=new Me().lookAt(we.position,ss.look,new z(0,1,0)),g=new zn().setFromRotationMatrix(d);we.quaternion.slerpQuaternions(ss.q0,g,f)}Ff.position.y=-.2+s*.6,Ff.position.x=.12+(i?Math.cos(Wa)*.008:0),hi.intensity=pe?0:30*(Math.random()<.004?.2:1),Ff.visible=!pe;for(let h of cn){let f=h.model;f.position.set(h.x*k,0,h.y*k);let d=Math.atan2(h.fx,h.fy);if(f.rotation.y+=((d-f.rotation.y+Math.PI*3)%(Math.PI*2)-Math.PI)*Math.min(1,t*6),h.kind==="doll")ES(h,f,t);else if(h.kind==="monitor"){let g=f.userData,_=h.state==="chase",p=Math.floor(Xe*(_?10:6))/(_?10:6),m=go(h,t);Ia(f,p,_?11:3.5,_?.75:.3),g.head.rotation.set(.1+m*.4,m,.55+Math.sin(p*1.7)*.2+m),g.upper.rotation.x=(_?.55:.32)+Math.sin(p*3)*.04;for(let y of g.arms)y.rotation.x=_?-1.25+Math.sin(p*14+y.position.x*9)*.25:.25+Math.sin(p*2+y.position.x*5)*.08;for(let y of g.elbows)y.rotation.x=_?-.3+m:-.05}else if(h.kind==="hak"){let g=f.userData,_=go(h,t);Ia(f,Math.floor(Xe*8)/8,6,.55),g.arms[1].rotation.x=-.9+Math.sin(Xe*6)*.7,g.head.rotation.set(_*.5,0,Math.sin(Xe*1.3)*.15+_),g.upper.rotation.x=.3+Math.abs(Math.sin(Xe*3))*.08}else if(h.kind==="sci"){let g=f.userData;for(let y of g.smokes)y.t+=t*.3,y.t>1&&(y.t-=1),y.sp.position.set(Math.sin(y.t*6+y.sp.id)*.15,2.75+y.t*1.1,0),y.sp.material.opacity=Math.sin(y.t*Math.PI)*.75,y.sp.scale.setScalar(.35+y.t*.5);g.hairBall.rotation.y+=t*.6,g.hairBall.position.y=2.05+Math.sin(Xe*1.3)*.04;let _=h.state==="lock",p=h.state==="retreat",m=p?.05:_?1+h.lockT*.9:1+Math.sin(Xe*9)*.1;g.flame.scale.set(m,m*(_?1.6:1),m),g.inner.visible=!p,g.light.intensity=p?0:_?3+h.lockT*2:1.6,_?g.arms[1].rotation.x=-1.4:g.arms[1].rotation.x=Math.sin(Xe)*.1,f.position.y=Math.abs(Math.sin(Xe*3))*.03}else if(h.kind==="pe"){let g=f.userData,_=go(h,t);g.head.rotation.set(_*.6,Math.sin(Xe*.6)*.3,.35+Math.sin(Xe*.8)*.25+_),g.arms[1].rotation.x=qa?-2.4:.05+Math.sin(Xe*1.1)*.06,g.arms[0].rotation.x=.05+Math.sin(Xe*.9+1)*.08,g.upper.rotation.x=.38+Math.sin(Xe*.7)*.05}else if(h.kind==="ball")f.userData.ball.rotation.set(0,0,0),f.rotation.y=Math.atan2(h.fx,h.fy),f.userData.ball.rotation.x=h.roll||0,f.position.y=Math.abs(Math.sin(Xe*9+h.x))*.25;else{Ia(f,Xe,13,.8),f.userData.head.lookAt(we.position),f.userData.head.rotateZ(.5+go(h,t)*2);for(let g of f.userData.arms)g.rotation.x=-.6+Math.sin(Xe*20+g.position.x*9)*.6}}let o=innerWidth<innerHeight?80:70,l=(Qt.st==="stare"||Qt.st==="grin")&&en?o*.55:o;Math.abs(we.fov-l)>.1&&(we.fov+=(l-we.fov)*Math.min(1,t*(l<we.fov?1.2:5)),we.updateProjectionMatrix()),yS(t),xS(t);let c=ln==="class"?1:0;Ah.intensity+=(c*9-Ah.intensity)*Math.min(1,t*3);for(let h of fg)h.material=c?cg:ed;if(Yt)for(let h of xe.flick)h.t-=t,h.t<0&&(h.on=!h.on,h.t=h.on?.6+Math.random()*5:.03+Math.random()*.2),h.p.intensity=h.on===!1?.3:h.base;for(let h of ug)h.t-=t,h.t<0&&(h.on=!h.on,h.t=h.on?.5+Math.random()*4:.04+Math.random()*.25),h.p.intensity=h.on===!1?.2:h.base,h.l.material.emissiveIntensity=h.on===!1?.1:1.4;for(let h in _r){let f=_r[h];f.visible&&(f.material.emissiveIntensity=.6+Math.sin(Xe*3)*.4)}if($a.rotation.y+=t,On&&On.m&&Si<1.4){let h=On.m.model,f=new z(0,0,-1).applyQuaternion(we.quaternion),d=h.userData.faceY||1.7,g=.42-Si*.08;if(h.position.set(we.position.x+f.x*g,we.position.y-d+f.y*g+(Math.random()-.5)*.02,we.position.z+f.z*g),h.rotation.set(0,Fe,0),h.userData.head&&h.userData.head.rotation.set(0,0,.3),h.userData.head){h.updateMatrixWorld(!0);let _=new z;h.userData.head.getWorldPosition(_);let p=we.position.clone().addScaledVector(f,On.m.kind==="monitor"?.4-Si*.06:.5-Si*.08);h.position.add(p.sub(_))}hi.intensity=Si<.1?120:30}let a=ln==="break"?Bh(ci):Sg;rt("bellTxt").textContent=ci+"\uAD50\uC2DC \xB7 "+(ln==="break"?"\uC26C\uB294 \uC2DC\uAC04":"\uC218\uC5C5 \uC2DC\uAC04"),rt("bell").querySelector("small").textContent=Dg(Math.max(0,mn))+(ln==="break"&&mn<10?"  \u26A0\uFE0F \uACE7 \uC885\uC774 \uC6B8\uB824\uC694":"");let u=rt("bar").firstElementChild;u.style.width=Math.max(0,mn/a*100)+"%",u.style.background=ln==="class"?"#c33":mn<10?"#fb3":"#9ad",rt("ventTxt").textContent=pe?"\uC0AC\uBB3C\uD568 \uC548 \xB7 \uC228 \uCC38\uAE30 "+Math.max(0,8-Qa).toFixed(1)+"\uCD08":"",rt("classTxt").style.opacity=ln==="class"&&mo()&&en?1:0}Oi.render(Rt,we),Fn&&!tg&&(Vf++,Sh+=t,Sh>4&&(Vf/Sh<24&&(tg=!0,Oi.setPixelRatio(1),Oi.shadowMap.enabled=!1,hi.castShadow=!1,Rt.traverse(e=>{e.material&&[].concat(e.material).forEach(i=>i.needsUpdate=!0)}),jf()),Vf=0,Sh=0)),requestAnimationFrame(Ng)}requestAnimationFrame(Ng);function Ug(){if(!Fn)return;let n=Object.keys(So).map(e=>Ce.rules.includes(e)?'<div class="rule">'+So[e].text+"</div>":'<div class="rule" style="opacity:.35">??? (\uC544\uC9C1 \uBAA8\uB974\uB294 \uADDC\uCE59)</div>').join(""),t=Object.keys(fo).filter(e=>Ce.notes.includes(e)).map(e=>'<div class="rule n"><b>'+fo[e].t+"</b><br>"+fo[e].b.replace(/\n/g,"<br>")+"</div>").join("");rt("bookB").innerHTML="<p><b>\u{1F4CB} "+Lo(Yt)+"\uC758 \uAD50\uCE59</b></p>"+["\uC218\uC5C5 \uC885\uC774 \uC6B8\uB9AC\uBA74 \uBC18\uB4DC\uC2DC \uAD50\uC2E4 \uC548\uC5D0 \uC788\uB294\uB2E4"].concat((Yt?xe.rules:[]).map(e=>Th[e]).filter(Boolean)).map(e=>'<div class="rule n">'+e+"</div>").join("")+'<p><b>\uC54C\uC544\uB0B8 \uADDC\uCE59</b> <span class="muted">(\uC8FD\uC73C\uBA74\uC11C \uBC30\uC6B4\uB2E4)</span></p>'+n+"<p><b>\uC8FC\uC6B4 \uCABD\uC9C0</b> "+Ce.notes.length+"/"+Object.keys(fo).length+"</p>"+t+'<p class="muted">\uC8FD\uC740 \uD69F\uC218 '+Ce.deaths+" \xB7 \uAC00\uC7A5 \uAE4A\uC774 \uB0B4\uB824\uAC04 \uACF3: "+(Ce.deep?"\uC9C0\uD558 "+Ce.deep+"\uCE35":"1\uCE35")+"</p>",rt("acctLine").textContent=Ti?"\uB85C\uADF8\uC778: "+(Kf||"\uACC4\uC815")+" \xB7 \uC11C\uBC84\uC5D0 \uC800\uC7A5 \uC911":"\uAC8C\uC2A4\uD2B8 \xB7 \uC774 \uAE30\uAE30\uC5D0\uB9CC \uC800\uC7A5 \uC911",rt("logoutB").style.display=Ti?"":"none",Le("book",!0)}function pd(){if(!Fn||!en)return;let n=[["\u{1F4F1}","\uD578\uB4DC\uD3F0",qe.phone?"\uC2E0\uD638\uB294 \uC548 \uC7A1\uD788\uB294\uB370 \uCF1C\uC9C0\uAE30\uB294 \uD55C\uB2E4":"(\uB358\uC838 \uBC84\uB838\uB2E4)",qe.phone?[["\uC2DC\uACC4 \uBCF4\uAE30","clock"],[vr==="phone"?"\u2714 \uB358\uC9C8 \uBB3C\uAC74":"\uB358\uC9C8 \uBB3C\uAC74\uC73C\uB85C","selphone"]]:[]],["\u{1F9F9}","\uBE57\uC790\uB8E8 \xD7 "+qe.broom,"\uB358\uC9C0\uBA74 \uD070 \uC18C\uB9AC\uAC00 \uB098\uC11C \uB370\uCE7C\uCF54\uB9C8\uB2C8\uB97C \uAF88 \uC218 \uC788\uB2E4",qe.broom?[[vr==="broom"?"\u2714 \uB358\uC9C8 \uBB3C\uAC74":"\uB358\uC9C8 \uBB3C\uAC74\uC73C\uB85C","selbroom"]]:[]],["\u{1F455}","\uCCB4\uC721\uBCF5 \uC0C1\uC758",qe.peTop?"\uC785\uACE0 \uC788\uC74C":"\uC5C6\uC74C \u2014 \uAD50\uBB34\uC2E4 \uBD84\uC2E4\uBB3C \uC0C1\uC790?",[]],["\u{1F456}","\uCCB4\uC721\uBCF5 \uD558\uC758",qe.peBottom?"\uC785\uACE0 \uC788\uC74C":"\uC5C6\uC74C \u2014 \uAD50\uC2E4 \uB4A4\uCABD?",[]],["\u{1F511}","\uC9C0\uD558 \uACC4\uB2E8 \uC5F4\uC1E0",Hs||Yt?"\uC788\uC74C":"\uC5C6\uC74C \u2014 \uCCB4\uC721\uAD00 \uACE8\uB300 \uC544\uB798",[]],["\u{1F5FA}\uFE0F","A\uC870 \uD0D0\uC0C9 \uC9C0\uB3C4","\uC9C0\uB098\uAC04 \uACF3\uC774 \uC800\uC808\uB85C \uADF8\uB824\uC9C4\uB2E4",[["\uC9C0\uB3C4 \uBCF4\uAE30","map"]]],["\u{1F4D3}","\uCABD\uC9C0 "+Ce.notes.length+"\uC7A5 \xB7 \uADDC\uCE59 "+Ce.rules.length+"\uAC1C","",[["\uC218\uCCA9 \uBCF4\uAE30","book"]]]];rt("bagB").innerHTML=n.map(([t,e,i,s])=>'<div class="item"><span class="ic">'+t+"</span><div><b>"+e+"</b><small>"+i+'</small></div><div class="acts">'+s.map(([r,o])=>'<button data-a="'+o+'">'+r+"</button>").join("")+"</div></div>").join(""),Le("bag",!0)}rt("bagB").addEventListener("click",n=>{let t=n.target.dataset&&n.target.dataset.a;if(t){if(t==="selphone"||t==="selbroom")vr=t.slice(3),ls(),pd();else if(t==="map")Le("bag",!1),md();else if(t==="book")Le("bag",!1),Ug();else if(t==="clock"){Yt&&kh("phone");let e=ld,i=e/365;Le("bag",!1),rt("noteT").textContent="\u{1F4F1} \uD578\uB4DC\uD3F0",rt("noteB").textContent="\uC2E0\uD638 \uC5C6\uC74C \xB7 \uBC30\uD130\uB9AC "+Math.max(1,100-Math.floor(e/60))+`%

\uAC80\uC740 \uC6D0 \uC548\uC5D0\uC11C \uD750\uB978 \uC2DC\uAC04: `+Dg(e)+`
\uBC14\uAE65\uC5D0\uC11C \uD750\uB978 \uC2DC\uAC04: `+i.toFixed(1)+`\uCD08

(\uC548\uC5D0\uC11C\uC758 1\uB144\uC774 \uBC16\uC5D0\uC11C\uB294 \uD558\uB8E8)`,Le("note",!0)}}});function md(){if(!Fn)return;let n=rt("mapC"),t=n.getContext("2d"),e=Math.floor(Math.min(innerWidth-60,640)/de);n.width=de*e,n.height=Re*e,t.fillStyle="#0b0b0d",t.fillRect(0,0,n.width,n.height);let i=xe.seen||new Uint8Array(de*Re),s=["#5d6a5e","#8a6a45","#7c9aa6","#7a5a4a","#8a8060","#556","#a07a3a","#5a8a8a","#6a5a7a"];for(let r=0;r<Re;r++)for(let o=0;o<de;o++){if(!i[kt(o,r)])continue;let l=Io(o,r);t.fillStyle=l===Gn||l===Ja?"#26262a":l===bo?"#2fd070":l===Nh?"#9aa":l===xo?"#4a3a2a":Yt?Je(o,r)===1?"#8a6a45":Je(o,r)===3?"#7a5a4a":"#8c8a5a":s[Je(o,r)],t.fillRect(o*e,r*e,e,e)}if(t.font="bold "+Math.max(9,e)+"px sans-serif",t.textAlign="center",t.fillStyle="#fff",Yt)xe.door&&i[kt(xe.door[0],xe.door[1])]&&(t.fillStyle="#d03030",t.fillRect(xe.door[0]*e,xe.door[1]*e-2,e,4));else{let r=[[7,5,1],[18.5,5,2],[30,5,3],[42,5,4],[52.5,6,5],[8.5,21,6],[26,21,7],[46,21,8]];for(let[o,l,c]of r)i[kt(o|0,l|0)]&&t.fillText(ng[c],o*e,l*e)}Yt===1&&xe.rooms&&i[kt(xe.rooms[1].x+1,xe.rooms[1].y+1)]&&(t.fillStyle="#fff",t.fillText("2-1",(xe.rooms[1].x+xe.rooms[1].w/2)*e,(xe.rooms[1].y+xe.rooms[1].h/2)*e)),t.save(),t.translate(q.x*e,q.y*e),t.rotate(-Fe),t.fillStyle="#ffd23a",t.beginPath(),t.moveTo(0,-e*1.1),t.lineTo(e*.7,e*.7),t.lineTo(-e*.7,e*.7),t.closePath(),t.fill(),t.restore(),rt("mapT").textContent="\u{1F5FA}\uFE0F "+Lo(Yt)+" \uC9C0\uB3C4 (A\uC870)",Le("mapM",!0)}rt("bagBtn").onclick=pd;rt("mapBtn").onclick=md;rt("bagOk").onclick=()=>Le("bag",!1);rt("mapOk").onclick=()=>Le("mapM",!1);rt("bookBtn").onclick=Ug;rt("mpB").onclick=()=>{Fi(),Le("intro",!1),Le("mp",!0),wg(null),le&&le.emit("rooms")};rt("mpNew").onclick=()=>{let n=String(1e3+Math.floor(Math.random()*9e3));At.wantCode=n,rt("mpMsg").textContent="\uBC29 "+n+" \uB9CC\uB4DC\uB294 \uC911\u2026",le&&le.connected&&le.emit("join",n)};rt("mpJoin").onclick=()=>{let n=rt("mpCode").value.replace(/\D/g,"");if(n.length!==4){rt("mpMsg").textContent="\uBC29 \uBC88\uD638 4\uC790\uB9AC\uB97C \uB123\uC5B4 \uC8FC\uC138\uC694";return}At.wantCode=n,rt("mpMsg").textContent="\uBC29 "+n+" \uB4E4\uC5B4\uAC00\uB294 \uC911\u2026",le&&le.connected&&le.emit("join",n)};rt("mpRefresh").onclick=()=>{le&&le.emit("rooms")};rt("mpRooms").addEventListener("click",n=>{let t=n.target.dataset&&n.target.dataset.c;t&&(At.wantCode=t,le&&le.connected&&le.emit("join",t))});rt("mpBack").onclick=()=>{Le("mp",!1),Le("intro",!0)};rt("mpChip").onclick=()=>{let n=At.roster.map(t=>(t.host?"\u{1F451} ":"")+t.nick+(t.id===At.me?" (\uB098)":"")).join(`
`);rt("noteT").textContent="\u{1F465} \uBC29 "+At.code,rt("noteB").textContent=n+`

\uCE5C\uAD6C\uC5D0\uAC8C \uBC29 \uBC88\uD638 `+At.code+` \uB97C \uC54C\uB824 \uC8FC\uBA74 \uAC19\uC774 \uD560 \uC218 \uC788\uC5B4\uC694.
\uBC29\uC7A5 \uD654\uBA74\uC5D0\uC11C \uAD34\uBB3C\uACFC \uC885\uC18C\uB9AC\uAC00 \uACC4\uC0B0\uB3FC\uC694.`,Le("note",!0)};rt("chatBtn").onclick=()=>{if(!At.on){me("\uAC19\uC774 \uD558\uAE30 \uBC29\uC5D0 \uB4E4\uC5B4\uAC00\uC57C \uCC44\uD305\uD560 \uC218 \uC788\uC5B4\uC694");return}let n=prompt("\uCE5C\uAD6C\uB4E4\uC5D0\uAC8C \uBCF4\uB0BC \uB9D0");n&&le&&le.emit("chat",n.slice(0,50))};rt("bookOk").onclick=()=>Le("book",!1);rt("noteOk").onclick=()=>Le("note",!1);rt("logoutB").onclick=()=>{Ti="",Kf="",localStorage.removeItem("hor_tok"),Le("book",!1),me("\uB85C\uADF8\uC544\uC6C3\uD588\uC5B4\uC694 (\uAC8C\uC2A4\uD2B8\uB85C \uACC4\uC18D)")};rt("retryB").onclick=()=>{Le("dead",!1),rt("drawShow").classList.remove("show"),br()};rt("restartB").onclick=()=>{Le("dead",!1),rt("drawShow").classList.remove("show"),Fh(il),br()};rt("againB").onclick=()=>{Le("win",!1),br()};rt("startB").onclick=()=>{Fi(),Le("intro",!1),br(),Fn=!0,Ro(1.06)};function gd(){Le("login",!1),Le("intro",!0)}rt("guestB").onclick=()=>{Fi(),gd()};rt("loginB").onclick=async()=>{Fi();let n=rt("lu").value.trim(),t=rt("lp").value,e=rt("lmsg");if(!n||!t){e.textContent="\uC544\uC774\uB514\uC640 \uBE44\uBC00\uBC88\uD638\uB97C \uB123\uC5B4 \uC8FC\uC138\uC694";return}rt("loginB").disabled=!0,e.textContent="\uC11C\uBC84\uC5D0 \uC5F0\uACB0 \uC911\u2026 (\uCC98\uC74C\uC5D4 1\uBD84\uCBE4 \uAC78\uB9B4 \uC218 \uC788\uC5B4\uC694)";try{Ti=(await Qf("/api/signin",{username:n,password:t})).session,localStorage.setItem("hor_tok",Ti),await rg(),e.textContent="",gd()}catch(i){e.textContent=i.status===401?"\uC544\uC774\uB514 \uB610\uB294 \uBE44\uBC00\uBC88\uD638\uAC00 \uD2C0\uB838\uC5B4\uC694":i.status===429?"\uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694":"\uC11C\uBC84\uC5D0 \uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uAC8C\uC2A4\uD2B8\uB85C \uBA3C\uC800 \uD574 \uBCF4\uC138\uC694"}rt("loginB").disabled=!1};Ti&&(rt("lmsg").textContent="\uC800\uC7A5\uB41C \uB85C\uADF8\uC778\uC73C\uB85C \uC811\uC18D \uC911\u2026",rg().then(gd).catch(n=>{n.status===401&&(Ti="",localStorage.removeItem("hor_tok")),rt("lmsg").textContent=n.status===401?"\uB2E4\uC2DC \uB85C\uADF8\uC778\uD574 \uC8FC\uC138\uC694":"\uC11C\uBC84\uC5D0 \uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694. \uAC8C\uC2A4\uD2B8\uB85C \uBA3C\uC800 \uD574 \uBCF4\uC138\uC694"}));document.title=GM;window.__g={get deadT(){return Si},addMon:ai,violate:kh,get deathCam(){return ss},mp:At,mpConnect:wg,get bc(){return ye},get anyM(){return yr()&&yr().id},startBc:cd,descend:Ch,get level(){return Yt},get LV(){return xe},get fold(){return Ze},get noiseEvents(){return us},throwItem:hd,get npcs(){return sd},givePE(){Po=!0,ls()},get calls(){return Oi.info.render.calls},get P(){return q},get mons(){return cn},get mir(){return Qt},set yaw(n){Fe=n},set pitch(n){Gs=n},get alive(){return en},get save(){return Ce},setPhaseT(n){mn=n},get phase(){return ln},get stairsOpen(){return gr},giveKey(){Hs=!0,ls()},get keyPos(){return Mo}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
