(()=>{var Cl=0,pc=1,Rl=2;var mc=1,wo=2,Ln=3,Wn=0,Nt=1,Jt=2,Zn=0,Xn=1,fi=2,gc=3,xc=4,Il=5,ci=100,Pl=101,Dl=102,Ll=103,Ul=104,Nl=200,Fl=201,Ol=202,Bl=203,Jr=204,Qr=205,zl=206,kl=207,Vl=208,Gl=209,Hl=210,Wl=211,Xl=212,ql=213,Yl=214,Eo=0,Co=1,Ro=2,bi=3,Io=4,Po=5,Do=6,Lo=7,vc=0,Zl=1,Kl=2,En=0,Jl=1,Ql=2,jl=3,$l=4,eh=5,th=6,nh=7;var yc=300,Li=301,Ui=302,Uo=303,No=304,gr=306,rs=1e3,ai=1001,jr=1002,en=1003,ih=1004;var xr=1005;var Vt=1006,Fo=1007;var Un=1008;var Cn=1009,Mc=1010,Sc=1011,Ms=1012,Oo=1013,Nn=1014,Fn=1015,Kn=1016,Bo=1017,zo=1018,Ss=1020,_c=35902,bc=35899,Tc=1021,Ac=1022,vn=1023,os=1026,_s=1027,wc=1028,ko=1029,Ec=1030,Vo=1031;var Go=1033,vr=33776,yr=33777,Mr=33778,Sr=33779,Ho=35840,Wo=35841,Xo=35842,qo=35843,Yo=36196,Zo=37492,Ko=37496,Jo=37808,Qo=37809,jo=37810,$o=37811,ea=37812,ta=37813,na=37814,ia=37815,sa=37816,ra=37817,oa=37818,aa=37819,ca=37820,la=37821,ha=36492,ua=36494,da=36495,fa=36283,pa=36284,ma=36285,ga=36286;var Vs=2300,$r=2301,Kr=2302,nc=2400,ic=2401,sc=2402;var sh=3200,rh=3201;var Cc=0,oh=1,Jn="",Zt="srgb",Ti="srgb-linear",Gs="linear",st="srgb";var Si=7680;var rc=519,ah=512,ch=513,lh=514,Rc=515,hh=516,uh=517,dh=518,fh=519,oc=35044;var Ic="300 es",Tn=2e3,Hs=2001;var qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ca=Math.PI/180,eo=180/Math.PI;function bs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[i&255]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function Je(i,e,t){return Math.max(e,Math.min(t,i))}function _u(i,e){return(i%e+e)%e}function Ra(i,e,t){return(1-t)*i+t*e}function Ds(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $t(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var pe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},An=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],p=r[o+1],g=r[o+2],S=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=S;return}if(u!==S||l!==d||c!==p||h!==g){let m=1-a,f=l*d+c*p+h*g+u*S,E=f>=0?1:-1,T=1-f*f;if(T>Number.EPSILON){let P=Math.sqrt(T),C=Math.atan2(P,f*E);m=Math.sin(m*C)/P,a=Math.sin(a*C)/P}let _=a*E;if(l=l*m+d*_,c=c*m+p*_,h=h*m+g*_,u=u*m+S*_,m===1-a){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-a*p,e[t+2]=c*g+h*p+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ia.copy(this).projectOnVector(e),this.sub(Ia)}reflect(e){return this.sub(Ia.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ia=new N,nl=new An,qe=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],S=s[0],m=s[3],f=s[6],E=s[1],T=s[4],_=s[7],P=s[2],C=s[5],U=s[8];return r[0]=o*S+a*E+l*P,r[3]=o*m+a*T+l*C,r[6]=o*f+a*_+l*U,r[1]=c*S+h*E+u*P,r[4]=c*m+h*T+u*C,r[7]=c*f+h*_+u*U,r[2]=d*S+p*E+g*P,r[5]=d*m+p*T+g*C,r[8]=d*f+p*_+g*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,g=t*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return e[0]=u*S,e[1]=(s*c-h*n)*S,e[2]=(a*n-s*o)*S,e[3]=d*S,e[4]=(h*t-s*l)*S,e[5]=(s*r-a*t)*S,e[6]=p*S,e[7]=(n*l-c*t)*S,e[8]=(o*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Pa.makeScale(e,t)),this}rotate(e){return this.premultiply(Pa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pa=new qe;function Pc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ph(){let i=Ws("canvas");return i.style.display="block",i}var il={};function as(i){i in il||(il[i]=!0,console.warn(i))}function mh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var sl=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rl=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bu(){let i={enabled:!0,workingColorSpace:Ti,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===st&&(s.r=Hn(s.r),s.g=Hn(s.g),s.b=Hn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===st&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Jn?Gs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return as("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return as("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ti]:{primaries:e,whitePoint:n,transfer:Gs,toXYZ:sl,fromXYZ:rl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:n,transfer:st,toXYZ:sl,fromXYZ:rl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),i}var tt=bu();function Hn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qi,to=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qi===void 0&&(qi=Ws("canvas")),qi.width=e.width,qi.height=e.height;let s=qi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=qi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ws("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hn(t[n]/255)*255):t[n]=Hn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tu=0,cs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Da(s[o].image)):r.push(Da(s[o]))}else r=Da(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Da(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?to.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Au=0,La=new N,Kt=class i extends qn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ai,s=ai,r=Vt,o=Un,a=vn,l=Cn,c=i.DEFAULT_ANISOTROPY,h=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=bs(),this.name="",this.source=new cs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(La).x}get height(){return this.source.getSize(La).y}get depth(){return this.source.getSize(La).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rs:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case jr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rs:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case jr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=yc;Kt.DEFAULT_ANISOTROPY=1;var it=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],S=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-S)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+S)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,_=(p+1)/2,P=(f+1)/2,C=(h+d)/4,U=(u+S)/4,w=(g+m)/4;return T>_&&T>P?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=C/n,r=U/n):_>P?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=C/s,r=w/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=U/r,s=w/r),this.set(n,s,r,t),this}let E=Math.sqrt((m-g)*(m-g)+(u-S)*(u-S)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-S)/E,this.z=(d-h)/E,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},no=class extends qn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Kt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new cs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gt=class extends no{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xs=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var io=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Sn):Sn.fromBufferAttribute(r,o),Sn.applyMatrix4(e.matrixWorld),this.expandByPoint(Sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wr.copy(n.boundingBox)),wr.applyMatrix4(e.matrixWorld),this.union(wr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Sn),Sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ls),Er.subVectors(this.max,Ls),Yi.subVectors(e.a,Ls),Zi.subVectors(e.b,Ls),Ki.subVectors(e.c,Ls),ei.subVectors(Zi,Yi),ti.subVectors(Ki,Zi),xi.subVectors(Yi,Ki);let t=[0,-ei.z,ei.y,0,-ti.z,ti.y,0,-xi.z,xi.y,ei.z,0,-ei.x,ti.z,0,-ti.x,xi.z,0,-xi.x,-ei.y,ei.x,0,-ti.y,ti.x,0,-xi.y,xi.x,0];return!Ua(t,Yi,Zi,Ki,Er)||(t=[1,0,0,0,1,0,0,0,1],!Ua(t,Yi,Zi,Ki,Er))?!1:(Cr.crossVectors(ei,ti),t=[Cr.x,Cr.y,Cr.z],Ua(t,Yi,Zi,Ki,Er))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bn=[new N,new N,new N,new N,new N,new N,new N,new N],Sn=new N,wr=new Dn,Yi=new N,Zi=new N,Ki=new N,ei=new N,ti=new N,xi=new N,Ls=new N,Er=new N,Cr=new N,vi=new N;function Ua(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){vi.fromArray(i,r);let a=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),l=e.dot(vi),c=t.dot(vi),h=n.dot(vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var wu=new Dn,Us=new N,Na=new N,Ai=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):wu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Us.subVectors(e,this.center);let t=Us.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Us,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Na.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Us.copy(e.center).add(Na)),this.expandByPoint(Us.copy(e.center).sub(Na))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zn=new N,Fa=new N,Rr=new N,ni=new N,Oa=new N,Ir=new N,Ba=new N,qs=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zn.copy(this.origin).addScaledVector(this.direction,t),zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Fa.copy(e).add(t).multiplyScalar(.5),Rr.copy(t).sub(e).normalize(),ni.copy(this.origin).sub(Fa);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Rr),a=ni.dot(this.direction),l=-ni.dot(Rr),c=ni.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let S=1/h;u*=S,d*=S,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fa).addScaledVector(Rr,d),p}intersectSphere(e,t){zn.subVectors(e.center,this.origin);let n=zn.dot(this.direction),s=zn.dot(zn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,zn)!==null}intersectTriangle(e,t,n,s,r){Oa.subVectors(t,e),Ir.subVectors(n,e),Ba.crossVectors(Oa,Ir);let o=this.direction.dot(Ba),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ni.subVectors(this.origin,e);let l=a*this.direction.dot(Ir.crossVectors(ni,Ir));if(l<0)return null;let c=a*this.direction.dot(Oa.cross(ni));if(c<0||l+c>o)return null;let h=-a*ni.dot(Ba);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,d,p,g,S,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,p,g,S,m)}set(e,t,n,s,r,o,a,l,c,h,u,d,p,g,S,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=S,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ji.setFromMatrixColumn(e,0).length(),r=1/Ji.setFromMatrixColumn(e,1).length(),o=1/Ji.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,p=o*u,g=a*h,S=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-S*c,t[9]=-a*l,t[2]=S-d*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,S=c*u;t[0]=d+S*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=S+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,S=c*u;t[0]=d-S*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=S-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,p=o*u,g=a*h,S=a*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+S,t[1]=l*u,t[5]=S*c+d,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,g=a*l,S=a*c;t[0]=l*h,t[4]=S-d*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-S*u}else if(e.order==="XZY"){let d=o*l,p=o*c,g=a*l,S=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+S,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=S*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Eu,e,Cu)}lookAt(e,t,n){let s=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),ii.crossVectors(n,ln),ii.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),ii.crossVectors(n,ln)),ii.normalize(),Pr.crossVectors(ln,ii),s[0]=ii.x,s[4]=Pr.x,s[8]=ln.x,s[1]=ii.y,s[5]=Pr.y,s[9]=ln.y,s[2]=ii.z,s[6]=Pr.z,s[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],S=n[6],m=n[10],f=n[14],E=n[3],T=n[7],_=n[11],P=n[15],C=s[0],U=s[4],w=s[8],y=s[12],v=s[1],R=s[5],L=s[9],O=s[13],X=s[2],V=s[6],G=s[10],q=s[14],B=s[3],le=s[7],ee=s[11],se=s[15];return r[0]=o*C+a*v+l*X+c*B,r[4]=o*U+a*R+l*V+c*le,r[8]=o*w+a*L+l*G+c*ee,r[12]=o*y+a*O+l*q+c*se,r[1]=h*C+u*v+d*X+p*B,r[5]=h*U+u*R+d*V+p*le,r[9]=h*w+u*L+d*G+p*ee,r[13]=h*y+u*O+d*q+p*se,r[2]=g*C+S*v+m*X+f*B,r[6]=g*U+S*R+m*V+f*le,r[10]=g*w+S*L+m*G+f*ee,r[14]=g*y+S*O+m*q+f*se,r[3]=E*C+T*v+_*X+P*B,r[7]=E*U+T*R+_*V+P*le,r[11]=E*w+T*L+_*G+P*ee,r[15]=E*y+T*O+_*q+P*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],S=e[7],m=e[11],f=e[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*p-n*l*p)+S*(+t*l*p-t*c*d+r*o*d-s*o*p+s*c*h-r*l*h)+m*(+t*c*u-t*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+f*(-s*a*h-t*l*u+t*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],S=e[13],m=e[14],f=e[15],E=u*m*c-S*d*c+S*l*p-a*m*p-u*l*f+a*d*f,T=g*d*c-h*m*c-g*l*p+o*m*p+h*l*f-o*d*f,_=h*S*c-g*u*c+g*a*p-o*S*p-h*a*f+o*u*f,P=g*u*l-h*S*l-g*a*d+o*S*d+h*a*m-o*u*m,C=t*E+n*T+s*_+r*P;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/C;return e[0]=E*U,e[1]=(S*d*r-u*m*r-S*s*p+n*m*p+u*s*f-n*d*f)*U,e[2]=(a*m*r-S*l*r+S*s*c-n*m*c-a*s*f+n*l*f)*U,e[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*p-n*l*p)*U,e[4]=T*U,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*f+t*d*f)*U,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*f-t*l*f)*U,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*p+t*l*p)*U,e[8]=_*U,e[9]=(g*u*r-h*S*r-g*n*p+t*S*p+h*n*f-t*u*f)*U,e[10]=(o*S*r-g*a*r+g*n*c-t*S*c-o*n*f+t*a*f)*U,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*p-t*a*p)*U,e[12]=P*U,e[13]=(h*S*s-g*u*s+g*n*d-t*S*d-h*n*m+t*u*m)*U,e[14]=(g*a*s-o*S*s-g*n*l+t*S*l+o*n*m-t*a*m)*U,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*d+t*a*d)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,g=r*u,S=o*h,m=o*u,f=a*u,E=l*c,T=l*h,_=l*u,P=n.x,C=n.y,U=n.z;return s[0]=(1-(S+f))*P,s[1]=(p+_)*P,s[2]=(g-T)*P,s[3]=0,s[4]=(p-_)*C,s[5]=(1-(d+f))*C,s[6]=(m+E)*C,s[7]=0,s[8]=(g+T)*U,s[9]=(m-E)*U,s[10]=(1-(d+S))*U,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ji.set(s[0],s[1],s[2]).length(),o=Ji.set(s[4],s[5],s[6]).length(),a=Ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],_n.copy(this);let c=1/r,h=1/o,u=1/a;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=u,_n.elements[9]*=u,_n.elements[10]*=u,t.setFromRotationMatrix(_n),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Tn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),g,S;if(l)g=r/(o-r),S=o*r/(o-r);else if(a===Tn)g=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===Hs)g=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Tn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),g,S;if(l)g=1/(o-r),S=o/(o-r);else if(a===Tn)g=-2/(o-r),S=-(o+r)/(o-r);else if(a===Hs)g=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ji=new N,_n=new pt,Eu=new N(0,0,0),Cu=new N(1,1,1),ii=new N,Pr=new N,ln=new N,ol=new pt,al=new An,un=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ol.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ol,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return al.setFromEuler(this),this.setFromQuaternion(al,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var Ys=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ru=0,cl=new N,Qi=new An,kn=new pt,Dr=new N,Ns=new N,Iu=new N,Pu=new An,ll=new N(1,0,0),hl=new N(0,1,0),ul=new N(0,0,1),dl={type:"added"},Du={type:"removed"},ji={type:"childadded",child:null},za={type:"childremoved",child:null},Ht=class i extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new un,n=new An,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new qe}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qi.setFromAxisAngle(e,t),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(e,t){return Qi.setFromAxisAngle(e,t),this.quaternion.premultiply(Qi),this}rotateX(e){return this.rotateOnAxis(ll,e)}rotateY(e){return this.rotateOnAxis(hl,e)}rotateZ(e){return this.rotateOnAxis(ul,e)}translateOnAxis(e,t){return cl.copy(e).applyQuaternion(this.quaternion),this.position.add(cl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ll,e)}translateY(e){return this.translateOnAxis(hl,e)}translateZ(e){return this.translateOnAxis(ul,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Dr.copy(e):Dr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Ns,Dr,this.up):kn.lookAt(Dr,Ns,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),Qi.setFromRotationMatrix(kn),this.quaternion.premultiply(Qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dl),ji.child=e,this.dispatchEvent(ji),ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Du),za.child=e,this.dispatchEvent(za),za.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dl),ji.child=e,this.dispatchEvent(ji),ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,e,Iu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,Pu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ht.DEFAULT_UP=new N(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=new N,Vn=new N,ka=new N,Gn=new N,$i=new N,es=new N,fl=new N,Va=new N,Ga=new N,Ha=new N,Wa=new it,Xa=new it,qa=new it,oi=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),bn.subVectors(e,t),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){bn.subVectors(s,t),Vn.subVectors(n,t),ka.subVectors(e,t);let o=bn.dot(bn),a=bn.dot(Vn),l=bn.dot(ka),c=Vn.dot(Vn),h=Vn.dot(ka),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gn.x),l.addScaledVector(o,Gn.y),l.addScaledVector(a,Gn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Wa.setScalar(0),Xa.setScalar(0),qa.setScalar(0),Wa.fromBufferAttribute(e,t),Xa.fromBufferAttribute(e,n),qa.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Wa,r.x),o.addScaledVector(Xa,r.y),o.addScaledVector(qa,r.z),o}static isFrontFacing(e,t,n,s){return bn.subVectors(n,t),Vn.subVectors(e,t),bn.cross(Vn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),bn.cross(Vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;$i.subVectors(s,n),es.subVectors(r,n),Va.subVectors(e,n);let l=$i.dot(Va),c=es.dot(Va);if(l<=0&&c<=0)return t.copy(n);Ga.subVectors(e,s);let h=$i.dot(Ga),u=es.dot(Ga);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector($i,o);Ha.subVectors(e,r);let p=$i.dot(Ha),g=es.dot(Ha);if(g>=0&&p<=g)return t.copy(r);let S=p*c-l*g;if(S<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(es,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return fl.subVectors(r,s),a=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(fl,a);let f=1/(m+S+d);return o=S*f,a=d*f,t.copy(n).addScaledVector($i,o).addScaledVector(es,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Lr={h:0,s:0,l:0};function Ya(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=_u(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ya(o,r,e+1/3),this.g=Ya(o,r,e),this.b=Ya(o,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=Zt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let n=gh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}copyLinearToSRGB(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return tt.workingToColorSpace(kt.copy(this),e),Math.round(Je(kt.r*255,0,255))*65536+Math.round(Je(kt.g*255,0,255))*256+Math.round(Je(kt.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(kt.copy(this),t);let n=kt.r,s=kt.g,r=kt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(kt.copy(this),t),e.r=kt.r,e.g=kt.g,e.b=kt.b,e}getStyle(e=Zt){tt.workingToColorSpace(kt.copy(this),e);let t=kt.r,n=kt.g,s=kt.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(Lr);let n=Ra(si.h,Lr.h,t),s=Ra(si.s,Lr.s,t),r=Ra(si.l,Lr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kt=new Ze;Ze.NAMES=gh;var Lu=0,Yn=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=Xn,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jr,this.blendDst=Qr,this.blendEquation=ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xn&&(n.blending=this.blending),this.side!==Wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jr&&(n.blendSrc=this.blendSrc),this.blendDst!==Qr&&(n.blendDst=this.blendDst),this.blendEquation!==ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},li=class extends Yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var wt=new N,Ur=new pe,Uu=0,bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Uu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=oc,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ur.fromBufferAttribute(this,t),Ur.applyMatrix3(e),this.setXY(t,Ur.x,Ur.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ds(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ds(t,this.array)),t}setX(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ds(t,this.array)),t}setY(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ds(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ds(t,this.array)),t}setW(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array),s=$t(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array),s=$t(s,this.array),r=$t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==oc&&(e.usage=this.usage),e}};var Zs=class extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ks=class extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Nu=0,gn=new pt,Za=new Ht,ts=new N,hn=new Dn,Fs=new Dn,Pt=new N,Mt=class i extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pc(e)?Ks:Zs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,n){return gn.makeTranslation(e,t,n),this.applyMatrix4(gn),this}scale(e,t,n){return gn.makeScale(e,t,n),this.applyMatrix4(gn),this}lookAt(e){return Za.lookAt(e),Za.updateMatrix(),this.applyMatrix4(Za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Fs.setFromBufferAttribute(a),this.morphTargetsRelative?(Pt.addVectors(hn.min,Fs.min),hn.expandByPoint(Pt),Pt.addVectors(hn.max,Fs.max),hn.expandByPoint(Pt)):(hn.expandByPoint(Fs.min),hn.expandByPoint(Fs.max))}hn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Pt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Pt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Pt.fromBufferAttribute(a,c),l&&(ts.fromBufferAttribute(e,c),Pt.add(ts)),s=Math.max(s,n.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<n.count;w++)a[w]=new N,l[w]=new N;let c=new N,h=new N,u=new N,d=new pe,p=new pe,g=new pe,S=new N,m=new N;function f(w,y,v){c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,y),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(S.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(R),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),a[w].add(S),a[y].add(S),a[v].add(S),l[w].add(m),l[y].add(m),l[v].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let w=0,y=E.length;w<y;++w){let v=E[w],R=v.start,L=v.count;for(let O=R,X=R+L;O<X;O+=3)f(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let T=new N,_=new N,P=new N,C=new N;function U(w){P.fromBufferAttribute(s,w),C.copy(P);let y=a[w];T.copy(y),T.sub(P.multiplyScalar(P.dot(y))).normalize(),_.crossVectors(C,y);let R=_.dot(l[w])<0?-1:1;o.setXYZW(w,T.x,T.y,T.z,R)}for(let w=0,y=E.length;w<y;++w){let v=E[w],R=v.start,L=v.count;for(let O=R,X=R+L;O<X;O+=3)U(e.getX(O+0)),U(e.getX(O+1)),U(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),S=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,S),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let S=0,m=l.length;S<m;S++){a.isInterleavedBufferAttribute?p=l[S]*a.data.stride+a.offset:p=l[S]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new bt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pl=new pt,yi=new qs,Nr=new Ai,ml=new N,Fr=new N,Or=new N,Br=new N,Ka=new N,zr=new N,gl=new N,kr=new N,mt=class extends Ht{constructor(e=new Mt,t=new li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){zr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Ka.fromBufferAttribute(u,e),o?zr.addScaledVector(Ka,h):zr.addScaledVector(Ka.sub(t),h))}t.add(zr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(r),yi.copy(e.ray).recast(e.near),!(Nr.containsPoint(yi.origin)===!1&&(yi.intersectSphere(Nr,ml)===null||yi.origin.distanceToSquared(ml)>(e.far-e.near)**2))&&(pl.copy(r).invert(),yi.copy(e.ray).applyMatrix4(pl),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,yi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,S=d.length;g<S;g++){let m=d[g],f=o[m.materialIndex],E=Math.max(m.start,p.start),T=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=E,P=T;_<P;_+=3){let C=a.getX(_),U=a.getX(_+1),w=a.getX(_+2);s=Vr(this,f,e,n,c,h,u,C,U,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),S=Math.min(a.count,p.start+p.count);for(let m=g,f=S;m<f;m+=3){let E=a.getX(m),T=a.getX(m+1),_=a.getX(m+2);s=Vr(this,o,e,n,c,h,u,E,T,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,S=d.length;g<S;g++){let m=d[g],f=o[m.materialIndex],E=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=E,P=T;_<P;_+=3){let C=_,U=_+1,w=_+2;s=Vr(this,f,e,n,c,h,u,C,U,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let m=g,f=S;m<f;m+=3){let E=m,T=m+1,_=m+2;s=Vr(this,o,e,n,c,h,u,E,T,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Fu(i,e,t,n,s,r,o,a){let l;if(e.side===Nt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Wn,a),l===null)return null;kr.copy(a),kr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(kr);return c<t.near||c>t.far?null:{distance:c,point:kr.clone(),object:i}}function Vr(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Fr),i.getVertexPosition(l,Or),i.getVertexPosition(c,Br);let h=Fu(i,e,t,n,Fr,Or,Br,gl);if(h){let u=new N;oi.getBarycoord(gl,Fr,Or,Br,u),s&&(h.uv=oi.getInterpolatedAttribute(s,a,l,c,u,new pe)),r&&(h.uv1=oi.getInterpolatedAttribute(r,a,l,c,u,new pe)),o&&(h.normal=oi.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new N,materialIndex:0};oi.getNormal(Fr,Or,Br,d.normal),h.face=d,h.barycoord=u}return h}var xn=class i extends Mt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(u,2));function g(S,m,f,E,T,_,P,C,U,w,y){let v=_/U,R=P/w,L=_/2,O=P/2,X=C/2,V=U+1,G=w+1,q=0,B=0,le=new N;for(let ee=0;ee<G;ee++){let se=ee*R-O;for(let Te=0;Te<V;Te++){let He=Te*v-L;le[S]=He*E,le[m]=se*T,le[f]=X,c.push(le.x,le.y,le.z),le[S]=0,le[m]=0,le[f]=C>0?1:-1,h.push(le.x,le.y,le.z),u.push(Te/U),u.push(1-ee/w),q+=1}}for(let ee=0;ee<w;ee++)for(let se=0;se<U;se++){let Te=d+se+V*ee,He=d+se+V*(ee+1),Ue=d+(se+1)+V*(ee+1),We=d+(se+1)+V*ee;l.push(Te,He,We),l.push(He,Ue,We),B+=6}a.addGroup(p,B,y),p+=B,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ni(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Xt(i){let e={};for(let t=0;t<i.length;t++){let n=Ni(i[t]);for(let s in n)e[s]=n[s]}return e}function Ou(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Dc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var xh={clone:Ni,merge:Xt},Bu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wt=class extends Yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bu,this.fragmentShader=zu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ni(e.uniforms),this.uniformsGroups=Ou(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Js=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ri=new N,xl=new pe,vl=new pe,Ut=class extends Js{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=eo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ca*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return eo*2*Math.atan(Math.tan(Ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ri.x,ri.y).multiplyScalar(-e/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-e/ri.z)}getViewSize(e,t){return this.getViewBounds(e,xl,vl),t.subVectors(vl,xl)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ca*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ns=-90,is=1,so=class extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ut(ns,is,e,t);s.layers=this.layers,this.add(s);let r=new Ut(ns,is,e,t);r.layers=this.layers,this.add(r);let o=new Ut(ns,is,e,t);o.layers=this.layers,this.add(o);let a=new Ut(ns,is,e,t);a.layers=this.layers,this.add(a);let l=new Ut(ns,is,e,t);l.layers=this.layers,this.add(l);let c=new Ut(ns,is,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Hs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=S,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Qs=class extends Kt{constructor(e=[],t=Li,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ro=class extends Gt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Qs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xn(5,5,5),r=new Wt({name:"CubemapFromEquirect",uniforms:Ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nt,blending:Zn});r.uniforms.tEquirect.value=t;let o=new mt(s,r),a=t.minFilter;return t.minFilter===Un&&(t.minFilter=Vt),new so(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},$e=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},ku={type:"move"},ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let S of e.hand.values()){let m=t.getJointPose(S,n),f=this._getHandJoint(c,S);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ku)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var wi=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var js=class extends Kt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=en,h=en,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ja=new N,Vu=new N,Gu=new qe,Pn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ja.subVectors(n,t).cross(Vu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ja),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gu.getNormalMatrix(e),s=this.coplanarPoint(Ja).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Mi=new Ai,Hu=new pe(.5,.5),Gr=new N,hs=class{constructor(e=new Pn,t=new Pn,n=new Pn,s=new Pn,r=new Pn,o=new Pn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],S=r[9],m=r[10],f=r[11],E=r[12],T=r[13],_=r[14],P=r[15];if(s[0].setComponents(c-o,p-h,f-g,P-E).normalize(),s[1].setComponents(c+o,p+h,f+g,P+E).normalize(),s[2].setComponents(c+a,p+u,f+S,P+T).normalize(),s[3].setComponents(c-a,p-u,f-S,P-T).normalize(),n)s[4].setComponents(l,d,m,_).normalize(),s[5].setComponents(c-l,p-d,f-m,P-_).normalize();else if(s[4].setComponents(c-l,p-d,f-m,P-_).normalize(),t===Tn)s[5].setComponents(c+l,p+d,f+m,P+_).normalize();else if(t===Hs)s[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){Mi.center.set(0,0,0);let t=Hu.distanceTo(e.center);return Mi.radius=.7071067811865476+t,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Gr.x=s.normal.x>0?e.max.x:e.min.x,Gr.y=s.normal.y>0?e.max.y:e.min.y,Gr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var oo=class extends Yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yl=new pt,ac=new qs,Hr=new Ai,Wr=new N,$s=class extends Ht{constructor(e=new Mt,t=new oo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(s),Hr.radius+=r,e.ray.intersectsSphere(Hr)===!1)return;yl.copy(s).invert(),ac.copy(e.ray).applyMatrix4(yl);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,S=p;g<S;g++){let m=c.getX(g);Wr.fromBufferAttribute(u,m),Ml(Wr,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,S=p;g<S;g++)Wr.fromBufferAttribute(u,g),Ml(Wr,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ml(i,e,t,n,s,r,o){let a=ac.distanceSqToPoint(i);if(a<t){let l=new N;ac.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var er=class extends Kt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ei=class extends Kt{constructor(e,t,n=Nn,s,r,o,a=en,l=en,c,h=os,u=1){if(h!==os&&h!==_s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},tr=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var us=class i extends Mt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new N,h=new pe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(a,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new pe:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],o=[],a=new N,l=new pt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Je(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Je(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ds=class extends dn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new pe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ao=class extends ds{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Lc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Xr=new N,Qa=new Lc,ja=new Lc,$a=new Lc,fs=class extends dn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Xr.subVectors(s[0],s[1]).add(s[0]),c=Xr);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Xr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),S=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);S<1e-4&&(S=1),g<1e-4&&(g=S),m<1e-4&&(m=S),Qa.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,S,m),ja.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,S,m),$a.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,S,m)}else this.curveType==="catmullrom"&&(Qa.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ja.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),$a.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Qa.calc(l),ja.calc(l),$a.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Sl(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Wu(i,e){let t=1-i;return t*t*e}function Xu(i,e){return 2*(1-i)*i*e}function qu(i,e){return i*i*e}function zs(i,e,t,n){return Wu(i,e)+Xu(i,t)+qu(i,n)}function Yu(i,e){let t=1-i;return t*t*t*e}function Zu(i,e){let t=1-i;return 3*t*t*i*e}function Ku(i,e){return 3*(1-i)*i*i*e}function Ju(i,e){return i*i*i*e}function ks(i,e,t,n,s){return Yu(i,e)+Zu(i,t)+Ku(i,n)+Ju(i,s)}var nr=class extends dn{constructor(e=new pe,t=new pe,n=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ks(e,s.x,r.x,o.x,a.x),ks(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},co=class extends dn{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ks(e,s.x,r.x,o.x,a.x),ks(e,s.y,r.y,o.y,a.y),ks(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ir=class extends dn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lo=class extends dn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sr=class extends dn{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(zs(e,s.x,r.x,o.x),zs(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rr=class extends dn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(zs(e,s.x,r.x,o.x),zs(e,s.y,r.y,o.y),zs(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},or=class extends dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Sl(a,l.x,c.x,h.x,u.x),Sl(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new pe().fromArray(s))}return this}},ho=Object.freeze({__proto__:null,ArcCurve:ao,CatmullRomCurve3:fs,CubicBezierCurve:nr,CubicBezierCurve3:co,EllipseCurve:ds,LineCurve:ir,LineCurve3:lo,QuadraticBezierCurve:sr,QuadraticBezierCurve3:rr,SplineCurve:or}),uo=class extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ho[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ho[s.type]().fromJSON(s))}return this}},Ci=class extends uo{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ir(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new sr(this.currentPoint.clone(),new pe(e,t),new pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new nr(this.currentPoint.clone(),new pe(e,t),new pe(n,s),new pe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new or(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new ds(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ps=class extends Ci{constructor(e){super(e),this.uuid=bs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ci().fromJSON(s))}return this}};function Qu(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=vh(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=nd(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let p=i[d],g=i[d+1];p<a&&(a=p),g<l&&(l=g),p>h&&(h=p),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ar(r,o,t,a,l,c,0),o}function vh(i,e,t,n,s){let r;if(s===fd(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=_l(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=_l(o/n|0,i[o],i[o+1],r);return r&&ms(r,r.next)&&(lr(r),r=r.next),r}function Ri(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ms(t,t.next)||vt(t.prev,t,t.next)===0)){if(lr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ar(i,e,t,n,s,r,o){if(!i)return;!o&&r&&ad(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?$u(i,n,s,r):ju(i)){e.push(l.i,i.i,c.i),lr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=ed(Ri(i),e),ar(i,e,t,n,s,r,2)):o===2&&td(i,e,t,n,s,r):ar(Ri(i),e,t,n,s,r,1);break}}}function ju(i){let e=i.prev,t=i,n=i.next;if(vt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),p=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Bs(s,a,r,l,o,c,g.x,g.y)&&vt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function $u(i,e,t,n){let s=i.prev,r=i,o=i.next;if(vt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,p=Math.min(a,l,c),g=Math.min(h,u,d),S=Math.max(a,l,c),m=Math.max(h,u,d),f=cc(p,g,e,t,n),E=cc(S,m,e,t,n),T=i.prevZ,_=i.nextZ;for(;T&&T.z>=f&&_&&_.z<=E;){if(T.x>=p&&T.x<=S&&T.y>=g&&T.y<=m&&T!==s&&T!==o&&Bs(a,h,l,u,c,d,T.x,T.y)&&vt(T.prev,T,T.next)>=0||(T=T.prevZ,_.x>=p&&_.x<=S&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Bs(a,h,l,u,c,d,_.x,_.y)&&vt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;T&&T.z>=f;){if(T.x>=p&&T.x<=S&&T.y>=g&&T.y<=m&&T!==s&&T!==o&&Bs(a,h,l,u,c,d,T.x,T.y)&&vt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;_&&_.z<=E;){if(_.x>=p&&_.x<=S&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Bs(a,h,l,u,c,d,_.x,_.y)&&vt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function ed(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ms(n,s)&&Mh(n,t,t.next,s)&&cr(n,s)&&cr(s,n)&&(e.push(n.i,t.i,s.i),lr(t),lr(t.next),t=i=s),t=t.next}while(t!==i);return Ri(t)}function td(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&hd(o,a)){let l=Sh(o,a);o=Ri(o,o.next),l=Ri(l,l.next),ar(o,e,t,n,s,r,0),ar(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function nd(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=vh(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(ld(c))}s.sort(id);for(let r=0;r<s.length;r++)t=sd(s[r],t);return t}function id(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function sd(i,e){let t=rd(i,e);if(!t)return e;let n=Sh(t,i);return Ri(n,n.next),Ri(t,t.next)}function rd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(ms(i,t))return t;do{if(ms(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&yh(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);cr(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&od(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function od(i,e){return vt(i.prev,i,e.prev)<0&&vt(e.next,i,i.next)<0}function ad(i,e,t,n){let s=i;do s.z===0&&(s.z=cc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,cd(s)}function cd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function cc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ld(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function yh(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Bs(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&yh(i,e,t,n,s,r,o,a)}function hd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ud(i,e)&&(cr(i,e)&&cr(e,i)&&dd(i,e)&&(vt(i.prev,i,e.prev)||vt(i,e.prev,e))||ms(i,e)&&vt(i.prev,i,i.next)>0&&vt(e.prev,e,e.next)>0)}function vt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ms(i,e){return i.x===e.x&&i.y===e.y}function Mh(i,e,t,n){let s=Yr(vt(i,e,t)),r=Yr(vt(i,e,n)),o=Yr(vt(t,n,i)),a=Yr(vt(t,n,e));return!!(s!==r&&o!==a||s===0&&qr(i,t,e)||r===0&&qr(i,n,e)||o===0&&qr(t,i,n)||a===0&&qr(t,e,n))}function qr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Yr(i){return i>0?1:i<0?-1:0}function ud(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Mh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function cr(i,e){return vt(i.prev,i,i.next)<0?vt(i,e,i.next)>=0&&vt(i,i.prev,e)>=0:vt(i,e,i.prev)<0||vt(i,i.next,e)<0}function dd(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Sh(i,e){let t=lc(i.i,i.x,i.y),n=lc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function _l(i,e,t,n){let s=lc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function lr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function lc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fd(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var hc=class{static triangulate(e,t,n=2){return Qu(e,t,n)}},_i=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];bl(e),Tl(n,e);let o=e.length;t.forEach(bl);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Tl(n,t[l]);let a=hc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function bl(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Tl(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var gs=class i extends Mt{constructor(e=new ps([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new et(s,3)),this.setAttribute("uv",new et(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:pd,T,_=!1,P,C,U,w;f&&(T=f.getSpacedPoints(h),_=!0,d=!1,P=f.computeFrenetFrames(h,!1),C=new N,U=new N,w=new N),d||(m=0,p=0,g=0,S=0);let y=a.extractPoints(c),v=y.shape,R=y.holes;if(!_i.isClockWise(v)){v=v.reverse();for(let he=0,te=R.length;he<te;he++){let K=R[he];_i.isClockWise(K)&&(R[he]=K.reverse())}}function O(he){let K=10000000000000001e-36,J=he[0];for(let Me=1;Me<=he.length;Me++){let ue=Me%he.length,xe=he[ue],Oe=xe.x-J.x,Be=xe.y-J.y,A=Oe*Oe+Be*Be,M=Math.max(Math.abs(xe.x),Math.abs(xe.y),Math.abs(J.x),Math.abs(J.y)),x=K*M*M;if(A<=x){he.splice(ue,1),Me--;continue}J=xe}}O(v),R.forEach(O);let X=R.length,V=v;for(let he=0;he<X;he++){let te=R[he];v=v.concat(te)}function G(he,te,K){return te||console.error("THREE.ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(te,K)}let q=v.length;function B(he,te,K){let J,Me,ue,xe=he.x-te.x,Oe=he.y-te.y,Be=K.x-he.x,A=K.y-he.y,M=xe*xe+Oe*Oe,x=xe*A-Oe*Be;if(Math.abs(x)>Number.EPSILON){let D=Math.sqrt(M),k=Math.sqrt(Be*Be+A*A),z=te.x-Oe/D,$=te.y+xe/D,j=K.x-A/k,_e=K.y+Be/k,be=((j-z)*A-(_e-$)*Be)/(xe*A-Oe*Be);J=z+xe*be-he.x,Me=$+Oe*be-he.y;let ae=J*J+Me*Me;if(ae<=2)return new pe(J,Me);ue=Math.sqrt(ae/2)}else{let D=!1;xe>Number.EPSILON?Be>Number.EPSILON&&(D=!0):xe<-Number.EPSILON?Be<-Number.EPSILON&&(D=!0):Math.sign(Oe)===Math.sign(A)&&(D=!0),D?(J=-Oe,Me=xe,ue=Math.sqrt(M)):(J=xe,Me=Oe,ue=Math.sqrt(M/2))}return new pe(J/ue,Me/ue)}let le=[];for(let he=0,te=V.length,K=te-1,J=he+1;he<te;he++,K++,J++)K===te&&(K=0),J===te&&(J=0),le[he]=B(V[he],V[K],V[J]);let ee=[],se,Te=le.concat();for(let he=0,te=X;he<te;he++){let K=R[he];se=[];for(let J=0,Me=K.length,ue=Me-1,xe=J+1;J<Me;J++,ue++,xe++)ue===Me&&(ue=0),xe===Me&&(xe=0),se[J]=B(K[J],K[ue],K[xe]);ee.push(se),Te=Te.concat(se)}let He;if(m===0)He=_i.triangulateShape(V,R);else{let he=[],te=[];for(let K=0;K<m;K++){let J=K/m,Me=p*Math.cos(J*Math.PI/2),ue=g*Math.sin(J*Math.PI/2)+S;for(let xe=0,Oe=V.length;xe<Oe;xe++){let Be=G(V[xe],le[xe],ue);Ce(Be.x,Be.y,-Me),J===0&&he.push(Be)}for(let xe=0,Oe=X;xe<Oe;xe++){let Be=R[xe];se=ee[xe];let A=[];for(let M=0,x=Be.length;M<x;M++){let D=G(Be[M],se[M],ue);Ce(D.x,D.y,-Me),J===0&&A.push(D)}J===0&&te.push(A)}}He=_i.triangulateShape(he,te)}let Ue=He.length,We=g+S;for(let he=0;he<q;he++){let te=d?G(v[he],Te[he],We):v[he];_?(U.copy(P.normals[0]).multiplyScalar(te.x),C.copy(P.binormals[0]).multiplyScalar(te.y),w.copy(T[0]).add(U).add(C),Ce(w.x,w.y,w.z)):Ce(te.x,te.y,0)}for(let he=1;he<=h;he++)for(let te=0;te<q;te++){let K=d?G(v[te],Te[te],We):v[te];_?(U.copy(P.normals[he]).multiplyScalar(K.x),C.copy(P.binormals[he]).multiplyScalar(K.y),w.copy(T[he]).add(U).add(C),Ce(w.x,w.y,w.z)):Ce(K.x,K.y,u/h*he)}for(let he=m-1;he>=0;he--){let te=he/m,K=p*Math.cos(te*Math.PI/2),J=g*Math.sin(te*Math.PI/2)+S;for(let Me=0,ue=V.length;Me<ue;Me++){let xe=G(V[Me],le[Me],J);Ce(xe.x,xe.y,u+K)}for(let Me=0,ue=R.length;Me<ue;Me++){let xe=R[Me];se=ee[Me];for(let Oe=0,Be=xe.length;Oe<Be;Oe++){let A=G(xe[Oe],se[Oe],J);_?Ce(A.x,A.y+T[h-1].y,T[h-1].x+K):Ce(A.x,A.y,u+K)}}}Q(),oe();function Q(){let he=s.length/3;if(d){let te=0,K=q*te;for(let J=0;J<Ue;J++){let Me=He[J];Re(Me[2]+K,Me[1]+K,Me[0]+K)}te=h+m*2,K=q*te;for(let J=0;J<Ue;J++){let Me=He[J];Re(Me[0]+K,Me[1]+K,Me[2]+K)}}else{for(let te=0;te<Ue;te++){let K=He[te];Re(K[2],K[1],K[0])}for(let te=0;te<Ue;te++){let K=He[te];Re(K[0]+q*h,K[1]+q*h,K[2]+q*h)}}n.addGroup(he,s.length/3-he,0)}function oe(){let he=s.length/3,te=0;Ee(V,te),te+=V.length;for(let K=0,J=R.length;K<J;K++){let Me=R[K];Ee(Me,te),te+=Me.length}n.addGroup(he,s.length/3-he,1)}function Ee(he,te){let K=he.length;for(;--K>=0;){let J=K,Me=K-1;Me<0&&(Me=he.length-1);for(let ue=0,xe=h+m*2;ue<xe;ue++){let Oe=q*ue,Be=q*(ue+1),A=te+J+Oe,M=te+Me+Oe,x=te+Me+Be,D=te+J+Be;Ye(A,M,x,D)}}}function Ce(he,te,K){l.push(he),l.push(te),l.push(K)}function Re(he,te,K){Qe(he),Qe(te),Qe(K);let J=s.length/3,Me=E.generateTopUV(n,s,J-3,J-2,J-1);I(Me[0]),I(Me[1]),I(Me[2])}function Ye(he,te,K,J){Qe(he),Qe(te),Qe(J),Qe(te),Qe(K),Qe(J);let Me=s.length/3,ue=E.generateSideWallUV(n,s,Me-6,Me-3,Me-2,Me-1);I(ue[0]),I(ue[1]),I(ue[3]),I(ue[1]),I(ue[2]),I(ue[3])}function Qe(he){s.push(l[he*3+0]),s.push(l[he*3+1]),s.push(l[he*3+2])}function I(he){r.push(he.x),r.push(he.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return md(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ho[s.type]().fromJSON(s)),new i(n,e.options)}},pd={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new pe(r,o),new pe(a,l),new pe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],p=e[s*3+1],g=e[s*3+2],S=e[r*3],m=e[r*3+1],f=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new pe(o,1-l),new pe(c,1-u),new pe(d,1-g),new pe(S,1-f)]:[new pe(a,1-l),new pe(h,1-u),new pe(p,1-g),new pe(m,1-f)]}};function md(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var hr=class i extends Mt{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Je(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new N,d=new pe,p=new N,g=new N,S=new N,m=0,f=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:m=e[E+1].x-e[E].x,f=e[E+1].y-e[E].y,p.x=f*1,p.y=-m,p.z=f*0,S.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(S.x,S.y,S.z);break;default:m=e[E+1].x-e[E].x,f=e[E+1].y-e[E].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=S.x,p.y+=S.y,p.z+=S.z,p.normalize(),l.push(p.x,p.y,p.z),S.copy(g)}for(let E=0;E<=t;E++){let T=n+E*h*s,_=Math.sin(T),P=Math.cos(T);for(let C=0;C<=e.length-1;C++){u.x=e[C].x*_,u.y=e[C].y,u.z=e[C].x*P,o.push(u.x,u.y,u.z),d.x=E/t,d.y=C/(e.length-1),a.push(d.x,d.y);let U=l[3*C+0]*_,w=l[3*C+1],y=l[3*C+0]*P;c.push(U,w,y)}}for(let E=0;E<t;E++)for(let T=0;T<e.length-1;T++){let _=T+E*e.length,P=_,C=_+e.length,U=_+e.length+1,w=_+1;r.push(P,C,w),r.push(U,w,C)}this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("uv",new et(a,2)),this.setAttribute("normal",new et(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var wn=class i extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,p=[],g=[],S=[],m=[];for(let f=0;f<h;f++){let E=f*d-o;for(let T=0;T<c;T++){let _=T*u-r;g.push(_,-E,0),S.push(0,0,1),m.push(T/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let E=0;E<a;E++){let T=E+c*f,_=E+c*(f+1),P=E+1+c*(f+1),C=E+1+c*f;p.push(T,_,C),p.push(_,P,C)}this.setIndex(p),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(S,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},xs=class i extends Mt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,p=new N,g=new pe;for(let S=0;S<=s;S++){for(let m=0;m<=n;m++){let f=r+m/n*o;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let S=0;S<s;S++){let m=S*(n+1);for(let f=0;f<n;f++){let E=f+m,T=E,_=E+n+1,P=E+n+2,C=E+1;a.push(T,_,C),a.push(_,P,C)}}this.setIndex(a),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ii=class i extends Mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new N,d=new N,p=[],g=[],S=[],m=[];for(let f=0;f<=n;f++){let E=[],T=f/n,_=0;f===0&&o===0?_=.5/t:f===n&&l===Math.PI&&(_=-.5/t);for(let P=0;P<=t;P++){let C=P/t;u.x=-e*Math.cos(s+C*r)*Math.sin(o+T*a),u.y=e*Math.cos(o+T*a),u.z=e*Math.sin(s+C*r)*Math.sin(o+T*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),S.push(d.x,d.y,d.z),m.push(C+_,1-T),E.push(c++)}h.push(E)}for(let f=0;f<n;f++)for(let E=0;E<t;E++){let T=h[f][E+1],_=h[f][E],P=h[f+1][E],C=h[f+1][E+1];(f!==0||o>0)&&p.push(T,_,C),(f!==n-1||l<Math.PI)&&p.push(_,P,C)}this.setIndex(p),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(S,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ur=class i extends Mt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new N,u=new N,d=new N;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let S=g/s*r,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(S),u.y=(e+t*Math.cos(m))*Math.sin(S),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(S),h.y=e*Math.sin(S),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let S=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,E=(s+1)*p+g;o.push(S,m,E),o.push(m,f,E)}this.setIndex(o),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var dr=class i extends Mt{constructor(e=new rr(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new pe,h=new N,u=[],d=[],p=[],g=[];S(),this.setIndex(g),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(p,2));function S(){for(let T=0;T<t;T++)m(T);m(r===!1?t:0),E(),f()}function m(T){h=e.getPointAt(T/t,h);let _=o.normals[T],P=o.binormals[T];for(let C=0;C<=s;C++){let U=C/s*Math.PI*2,w=Math.sin(U),y=-Math.cos(U);l.x=y*_.x+w*P.x,l.y=y*_.y+w*P.y,l.z=y*_.z+w*P.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function f(){for(let T=1;T<=t;T++)for(let _=1;_<=s;_++){let P=(s+1)*(T-1)+(_-1),C=(s+1)*T+(_-1),U=(s+1)*T+_,w=(s+1)*(T-1)+_;g.push(P,C,w),g.push(C,U,w)}}function E(){for(let T=0;T<=t;T++)for(let _=0;_<=s;_++)c.x=T/t,c.y=_/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ho[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var hi=class extends Yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cc,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vs=class extends hi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var fo=class extends Yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},po=class extends Yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Zr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function gd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Pi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},mo=class extends Pi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nc,endingEnd:nc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ic:r=e,a=2*t-n;break;case sc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ic:o=e,l=2*n-t;break;case sc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),S=g*g,m=S*g,f=-d*m+2*d*S-d*g,E=(1+d)*m+(-1.5-2*d)*S+(-.5+d)*g+1,T=(-1-p)*m+(1.5+p)*S+.5*g,_=p*m-p*S;for(let P=0;P!==a;++P)r[P]=f*o[h+P]+E*o[c+P]+T*o[l+P]+_*o[u+P];return r}},go=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},xo=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zr(t,this.TimeBufferType),this.values=Zr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Zr(e.times,Array),values:Zr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vs:t=this.InterpolantFactoryMethodDiscrete;break;case $r:t=this.InterpolantFactoryMethodLinear;break;case Kr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vs;case this.InterpolantFactoryMethodLinear:return $r;case this.InterpolantFactoryMethodSmooth:return Kr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&gd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Kr,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let S=t[u+g];if(S!==t[d+g]||S!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=$r;var ui=class extends fn{constructor(e,t,n){super(e,t,n)}};ui.prototype.ValueTypeName="bool";ui.prototype.ValueBufferType=Array;ui.prototype.DefaultInterpolation=Vs;ui.prototype.InterpolantFactoryMethodLinear=void 0;ui.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};vo.prototype.ValueTypeName="color";var yo=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};yo.prototype.ValueTypeName="number";var Mo=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)An.slerpFlat(r,0,o,c-a,o,c,l);return r}},fr=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Mo(this.times,this.values,this.getValueSize(),e)}};fr.prototype.ValueTypeName="quaternion";fr.prototype.InterpolantFactoryMethodSmooth=void 0;var di=class extends fn{constructor(e,t,n){super(e,t,n)}};di.prototype.ValueTypeName="string";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=Vs;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends fn{constructor(e,t,n,s){super(e,t,n,s)}};So.prototype.ValueTypeName="vector";var _o=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},_h=new _o,bo=class{constructor(e){this.manager=e!==void 0?e:_h,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var pr=class extends Ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var ec=new pt,Al=new N,wl=new N,To=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hs,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Al.setFromMatrixPosition(e.matrixWorld),t.position.copy(Al),wl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wl),t.updateMatrixWorld(),ec.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ec,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ec)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var El=new pt,Os=new N,tc=new N,uc=class extends To{constructor(){super(new Ut(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new it(2,1,1,1),new it(0,1,1,1),new it(3,1,1,1),new it(1,1,1,1),new it(3,0,1,1),new it(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Os.setFromMatrixPosition(e.matrixWorld),n.position.copy(Os),tc.copy(n.position),tc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(tc),n.updateMatrixWorld(),s.makeTranslation(-Os.x,-Os.y,-Os.z),El.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(El,n.coordinateSystem,n.reversedDepth)}},mr=class extends pr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new uc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Di=class extends Js{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dc=class extends To{constructor(){super(new Di(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ys=class extends pr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new dc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ao=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Uc="\\[\\]\\.:\\/",xd=new RegExp("["+Uc+"]","g"),Nc="[^"+Uc+"]",vd="[^"+Uc.replace("\\.","")+"]",yd=/((?:WC+[\/:])*)/.source.replace("WC",Nc),Md=/(WCOD+)?/.source.replace("WCOD",vd),Sd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nc),_d=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nc),bd=new RegExp("^"+yd+Md+Sd+_d+"$"),Td=["material","materials","bones","map"],fc=class{constructor(e,t,n){let s=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xd,"")}static parseTrackName(e){let t=bd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Td.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=fc;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hg=new Float32Array(1);function Fc(i,e,t,n){let s=Ad(n);switch(t){case Tc:return i*e;case wc:return i*e/s.components*s.byteLength;case ko:return i*e/s.components*s.byteLength;case Ec:return i*e*2/s.components*s.byteLength;case Vo:return i*e*2/s.components*s.byteLength;case Ac:return i*e*3/s.components*s.byteLength;case vn:return i*e*4/s.components*s.byteLength;case Go:return i*e*4/s.components*s.byteLength;case vr:case yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Mr:case Sr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wo:case qo:return Math.max(i,16)*Math.max(e,8)/4;case Ho:case Xo:return Math.max(i,8)*Math.max(e,8)/2;case Yo:case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case jo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case $o:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ea:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ta:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case na:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ia:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case sa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ra:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case oa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case aa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ca:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case la:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ha:case ua:case da:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fa:case pa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ma:case ga:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ad(i){switch(i){case Cn:case Mc:return{byteLength:1,components:1};case Ms:case Sc:case Kn:return{byteLength:2,components:1};case Bo:case zo:return{byteLength:2,components:4};case Nn:case Oo:case Fn:return{byteLength:4,components:1};case _c:case bc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function qh(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ed(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],S=u[p];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++d,u[d]=S)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let S=u[p];i.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Cd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rd=`#ifdef USE_ALPHAHASH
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
#endif`,Id=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ld=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ud=`#ifdef USE_AOMAP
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
#endif`,Nd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fd=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Od=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vd=`#ifdef USE_IRIDESCENCE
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
#endif`,Gd=`#ifdef USE_BUMPMAP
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
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Qd=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,jd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,$d=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ef=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rf="gl_FragColor = linearToOutputTexel( gl_FragColor );",of=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,af=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,cf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lf=`#ifdef USE_ENVMAP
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
#endif`,hf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,df=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ff=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gf=`#ifdef USE_GRADIENTMAP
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
}`,xf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mf=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Sf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,_f=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Ef=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Cf=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Rf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,If=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Df=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ff=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Of=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bf=`#if defined( USE_POINTS_UV )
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
#endif`,zf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wf=`#ifdef USE_MORPHTARGETS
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
#endif`,Xf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Yf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qf=`#ifdef USE_NORMALMAP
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
#endif`,jf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$f=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ep=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,np=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ip=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,sp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,op=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ap=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,up=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,dp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,fp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,pp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mp=`#ifdef USE_SKINNING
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
#endif`,gp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xp=`#ifdef USE_SKINNING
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
#endif`,vp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_p=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,bp=`#ifdef USE_TRANSMISSION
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
#endif`,Tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ep=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rp=`uniform sampler2D t2D;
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Up=`#include <common>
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
}`,Np=`#if DEPTH_PACKING == 3200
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
}`,Fp=`#define DISTANCE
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
}`,Op=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kp=`uniform float scale;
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Gp=`#include <common>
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
}`,Hp=`uniform vec3 diffuse;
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
}`,Wp=`#define LAMBERT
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
}`,Xp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,qp=`#define MATCAP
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
}`,Yp=`#define MATCAP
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
}`,Zp=`#define NORMAL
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
}`,Kp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Jp=`#define PHONG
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
}`,Qp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,jp=`#define STANDARD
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
}`,$p=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,em=`#define TOON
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
}`,tm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,nm=`uniform float size;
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#include <common>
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
}`,rm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,om=`uniform float rotation;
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
}`,am=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Cd,alphahash_pars_fragment:Rd,alphamap_fragment:Id,alphamap_pars_fragment:Pd,alphatest_fragment:Dd,alphatest_pars_fragment:Ld,aomap_fragment:Ud,aomap_pars_fragment:Nd,batching_pars_vertex:Fd,batching_vertex:Od,begin_vertex:Bd,beginnormal_vertex:zd,bsdfs:kd,iridescence_fragment:Vd,bumpmap_pars_fragment:Gd,clipping_planes_fragment:Hd,clipping_planes_pars_fragment:Wd,clipping_planes_pars_vertex:Xd,clipping_planes_vertex:qd,color_fragment:Yd,color_pars_fragment:Zd,color_pars_vertex:Kd,color_vertex:Jd,common:Qd,cube_uv_reflection_fragment:jd,defaultnormal_vertex:$d,displacementmap_pars_vertex:ef,displacementmap_vertex:tf,emissivemap_fragment:nf,emissivemap_pars_fragment:sf,colorspace_fragment:rf,colorspace_pars_fragment:of,envmap_fragment:af,envmap_common_pars_fragment:cf,envmap_pars_fragment:lf,envmap_pars_vertex:hf,envmap_physical_pars_fragment:Sf,envmap_vertex:uf,fog_vertex:df,fog_pars_vertex:ff,fog_fragment:pf,fog_pars_fragment:mf,gradientmap_pars_fragment:gf,lightmap_pars_fragment:xf,lights_lambert_fragment:vf,lights_lambert_pars_fragment:yf,lights_pars_begin:Mf,lights_toon_fragment:_f,lights_toon_pars_fragment:bf,lights_phong_fragment:Tf,lights_phong_pars_fragment:Af,lights_physical_fragment:wf,lights_physical_pars_fragment:Ef,lights_fragment_begin:Cf,lights_fragment_maps:Rf,lights_fragment_end:If,logdepthbuf_fragment:Pf,logdepthbuf_pars_fragment:Df,logdepthbuf_pars_vertex:Lf,logdepthbuf_vertex:Uf,map_fragment:Nf,map_pars_fragment:Ff,map_particle_fragment:Of,map_particle_pars_fragment:Bf,metalnessmap_fragment:zf,metalnessmap_pars_fragment:kf,morphinstance_vertex:Vf,morphcolor_vertex:Gf,morphnormal_vertex:Hf,morphtarget_pars_vertex:Wf,morphtarget_vertex:Xf,normal_fragment_begin:qf,normal_fragment_maps:Yf,normal_pars_fragment:Zf,normal_pars_vertex:Kf,normal_vertex:Jf,normalmap_pars_fragment:Qf,clearcoat_normal_fragment_begin:jf,clearcoat_normal_fragment_maps:$f,clearcoat_pars_fragment:ep,iridescence_pars_fragment:tp,opaque_fragment:np,packing:ip,premultiplied_alpha_fragment:sp,project_vertex:rp,dithering_fragment:op,dithering_pars_fragment:ap,roughnessmap_fragment:cp,roughnessmap_pars_fragment:lp,shadowmap_pars_fragment:hp,shadowmap_pars_vertex:up,shadowmap_vertex:dp,shadowmask_pars_fragment:fp,skinbase_vertex:pp,skinning_pars_vertex:mp,skinning_vertex:gp,skinnormal_vertex:xp,specularmap_fragment:vp,specularmap_pars_fragment:yp,tonemapping_fragment:Mp,tonemapping_pars_fragment:Sp,transmission_fragment:_p,transmission_pars_fragment:bp,uv_pars_fragment:Tp,uv_pars_vertex:Ap,uv_vertex:wp,worldpos_vertex:Ep,background_vert:Cp,background_frag:Rp,backgroundCube_vert:Ip,backgroundCube_frag:Pp,cube_vert:Dp,cube_frag:Lp,depth_vert:Up,depth_frag:Np,distanceRGBA_vert:Fp,distanceRGBA_frag:Op,equirect_vert:Bp,equirect_frag:zp,linedashed_vert:kp,linedashed_frag:Vp,meshbasic_vert:Gp,meshbasic_frag:Hp,meshlambert_vert:Wp,meshlambert_frag:Xp,meshmatcap_vert:qp,meshmatcap_frag:Yp,meshnormal_vert:Zp,meshnormal_frag:Kp,meshphong_vert:Jp,meshphong_frag:Qp,meshphysical_vert:jp,meshphysical_frag:$p,meshtoon_vert:em,meshtoon_frag:tm,points_vert:nm,points_frag:im,shadow_vert:sm,shadow_frag:rm,sprite_vert:om,sprite_frag:am},Ae={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},On={basic:{uniforms:Xt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Xt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Xt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Xt([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Xt([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Xt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Xt([Ae.points,Ae.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Xt([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Xt([Ae.common,Ae.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Xt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Xt([Ae.sprite,Ae.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:Xt([Ae.common,Ae.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:Xt([Ae.lights,Ae.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};On.physical={uniforms:Xt([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var xa={r:0,b:0,g:0},Fi=new un,cm=new pt;function lm(i,e,t,n,s,r,o){let a=new Ze(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(T){let _=T.isScene===!0?T.background:null;return _&&_.isTexture&&(_=(T.backgroundBlurriness>0?t:e).get(_)),_}function S(T){let _=!1,P=g(T);P===null?f(a,l):P&&P.isColor&&(f(P,1),_=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,_){let P=g(_);P&&(P.isCubeTexture||P.mapping===gr)?(h===void 0&&(h=new mt(new xn(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:Ni(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Nt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,U,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Fi.copy(_.backgroundRotation),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(cm.makeRotationFromEuler(Fi)),h.material.toneMapped=tt.getTransfer(P.colorSpace)!==st,(u!==P||d!==P.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=P,d=P.version,p=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new mt(new wn(2,2),new Wt({name:"BackgroundMaterial",uniforms:Ni(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=tt.getTransfer(P.colorSpace)!==st,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||d!==P.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=P,d=P.version,p=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function f(T,_){T.getRGB(xa,Dc(i)),n.buffers.color.setClear(xa.r,xa.g,xa.b,_,o)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,_=1){a.set(T),l=_,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,f(a,l)},render:S,addToRenderList:m,dispose:E}}function hm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(v,R,L,O,X){let V=!1,G=u(O,L,R);r!==G&&(r=G,c(r.object)),V=p(v,O,L,X),V&&g(v,O,L,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,_(v,R,L,O),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,R,L){let O=L.wireframe===!0,X=n[v.id];X===void 0&&(X={},n[v.id]=X);let V=X[R.id];V===void 0&&(V={},X[R.id]=V);let G=V[O];return G===void 0&&(G=d(l()),V[O]=G),G}function d(v){let R=[],L=[],O=[];for(let X=0;X<t;X++)R[X]=0,L[X]=0,O[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:O,object:v,attributes:{},index:null}}function p(v,R,L,O){let X=r.attributes,V=R.attributes,G=0,q=L.getAttributes();for(let B in q)if(q[B].location>=0){let ee=X[B],se=V[B];if(se===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(se=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(se=v.instanceColor)),ee===void 0||ee.attribute!==se||se&&ee.data!==se.data)return!0;G++}return r.attributesNum!==G||r.index!==O}function g(v,R,L,O){let X={},V=R.attributes,G=0,q=L.getAttributes();for(let B in q)if(q[B].location>=0){let ee=V[B];ee===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(ee=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(ee=v.instanceColor));let se={};se.attribute=ee,ee&&ee.data&&(se.data=ee.data),X[B]=se,G++}r.attributes=X,r.attributesNum=G,r.index=O}function S(){let v=r.newAttributes;for(let R=0,L=v.length;R<L;R++)v[R]=0}function m(v){f(v,0)}function f(v,R){let L=r.newAttributes,O=r.enabledAttributes,X=r.attributeDivisors;L[v]=1,O[v]===0&&(i.enableVertexAttribArray(v),O[v]=1),X[v]!==R&&(i.vertexAttribDivisor(v,R),X[v]=R)}function E(){let v=r.newAttributes,R=r.enabledAttributes;for(let L=0,O=R.length;L<O;L++)R[L]!==v[L]&&(i.disableVertexAttribArray(L),R[L]=0)}function T(v,R,L,O,X,V,G){G===!0?i.vertexAttribIPointer(v,R,L,X,V):i.vertexAttribPointer(v,R,L,O,X,V)}function _(v,R,L,O){S();let X=O.attributes,V=L.getAttributes(),G=R.defaultAttributeValues;for(let q in V){let B=V[q];if(B.location>=0){let le=X[q];if(le===void 0&&(q==="instanceMatrix"&&v.instanceMatrix&&(le=v.instanceMatrix),q==="instanceColor"&&v.instanceColor&&(le=v.instanceColor)),le!==void 0){let ee=le.normalized,se=le.itemSize,Te=e.get(le);if(Te===void 0)continue;let He=Te.buffer,Ue=Te.type,We=Te.bytesPerElement,Q=Ue===i.INT||Ue===i.UNSIGNED_INT||le.gpuType===Oo;if(le.isInterleavedBufferAttribute){let oe=le.data,Ee=oe.stride,Ce=le.offset;if(oe.isInstancedInterleavedBuffer){for(let Re=0;Re<B.locationSize;Re++)f(B.location+Re,oe.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Re=0;Re<B.locationSize;Re++)m(B.location+Re);i.bindBuffer(i.ARRAY_BUFFER,He);for(let Re=0;Re<B.locationSize;Re++)T(B.location+Re,se/B.locationSize,Ue,ee,Ee*We,(Ce+se/B.locationSize*Re)*We,Q)}else{if(le.isInstancedBufferAttribute){for(let oe=0;oe<B.locationSize;oe++)f(B.location+oe,le.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let oe=0;oe<B.locationSize;oe++)m(B.location+oe);i.bindBuffer(i.ARRAY_BUFFER,He);for(let oe=0;oe<B.locationSize;oe++)T(B.location+oe,se/B.locationSize,Ue,ee,se*We,se/B.locationSize*oe*We,Q)}}else if(G!==void 0){let ee=G[q];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(B.location,ee);break;case 3:i.vertexAttrib3fv(B.location,ee);break;case 4:i.vertexAttrib4fv(B.location,ee);break;default:i.vertexAttrib1fv(B.location,ee)}}}}E()}function P(){w();for(let v in n){let R=n[v];for(let L in R){let O=R[L];for(let X in O)h(O[X].object),delete O[X];delete R[L]}delete n[v]}}function C(v){if(n[v.id]===void 0)return;let R=n[v.id];for(let L in R){let O=R[L];for(let X in O)h(O[X].object),delete O[X];delete R[L]}delete n[v.id]}function U(v){for(let R in n){let L=n[R];if(L[v.id]===void 0)continue;let O=L[v.id];for(let X in O)h(O[X].object),delete O[X];delete L[v.id]}}function w(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:y,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfProgram:U,initAttributes:S,enableAttribute:m,disableUnusedAttributes:E}}function um(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let S=0;S<u;S++)g+=h[S]*d[S];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function dm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let U=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(U){return!(U!==vn&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(U){let w=U===Kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==Cn&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Fn&&!w)}function l(U){if(U==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:E,maxVaryings:T,maxFragmentUniforms:_,vertexTextures:P,maxSamples:C}}function fm(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Pn,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,S=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let E=r?0:n,T=E*4,_=f.clippingState||null;l.value=_,_=h(g,d,T,p);for(let P=0;P!==T;++P)_[P]=t[P];f.clippingState=_,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let S=u!==null?u.length:0,m=null;if(S!==0){if(m=l.value,g!==!0||m===null){let f=p+S*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<f)&&(m=new Float32Array(f));for(let T=0,_=p;T!==S;++T,_+=4)o.copy(u[T]).applyMatrix4(E,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}function pm(i){let e=new WeakMap;function t(o,a){return a===Uo?o.mapping=Li:a===No&&(o.mapping=Ui),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Uo||a===No)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ro(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var As=4,bh=[.125,.215,.35,.446,.526,.582],zi=20,Oc=new Di,Th=new Ze,Bc=null,zc=0,kc=0,Vc=!1,Bi=(1+Math.sqrt(5))/2,Ts=1/Bi,Ah=[new N(-Bi,Ts,0),new N(Bi,Ts,0),new N(-Ts,0,Bi),new N(Ts,0,Bi),new N(0,Bi,-Ts),new N(0,Bi,Ts),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],mm=new N,Es=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=mm}=r;Bc=this._renderer.getRenderTarget(),zc=this._renderer.getActiveCubeFace(),kc=this._renderer.getActiveMipmapLevel(),Vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ch(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bc,zc,kc),this._renderer.xr.enabled=Vc,e.scissorTest=!1,va(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Li||e.mapping===Ui?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bc=this._renderer.getRenderTarget(),zc=this._renderer.getActiveCubeFace(),kc=this._renderer.getActiveMipmapLevel(),Vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Vt,minFilter:Vt,generateMipmaps:!1,type:Kn,format:vn,colorSpace:Ti,depthBuffer:!1},s=wh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gm(r)),this._blurMaterial=xm(r,e,t)}return s}_compileMaterial(e){let t=new mt(this._lodPlanes[0],e);this._renderer.compile(t,Oc)}_sceneToCubeUV(e,t,n,s,r){let l=new Ut(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Th),u.toneMapping=En,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let S=new li({name:"PMREM.Background",side:Nt,depthWrite:!1,depthTest:!1}),m=new mt(new xn,S),f=!1,E=e.background;E?E.isColor&&(S.color.copy(E),e.background=null,f=!0):(S.color.copy(Th),f=!0);for(let T=0;T<6;T++){let _=T%3;_===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):_===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));let P=this._cubeSize;va(s,_*P,T>2?P:0,P,P),u.setRenderTarget(s),f&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=E}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Li||e.mapping===Ui;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ch()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new mt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;va(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Oc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ah[(s-r-1)%Ah.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new mt(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*zi-1),S=r/g,m=isFinite(r)?1+Math.floor(h*S):zi;m>zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${zi}`);let f=[],E=0;for(let U=0;U<zi;++U){let w=U/S,y=Math.exp(-w*w/2);f.push(y),U===0?E+=y:U<m&&(E+=2*y)}for(let U=0;U<f.length;U++)f[U]=f[U]/E;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-n;let _=this._sizeLods[s],P=3*_*(s>T-As?s-T+As:0),C=4*(this._cubeSize-_);va(t,P,C,3*_,2*_),l.setRenderTarget(t),l.render(u,Oc)}};function gm(i){let e=[],t=[],n=[],s=i,r=i-As+1+bh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-As?l=bh[o-i+As-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,S=3,m=2,f=1,E=new Float32Array(S*g*p),T=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let C=0;C<p;C++){let U=C%3*2/3-1,w=C>2?0:-1,y=[U,w,0,U+2/3,w,0,U+2/3,w+1,0,U,w,0,U+2/3,w+1,0,U,w+1,0];E.set(y,S*g*C),T.set(d,m*g*C);let v=[C,C,C,C,C,C];_.set(v,f*g*C)}let P=new Mt;P.setAttribute("position",new bt(E,S)),P.setAttribute("uv",new bt(T,m)),P.setAttribute("faceIndex",new bt(_,f)),e.push(P),s>As&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function wh(i,e,t){let n=new Gt(i,e,t);return n.texture.mapping=gr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function va(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function xm(i,e,t){let n=new Float32Array(zi),s=new N(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Eh(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Ch(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Qc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function vm(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Uo||l===No,h=l===Li||l===Ui;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Es(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Es(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ym(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&as("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Mm(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,g=u.attributes.position,S=0;if(p!==null){let E=p.array;S=p.version;for(let T=0,_=E.length;T<_;T+=3){let P=E[T+0],C=E[T+1],U=E[T+2];d.push(P,C,C,U,U,P)}}else if(g!==void 0){let E=g.array;S=g.version;for(let T=0,_=E.length/3-1;T<_;T+=3){let P=T+0,C=T+1,U=T+2;d.push(P,C,C,U,U,P)}}else return;let m=new(Pc(d)?Ks:Zs)(d,1);m.version=S;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Sm(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*o),t.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*o,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function u(d,p,g,S){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],S[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,S,0,g);let f=0;for(let E=0;E<g;E++)f+=p[E]*S[E];t.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function _m(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function bm(i,e,t){let n=new WeakMap,s=new it;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let y=function(){U.dispose(),n.delete(a),a.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],T=0;p===!0&&(T=1),g===!0&&(T=2),S===!0&&(T=3);let _=a.attributes.position.count*T,P=1;_>e.maxTextureSize&&(P=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let C=new Float32Array(_*P*4*u),U=new Xs(C,_,P,u);U.type=Fn,U.needsUpdate=!0;let w=T*4;for(let v=0;v<u;v++){let R=m[v],L=f[v],O=E[v],X=_*P*4*v;for(let V=0;V<R.count;V++){let G=V*w;p===!0&&(s.fromBufferAttribute(R,V),C[X+G+0]=s.x,C[X+G+1]=s.y,C[X+G+2]=s.z,C[X+G+3]=0),g===!0&&(s.fromBufferAttribute(L,V),C[X+G+4]=s.x,C[X+G+5]=s.y,C[X+G+6]=s.z,C[X+G+7]=0),S===!0&&(s.fromBufferAttribute(O,V),C[X+G+8]=s.x,C[X+G+9]=s.y,C[X+G+10]=s.z,C[X+G+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:U,size:new pe(_,P)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let S=0;S<c.length;S++)p+=c[S];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Tm(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Yh=new Kt,Rh=new Ei(1,1),Zh=new Xs,Kh=new io,Jh=new Qs,Ih=[],Ph=[],Dh=new Float32Array(16),Lh=new Float32Array(9),Uh=new Float32Array(4);function Cs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ih[s];if(r===void 0&&(r=new Float32Array(s),Ih[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ct(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Rt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Sa(i,e){let t=Ph[e];t===void 0&&(t=new Int32Array(e),Ph[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Am(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2fv(this.addr,e),Rt(t,e)}}function Em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;i.uniform3fv(this.addr,e),Rt(t,e)}}function Cm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4fv(this.addr,e),Rt(t,e)}}function Rm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;Uh.set(n),i.uniformMatrix2fv(this.addr,!1,Uh),Rt(t,n)}}function Im(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;Lh.set(n),i.uniformMatrix3fv(this.addr,!1,Lh),Rt(t,n)}}function Pm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;Dh.set(n),i.uniformMatrix4fv(this.addr,!1,Dh),Rt(t,n)}}function Dm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2iv(this.addr,e),Rt(t,e)}}function Um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3iv(this.addr,e),Rt(t,e)}}function Nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4iv(this.addr,e),Rt(t,e)}}function Fm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Om(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2uiv(this.addr,e),Rt(t,e)}}function Bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3uiv(this.addr,e),Rt(t,e)}}function zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4uiv(this.addr,e),Rt(t,e)}}function km(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Rh.compareFunction=Rc,r=Rh):r=Yh,t.setTexture2D(e||r,s)}function Vm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Kh,s)}function Gm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Jh,s)}function Hm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Zh,s)}function Wm(i){switch(i){case 5126:return Am;case 35664:return wm;case 35665:return Em;case 35666:return Cm;case 35674:return Rm;case 35675:return Im;case 35676:return Pm;case 5124:case 35670:return Dm;case 35667:case 35671:return Lm;case 35668:case 35672:return Um;case 35669:case 35673:return Nm;case 5125:return Fm;case 36294:return Om;case 36295:return Bm;case 36296:return zm;case 35678:case 36198:case 36298:case 36306:case 35682:return km;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return Hm}}function Xm(i,e){i.uniform1fv(this.addr,e)}function qm(i,e){let t=Cs(e,this.size,2);i.uniform2fv(this.addr,t)}function Ym(i,e){let t=Cs(e,this.size,3);i.uniform3fv(this.addr,t)}function Zm(i,e){let t=Cs(e,this.size,4);i.uniform4fv(this.addr,t)}function Km(i,e){let t=Cs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jm(i,e){let t=Cs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Qm(i,e){let t=Cs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function jm(i,e){i.uniform1iv(this.addr,e)}function $m(i,e){i.uniform2iv(this.addr,e)}function e0(i,e){i.uniform3iv(this.addr,e)}function t0(i,e){i.uniform4iv(this.addr,e)}function n0(i,e){i.uniform1uiv(this.addr,e)}function i0(i,e){i.uniform2uiv(this.addr,e)}function s0(i,e){i.uniform3uiv(this.addr,e)}function r0(i,e){i.uniform4uiv(this.addr,e)}function o0(i,e,t){let n=this.cache,s=e.length,r=Sa(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Yh,r[o])}function a0(i,e,t){let n=this.cache,s=e.length,r=Sa(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Kh,r[o])}function c0(i,e,t){let n=this.cache,s=e.length,r=Sa(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Jh,r[o])}function l0(i,e,t){let n=this.cache,s=e.length,r=Sa(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Zh,r[o])}function h0(i){switch(i){case 5126:return Xm;case 35664:return qm;case 35665:return Ym;case 35666:return Zm;case 35674:return Km;case 35675:return Jm;case 35676:return Qm;case 5124:case 35670:return jm;case 35667:case 35671:return $m;case 35668:case 35672:return e0;case 35669:case 35673:return t0;case 5125:return n0;case 36294:return i0;case 36295:return s0;case 36296:return r0;case 35678:case 36198:case 36298:case 36306:case 35682:return o0;case 35679:case 36299:case 36307:return a0;case 35680:case 36300:case 36308:case 36293:return c0;case 36289:case 36303:case 36311:case 36292:return l0}}var Hc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wm(t.type)}},Wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=h0(t.type)}},Xc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Gc=/(\w+)(\])?(\[|\.)?/g;function Nh(i,e){i.seq.push(e),i.map[e.id]=e}function u0(i,e,t){let n=i.name,s=n.length;for(Gc.lastIndex=0;;){let r=Gc.exec(n),o=Gc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Nh(t,c===void 0?new Hc(a,i,e):new Wc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Xc(a),Nh(t,u)),t=u}}}var ws=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);u0(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Fh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var d0=37297,f0=0;function p0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Oh=new qe;function m0(i){tt._getMatrix(Oh,tt.workingColorSpace,i);let e=`mat3( ${Oh.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case Gs:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Bh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+p0(i.getShaderSource(e),a)}else return r}function g0(i,e){let t=m0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function x0(i,e){let t;switch(e){case Jl:t="Linear";break;case Ql:t="Reinhard";break;case jl:t="Cineon";break;case $l:t="ACESFilmic";break;case th:t="AgX";break;case nh:t="Neutral";break;case eh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ya=new N;function v0(){tt.getLuminanceCoefficients(ya);let i=ya.x.toFixed(4),e=ya.y.toFixed(4),t=ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function M0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function S0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function _r(i){return i!==""}function zh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _0=/^[ \t]*#include +<([\w\d./]+)>/gm;function qc(i){return i.replace(_0,T0)}var b0=new Map;function T0(i,e){let t=Ke[e];if(t===void 0){let n=b0.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return qc(t)}var A0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vh(i){return i.replace(A0,w0)}function w0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function E0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===mc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===wo?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ln&&(e="SHADOWMAP_TYPE_VSM"),e}function C0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Li:case Ui:e="ENVMAP_TYPE_CUBE";break;case gr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function R0(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ui&&(e="ENVMAP_MODE_REFRACTION"),e}function I0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case vc:e="ENVMAP_BLENDING_MULTIPLY";break;case Zl:e="ENVMAP_BLENDING_MIX";break;case Kl:e="ENVMAP_BLENDING_ADD";break}return e}function P0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function D0(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=E0(t),c=C0(t),h=R0(t),u=I0(t),d=P0(t),p=y0(t),g=M0(r),S=s.createProgram(),m,f,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_r).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_r).join(`
`),f.length>0&&(f+=`
`)):(m=[Gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),f=[Gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==En?"#define TONE_MAPPING":"",t.toneMapping!==En?Ke.tonemapping_pars_fragment:"",t.toneMapping!==En?x0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,g0("linearToOutputTexel",t.outputColorSpace),v0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_r).join(`
`)),o=qc(o),o=zh(o,t),o=kh(o,t),a=qc(a),a=zh(a,t),a=kh(a,t),o=Vh(o),a=Vh(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let T=E+m+o,_=E+f+a,P=Fh(s,s.VERTEX_SHADER,T),C=Fh(s,s.FRAGMENT_SHADER,_);s.attachShader(S,P),s.attachShader(S,C),t.index0AttributeName!==void 0?s.bindAttribLocation(S,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function U(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(S)||"",O=s.getShaderInfoLog(P)||"",X=s.getShaderInfoLog(C)||"",V=L.trim(),G=O.trim(),q=X.trim(),B=!0,le=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,P,C);else{let ee=Bh(s,P,"vertex"),se=Bh(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+ee+`
`+se)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(G===""||q==="")&&(le=!1);le&&(R.diagnostics={runnable:B,programLog:V,vertexShader:{log:G,prefix:m},fragmentShader:{log:q,prefix:f}})}s.deleteShader(P),s.deleteShader(C),w=new ws(s,S),y=S0(s,S)}let w;this.getUniforms=function(){return w===void 0&&U(this),w};let y;this.getAttributes=function(){return y===void 0&&U(this),y};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(S,d0)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=f0++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=P,this.fragmentShader=C,this}var L0=0,Yc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Zc(e),t.set(e,n)),n}},Zc=class{constructor(e){this.id=L0++,this.code=e,this.usedTimes=0}};function U0(i,e,t,n,s,r,o){let a=new Ys,l=new Yc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,v,R,L,O){let X=L.fog,V=O.geometry,G=y.isMeshStandardMaterial?L.environment:null,q=(y.isMeshStandardMaterial?t:e).get(y.envMap||G),B=q&&q.mapping===gr?q.image.height:null,le=g[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));let ee=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,se=ee!==void 0?ee.length:0,Te=0;V.morphAttributes.position!==void 0&&(Te=1),V.morphAttributes.normal!==void 0&&(Te=2),V.morphAttributes.color!==void 0&&(Te=3);let He,Ue,We,Q;if(le){let Xe=On[le];He=Xe.vertexShader,Ue=Xe.fragmentShader}else He=y.vertexShader,Ue=y.fragmentShader,l.update(y),We=l.getVertexShaderID(y),Q=l.getFragmentShaderID(y);let oe=i.getRenderTarget(),Ee=i.state.buffers.depth.getReversed(),Ce=O.isInstancedMesh===!0,Re=O.isBatchedMesh===!0,Ye=!!y.map,Qe=!!y.matcap,I=!!q,he=!!y.aoMap,te=!!y.lightMap,K=!!y.bumpMap,J=!!y.normalMap,Me=!!y.displacementMap,ue=!!y.emissiveMap,xe=!!y.metalnessMap,Oe=!!y.roughnessMap,Be=y.anisotropy>0,A=y.clearcoat>0,M=y.dispersion>0,x=y.iridescence>0,D=y.sheen>0,k=y.transmission>0,z=Be&&!!y.anisotropyMap,$=A&&!!y.clearcoatMap,j=A&&!!y.clearcoatNormalMap,_e=A&&!!y.clearcoatRoughnessMap,be=x&&!!y.iridescenceMap,ae=x&&!!y.iridescenceThicknessMap,ve=D&&!!y.sheenColorMap,De=D&&!!y.sheenRoughnessMap,Se=!!y.specularMap,ge=!!y.specularColorMap,Ne=!!y.specularIntensityMap,F=k&&!!y.transmissionMap,ie=k&&!!y.thicknessMap,re=!!y.gradientMap,ye=!!y.alphaMap,ce=y.alphaTest>0,ne=!!y.alphaHash,fe=!!y.extensions,Pe=En;y.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Pe=i.toneMapping);let Ve={shaderID:le,shaderType:y.type,shaderName:y.name,vertexShader:He,fragmentShader:Ue,defines:y.defines,customVertexShaderID:We,customFragmentShaderID:Q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:Re,batchingColor:Re&&O._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&O.instanceColor!==null,instancingMorph:Ce&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Ti,alphaToCoverage:!!y.alphaToCoverage,map:Ye,matcap:Qe,envMap:I,envMapMode:I&&q.mapping,envMapCubeUVHeight:B,aoMap:he,lightMap:te,bumpMap:K,normalMap:J,displacementMap:d&&Me,emissiveMap:ue,normalMapObjectSpace:J&&y.normalMapType===oh,normalMapTangentSpace:J&&y.normalMapType===Cc,metalnessMap:xe,roughnessMap:Oe,anisotropy:Be,anisotropyMap:z,clearcoat:A,clearcoatMap:$,clearcoatNormalMap:j,clearcoatRoughnessMap:_e,dispersion:M,iridescence:x,iridescenceMap:be,iridescenceThicknessMap:ae,sheen:D,sheenColorMap:ve,sheenRoughnessMap:De,specularMap:Se,specularColorMap:ge,specularIntensityMap:Ne,transmission:k,transmissionMap:F,thicknessMap:ie,gradientMap:re,opaque:y.transparent===!1&&y.blending===Xn&&y.alphaToCoverage===!1,alphaMap:ye,alphaTest:ce,alphaHash:ne,combine:y.combine,mapUv:Ye&&S(y.map.channel),aoMapUv:he&&S(y.aoMap.channel),lightMapUv:te&&S(y.lightMap.channel),bumpMapUv:K&&S(y.bumpMap.channel),normalMapUv:J&&S(y.normalMap.channel),displacementMapUv:Me&&S(y.displacementMap.channel),emissiveMapUv:ue&&S(y.emissiveMap.channel),metalnessMapUv:xe&&S(y.metalnessMap.channel),roughnessMapUv:Oe&&S(y.roughnessMap.channel),anisotropyMapUv:z&&S(y.anisotropyMap.channel),clearcoatMapUv:$&&S(y.clearcoatMap.channel),clearcoatNormalMapUv:j&&S(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&S(y.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&S(y.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&S(y.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&S(y.sheenColorMap.channel),sheenRoughnessMapUv:De&&S(y.sheenRoughnessMap.channel),specularMapUv:Se&&S(y.specularMap.channel),specularColorMapUv:ge&&S(y.specularColorMap.channel),specularIntensityMapUv:Ne&&S(y.specularIntensityMap.channel),transmissionMapUv:F&&S(y.transmissionMap.channel),thicknessMapUv:ie&&S(y.thicknessMap.channel),alphaMapUv:ye&&S(y.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(J||Be),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!V.attributes.uv&&(Ye||ye),fog:!!X,useFog:y.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ee,skinning:O.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Te,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pe,decodeVideoTexture:Ye&&y.map.isVideoTexture===!0&&tt.getTransfer(y.map.colorSpace)===st,decodeVideoTextureEmissive:ue&&y.emissiveMap.isVideoTexture===!0&&tt.getTransfer(y.emissiveMap.colorSpace)===st,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Jt,flipSided:y.side===Nt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:fe&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&y.extensions.multiDraw===!0||Re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ve.vertexUv1s=c.has(1),Ve.vertexUv2s=c.has(2),Ve.vertexUv3s=c.has(3),c.clear(),Ve}function f(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)v.push(R),v.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(E(v,y),T(v,y),v.push(i.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function E(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function T(y,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){let v=g[y.type],R;if(v){let L=On[v];R=xh.clone(L.uniforms)}else R=y.uniforms;return R}function P(y,v){let R;for(let L=0,O=h.length;L<O;L++){let X=h[L];if(X.cacheKey===v){R=X,++R.usedTimes;break}}return R===void 0&&(R=new D0(i,v,y,r),h.push(R)),R}function C(y){if(--y.usedTimes===0){let v=h.indexOf(y);h[v]=h[h.length-1],h.pop(),y.destroy()}}function U(y){l.remove(y)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:P,releaseProgram:C,releaseShaderCache:U,programs:h,dispose:w}}function N0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function F0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Hh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Wh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,p,g,S,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:S,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=S,f.group=m),e++,f}function a(u,d,p,g,S,m){let f=o(u,d,p,g,S,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(u,d,p,g,S,m){let f=o(u,d,p,g,S,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||F0),n.length>1&&n.sort(d||Hh),s.length>1&&s.sort(d||Hh)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function O0(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Wh,i.set(n,[o])):s>=r.length?(o=new Wh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function B0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Ze};break;case"SpotLight":t={position:new N,direction:new N,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function z0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var k0=0;function V0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function G0(i){let e=new B0,t=z0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new pt,o=new pt;function a(c){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,g=0,S=0,m=0,f=0,E=0,T=0,_=0,P=0,C=0,U=0;c.sort(V0);for(let y=0,v=c.length;y<v;y++){let R=c[y],L=R.color,O=R.intensity,X=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=L.r*O,u+=L.g*O,d+=L.b*O;else if(R.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(R.sh.coefficients[G],O);U++}else if(R.isDirectionalLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let q=R.shadow,B=t.get(R);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=V,n.directionalShadowMatrix[p]=R.shadow.matrix,E++}n.directional[p]=G,p++}else if(R.isSpotLight){let G=e.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(L).multiplyScalar(O),G.distance=X,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,n.spot[S]=G;let q=R.shadow;if(R.map&&(n.spotLightMap[P]=R.map,P++,q.updateMatrices(R),R.castShadow&&C++),n.spotLightMatrix[S]=q.matrix,R.castShadow){let B=t.get(R);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,n.spotShadow[S]=B,n.spotShadowMap[S]=V,_++}S++}else if(R.isRectAreaLight){let G=e.get(R);G.color.copy(L).multiplyScalar(O),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=G,m++}else if(R.isPointLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let q=R.shadow,B=t.get(R);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,B.shadowCameraNear=q.camera.near,B.shadowCameraFar=q.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=R.shadow.matrix,T++}n.point[g]=G,g++}else if(R.isHemisphereLight){let G=e.get(R);G.skyColor.copy(R.color).multiplyScalar(O),G.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[f]=G,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let w=n.hash;(w.directionalLength!==p||w.pointLength!==g||w.spotLength!==S||w.rectAreaLength!==m||w.hemiLength!==f||w.numDirectionalShadows!==E||w.numPointShadows!==T||w.numSpotShadows!==_||w.numSpotMaps!==P||w.numLightProbes!==U)&&(n.directional.length=p,n.spot.length=S,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=_+P-C,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=U,w.directionalLength=p,w.pointLength=g,w.spotLength=S,w.rectAreaLength=m,w.hemiLength=f,w.numDirectionalShadows=E,w.numPointShadows=T,w.numSpotShadows=_,w.numSpotMaps=P,w.numLightProbes=U,n.version=k0++)}function l(c,h){let u=0,d=0,p=0,g=0,S=0,m=h.matrixWorldInverse;for(let f=0,E=c.length;f<E;f++){let T=c[f];if(T.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(T.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(T.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(T.width*.5,0,0),_.halfHeight.set(0,T.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){let _=n.hemi[S];_.direction.setFromMatrixPosition(T.matrixWorld),_.direction.transformDirection(m),S++}}}return{setup:a,setupView:l,state:n}}function Xh(i){let e=new G0(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function H0(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Xh(i),e.set(s,[a])):r>=o.length?(a=new Xh(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var W0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function q0(i,e,t){let n=new hs,s=new pe,r=new pe,o=new it,a=new fo({depthPacking:rh}),l=new po,c={},h=t.maxTextureSize,u={[Wn]:Nt,[Nt]:Wn,[Jt]:Jt},d=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:W0,fragmentShader:X0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Mt;g.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new mt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mc;let f=this.type;this.render=function(C,U,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let y=i.getRenderTarget(),v=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Zn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let O=f!==Ln&&this.type===Ln,X=f===Ln&&this.type!==Ln;for(let V=0,G=C.length;V<G;V++){let q=C[V],B=q.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let le=B.getFrameExtents();if(s.multiply(le),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/le.x),s.x=r.x*le.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/le.y),s.y=r.y*le.y,B.mapSize.y=r.y)),B.map===null||O===!0||X===!0){let se=this.type!==Ln?{minFilter:en,magFilter:en}:{};B.map!==null&&B.map.dispose(),B.map=new Gt(s.x,s.y,se),B.map.texture.name=q.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let ee=B.getViewportCount();for(let se=0;se<ee;se++){let Te=B.getViewport(se);o.set(r.x*Te.x,r.y*Te.y,r.x*Te.z,r.y*Te.w),L.viewport(o),B.updateMatrices(q,se),n=B.getFrustum(),_(U,w,B.camera,q,this.type)}B.isPointLightShadow!==!0&&this.type===Ln&&E(B,w),B.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(y,v,R)};function E(C,U){let w=e.update(S);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Gt(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(U,null,w,d,S,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(U,null,w,p,S,null)}function T(C,U,w,y){let v=null,R=w.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(R!==void 0)v=R;else if(v=w.isPointLight===!0?l:a,i.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){let L=v.uuid,O=U.uuid,X=c[L];X===void 0&&(X={},c[L]=X);let V=X[O];V===void 0&&(V=v.clone(),X[O]=V,U.addEventListener("dispose",P)),v=V}if(v.visible=U.visible,v.wireframe=U.wireframe,y===Ln?v.side=U.shadowSide!==null?U.shadowSide:U.side:v.side=U.shadowSide!==null?U.shadowSide:u[U.side],v.alphaMap=U.alphaMap,v.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,v.map=U.map,v.clipShadows=U.clipShadows,v.clippingPlanes=U.clippingPlanes,v.clipIntersection=U.clipIntersection,v.displacementMap=U.displacementMap,v.displacementScale=U.displacementScale,v.displacementBias=U.displacementBias,v.wireframeLinewidth=U.wireframeLinewidth,v.linewidth=U.linewidth,w.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let L=i.properties.get(v);L.light=w}return v}function _(C,U,w,y,v){if(C.visible===!1)return;if(C.layers.test(U.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&v===Ln)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,C.matrixWorld);let O=e.update(C),X=C.material;if(Array.isArray(X)){let V=O.groups;for(let G=0,q=V.length;G<q;G++){let B=V[G],le=X[B.materialIndex];if(le&&le.visible){let ee=T(C,le,y,v);C.onBeforeShadow(i,C,U,w,O,ee,B),i.renderBufferDirect(w,null,O,ee,C,B),C.onAfterShadow(i,C,U,w,O,ee,B)}}}else if(X.visible){let V=T(C,X,y,v);C.onBeforeShadow(i,C,U,w,O,V,null),i.renderBufferDirect(w,null,O,V,C,null),C.onAfterShadow(i,C,U,w,O,V,null)}}let L=C.children;for(let O=0,X=L.length;O<X;O++)_(L[O],U,w,y,v)}function P(C){C.target.removeEventListener("dispose",P);for(let w in c){let y=c[w],v=C.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}var Y0={[Eo]:Co,[Ro]:Do,[Io]:Lo,[bi]:Po,[Co]:Eo,[Do]:Ro,[Lo]:Io,[Po]:bi};function Z0(i,e){function t(){let F=!1,ie=new it,re=null,ye=new it(0,0,0,0);return{setMask:function(ce){re!==ce&&!F&&(i.colorMask(ce,ce,ce,ce),re=ce)},setLocked:function(ce){F=ce},setClear:function(ce,ne,fe,Pe,Ve){Ve===!0&&(ce*=Pe,ne*=Pe,fe*=Pe),ie.set(ce,ne,fe,Pe),ye.equals(ie)===!1&&(i.clearColor(ce,ne,fe,Pe),ye.copy(ie))},reset:function(){F=!1,re=null,ye.set(-1,0,0,0)}}}function n(){let F=!1,ie=!1,re=null,ye=null,ce=null;return{setReversed:function(ne){if(ie!==ne){let fe=e.get("EXT_clip_control");ne?fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.ZERO_TO_ONE_EXT):fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.NEGATIVE_ONE_TO_ONE_EXT),ie=ne;let Pe=ce;ce=null,this.setClear(Pe)}},getReversed:function(){return ie},setTest:function(ne){ne?oe(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(ne){re!==ne&&!F&&(i.depthMask(ne),re=ne)},setFunc:function(ne){if(ie&&(ne=Y0[ne]),ye!==ne){switch(ne){case Eo:i.depthFunc(i.NEVER);break;case Co:i.depthFunc(i.ALWAYS);break;case Ro:i.depthFunc(i.LESS);break;case bi:i.depthFunc(i.LEQUAL);break;case Io:i.depthFunc(i.EQUAL);break;case Po:i.depthFunc(i.GEQUAL);break;case Do:i.depthFunc(i.GREATER);break;case Lo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=ne}},setLocked:function(ne){F=ne},setClear:function(ne){ce!==ne&&(ie&&(ne=1-ne),i.clearDepth(ne),ce=ne)},reset:function(){F=!1,re=null,ye=null,ce=null,ie=!1}}}function s(){let F=!1,ie=null,re=null,ye=null,ce=null,ne=null,fe=null,Pe=null,Ve=null;return{setTest:function(Xe){F||(Xe?oe(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(Xe){ie!==Xe&&!F&&(i.stencilMask(Xe),ie=Xe)},setFunc:function(Xe,ot,_t){(re!==Xe||ye!==ot||ce!==_t)&&(i.stencilFunc(Xe,ot,_t),re=Xe,ye=ot,ce=_t)},setOp:function(Xe,ot,_t){(ne!==Xe||fe!==ot||Pe!==_t)&&(i.stencilOp(Xe,ot,_t),ne=Xe,fe=ot,Pe=_t)},setLocked:function(Xe){F=Xe},setClear:function(Xe){Ve!==Xe&&(i.clearStencil(Xe),Ve=Xe)},reset:function(){F=!1,ie=null,re=null,ye=null,ce=null,ne=null,fe=null,Pe=null,Ve=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,S=!1,m=null,f=null,E=null,T=null,_=null,P=null,C=null,U=new Ze(0,0,0),w=0,y=!1,v=null,R=null,L=null,O=null,X=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,q=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(B)[1]),G=q>=1):B.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),G=q>=2);let le=null,ee={},se=i.getParameter(i.SCISSOR_BOX),Te=i.getParameter(i.VIEWPORT),He=new it().fromArray(se),Ue=new it().fromArray(Te);function We(F,ie,re,ye){let ce=new Uint8Array(4),ne=i.createTexture();i.bindTexture(F,ne),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let fe=0;fe<re;fe++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(ie+fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return ne}let Q={};Q[i.TEXTURE_2D]=We(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=We(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=We(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=We(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(i.DEPTH_TEST),o.setFunc(bi),K(!1),J(pc),oe(i.CULL_FACE),he(Zn);function oe(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Ee(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Ce(F,ie){return u[F]!==ie?(i.bindFramebuffer(F,ie),u[F]=ie,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ie),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ie),!0):!1}function Re(F,ie){let re=p,ye=!1;if(F){re=d.get(ie),re===void 0&&(re=[],d.set(ie,re));let ce=F.textures;if(re.length!==ce.length||re[0]!==i.COLOR_ATTACHMENT0){for(let ne=0,fe=ce.length;ne<fe;ne++)re[ne]=i.COLOR_ATTACHMENT0+ne;re.length=ce.length,ye=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,ye=!0);ye&&i.drawBuffers(re)}function Ye(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let Qe={[ci]:i.FUNC_ADD,[Pl]:i.FUNC_SUBTRACT,[Dl]:i.FUNC_REVERSE_SUBTRACT};Qe[Ll]=i.MIN,Qe[Ul]=i.MAX;let I={[Nl]:i.ZERO,[Fl]:i.ONE,[Ol]:i.SRC_COLOR,[Jr]:i.SRC_ALPHA,[Hl]:i.SRC_ALPHA_SATURATE,[Vl]:i.DST_COLOR,[zl]:i.DST_ALPHA,[Bl]:i.ONE_MINUS_SRC_COLOR,[Qr]:i.ONE_MINUS_SRC_ALPHA,[Gl]:i.ONE_MINUS_DST_COLOR,[kl]:i.ONE_MINUS_DST_ALPHA,[Wl]:i.CONSTANT_COLOR,[Xl]:i.ONE_MINUS_CONSTANT_COLOR,[ql]:i.CONSTANT_ALPHA,[Yl]:i.ONE_MINUS_CONSTANT_ALPHA};function he(F,ie,re,ye,ce,ne,fe,Pe,Ve,Xe){if(F===Zn){S===!0&&(Ee(i.BLEND),S=!1);return}if(S===!1&&(oe(i.BLEND),S=!0),F!==Il){if(F!==m||Xe!==y){if((f!==ci||_!==ci)&&(i.blendEquation(i.FUNC_ADD),f=ci,_=ci),Xe)switch(F){case Xn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fi:i.blendFunc(i.ONE,i.ONE);break;case gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Xn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}E=null,T=null,P=null,C=null,U.set(0,0,0),w=0,m=F,y=Xe}return}ce=ce||ie,ne=ne||re,fe=fe||ye,(ie!==f||ce!==_)&&(i.blendEquationSeparate(Qe[ie],Qe[ce]),f=ie,_=ce),(re!==E||ye!==T||ne!==P||fe!==C)&&(i.blendFuncSeparate(I[re],I[ye],I[ne],I[fe]),E=re,T=ye,P=ne,C=fe),(Pe.equals(U)===!1||Ve!==w)&&(i.blendColor(Pe.r,Pe.g,Pe.b,Ve),U.copy(Pe),w=Ve),m=F,y=!1}function te(F,ie){F.side===Jt?Ee(i.CULL_FACE):oe(i.CULL_FACE);let re=F.side===Nt;ie&&(re=!re),K(re),F.blending===Xn&&F.transparent===!1?he(Zn):he(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let ye=F.stencilWrite;a.setTest(ye),ye&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ue(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(F){v!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),v=F)}function J(F){F!==Cl?(oe(i.CULL_FACE),F!==R&&(F===pc?i.cullFace(i.BACK):F===Rl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),R=F}function Me(F){F!==L&&(G&&i.lineWidth(F),L=F)}function ue(F,ie,re){F?(oe(i.POLYGON_OFFSET_FILL),(O!==ie||X!==re)&&(i.polygonOffset(ie,re),O=ie,X=re)):Ee(i.POLYGON_OFFSET_FILL)}function xe(F){F?oe(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function Oe(F){F===void 0&&(F=i.TEXTURE0+V-1),le!==F&&(i.activeTexture(F),le=F)}function Be(F,ie,re){re===void 0&&(le===null?re=i.TEXTURE0+V-1:re=le);let ye=ee[re];ye===void 0&&(ye={type:void 0,texture:void 0},ee[re]=ye),(ye.type!==F||ye.texture!==ie)&&(le!==re&&(i.activeTexture(re),le=re),i.bindTexture(F,ie||Q[F]),ye.type=F,ye.texture=ie)}function A(){let F=ee[le];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function x(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function D(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function k(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function z(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _e(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function be(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ae(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ve(F){He.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),He.copy(F))}function De(F){Ue.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Ue.copy(F))}function Se(F,ie){let re=c.get(ie);re===void 0&&(re=new WeakMap,c.set(ie,re));let ye=re.get(F);ye===void 0&&(ye=i.getUniformBlockIndex(ie,F.name),re.set(F,ye))}function ge(F,ie){let ye=c.get(ie).get(F);l.get(ie)!==ye&&(i.uniformBlockBinding(ie,ye,F.__bindingPointIndex),l.set(ie,ye))}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},le=null,ee={},u={},d=new WeakMap,p=[],g=null,S=!1,m=null,f=null,E=null,T=null,_=null,P=null,C=null,U=new Ze(0,0,0),w=0,y=!1,v=null,R=null,L=null,O=null,X=null,He.set(0,0,i.canvas.width,i.canvas.height),Ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:oe,disable:Ee,bindFramebuffer:Ce,drawBuffers:Re,useProgram:Ye,setBlending:he,setMaterial:te,setFlipSided:K,setCullFace:J,setLineWidth:Me,setPolygonOffset:ue,setScissorTest:xe,activeTexture:Oe,bindTexture:Be,unbindTexture:A,compressedTexImage2D:M,compressedTexImage3D:x,texImage2D:be,texImage3D:ae,updateUBOMapping:Se,uniformBlockBinding:ge,texStorage2D:j,texStorage3D:_e,texSubImage2D:D,texSubImage3D:k,compressedTexSubImage2D:z,compressedTexSubImage3D:$,scissor:ve,viewport:De,reset:Ne}}function K0(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return p?new OffscreenCanvas(A,M):Ws("canvas")}function S(A,M,x){let D=1,k=Be(A);if((k.width>x||k.height>x)&&(D=x/Math.max(k.width,k.height)),D<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let z=Math.floor(D*k.width),$=Math.floor(D*k.height);u===void 0&&(u=g(z,$));let j=M?g(z,$):u;return j.width=z,j.height=$,j.getContext("2d").drawImage(A,0,0,z,$),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+z+"x"+$+")."),j}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(A,M,x,D,k=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let z=M;if(M===i.RED&&(x===i.FLOAT&&(z=i.R32F),x===i.HALF_FLOAT&&(z=i.R16F),x===i.UNSIGNED_BYTE&&(z=i.R8)),M===i.RED_INTEGER&&(x===i.UNSIGNED_BYTE&&(z=i.R8UI),x===i.UNSIGNED_SHORT&&(z=i.R16UI),x===i.UNSIGNED_INT&&(z=i.R32UI),x===i.BYTE&&(z=i.R8I),x===i.SHORT&&(z=i.R16I),x===i.INT&&(z=i.R32I)),M===i.RG&&(x===i.FLOAT&&(z=i.RG32F),x===i.HALF_FLOAT&&(z=i.RG16F),x===i.UNSIGNED_BYTE&&(z=i.RG8)),M===i.RG_INTEGER&&(x===i.UNSIGNED_BYTE&&(z=i.RG8UI),x===i.UNSIGNED_SHORT&&(z=i.RG16UI),x===i.UNSIGNED_INT&&(z=i.RG32UI),x===i.BYTE&&(z=i.RG8I),x===i.SHORT&&(z=i.RG16I),x===i.INT&&(z=i.RG32I)),M===i.RGB_INTEGER&&(x===i.UNSIGNED_BYTE&&(z=i.RGB8UI),x===i.UNSIGNED_SHORT&&(z=i.RGB16UI),x===i.UNSIGNED_INT&&(z=i.RGB32UI),x===i.BYTE&&(z=i.RGB8I),x===i.SHORT&&(z=i.RGB16I),x===i.INT&&(z=i.RGB32I)),M===i.RGBA_INTEGER&&(x===i.UNSIGNED_BYTE&&(z=i.RGBA8UI),x===i.UNSIGNED_SHORT&&(z=i.RGBA16UI),x===i.UNSIGNED_INT&&(z=i.RGBA32UI),x===i.BYTE&&(z=i.RGBA8I),x===i.SHORT&&(z=i.RGBA16I),x===i.INT&&(z=i.RGBA32I)),M===i.RGB&&(x===i.UNSIGNED_INT_5_9_9_9_REV&&(z=i.RGB9_E5),x===i.UNSIGNED_INT_10F_11F_11F_REV&&(z=i.R11F_G11F_B10F)),M===i.RGBA){let $=k?Gs:tt.getTransfer(D);x===i.FLOAT&&(z=i.RGBA32F),x===i.HALF_FLOAT&&(z=i.RGBA16F),x===i.UNSIGNED_BYTE&&(z=$===st?i.SRGB8_ALPHA8:i.RGBA8),x===i.UNSIGNED_SHORT_4_4_4_4&&(z=i.RGBA4),x===i.UNSIGNED_SHORT_5_5_5_1&&(z=i.RGB5_A1)}return(z===i.R16F||z===i.R32F||z===i.RG16F||z===i.RG32F||z===i.RGBA16F||z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),z}function _(A,M){let x;return A?M===null||M===Nn||M===Ss?x=i.DEPTH24_STENCIL8:M===Fn?x=i.DEPTH32F_STENCIL8:M===Ms&&(x=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Nn||M===Ss?x=i.DEPTH_COMPONENT24:M===Fn?x=i.DEPTH_COMPONENT32F:M===Ms&&(x=i.DEPTH_COMPONENT16),x}function P(A,M){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==en&&A.minFilter!==Vt?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function C(A){let M=A.target;M.removeEventListener("dispose",C),w(M),M.isVideoTexture&&h.delete(M)}function U(A){let M=A.target;M.removeEventListener("dispose",U),v(M)}function w(A){let M=n.get(A);if(M.__webglInit===void 0)return;let x=A.source,D=d.get(x);if(D){let k=D[M.__cacheKey];k.usedTimes--,k.usedTimes===0&&y(A),Object.keys(D).length===0&&d.delete(x)}n.remove(A)}function y(A){let M=n.get(A);i.deleteTexture(M.__webglTexture);let x=A.source,D=d.get(x);delete D[M.__cacheKey],o.memory.textures--}function v(A){let M=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(M.__webglFramebuffer[D]))for(let k=0;k<M.__webglFramebuffer[D].length;k++)i.deleteFramebuffer(M.__webglFramebuffer[D][k]);else i.deleteFramebuffer(M.__webglFramebuffer[D]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[D])}else{if(Array.isArray(M.__webglFramebuffer))for(let D=0;D<M.__webglFramebuffer.length;D++)i.deleteFramebuffer(M.__webglFramebuffer[D]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let D=0;D<M.__webglColorRenderbuffer.length;D++)M.__webglColorRenderbuffer[D]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[D]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let x=A.textures;for(let D=0,k=x.length;D<k;D++){let z=n.get(x[D]);z.__webglTexture&&(i.deleteTexture(z.__webglTexture),o.memory.textures--),n.remove(x[D])}n.remove(A)}let R=0;function L(){R=0}function O(){let A=R;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),R+=1,A}function X(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function V(A,M){let x=n.get(A);if(A.isVideoTexture&&xe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&x.__version!==A.version){let D=A.image;if(D===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(D.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(x,A,M);return}}else A.isExternalTexture&&(x.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,x.__webglTexture,i.TEXTURE0+M)}function G(A,M){let x=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&x.__version!==A.version){Q(x,A,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,x.__webglTexture,i.TEXTURE0+M)}function q(A,M){let x=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&x.__version!==A.version){Q(x,A,M);return}t.bindTexture(i.TEXTURE_3D,x.__webglTexture,i.TEXTURE0+M)}function B(A,M){let x=n.get(A);if(A.version>0&&x.__version!==A.version){oe(x,A,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,x.__webglTexture,i.TEXTURE0+M)}let le={[rs]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[jr]:i.MIRRORED_REPEAT},ee={[en]:i.NEAREST,[ih]:i.NEAREST_MIPMAP_NEAREST,[xr]:i.NEAREST_MIPMAP_LINEAR,[Vt]:i.LINEAR,[Fo]:i.LINEAR_MIPMAP_NEAREST,[Un]:i.LINEAR_MIPMAP_LINEAR},se={[ah]:i.NEVER,[fh]:i.ALWAYS,[ch]:i.LESS,[Rc]:i.LEQUAL,[lh]:i.EQUAL,[dh]:i.GEQUAL,[hh]:i.GREATER,[uh]:i.NOTEQUAL};function Te(A,M){if(M.type===Fn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Vt||M.magFilter===Fo||M.magFilter===xr||M.magFilter===Un||M.minFilter===Vt||M.minFilter===Fo||M.minFilter===xr||M.minFilter===Un)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,le[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,le[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,le[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ee[M.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ee[M.minFilter]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,se[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===en||M.minFilter!==xr&&M.minFilter!==Un||M.type===Fn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let x=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,x.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function He(A,M){let x=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",C));let D=M.source,k=d.get(D);k===void 0&&(k={},d.set(D,k));let z=X(M);if(z!==A.__cacheKey){k[z]===void 0&&(k[z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,x=!0),k[z].usedTimes++;let $=k[A.__cacheKey];$!==void 0&&(k[A.__cacheKey].usedTimes--,$.usedTimes===0&&y(M)),A.__cacheKey=z,A.__webglTexture=k[z].texture}return x}function Ue(A,M,x){return Math.floor(Math.floor(A/x)/M)}function We(A,M,x,D){let z=A.updateRanges;if(z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,x,D,M.data);else{z.sort((ae,ve)=>ae.start-ve.start);let $=0;for(let ae=1;ae<z.length;ae++){let ve=z[$],De=z[ae],Se=ve.start+ve.count,ge=Ue(De.start,M.width,4),Ne=Ue(ve.start,M.width,4);De.start<=Se+1&&ge===Ne&&Ue(De.start+De.count-1,M.width,4)===ge?ve.count=Math.max(ve.count,De.start+De.count-ve.start):(++$,z[$]=De)}z.length=$+1;let j=i.getParameter(i.UNPACK_ROW_LENGTH),_e=i.getParameter(i.UNPACK_SKIP_PIXELS),be=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let ae=0,ve=z.length;ae<ve;ae++){let De=z[ae],Se=Math.floor(De.start/4),ge=Math.ceil(De.count/4),Ne=Se%M.width,F=Math.floor(Se/M.width),ie=ge,re=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),t.texSubImage2D(i.TEXTURE_2D,0,Ne,F,ie,re,x,D,M.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,j),i.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),i.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function Q(A,M,x){let D=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(D=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(D=i.TEXTURE_3D);let k=He(A,M),z=M.source;t.bindTexture(D,A.__webglTexture,i.TEXTURE0+x);let $=n.get(z);if(z.version!==$.__version||k===!0){t.activeTexture(i.TEXTURE0+x);let j=tt.getPrimaries(tt.workingColorSpace),_e=M.colorSpace===Jn?null:tt.getPrimaries(M.colorSpace),be=M.colorSpace===Jn||j===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let ae=S(M.image,!1,s.maxTextureSize);ae=Oe(M,ae);let ve=r.convert(M.format,M.colorSpace),De=r.convert(M.type),Se=T(M.internalFormat,ve,De,M.colorSpace,M.isVideoTexture);Te(D,M);let ge,Ne=M.mipmaps,F=M.isVideoTexture!==!0,ie=$.__version===void 0||k===!0,re=z.dataReady,ye=P(M,ae);if(M.isDepthTexture)Se=_(M.format===_s,M.type),ie&&(F?t.texStorage2D(i.TEXTURE_2D,1,Se,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,Se,ae.width,ae.height,0,ve,De,null));else if(M.isDataTexture)if(Ne.length>0){F&&ie&&t.texStorage2D(i.TEXTURE_2D,ye,Se,Ne[0].width,Ne[0].height);for(let ce=0,ne=Ne.length;ce<ne;ce++)ge=Ne[ce],F?re&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ge.width,ge.height,ve,De,ge.data):t.texImage2D(i.TEXTURE_2D,ce,Se,ge.width,ge.height,0,ve,De,ge.data);M.generateMipmaps=!1}else F?(ie&&t.texStorage2D(i.TEXTURE_2D,ye,Se,ae.width,ae.height),re&&We(M,ae,ve,De)):t.texImage2D(i.TEXTURE_2D,0,Se,ae.width,ae.height,0,ve,De,ae.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){F&&ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Se,Ne[0].width,Ne[0].height,ae.depth);for(let ce=0,ne=Ne.length;ce<ne;ce++)if(ge=Ne[ce],M.format!==vn)if(ve!==null)if(F){if(re)if(M.layerUpdates.size>0){let fe=Fc(ge.width,ge.height,M.format,M.type);for(let Pe of M.layerUpdates){let Ve=ge.data.subarray(Pe*fe/ge.data.BYTES_PER_ELEMENT,(Pe+1)*fe/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Pe,ge.width,ge.height,1,ve,Ve)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,ge.width,ge.height,ae.depth,ve,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,Se,ge.width,ge.height,ae.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,ge.width,ge.height,ae.depth,ve,De,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,Se,ge.width,ge.height,ae.depth,0,ve,De,ge.data)}else{F&&ie&&t.texStorage2D(i.TEXTURE_2D,ye,Se,Ne[0].width,Ne[0].height);for(let ce=0,ne=Ne.length;ce<ne;ce++)ge=Ne[ce],M.format!==vn?ve!==null?F?re&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,ge.width,ge.height,ve,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,Se,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?re&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ge.width,ge.height,ve,De,ge.data):t.texImage2D(i.TEXTURE_2D,ce,Se,ge.width,ge.height,0,ve,De,ge.data)}else if(M.isDataArrayTexture)if(F){if(ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Se,ae.width,ae.height,ae.depth),re)if(M.layerUpdates.size>0){let ce=Fc(ae.width,ae.height,M.format,M.type);for(let ne of M.layerUpdates){let fe=ae.data.subarray(ne*ce/ae.data.BYTES_PER_ELEMENT,(ne+1)*ce/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,ae.width,ae.height,1,ve,De,fe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ve,De,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Se,ae.width,ae.height,ae.depth,0,ve,De,ae.data);else if(M.isData3DTexture)F?(ie&&t.texStorage3D(i.TEXTURE_3D,ye,Se,ae.width,ae.height,ae.depth),re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ve,De,ae.data)):t.texImage3D(i.TEXTURE_3D,0,Se,ae.width,ae.height,ae.depth,0,ve,De,ae.data);else if(M.isFramebufferTexture){if(ie)if(F)t.texStorage2D(i.TEXTURE_2D,ye,Se,ae.width,ae.height);else{let ce=ae.width,ne=ae.height;for(let fe=0;fe<ye;fe++)t.texImage2D(i.TEXTURE_2D,fe,Se,ce,ne,0,ve,De,null),ce>>=1,ne>>=1}}else if(Ne.length>0){if(F&&ie){let ce=Be(Ne[0]);t.texStorage2D(i.TEXTURE_2D,ye,Se,ce.width,ce.height)}for(let ce=0,ne=Ne.length;ce<ne;ce++)ge=Ne[ce],F?re&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ve,De,ge):t.texImage2D(i.TEXTURE_2D,ce,Se,ve,De,ge);M.generateMipmaps=!1}else if(F){if(ie){let ce=Be(ae);t.texStorage2D(i.TEXTURE_2D,ye,Se,ce.width,ce.height)}re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,De,ae)}else t.texImage2D(i.TEXTURE_2D,0,Se,ve,De,ae);m(M)&&f(D),$.__version=z.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function oe(A,M,x){if(M.image.length!==6)return;let D=He(A,M),k=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+x);let z=n.get(k);if(k.version!==z.__version||D===!0){t.activeTexture(i.TEXTURE0+x);let $=tt.getPrimaries(tt.workingColorSpace),j=M.colorSpace===Jn?null:tt.getPrimaries(M.colorSpace),_e=M.colorSpace===Jn||$===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let be=M.isCompressedTexture||M.image[0].isCompressedTexture,ae=M.image[0]&&M.image[0].isDataTexture,ve=[];for(let ne=0;ne<6;ne++)!be&&!ae?ve[ne]=S(M.image[ne],!0,s.maxCubemapSize):ve[ne]=ae?M.image[ne].image:M.image[ne],ve[ne]=Oe(M,ve[ne]);let De=ve[0],Se=r.convert(M.format,M.colorSpace),ge=r.convert(M.type),Ne=T(M.internalFormat,Se,ge,M.colorSpace),F=M.isVideoTexture!==!0,ie=z.__version===void 0||D===!0,re=k.dataReady,ye=P(M,De);Te(i.TEXTURE_CUBE_MAP,M);let ce;if(be){F&&ie&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Ne,De.width,De.height);for(let ne=0;ne<6;ne++){ce=ve[ne].mipmaps;for(let fe=0;fe<ce.length;fe++){let Pe=ce[fe];M.format!==vn?Se!==null?F?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe,0,0,Pe.width,Pe.height,Se,Pe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe,Ne,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe,0,0,Pe.width,Pe.height,Se,ge,Pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe,Ne,Pe.width,Pe.height,0,Se,ge,Pe.data)}}}else{if(ce=M.mipmaps,F&&ie){ce.length>0&&ye++;let ne=Be(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Ne,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(ae){F?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ve[ne].width,ve[ne].height,Se,ge,ve[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ne,ve[ne].width,ve[ne].height,0,Se,ge,ve[ne].data);for(let fe=0;fe<ce.length;fe++){let Ve=ce[fe].image[ne].image;F?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe+1,0,0,Ve.width,Ve.height,Se,ge,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe+1,Ne,Ve.width,Ve.height,0,Se,ge,Ve.data)}}else{F?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Se,ge,ve[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ne,Se,ge,ve[ne]);for(let fe=0;fe<ce.length;fe++){let Pe=ce[fe];F?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe+1,0,0,Se,ge,Pe.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe+1,Ne,Se,ge,Pe.image[ne])}}}m(M)&&f(i.TEXTURE_CUBE_MAP),z.__version=k.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Ee(A,M,x,D,k,z){let $=r.convert(x.format,x.colorSpace),j=r.convert(x.type),_e=T(x.internalFormat,$,j,x.colorSpace),be=n.get(M),ae=n.get(x);if(ae.__renderTarget=M,!be.__hasExternalTextures){let ve=Math.max(1,M.width>>z),De=Math.max(1,M.height>>z);k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?t.texImage3D(k,z,_e,ve,De,M.depth,0,$,j,null):t.texImage2D(k,z,_e,ve,De,0,$,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ue(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,D,k,ae.__webglTexture,0,Me(M)):(k===i.TEXTURE_2D||k>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,D,k,ae.__webglTexture,z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(A,M,x){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){let D=M.depthTexture,k=D&&D.isDepthTexture?D.type:null,z=_(M.stencilBuffer,k),$=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=Me(M);ue(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j,z,M.width,M.height):x?i.renderbufferStorageMultisample(i.RENDERBUFFER,j,z,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,z,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,A)}else{let D=M.textures;for(let k=0;k<D.length;k++){let z=D[k],$=r.convert(z.format,z.colorSpace),j=r.convert(z.type),_e=T(z.internalFormat,$,j,z.colorSpace),be=Me(M);x&&ue(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,_e,M.width,M.height):ue(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,_e,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,_e,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let D=n.get(M.depthTexture);D.__renderTarget=M,(!D.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),V(M.depthTexture,0);let k=D.__webglTexture,z=Me(M);if(M.depthTexture.format===os)ue(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,k,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,k,0);else if(M.depthTexture.format===_s)ue(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,k,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,k,0);else throw new Error("Unknown depthTexture format")}function Ye(A){let M=n.get(A),x=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let D=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),D){let k=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,D.removeEventListener("dispose",k)};D.addEventListener("dispose",k),M.__depthDisposeCallback=k}M.__boundDepthTexture=D}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(x)throw new Error("target.depthTexture not supported in Cube render targets");let D=A.texture.mipmaps;D&&D.length>0?Re(M.__webglFramebuffer[0],A):Re(M.__webglFramebuffer,A)}else if(x){M.__webglDepthbuffer=[];for(let D=0;D<6;D++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[D]),M.__webglDepthbuffer[D]===void 0)M.__webglDepthbuffer[D]=i.createRenderbuffer(),Ce(M.__webglDepthbuffer[D],A,!1);else{let k=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=M.__webglDepthbuffer[D];i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,z)}}else{let D=A.texture.mipmaps;if(D&&D.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Ce(M.__webglDepthbuffer,A,!1);else{let k=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,z)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(A,M,x){let D=n.get(A);M!==void 0&&Ee(D.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),x!==void 0&&Ye(A)}function I(A){let M=A.texture,x=n.get(A),D=n.get(M);A.addEventListener("dispose",U);let k=A.textures,z=A.isWebGLCubeRenderTarget===!0,$=k.length>1;if($||(D.__webglTexture===void 0&&(D.__webglTexture=i.createTexture()),D.__version=M.version,o.memory.textures++),z){x.__webglFramebuffer=[];for(let j=0;j<6;j++)if(M.mipmaps&&M.mipmaps.length>0){x.__webglFramebuffer[j]=[];for(let _e=0;_e<M.mipmaps.length;_e++)x.__webglFramebuffer[j][_e]=i.createFramebuffer()}else x.__webglFramebuffer[j]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){x.__webglFramebuffer=[];for(let j=0;j<M.mipmaps.length;j++)x.__webglFramebuffer[j]=i.createFramebuffer()}else x.__webglFramebuffer=i.createFramebuffer();if($)for(let j=0,_e=k.length;j<_e;j++){let be=n.get(k[j]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&ue(A)===!1){x.__webglMultisampledFramebuffer=i.createFramebuffer(),x.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,x.__webglMultisampledFramebuffer);for(let j=0;j<k.length;j++){let _e=k[j];x.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,x.__webglColorRenderbuffer[j]);let be=r.convert(_e.format,_e.colorSpace),ae=r.convert(_e.type),ve=T(_e.internalFormat,be,ae,_e.colorSpace,A.isXRRenderTarget===!0),De=Me(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,De,ve,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,x.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(x.__webglDepthRenderbuffer=i.createRenderbuffer(),Ce(x.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(z){t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture),Te(i.TEXTURE_CUBE_MAP,M);for(let j=0;j<6;j++)if(M.mipmaps&&M.mipmaps.length>0)for(let _e=0;_e<M.mipmaps.length;_e++)Ee(x.__webglFramebuffer[j][_e],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,_e);else Ee(x.__webglFramebuffer[j],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);m(M)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if($){for(let j=0,_e=k.length;j<_e;j++){let be=k[j],ae=n.get(be),ve=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ve=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,ae.__webglTexture),Te(ve,be),Ee(x.__webglFramebuffer,A,be,i.COLOR_ATTACHMENT0+j,ve,0),m(be)&&f(ve)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,D.__webglTexture),Te(j,M),M.mipmaps&&M.mipmaps.length>0)for(let _e=0;_e<M.mipmaps.length;_e++)Ee(x.__webglFramebuffer[_e],A,M,i.COLOR_ATTACHMENT0,j,_e);else Ee(x.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,j,0);m(M)&&f(j),t.unbindTexture()}A.depthBuffer&&Ye(A)}function he(A){let M=A.textures;for(let x=0,D=M.length;x<D;x++){let k=M[x];if(m(k)){let z=E(A),$=n.get(k).__webglTexture;t.bindTexture(z,$),f(z),t.unbindTexture()}}}let te=[],K=[];function J(A){if(A.samples>0){if(ue(A)===!1){let M=A.textures,x=A.width,D=A.height,k=i.COLOR_BUFFER_BIT,z=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=n.get(A),j=M.length>1;if(j)for(let be=0;be<M.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,$.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,$.__webglMultisampledFramebuffer);let _e=A.texture.mipmaps;_e&&_e.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,$.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,$.__webglFramebuffer);for(let be=0;be<M.length;be++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(k|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(k|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,$.__webglColorRenderbuffer[be]);let ae=n.get(M[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,x,D,0,0,x,D,k,i.NEAREST),l===!0&&(te.length=0,K.length=0,te.push(i.COLOR_ATTACHMENT0+be),A.depthBuffer&&A.resolveDepthBuffer===!1&&(te.push(z),K.push(z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,K)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let be=0;be<M.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,$.__webglColorRenderbuffer[be]);let ae=n.get(M[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,$.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,$.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Me(A){return Math.min(s.maxSamples,A.samples)}function ue(A){let M=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function xe(A){let M=o.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Oe(A,M){let x=A.colorSpace,D=A.format,k=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||x!==Ti&&x!==Jn&&(tt.getTransfer(x)===st?(D!==vn||k!==Cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",x)),M}function Be(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=L,this.setTexture2D=V,this.setTexture2DArray=G,this.setTexture3D=q,this.setTextureCube=B,this.rebindTextures=Qe,this.setupRenderTarget=I,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=ue}function J0(i,e){function t(n,s=Jn){let r,o=tt.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===Bo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mc)return i.BYTE;if(n===Sc)return i.SHORT;if(n===Ms)return i.UNSIGNED_SHORT;if(n===Oo)return i.INT;if(n===Nn)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===Kn)return i.HALF_FLOAT;if(n===Tc)return i.ALPHA;if(n===Ac)return i.RGB;if(n===vn)return i.RGBA;if(n===os)return i.DEPTH_COMPONENT;if(n===_s)return i.DEPTH_STENCIL;if(n===wc)return i.RED;if(n===ko)return i.RED_INTEGER;if(n===Ec)return i.RG;if(n===Vo)return i.RG_INTEGER;if(n===Go)return i.RGBA_INTEGER;if(n===vr||n===yr||n===Mr||n===Sr)if(o===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ho||n===Wo||n===Xo||n===qo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ho)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yo||n===Zo||n===Ko)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yo||n===Zo)return o===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ko)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Jo||n===Qo||n===jo||n===$o||n===ea||n===ta||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===ca||n===la)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jo)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$o)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ea)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ta)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===na)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ia)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sa)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ra)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oa)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===aa)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ca)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===la)return o===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ha||n===ua||n===da)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ha)return o===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ua)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===da)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fa||n===pa||n===ma||n===ga)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===fa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ga)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Q0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j0=`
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

}`,Kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new tr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Wt({vertexShader:Q0,fragmentShader:j0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jc=class extends qn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,S=typeof XRWebGLBinding<"u",m=new Kc,f={},E=t.getContextAttributes(),T=null,_=null,P=[],C=[],U=new pe,w=null,y=new Ut;y.viewport=new it;let v=new Ut;v.viewport=new it;let R=[y,v],L=new Ao,O=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let oe=P[Q];return oe===void 0&&(oe=new ls,P[Q]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Q){let oe=P[Q];return oe===void 0&&(oe=new ls,P[Q]=oe),oe.getGripSpace()},this.getHand=function(Q){let oe=P[Q];return oe===void 0&&(oe=new ls,P[Q]=oe),oe.getHandSpace()};function V(Q){let oe=C.indexOf(Q.inputSource);if(oe===-1)return;let Ee=P[oe];Ee!==void 0&&(Ee.update(Q.inputSource,Q.frame,c||o),Ee.dispatchEvent({type:Q.type,data:Q.inputSource}))}function G(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",q);for(let Q=0;Q<P.length;Q++){let oe=C[Q];oe!==null&&(C[Q]=null,P[Q].disconnect(oe))}O=null,X=null,m.reset();for(let Q in f)delete f[Q];e.setRenderTarget(T),p=null,d=null,u=null,s=null,_=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&S&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",G),s.addEventListener("inputsourceschange",q),E.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(U),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Ce=null,Re=null;E.depth&&(Re=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=E.stencil?_s:os,Ce=E.stencil?Ss:Nn);let Ye={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ye),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Gt(d.textureWidth,d.textureHeight,{format:vn,type:Cn,depthTexture:new Ei(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Ee={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Gt(p.framebufferWidth,p.framebufferHeight,{format:vn,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),We.setContext(s),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(Q){for(let oe=0;oe<Q.removed.length;oe++){let Ee=Q.removed[oe],Ce=C.indexOf(Ee);Ce>=0&&(C[Ce]=null,P[Ce].disconnect(Ee))}for(let oe=0;oe<Q.added.length;oe++){let Ee=Q.added[oe],Ce=C.indexOf(Ee);if(Ce===-1){for(let Ye=0;Ye<P.length;Ye++)if(Ye>=C.length){C.push(Ee),Ce=Ye;break}else if(C[Ye]===null){C[Ye]=Ee,Ce=Ye;break}if(Ce===-1)break}let Re=P[Ce];Re&&Re.connect(Ee)}}let B=new N,le=new N;function ee(Q,oe,Ee){B.setFromMatrixPosition(oe.matrixWorld),le.setFromMatrixPosition(Ee.matrixWorld);let Ce=B.distanceTo(le),Re=oe.projectionMatrix.elements,Ye=Ee.projectionMatrix.elements,Qe=Re[14]/(Re[10]-1),I=Re[14]/(Re[10]+1),he=(Re[9]+1)/Re[5],te=(Re[9]-1)/Re[5],K=(Re[8]-1)/Re[0],J=(Ye[8]+1)/Ye[0],Me=Qe*K,ue=Qe*J,xe=Ce/(-K+J),Oe=xe*-K;if(oe.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Oe),Q.translateZ(xe),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Re[10]===-1)Q.projectionMatrix.copy(oe.projectionMatrix),Q.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let Be=Qe+xe,A=I+xe,M=Me-Oe,x=ue+(Ce-Oe),D=he*I/A*Be,k=te*I/A*Be;Q.projectionMatrix.makePerspective(M,x,D,k,Be,A),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function se(Q,oe){oe===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(oe.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let oe=Q.near,Ee=Q.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(Ee=m.depthFar)),L.near=v.near=y.near=oe,L.far=v.far=y.far=Ee,(O!==L.near||X!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,X=L.far),L.layers.mask=Q.layers.mask|6,y.layers.mask=L.layers.mask&3,v.layers.mask=L.layers.mask&5;let Ce=Q.parent,Re=L.cameras;se(L,Ce);for(let Ye=0;Ye<Re.length;Ye++)se(Re[Ye],Ce);Re.length===2?ee(L,y,v):L.projectionMatrix.copy(y.projectionMatrix),Te(Q,L,Ce)};function Te(Q,oe,Ee){Ee===null?Q.matrix.copy(oe.matrixWorld):(Q.matrix.copy(Ee.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(oe.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(oe.projectionMatrix),Q.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=eo*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Q){return f[Q]};let He=null;function Ue(Q,oe){if(h=oe.getViewerPose(c||o),g=oe,h!==null){let Ee=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Ce=!1;Ee.length!==L.cameras.length&&(L.cameras.length=0,Ce=!0);for(let I=0;I<Ee.length;I++){let he=Ee[I],te=null;if(p!==null)te=p.getViewport(he);else{let J=u.getViewSubImage(d,he);te=J.viewport,I===0&&(e.setRenderTargetTextures(_,J.colorTexture,J.depthStencilTexture),e.setRenderTarget(_))}let K=R[I];K===void 0&&(K=new Ut,K.layers.enable(I),K.viewport=new it,R[I]=K),K.matrix.fromArray(he.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(he.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(te.x,te.y,te.width,te.height),I===0&&(L.matrix.copy(K.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ce===!0&&L.cameras.push(K)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){u=n.getBinding();let I=u.getDepthInformation(Ee[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(Re&&Re.includes("camera-access")&&S){e.state.unbindTexture(),u=n.getBinding();for(let I=0;I<Ee.length;I++){let he=Ee[I].camera;if(he){let te=f[he];te||(te=new tr,f[he]=te);let K=u.getCameraImage(he);te.sourceTexture=K}}}}for(let Ee=0;Ee<P.length;Ee++){let Ce=C[Ee],Re=P[Ee];Ce!==null&&Re!==void 0&&Re.update(Ce,oe,c||o)}He&&He(Q,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),g=null}let We=new qh;We.setAnimationLoop(Ue),this.setAnimationLoop=function(Q){He=Q},this.dispose=function(){}}},Oi=new un,$0=new pt;function eg(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Dc(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,E,T,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),S(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,E,T):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Nt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Nt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let E=e.get(f),T=E.envMap,_=E.envMapRotation;T&&(m.envMap.value=T,Oi.copy(_),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),m.envMapRotation.value.setFromMatrix4($0.makeRotationFromEuler(Oi)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,E,T){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*E,m.scale.value=T*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,E){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Nt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function S(m,f){let E=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tg(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,T){let _=T.program;n.uniformBlockBinding(E,_)}function c(E,T){let _=s[E.id];_===void 0&&(g(E),_=h(E),s[E.id]=_,E.addEventListener("dispose",m));let P=T.program;n.updateUBOMapping(E,P);let C=e.render.frame;r[E.id]!==C&&(d(E),r[E.id]=C)}function h(E){let T=u();E.__bindingPointIndex=T;let _=i.createBuffer(),P=E.__size,C=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,P,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,_),_}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let T=s[E.id],_=E.uniforms,P=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let C=0,U=_.length;C<U;C++){let w=Array.isArray(_[C])?_[C]:[_[C]];for(let y=0,v=w.length;y<v;y++){let R=w[y];if(p(R,C,y,P)===!0){let L=R.__offset,O=Array.isArray(R.value)?R.value:[R.value],X=0;for(let V=0;V<O.length;V++){let G=O[V],q=S(G);typeof G=="number"||typeof G=="boolean"?(R.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,L+X,R.__data)):G.isMatrix3?(R.__data[0]=G.elements[0],R.__data[1]=G.elements[1],R.__data[2]=G.elements[2],R.__data[3]=0,R.__data[4]=G.elements[3],R.__data[5]=G.elements[4],R.__data[6]=G.elements[5],R.__data[7]=0,R.__data[8]=G.elements[6],R.__data[9]=G.elements[7],R.__data[10]=G.elements[8],R.__data[11]=0):(G.toArray(R.__data,X),X+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(E,T,_,P){let C=E.value,U=T+"_"+_;if(P[U]===void 0)return typeof C=="number"||typeof C=="boolean"?P[U]=C:P[U]=C.clone(),!0;{let w=P[U];if(typeof C=="number"||typeof C=="boolean"){if(w!==C)return P[U]=C,!0}else if(w.equals(C)===!1)return w.copy(C),!0}return!1}function g(E){let T=E.uniforms,_=0,P=16;for(let U=0,w=T.length;U<w;U++){let y=Array.isArray(T[U])?T[U]:[T[U]];for(let v=0,R=y.length;v<R;v++){let L=y[v],O=Array.isArray(L.value)?L.value:[L.value];for(let X=0,V=O.length;X<V;X++){let G=O[X],q=S(G),B=_%P,le=B%q.boundary,ee=B+le;_+=le,ee!==0&&P-ee<q.storage&&(_+=P-ee),L.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=q.storage}}}let C=_%P;return C>0&&(_+=P-C),E.__size=_,E.__cache={},this}function S(E){let T={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(T.boundary=4,T.storage=4):E.isVector2?(T.boundary=8,T.storage=8):E.isVector3||E.isColor?(T.boundary=16,T.storage=12):E.isVector4?(T.boundary=16,T.storage=16):E.isMatrix3?(T.boundary=48,T.storage=48):E.isMatrix4?(T.boundary=64,T.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),T}function m(E){let T=E.target;T.removeEventListener("dispose",m);let _=o.indexOf(T.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function f(){for(let E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Ma=class{constructor(e={}){let{canvas:t=ph(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),S=new Int32Array(4),m=null,f=null,E=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=En,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,P=!1;this._outputColorSpace=Zt;let C=0,U=0,w=null,y=-1,v=null,R=new it,L=new it,O=null,X=new Ze(0),V=0,G=t.width,q=t.height,B=1,le=null,ee=null,se=new it(0,0,G,q),Te=new it(0,0,G,q),He=!1,Ue=new hs,We=!1,Q=!1,oe=new pt,Ee=new N,Ce=new it,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function Qe(){return w===null?B:1}let I=n;function he(b,H){return t.getContext(b,H)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",ce,!1),I===null){let H="webgl2";if(I=he(H,b),I===null)throw he(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let te,K,J,Me,ue,xe,Oe,Be,A,M,x,D,k,z,$,j,_e,be,ae,ve,De,Se,ge,Ne;function F(){te=new ym(I),te.init(),Se=new J0(I,te),K=new dm(I,te,e,Se),J=new Z0(I,te),K.reversedDepthBuffer&&d&&J.buffers.depth.setReversed(!0),Me=new _m(I),ue=new N0,xe=new K0(I,te,J,ue,K,Se,Me),Oe=new pm(_),Be=new vm(_),A=new Ed(I),ge=new hm(I,A),M=new Mm(I,A,Me,ge),x=new Tm(I,M,A,Me),ae=new bm(I,K,xe),j=new fm(ue),D=new U0(_,Oe,Be,te,K,ge,j),k=new eg(_,ue),z=new O0,$=new H0(te),be=new lm(_,Oe,Be,J,x,p,l),_e=new q0(_,x,K),Ne=new tg(I,Me,K,J),ve=new um(I,te,Me),De=new Sm(I,te,Me),Me.programs=D.programs,_.capabilities=K,_.extensions=te,_.properties=ue,_.renderLists=z,_.shadowMap=_e,_.state=J,_.info=Me}F();let ie=new Jc(_,I);this.xr=ie,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let b=te.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=te.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(b){b!==void 0&&(B=b,this.setSize(G,q,!1))},this.getSize=function(b){return b.set(G,q)},this.setSize=function(b,H,Y=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=b,q=H,t.width=Math.floor(b*B),t.height=Math.floor(H*B),Y===!0&&(t.style.width=b+"px",t.style.height=H+"px"),this.setViewport(0,0,b,H)},this.getDrawingBufferSize=function(b){return b.set(G*B,q*B).floor()},this.setDrawingBufferSize=function(b,H,Y){G=b,q=H,B=Y,t.width=Math.floor(b*Y),t.height=Math.floor(H*Y),this.setViewport(0,0,b,H)},this.getCurrentViewport=function(b){return b.copy(R)},this.getViewport=function(b){return b.copy(se)},this.setViewport=function(b,H,Y,Z){b.isVector4?se.set(b.x,b.y,b.z,b.w):se.set(b,H,Y,Z),J.viewport(R.copy(se).multiplyScalar(B).round())},this.getScissor=function(b){return b.copy(Te)},this.setScissor=function(b,H,Y,Z){b.isVector4?Te.set(b.x,b.y,b.z,b.w):Te.set(b,H,Y,Z),J.scissor(L.copy(Te).multiplyScalar(B).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(b){J.setScissorTest(He=b)},this.setOpaqueSort=function(b){le=b},this.setTransparentSort=function(b){ee=b},this.getClearColor=function(b){return b.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(b=!0,H=!0,Y=!0){let Z=0;if(b){let W=!1;if(w!==null){let me=w.texture.format;W=me===Go||me===Vo||me===ko}if(W){let me=w.texture.type,we=me===Cn||me===Nn||me===Ms||me===Ss||me===Bo||me===zo,Le=be.getClearColor(),Ie=be.getClearAlpha(),ke=Le.r,Ge=Le.g,Fe=Le.b;we?(g[0]=ke,g[1]=Ge,g[2]=Fe,g[3]=Ie,I.clearBufferuiv(I.COLOR,0,g)):(S[0]=ke,S[1]=Ge,S[2]=Fe,S[3]=Ie,I.clearBufferiv(I.COLOR,0,S))}else Z|=I.COLOR_BUFFER_BIT}H&&(Z|=I.DEPTH_BUFFER_BIT),Y&&(Z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),be.dispose(),z.dispose(),$.dispose(),ue.dispose(),Oe.dispose(),Be.dispose(),x.dispose(),ge.dispose(),Ne.dispose(),D.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",_t),ie.removeEventListener("sessionend",Bt),It.stop()};function re(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let b=Me.autoReset,H=_e.enabled,Y=_e.autoUpdate,Z=_e.needsUpdate,W=_e.type;F(),Me.autoReset=b,_e.enabled=H,_e.autoUpdate=Y,_e.needsUpdate=Z,_e.type=W}function ce(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ne(b){let H=b.target;H.removeEventListener("dispose",ne),fe(H)}function fe(b){Pe(b),ue.remove(b)}function Pe(b){let H=ue.get(b).programs;H!==void 0&&(H.forEach(function(Y){D.releaseProgram(Y)}),b.isShaderMaterial&&D.releaseShaderCache(b))}this.renderBufferDirect=function(b,H,Y,Z,W,me){H===null&&(H=Re);let we=W.isMesh&&W.matrixWorld.determinant()<0,Le=gu(b,H,Y,Z,W);J.setMaterial(Z,we);let Ie=Y.index,ke=1;if(Z.wireframe===!0){if(Ie=M.getWireframeAttribute(Y),Ie===void 0)return;ke=2}let Ge=Y.drawRange,Fe=Y.attributes.position,je=Ge.start*ke,rt=(Ge.start+Ge.count)*ke;me!==null&&(je=Math.max(je,me.start*ke),rt=Math.min(rt,(me.start+me.count)*ke)),Ie!==null?(je=Math.max(je,0),rt=Math.min(rt,Ie.count)):Fe!=null&&(je=Math.max(je,0),rt=Math.min(rt,Fe.count));let yt=rt-je;if(yt<0||yt===1/0)return;ge.setup(W,Z,Le,Y,Ie);let ht,at=ve;if(Ie!==null&&(ht=A.get(Ie),at=De,at.setIndex(ht)),W.isMesh)Z.wireframe===!0?(J.setLineWidth(Z.wireframeLinewidth*Qe()),at.setMode(I.LINES)):at.setMode(I.TRIANGLES);else if(W.isLine){let ze=Z.linewidth;ze===void 0&&(ze=1),J.setLineWidth(ze*Qe()),W.isLineSegments?at.setMode(I.LINES):W.isLineLoop?at.setMode(I.LINE_LOOP):at.setMode(I.LINE_STRIP)}else W.isPoints?at.setMode(I.POINTS):W.isSprite&&at.setMode(I.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)as("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),at.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))at.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let ze=W._multiDrawStarts,gt=W._multiDrawCounts,nt=W._multiDrawCount,an=Ie?A.get(Ie).bytesPerElement:1,Xi=ue.get(Z).currentProgram.getUniforms();for(let cn=0;cn<nt;cn++)Xi.setValue(I,"_gl_DrawID",cn),at.render(ze[cn]/an,gt[cn])}else if(W.isInstancedMesh)at.renderInstances(je,yt,W.count);else if(Y.isInstancedBufferGeometry){let ze=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,gt=Math.min(Y.instanceCount,ze);at.renderInstances(je,yt,gt)}else at.render(je,yt)};function Ve(b,H,Y){b.transparent===!0&&b.side===Jt&&b.forceSinglePass===!1?(b.side=Nt,b.needsUpdate=!0,Wi(b,H,Y),b.side=Wn,b.needsUpdate=!0,Wi(b,H,Y),b.side=Jt):Wi(b,H,Y)}this.compile=function(b,H,Y=null){Y===null&&(Y=b),f=$.get(Y),f.init(H),T.push(f),Y.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),b!==Y&&b.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),f.setupLights();let Z=new Set;return b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let me=W.material;if(me)if(Array.isArray(me))for(let we=0;we<me.length;we++){let Le=me[we];Ve(Le,Y,W),Z.add(Le)}else Ve(me,Y,W),Z.add(me)}),f=T.pop(),Z},this.compileAsync=function(b,H,Y=null){let Z=this.compile(b,H,Y);return new Promise(W=>{function me(){if(Z.forEach(function(we){ue.get(we).currentProgram.isReady()&&Z.delete(we)}),Z.size===0){W(b);return}setTimeout(me,10)}te.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Xe=null;function ot(b){Xe&&Xe(b)}function _t(){It.stop()}function Bt(){It.start()}let It=new qh;It.setAnimationLoop(ot),typeof self<"u"&&It.setContext(self),this.setAnimationLoop=function(b){Xe=b,ie.setAnimationLoop(b),b===null?It.stop():It.start()},ie.addEventListener("sessionstart",_t),ie.addEventListener("sessionend",Bt),this.render=function(b,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(H),H=ie.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,H,w),f=$.get(b,T.length),f.init(H),T.push(f),oe.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Ue.setFromProjectionMatrix(oe,Tn,H.reversedDepth),Q=this.localClippingEnabled,We=j.init(this.clippingPlanes,Q),m=z.get(b,E.length),m.init(),E.push(m),ie.enabled===!0&&ie.isPresenting===!0){let me=_.xr.getDepthSensingMesh();me!==null&&Qt(me,H,-1/0,_.sortObjects)}Qt(b,H,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(le,ee),Ye=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Ye&&be.addToRenderList(m,b),this.info.render.frame++,We===!0&&j.beginShadows();let Y=f.state.shadowsArray;_e.render(Y,b,H),We===!0&&j.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,W=m.transmissive;if(f.setupLights(),H.isArrayCamera){let me=H.cameras;if(W.length>0)for(let we=0,Le=me.length;we<Le;we++){let Ie=me[we];In(Z,W,b,Ie)}Ye&&be.render(b);for(let we=0,Le=me.length;we<Le;we++){let Ie=me[we];Et(m,b,Ie,Ie.viewport)}}else W.length>0&&In(Z,W,b,H),Ye&&be.render(b),Et(m,b,H);w!==null&&U===0&&(xe.updateMultisampleRenderTarget(w),xe.updateRenderTargetMipmap(w)),b.isScene===!0&&b.onAfterRender(_,b,H),ge.resetDefaultState(),y=-1,v=null,T.pop(),T.length>0?(f=T[T.length-1],We===!0&&j.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Qt(b,H,Y,Z){if(b.visible===!1)return;if(b.layers.test(H.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(H);else if(b.isLight)f.pushLight(b),b.castShadow&&f.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Ue.intersectsSprite(b)){Z&&Ce.setFromMatrixPosition(b.matrixWorld).applyMatrix4(oe);let we=x.update(b),Le=b.material;Le.visible&&m.push(b,we,Le,Y,Ce.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Ue.intersectsObject(b))){let we=x.update(b),Le=b.material;if(Z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ce.copy(b.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Ce.copy(we.boundingSphere.center)),Ce.applyMatrix4(b.matrixWorld).applyMatrix4(oe)),Array.isArray(Le)){let Ie=we.groups;for(let ke=0,Ge=Ie.length;ke<Ge;ke++){let Fe=Ie[ke],je=Le[Fe.materialIndex];je&&je.visible&&m.push(b,we,je,Y,Ce.z,Fe)}}else Le.visible&&m.push(b,we,Le,Y,Ce.z,null)}}let me=b.children;for(let we=0,Le=me.length;we<Le;we++)Qt(me[we],H,Y,Z)}function Et(b,H,Y,Z){let W=b.opaque,me=b.transmissive,we=b.transparent;f.setupLightsView(Y),We===!0&&j.setGlobalState(_.clippingPlanes,Y),Z&&J.viewport(R.copy(Z)),W.length>0&&on(W,H,Y),me.length>0&&on(me,H,Y),we.length>0&&on(we,H,Y),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function In(b,H,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Z.id]===void 0&&(f.state.transmissionRenderTarget[Z.id]=new Gt(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?Kn:Cn,minFilter:Un,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let me=f.state.transmissionRenderTarget[Z.id],we=Z.viewport||R;me.setSize(we.z*_.transmissionResolutionScale,we.w*_.transmissionResolutionScale);let Le=_.getRenderTarget(),Ie=_.getActiveCubeFace(),ke=_.getActiveMipmapLevel();_.setRenderTarget(me),_.getClearColor(X),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),Ye&&be.render(Y);let Ge=_.toneMapping;_.toneMapping=En;let Fe=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),f.setupLightsView(Z),We===!0&&j.setGlobalState(_.clippingPlanes,Z),on(b,Y,Z),xe.updateMultisampleRenderTarget(me),xe.updateRenderTargetMipmap(me),te.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let rt=0,yt=H.length;rt<yt;rt++){let ht=H[rt],at=ht.object,ze=ht.geometry,gt=ht.material,nt=ht.group;if(gt.side===Jt&&at.layers.test(Z.layers)){let an=gt.side;gt.side=Nt,gt.needsUpdate=!0,Mn(at,Y,Z,ze,gt,nt),gt.side=an,gt.needsUpdate=!0,je=!0}}je===!0&&(xe.updateMultisampleRenderTarget(me),xe.updateRenderTargetMipmap(me))}_.setRenderTarget(Le,Ie,ke),_.setClearColor(X,V),Fe!==void 0&&(Z.viewport=Fe),_.toneMapping=Ge}function on(b,H,Y){let Z=H.isScene===!0?H.overrideMaterial:null;for(let W=0,me=b.length;W<me;W++){let we=b[W],Le=we.object,Ie=we.geometry,ke=we.group,Ge=we.material;Ge.allowOverride===!0&&Z!==null&&(Ge=Z),Le.layers.test(Y.layers)&&Mn(Le,H,Y,Ie,Ge,ke)}}function Mn(b,H,Y,Z,W,me){b.onBeforeRender(_,H,Y,Z,W,me),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(_,H,Y,Z,b,me),W.transparent===!0&&W.side===Jt&&W.forceSinglePass===!1?(W.side=Nt,W.needsUpdate=!0,_.renderBufferDirect(Y,H,Z,W,b,me),W.side=Wn,W.needsUpdate=!0,_.renderBufferDirect(Y,H,Z,W,b,me),W.side=Jt):_.renderBufferDirect(Y,H,Z,W,b,me),b.onAfterRender(_,H,Y,Z,W,me)}function Wi(b,H,Y){H.isScene!==!0&&(H=Re);let Z=ue.get(b),W=f.state.lights,me=f.state.shadowsArray,we=W.state.version,Le=D.getParameters(b,W.state,me,H,Y),Ie=D.getProgramCacheKey(Le),ke=Z.programs;Z.environment=b.isMeshStandardMaterial?H.environment:null,Z.fog=H.fog,Z.envMap=(b.isMeshStandardMaterial?Be:Oe).get(b.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&b.envMap===null?H.environmentRotation:b.envMapRotation,ke===void 0&&(b.addEventListener("dispose",ne),ke=new Map,Z.programs=ke);let Ge=ke.get(Ie);if(Ge!==void 0){if(Z.currentProgram===Ge&&Z.lightsStateVersion===we)return Ar(b,Le),Ge}else Le.uniforms=D.getUniforms(b),b.onBeforeCompile(Le,_),Ge=D.acquireProgram(Le,Ie),ke.set(Ie,Ge),Z.uniforms=Le.uniforms;let Fe=Z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Fe.clippingPlanes=j.uniform),Ar(b,Le),Z.needsLights=vu(b),Z.lightsStateVersion=we,Z.needsLights&&(Fe.ambientLightColor.value=W.state.ambient,Fe.lightProbe.value=W.state.probe,Fe.directionalLights.value=W.state.directional,Fe.directionalLightShadows.value=W.state.directionalShadow,Fe.spotLights.value=W.state.spot,Fe.spotLightShadows.value=W.state.spotShadow,Fe.rectAreaLights.value=W.state.rectArea,Fe.ltc_1.value=W.state.rectAreaLTC1,Fe.ltc_2.value=W.state.rectAreaLTC2,Fe.pointLights.value=W.state.point,Fe.pointLightShadows.value=W.state.pointShadow,Fe.hemisphereLights.value=W.state.hemi,Fe.directionalShadowMap.value=W.state.directionalShadowMap,Fe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Fe.spotShadowMap.value=W.state.spotShadowMap,Fe.spotLightMatrix.value=W.state.spotLightMatrix,Fe.spotLightMap.value=W.state.spotLightMap,Fe.pointShadowMap.value=W.state.pointShadowMap,Fe.pointShadowMatrix.value=W.state.pointShadowMatrix),Z.currentProgram=Ge,Z.uniformsList=null,Ge}function Is(b){if(b.uniformsList===null){let H=b.currentProgram.getUniforms();b.uniformsList=ws.seqWithValue(H.seq,b.uniforms)}return b.uniformsList}function Ar(b,H){let Y=ue.get(b);Y.outputColorSpace=H.outputColorSpace,Y.batching=H.batching,Y.batchingColor=H.batchingColor,Y.instancing=H.instancing,Y.instancingColor=H.instancingColor,Y.instancingMorph=H.instancingMorph,Y.skinning=H.skinning,Y.morphTargets=H.morphTargets,Y.morphNormals=H.morphNormals,Y.morphColors=H.morphColors,Y.morphTargetsCount=H.morphTargetsCount,Y.numClippingPlanes=H.numClippingPlanes,Y.numIntersection=H.numClipIntersection,Y.vertexAlphas=H.vertexAlphas,Y.vertexTangents=H.vertexTangents,Y.toneMapping=H.toneMapping}function gu(b,H,Y,Z,W){H.isScene!==!0&&(H=Re),xe.resetTextureUnits();let me=H.fog,we=Z.isMeshStandardMaterial?H.environment:null,Le=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Ti,Ie=(Z.isMeshStandardMaterial?Be:Oe).get(Z.envMap||we),ke=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ge=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Fe=!!Y.morphAttributes.position,je=!!Y.morphAttributes.normal,rt=!!Y.morphAttributes.color,yt=En;Z.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(yt=_.toneMapping);let ht=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,at=ht!==void 0?ht.length:0,ze=ue.get(Z),gt=f.state.lights;if(We===!0&&(Q===!0||b!==v)){let Yt=b===v&&Z.id===y;j.setState(Z,b,Yt)}let nt=!1;Z.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==gt.state.version||ze.outputColorSpace!==Le||W.isBatchedMesh&&ze.batching===!1||!W.isBatchedMesh&&ze.batching===!0||W.isBatchedMesh&&ze.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&ze.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&ze.instancing===!1||!W.isInstancedMesh&&ze.instancing===!0||W.isSkinnedMesh&&ze.skinning===!1||!W.isSkinnedMesh&&ze.skinning===!0||W.isInstancedMesh&&ze.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&ze.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&ze.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&ze.instancingMorph===!1&&W.morphTexture!==null||ze.envMap!==Ie||Z.fog===!0&&ze.fog!==me||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==j.numPlanes||ze.numIntersection!==j.numIntersection)||ze.vertexAlphas!==ke||ze.vertexTangents!==Ge||ze.morphTargets!==Fe||ze.morphNormals!==je||ze.morphColors!==rt||ze.toneMapping!==yt||ze.morphTargetsCount!==at)&&(nt=!0):(nt=!0,ze.__version=Z.version);let an=ze.currentProgram;nt===!0&&(an=Wi(Z,H,W));let Xi=!1,cn=!1,Ps=!1,xt=an.getUniforms(),pn=ze.uniforms;if(J.useProgram(an.program)&&(Xi=!0,cn=!0,Ps=!0),Z.id!==y&&(y=Z.id,cn=!0),Xi||v!==b){J.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),xt.setValue(I,"projectionMatrix",b.projectionMatrix),xt.setValue(I,"viewMatrix",b.matrixWorldInverse);let jt=xt.map.cameraPosition;jt!==void 0&&jt.setValue(I,Ee.setFromMatrixPosition(b.matrixWorld)),K.logarithmicDepthBuffer&&xt.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&xt.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),v!==b&&(v=b,cn=!0,Ps=!0)}if(W.isSkinnedMesh){xt.setOptional(I,W,"bindMatrix"),xt.setOptional(I,W,"bindMatrixInverse");let Yt=W.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),xt.setValue(I,"boneTexture",Yt.boneTexture,xe))}W.isBatchedMesh&&(xt.setOptional(I,W,"batchingTexture"),xt.setValue(I,"batchingTexture",W._matricesTexture,xe),xt.setOptional(I,W,"batchingIdTexture"),xt.setValue(I,"batchingIdTexture",W._indirectTexture,xe),xt.setOptional(I,W,"batchingColorTexture"),W._colorsTexture!==null&&xt.setValue(I,"batchingColorTexture",W._colorsTexture,xe));let mn=Y.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&ae.update(W,Y,an),(cn||ze.receiveShadow!==W.receiveShadow)&&(ze.receiveShadow=W.receiveShadow,xt.setValue(I,"receiveShadow",W.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(pn.envMap.value=Ie,pn.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&H.environment!==null&&(pn.envMapIntensity.value=H.environmentIntensity),cn&&(xt.setValue(I,"toneMappingExposure",_.toneMappingExposure),ze.needsLights&&xu(pn,Ps),me&&Z.fog===!0&&k.refreshFogUniforms(pn,me),k.refreshMaterialUniforms(pn,Z,B,q,f.state.transmissionRenderTarget[b.id]),ws.upload(I,Is(ze),pn,xe)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ws.upload(I,Is(ze),pn,xe),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&xt.setValue(I,"center",W.center),xt.setValue(I,"modelViewMatrix",W.modelViewMatrix),xt.setValue(I,"normalMatrix",W.normalMatrix),xt.setValue(I,"modelMatrix",W.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let Yt=Z.uniformsGroups;for(let jt=0,Ea=Yt.length;jt<Ea;jt++){let gi=Yt[jt];Ne.update(gi,an),Ne.bind(gi,an)}}return an}function xu(b,H){b.ambientLightColor.needsUpdate=H,b.lightProbe.needsUpdate=H,b.directionalLights.needsUpdate=H,b.directionalLightShadows.needsUpdate=H,b.pointLights.needsUpdate=H,b.pointLightShadows.needsUpdate=H,b.spotLights.needsUpdate=H,b.spotLightShadows.needsUpdate=H,b.rectAreaLights.needsUpdate=H,b.hemisphereLights.needsUpdate=H}function vu(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(b,H,Y){let Z=ue.get(b);Z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),ue.get(b.texture).__webglTexture=H,ue.get(b.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Y,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,H){let Y=ue.get(b);Y.__webglFramebuffer=H,Y.__useDefaultFramebuffer=H===void 0};let yu=I.createFramebuffer();this.setRenderTarget=function(b,H=0,Y=0){w=b,C=H,U=Y;let Z=!0,W=null,me=!1,we=!1;if(b){let Ie=ue.get(b);if(Ie.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(I.FRAMEBUFFER,null),Z=!1;else if(Ie.__webglFramebuffer===void 0)xe.setupRenderTarget(b);else if(Ie.__hasExternalTextures)xe.rebindTextures(b,ue.get(b.texture).__webglTexture,ue.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Fe=b.depthTexture;if(Ie.__boundDepthTexture!==Fe){if(Fe!==null&&ue.has(Fe)&&(b.width!==Fe.image.width||b.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(b)}}let ke=b.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(we=!0);let Ge=ue.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ge[H])?W=Ge[H][Y]:W=Ge[H],me=!0):b.samples>0&&xe.useMultisampledRTT(b)===!1?W=ue.get(b).__webglMultisampledFramebuffer:Array.isArray(Ge)?W=Ge[Y]:W=Ge,R.copy(b.viewport),L.copy(b.scissor),O=b.scissorTest}else R.copy(se).multiplyScalar(B).floor(),L.copy(Te).multiplyScalar(B).floor(),O=He;if(Y!==0&&(W=yu),J.bindFramebuffer(I.FRAMEBUFFER,W)&&Z&&J.drawBuffers(b,W),J.viewport(R),J.scissor(L),J.setScissorTest(O),me){let Ie=ue.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ie.__webglTexture,Y)}else if(we){let Ie=H;for(let ke=0;ke<b.textures.length;ke++){let Ge=ue.get(b.textures[ke]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+ke,Ge.__webglTexture,Y,Ie)}}else if(b!==null&&Y!==0){let Ie=ue.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ie.__webglTexture,Y)}y=-1},this.readRenderTargetPixels=function(b,H,Y,Z,W,me,we,Le=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&we!==void 0&&(Ie=Ie[we]),Ie){J.bindFramebuffer(I.FRAMEBUFFER,Ie);try{let ke=b.textures[Le],Ge=ke.format,Fe=ke.type;if(!K.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=b.width-Z&&Y>=0&&Y<=b.height-W&&(b.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Le),I.readPixels(H,Y,Z,W,Se.convert(Ge),Se.convert(Fe),me))}finally{let ke=w!==null?ue.get(w).__webglFramebuffer:null;J.bindFramebuffer(I.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(b,H,Y,Z,W,me,we,Le=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&we!==void 0&&(Ie=Ie[we]),Ie)if(H>=0&&H<=b.width-Z&&Y>=0&&Y<=b.height-W){J.bindFramebuffer(I.FRAMEBUFFER,Ie);let ke=b.textures[Le],Ge=ke.format,Fe=ke.type;if(!K.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,je),I.bufferData(I.PIXEL_PACK_BUFFER,me.byteLength,I.STREAM_READ),b.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Le),I.readPixels(H,Y,Z,W,Se.convert(Ge),Se.convert(Fe),0);let rt=w!==null?ue.get(w).__webglFramebuffer:null;J.bindFramebuffer(I.FRAMEBUFFER,rt);let yt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await mh(I,yt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,je),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,me),I.deleteBuffer(je),I.deleteSync(yt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,H=null,Y=0){let Z=Math.pow(2,-Y),W=Math.floor(b.image.width*Z),me=Math.floor(b.image.height*Z),we=H!==null?H.x:0,Le=H!==null?H.y:0;xe.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,Y,0,0,we,Le,W,me),J.unbindTexture()};let Mu=I.createFramebuffer(),Su=I.createFramebuffer();this.copyTextureToTexture=function(b,H,Y=null,Z=null,W=0,me=null){me===null&&(W!==0?(as("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=W,W=0):me=0);let we,Le,Ie,ke,Ge,Fe,je,rt,yt,ht=b.isCompressedTexture?b.mipmaps[me]:b.image;if(Y!==null)we=Y.max.x-Y.min.x,Le=Y.max.y-Y.min.y,Ie=Y.isBox3?Y.max.z-Y.min.z:1,ke=Y.min.x,Ge=Y.min.y,Fe=Y.isBox3?Y.min.z:0;else{let mn=Math.pow(2,-W);we=Math.floor(ht.width*mn),Le=Math.floor(ht.height*mn),b.isDataArrayTexture?Ie=ht.depth:b.isData3DTexture?Ie=Math.floor(ht.depth*mn):Ie=1,ke=0,Ge=0,Fe=0}Z!==null?(je=Z.x,rt=Z.y,yt=Z.z):(je=0,rt=0,yt=0);let at=Se.convert(H.format),ze=Se.convert(H.type),gt;H.isData3DTexture?(xe.setTexture3D(H,0),gt=I.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(xe.setTexture2DArray(H,0),gt=I.TEXTURE_2D_ARRAY):(xe.setTexture2D(H,0),gt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,H.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,H.unpackAlignment);let nt=I.getParameter(I.UNPACK_ROW_LENGTH),an=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Xi=I.getParameter(I.UNPACK_SKIP_PIXELS),cn=I.getParameter(I.UNPACK_SKIP_ROWS),Ps=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ht.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ht.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ke),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ge),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Fe);let xt=b.isDataArrayTexture||b.isData3DTexture,pn=H.isDataArrayTexture||H.isData3DTexture;if(b.isDepthTexture){let mn=ue.get(b),Yt=ue.get(H),jt=ue.get(mn.__renderTarget),Ea=ue.get(Yt.__renderTarget);J.bindFramebuffer(I.READ_FRAMEBUFFER,jt.__webglFramebuffer),J.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ea.__webglFramebuffer);for(let gi=0;gi<Ie;gi++)xt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ue.get(b).__webglTexture,W,Fe+gi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ue.get(H).__webglTexture,me,yt+gi)),I.blitFramebuffer(ke,Ge,we,Le,je,rt,we,Le,I.DEPTH_BUFFER_BIT,I.NEAREST);J.bindFramebuffer(I.READ_FRAMEBUFFER,null),J.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(W!==0||b.isRenderTargetTexture||ue.has(b)){let mn=ue.get(b),Yt=ue.get(H);J.bindFramebuffer(I.READ_FRAMEBUFFER,Mu),J.bindFramebuffer(I.DRAW_FRAMEBUFFER,Su);for(let jt=0;jt<Ie;jt++)xt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mn.__webglTexture,W,Fe+jt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,mn.__webglTexture,W),pn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Yt.__webglTexture,me,yt+jt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Yt.__webglTexture,me),W!==0?I.blitFramebuffer(ke,Ge,we,Le,je,rt,we,Le,I.COLOR_BUFFER_BIT,I.NEAREST):pn?I.copyTexSubImage3D(gt,me,je,rt,yt+jt,ke,Ge,we,Le):I.copyTexSubImage2D(gt,me,je,rt,ke,Ge,we,Le);J.bindFramebuffer(I.READ_FRAMEBUFFER,null),J.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else pn?b.isDataTexture||b.isData3DTexture?I.texSubImage3D(gt,me,je,rt,yt,we,Le,Ie,at,ze,ht.data):H.isCompressedArrayTexture?I.compressedTexSubImage3D(gt,me,je,rt,yt,we,Le,Ie,at,ht.data):I.texSubImage3D(gt,me,je,rt,yt,we,Le,Ie,at,ze,ht):b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,me,je,rt,we,Le,at,ze,ht.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,me,je,rt,ht.width,ht.height,at,ht.data):I.texSubImage2D(I.TEXTURE_2D,me,je,rt,we,Le,at,ze,ht);I.pixelStorei(I.UNPACK_ROW_LENGTH,nt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,an),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Xi),I.pixelStorei(I.UNPACK_SKIP_ROWS,cn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ps),me===0&&H.generateMipmaps&&I.generateMipmap(gt),J.unbindTexture()},this.initRenderTarget=function(b){ue.get(b).__webglFramebuffer===void 0&&xe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?xe.setTextureCube(b,0):b.isData3DTexture?xe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?xe.setTexture2DArray(b,0):xe.setTexture2D(b,0),J.unbindTexture()},this.resetState=function(){C=0,U=0,w=null,J.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var Dt={platine:{o:[[9.9523,.391],[9.9293,.7815],[9.891,1.1707],[9.8374,1.5581],[9.7686,1.9431],[9.6848,2.3251],[9.5861,2.7035],[9.4725,3.0778],[9.3444,3.4473],[9.2018,3.8115],[9.0451,4.1699],[8.8744,4.5217],[8.6901,4.8667],[8.4923,5.2041],[8.2814,5.5335],[8.0578,5.8543],[7.8218,6.1662],[7.5736,6.4685],[7.3139,6.7609],[7.0428,7.0428],[6.7609,7.3139],[6.4685,7.5736],[6.1662,7.8218],[5.8543,8.0578],[5.5335,8.2814],[5.2041,8.4923],[4.8667,8.6901],[4.5217,8.8744],[4.1699,9.0451],[3.8115,9.2018],[3.4473,9.3444],[3.0778,9.4725],[2.7035,9.5861],[2.3251,9.6848],[1.9431,9.7686],[1.5581,9.8374],[1.1707,9.891],[.7815,9.9293],[.391,9.9523],[0,9.96],[-.391,9.9523],[-.7815,9.9293],[-1.1707,9.891],[-1.5581,9.8374],[-1.9431,9.7686],[-2.3251,9.6848],[-2.7035,9.5861],[-3.0778,9.4725],[-3.4473,9.3444],[-3.8115,9.2018],[-4.1699,9.0451],[-4.5217,8.8744],[-4.8667,8.6901],[-5.2041,8.4923],[-5.5335,8.2814],[-5.8543,8.0578],[-6.1662,7.8218],[-6.4685,7.5736],[-6.7609,7.3139],[-7.0428,7.0428],[-7.3139,6.7609],[-7.5736,6.4685],[-7.8218,6.1662],[-8.0578,5.8543],[-8.2814,5.5335],[-8.4923,5.2041],[-8.6901,4.8667],[-8.8744,4.5217],[-9.0451,4.1699],[-9.2018,3.8115],[-9.3444,3.4473],[-9.4725,3.0778],[-9.5861,2.7035],[-9.6848,2.3251],[-9.7686,1.9431],[-9.8374,1.5581],[-9.891,1.1707],[-9.9293,.7815],[-9.9523,.391],[-9.96,-0],[-9.9523,-.391],[-9.9293,-.7815],[-9.891,-1.1707],[-9.8374,-1.5581],[-9.7686,-1.9431],[-9.6848,-2.3251],[-9.5861,-2.7035],[-9.4725,-3.0778],[-9.3444,-3.4473],[-9.2018,-3.8115],[-9.0451,-4.1699],[-8.8744,-4.5217],[-8.6901,-4.8667],[-8.4923,-5.2041],[-8.2814,-5.5335],[-8.0578,-5.8543],[-7.8218,-6.1662],[-7.5736,-6.4685],[-7.3139,-6.7609],[-7.0428,-7.0428],[-6.7609,-7.3139],[-6.4685,-7.5736],[-6.1662,-7.8218],[-5.8543,-8.0578],[-5.5335,-8.2814],[-5.2041,-8.4923],[-4.8667,-8.6901],[-4.5217,-8.8744],[-4.1699,-9.0451],[-3.8115,-9.2018],[-3.4473,-9.3444],[-3.0778,-9.4725],[-2.7035,-9.5861],[-2.3251,-9.6848],[-1.9431,-9.7686],[-1.5581,-9.8374],[-1.1707,-9.891],[-.7815,-9.9293],[-.391,-9.9523],[0,-9.96],[.391,-9.9523],[.7815,-9.9293],[1.1707,-9.891],[1.5581,-9.8374],[1.9431,-9.7686],[2.3251,-9.6848],[2.7035,-9.5861],[3.0778,-9.4725],[3.4473,-9.3444],[3.8115,-9.2018],[4.1699,-9.0451],[4.5217,-8.8744],[4.8667,-8.6901],[5.2041,-8.4923],[5.5335,-8.2814],[5.8543,-8.0578],[6.1662,-7.8218],[6.4685,-7.5736],[6.7609,-7.3139],[7.0428,-7.0428],[7.3139,-6.7609],[7.5736,-6.4685],[7.8218,-6.1662],[8.0578,-5.8543],[8.2814,-5.5335],[8.4923,-5.2041],[8.6901,-4.8667],[8.8744,-4.5217],[9.0451,-4.1699],[9.2018,-3.8115],[9.3444,-3.4473],[9.4725,-3.0778],[9.5861,-2.7035],[9.6848,-2.3251],[9.7686,-1.9431],[9.8374,-1.5581],[9.891,-1.1707],[9.9293,-.7815],[9.9523,-.391],[9.96,-0]],h:[[[-2.6552,.3384],[-3.0301,.1988],[-3.3045,.1214],[-3.4448,.0906],[-3.731,.0453],[-3.874,.0312],[-4.1588,.02],[-4.4483,.0314],[-4.5914,.0455],[-4.8729,.0901],[-5.1546,.1578],[-5.4257,.2458],[-5.5595,.2982],[-5.8226,.4195],[-5.9494,.4873],[-6.1924,.6362],[-6.4268,.8065],[-6.5379,.8977],[-6.7472,1.0912],[-6.9438,1.3039],[-7.035,1.4151],[-7.2025,1.6456],[-7.3539,1.8927],[-7.4216,2.0195],[-7.5409,2.2783],[-7.6412,2.5501],[-7.6829,2.6877],[-7.7494,2.9648],[-7.7947,3.251],[-7.8171,3.5351],[-7.82,3.6788],[-7.8086,3.9683],[-7.7945,4.1114],[-7.7499,4.3929],[-7.6822,4.6746],[-7.5942,4.9457],[-7.5418,5.0795],[-7.4205,5.3426],[-7.3527,5.4694],[-7.2038,5.7124],[-7.0335,5.9468],[-6.9423,6.0579],[-6.7488,6.2672],[-6.5361,6.4638],[-6.4249,6.555],[-6.1944,6.7225],[-5.9473,6.8739],[-5.6934,7.0033],[-5.5617,7.0609],[-5.4257,7.1142],[-5.1523,7.2029],[-4.8729,7.2699],[-4.5914,7.3145],[-4.446,7.3288],[-4.1588,7.34],[-3.874,7.3288],[-3.5886,7.2951],[-3.4448,7.2694],[-3.1654,7.2022],[-2.8921,7.1134],[-2.6288,7.0043],[-2.3727,6.8739],[-2.2467,6.8],[-2.0097,6.6417],[-1.7839,6.4638],[-1.5728,6.2688],[-1.3762,6.0561],[-1.1983,5.8303],[-1.0387,5.5913],[-.8984,5.3405],[-.7782,5.0795],[-.7258,4.9457],[-.6378,4.6746],[-.5683,4.3873],[-.5529,4.3562],[-.5293,4.3307],[-.4993,4.3131],[-.4656,4.3048],[-.2656,4.3179],[-.0544,4.3179],[.2643,4.2867],[.5794,4.2175],[.882,4.1125],[1.1701,3.9726],[1.3502,3.8622],[1.523,3.7368],[1.7625,3.5241],[1.9768,3.283],[2.1598,3.0202],[2.3106,2.7377],[2.4272,2.4394],[2.5075,2.1318],[2.5515,1.8146],[2.56,1.5988],[2.541,1.2791],[2.5079,1.0705],[2.4753,.9197],[2.4856,.8632],[2.5209,.8179],[2.6635,.722],[2.851,.5682],[2.9666,.4528],[3.0727,.3286],[3.1688,.1966],[3.2542,.0573],[3.3294,-.0903],[3.4177,-.3141],[3.4456,-.3522],[3.475,-.3721],[3.509,-.3824],[3.5445,-.3824],[3.5785,-.372],[3.6079,-.3521],[3.7831,-.0898],[3.9937,.1669],[4.2347,.3988],[4.4117,.5383],[4.6913,.7173],[4.8921,.8196],[5.2013,.9406],[5.4182,1.0018],[5.745,1.0602],[5.9697,1.0778],[6.3016,1.0713],[6.5254,1.0448],[6.8498,.9737],[7.0641,.904],[7.3704,.7699],[7.6568,.602],[7.8373,.471],[8.0069,.3263],[8.1647,.1686],[8.3096,-9e-4],[8.4407,-.1812],[8.5573,-.3713],[8.7042,-.6743],[8.7806,-.8813],[8.8412,-1.0959],[8.8848,-1.3146],[8.9111,-1.536],[8.92,-1.7588],[8.9113,-1.9816],[8.8852,-2.2031],[8.8418,-2.4218],[8.7448,-2.7419],[8.6099,-3.0504],[8.5021,-3.2429],[8.3783,-3.4283],[8.1647,-3.6886],[8.0086,-3.8447],[7.8391,-3.9896],[7.5649,-4.1809],[7.2679,-4.3396],[6.9565,-4.4613],[6.6352,-4.5452],[6.4126,-4.5804],[6.0812,-4.6],[5.856,-4.5911],[5.5271,-4.5456],[5.308,-4.493],[4.9943,-4.3842],[4.6993,-4.2444],[4.5283,-4.2335],[4.3822,-4.2104],[4.3278,-4.2266],[4.2935,-4.2567],[4.2025,-4.4449],[4.1239,-4.5679],[4.0313,-4.6808],[3.9244,-4.7837],[3.8079,-4.8717],[3.6819,-4.9454],[3.5481,-5.0037],[3.3631,-5.0559],[3.2185,-5.0761],[3.0701,-5.079],[2.8792,-5.0564],[2.7357,-5.0189],[2.5998,-4.9656],[2.4711,-4.8966],[2.3156,-4.7837],[2.1798,-4.6516],[2.1498,-4.6349],[2.1048,-4.627],[2.0498,-4.6414],[1.8924,-4.7575],[1.7216,-4.8574],[1.5404,-4.9365],[1.351,-4.9938],[1.1586,-5.0282],[.9612,-5.04],[.7637,-5.0285],[.569,-4.9938],[.3796,-4.9365],[.1963,-4.8563],[.0257,-4.7562],[-.0791,-4.68],[-.1795,-4.5944],[-.3182,-4.4502],[-.3998,-4.3465],[-.4718,-4.2388],[-.5662,-4.0623],[-.6381,-3.878],[-.6879,-3.6866],[-.7085,-3.5563],[-.7186,-3.4271],[-.7147,-3.227],[-.6875,-3.0311],[-.6374,-2.8397],[-.5652,-2.6556],[-.5063,-2.5402],[-.4375,-2.4276],[-.2905,-2.2349],[-.2742,-2.178],[-.2872,-2.1203],[-.4138,-1.9032],[-.5118,-1.6788],[-.5822,-1.4467],[-.6142,-1.2865],[-.6311,-1.1546],[-.6485,-1.1119],[-.6715,-1.086],[-.7119,-1.0637],[-1.0016,-.9865],[-1.2977,-.8706],[-1.488,-.7737],[-1.6721,-.6609],[-1.9274,-.4675],[-2.1581,-.2455],[-2.3598,3e-4],[-2.5419,.286],[-2.5659,.3123],[-2.6079,.3343]],[[5.9927,5.5432],[6,5.3588],[5.984,5.0885],[5.9552,4.9062],[5.8868,4.6442],[5.8229,4.4711],[5.7047,4.2274],[5.6083,4.0701],[5.4449,3.8542],[5.3196,3.7187],[5.1172,3.5388],[4.9679,3.4304],[4.7343,3.2934],[4.5667,3.2162],[4.3109,3.1274],[4.1314,3.0844],[3.8632,3.0473],[3.6788,3.04],[3.4085,3.056],[3.2262,3.0848],[2.9642,3.1532],[2.7911,3.2171],[2.5474,3.3353],[2.3901,3.4317],[2.1742,3.5951],[2.0387,3.7204],[1.8588,3.9228],[1.7504,4.0721],[1.6134,4.3057],[1.5362,4.4733],[1.4474,4.7291],[1.4044,4.9086],[1.3673,5.1768],[1.36,5.3612],[1.376,5.6315],[1.4048,5.8138],[1.4732,6.0758],[1.5371,6.2489],[1.6553,6.4926],[1.7517,6.6499],[1.9151,6.8658],[2.0404,7.0013],[2.2428,7.1812],[2.3921,7.2896],[2.6257,7.4266],[2.7933,7.5038],[3.0491,7.5926],[3.2286,7.6356],[3.4968,7.6727],[3.6812,7.68],[3.9515,7.664],[4.1338,7.6352],[4.3958,7.5668],[4.5689,7.5029],[4.8126,7.3847],[4.9699,7.2883],[5.1858,7.1249],[5.3213,6.9996],[5.5012,6.7972],[5.6096,6.6479],[5.7466,6.4143],[5.8238,6.2467],[5.9126,5.9909],[5.9556,5.8114]],[[-1.4557,-4.4555],[-1.4417,-4.6332],[-1.4468,-4.8946],[-1.4678,-5.0716],[-1.5238,-5.3269],[-1.5789,-5.4964],[-1.6836,-5.7359],[-1.7707,-5.8914],[-1.9202,-6.1058],[-2.0359,-6.2414],[-2.2244,-6.4225],[-2.3643,-6.5329],[-2.5845,-6.6738],[-2.7433,-6.7547],[-2.9867,-6.85],[-3.1582,-6.8984],[-3.4155,-6.9443],[-3.5932,-6.9583],[-3.8546,-6.9532],[-4.0316,-6.9322],[-4.2869,-6.8762],[-4.4564,-6.8211],[-4.6959,-6.7164],[-4.8514,-6.6293],[-5.0658,-6.4798],[-5.2014,-6.3641],[-5.3825,-6.1756],[-5.4929,-6.0357],[-5.6338,-5.8155],[-5.7147,-5.6567],[-5.81,-5.4133],[-5.8584,-5.2418],[-5.9043,-4.9845],[-5.9183,-4.8068],[-5.9132,-4.5454],[-5.8922,-4.3684],[-5.8362,-4.1131],[-5.7811,-3.9436],[-5.6764,-3.7041],[-5.5893,-3.5486],[-5.4398,-3.3342],[-5.3241,-3.1986],[-5.1356,-3.0175],[-4.9957,-2.9071],[-4.7755,-2.7662],[-4.6167,-2.6853],[-4.3733,-2.59],[-4.2018,-2.5416],[-3.9445,-2.4957],[-3.7668,-2.4817],[-3.5054,-2.4868],[-3.3284,-2.5078],[-3.0731,-2.5638],[-2.9036,-2.6189],[-2.6641,-2.7236],[-2.5086,-2.8107],[-2.2942,-2.9602],[-2.1586,-3.0759],[-1.9775,-3.2644],[-1.8671,-3.4043],[-1.7262,-3.6245],[-1.6453,-3.7833],[-1.55,-4.0267],[-1.5016,-4.1982]]]},pont1:{o:[[-8.6556,1.2997],[-8.6387,1.2296],[-8.6161,1.1871],[-8.5855,1.1499],[-8.548,1.1196],[-8.5052,1.0974],[-8.4104,1.0722],[-8.1203,1.0179],[-7.82,.9755],[-7.5354,.9482],[-7.2671,.934],[-6.9887,.9312],[-6.6999,.9411],[-6.4168,.9635],[-6.1341,.9986],[-5.8516,1.0464],[-5.5596,1.1091],[-5.2733,1.1839],[-5.0647,1.2485],[-5.0248,1.2724],[-4.9935,1.3068],[-4.9695,1.3638],[-4.9668,1.4102],[-4.9775,1.4554],[-5.0111,1.5073],[-5.048,1.5356],[-5.216,1.6143],[-5.3695,1.7003],[-5.5938,1.8562],[-5.7982,2.0373],[-5.9799,2.2413],[-6.0907,2.3937],[-6.2257,2.624],[-6.3045,2.7951],[-6.392,3.0473],[-6.4509,3.314],[-6.478,3.5858],[-6.473,3.8589],[-6.436,4.1295],[-6.3654,4.3999],[-6.3021,4.5707],[-6.2285,4.7304],[-6.13,4.9003],[-6.0815,4.9376],[-6.0226,4.954],[-5.9475,4.9418],[-5.8968,4.9077],[-4.9648,3.9712],[-4.9446,3.9277],[-4.9382,3.8803],[-4.9578,3.7381],[-4.9571,3.6125],[-4.9436,3.5193],[-4.9222,3.4373],[-4.8845,3.3408],[-4.8277,3.2395],[-4.7652,3.1569],[-4.6831,3.0748],[-4.6083,3.0175],[-4.5273,2.9694],[-4.3726,2.9088],[-4.2805,2.8892],[-4.1867,2.8805],[-3.9648,2.8952],[-3.8916,2.867],[-3.0658,1.9971],[-3.0177,1.9538],[-2.9682,1.9221],[-2.8687,1.887],[-2.7633,1.8823],[-2.661,1.9083],[-2.5707,1.963],[-2.4938,2.0514],[-2.4523,2.1484],[-2.4411,2.218],[-2.4423,2.2767],[-2.4683,2.379],[-2.5018,2.441],[-2.5423,2.4915],[-3.3636,3.3657],[-3.3876,3.4405],[-3.3605,3.6533],[-3.3629,3.7475],[-3.3764,3.8407],[-3.3978,3.9227],[-3.4316,4.0106],[-3.4755,4.0939],[-3.5289,4.1715],[-3.6136,4.2642],[-3.6936,4.3299],[-3.801,4.3949],[-3.9083,4.4393],[-4.0086,4.4655],[-4.1239,4.4791],[-4.2275,4.4771],[-4.3763,4.4588],[-4.4229,4.4699],[-4.4641,4.4943],[-5.398,5.4282],[-5.4311,5.4968],[-5.434,5.5426],[-5.4238,5.5875],[-5.4013,5.6275],[-5.3554,5.668],[-5.2104,5.7485],[-5.0449,5.8245],[-4.8739,5.8874],[-4.7046,5.9351],[-4.4358,5.9835],[-4.1631,5.9999],[-3.8904,5.9842],[-3.6215,5.9366],[-3.36,5.8576],[-3.1096,5.7485],[-2.9452,5.6564],[-2.7262,5.5038],[-2.5218,5.3227],[-2.3362,5.1138],[-2.2328,4.9715],[-2.1374,4.8163],[-2.0179,4.5707],[-1.922,4.2951],[-1.898,4.2538],[-1.8492,4.2131],[-1.8042,4.1969],[-1.7406,4.1972],[-1.6958,4.2139],[-1.6579,4.2431],[-1.6359,4.2715],[-1.3524,4.7227],[-1.1506,4.891],[-.9592,5.0686],[-.7801,5.2576],[-.6086,5.4642],[-.4586,5.6699],[-.3162,5.8931],[-.186,6.1277],[-.0736,6.3611],[.0378,6.6311],[.1315,6.8999],[.2129,7.1802],[.2834,7.4774],[.3394,7.7751],[.3825,8.0748],[.4176,8.4206],[.4181,8.5632],[.4041,8.6096],[.3666,8.6715],[.3319,8.7052],[.2911,8.7313],[.246,8.7487],[.174,8.7578],[-.209,8.7574],[-.4354,8.7491],[-.6556,8.7354],[-1.0769,8.6935],[-1.5103,8.6288],[-1.9371,8.5431],[-2.359,8.4363],[-2.7724,8.3097],[-3.1845,8.1606],[-3.5832,7.9936],[-3.9758,7.8057],[-4.179,7.6988],[-4.5537,7.4833],[-4.9198,7.2479],[-5.269,6.9981],[-5.6078,6.7297],[-5.9374,6.4408],[-6.2479,6.14],[-6.4066,5.9742],[-6.6955,5.6486],[-6.966,5.3114],[-7.2213,4.9588],[-7.4555,4.5991],[-7.6733,4.2257],[-7.8738,3.8393],[-7.9717,3.6317],[-8.1411,3.234],[-8.2917,2.8256],[-8.4202,2.416],[-8.5298,1.9947],[-8.6194,1.5627],[-8.6534,1.3599]],h:[[[-3.74,3.68],[-3.7481,3.5981],[-3.772,3.5193],[-3.8108,3.4467],[-3.863,3.383],[-3.9267,3.3308],[-3.9993,3.292],[-4.0781,3.2681],[-4.16,3.26],[-4.2419,3.2681],[-4.3207,3.292],[-4.3933,3.3308],[-4.457,3.383],[-4.5092,3.4467],[-4.548,3.5193],[-4.5719,3.5981],[-4.58,3.68],[-4.5719,3.7619],[-4.548,3.8407],[-4.5092,3.9133],[-4.457,3.977],[-4.3933,4.0292],[-4.3207,4.068],[-4.2419,4.0919],[-4.16,4.1],[-4.0781,4.0919],[-3.9993,4.068],[-3.9267,4.0292],[-3.863,3.977],[-3.8108,3.9133],[-3.772,3.8407],[-3.7481,3.7619]]]},pont2:{o:[[-1.3863,-8.3328],[-1.399,-8.5006],[-1.3816,-8.6501],[-1.0296,-8.6993],[-.6873,-8.733],[-.3439,-8.7532],[0,-8.76],[.2325,-8.7554],[.2669,-8.6235],[.279,-8.5006],[.2571,-8.1665],[.2641,-7.9756],[.2889,-7.7832],[.3265,-7.5987],[.4015,-7.3201],[.6625,-6.4906],[.79,-6.1771],[.9315,-5.7539],[1.0597,-5.2512],[1.2726,-4.1636],[1.2993,-4.088],[1.3286,-4.0433],[1.3659,-4.0049],[1.4896,-3.907],[1.5602,-3.8679],[1.6391,-3.8507],[1.7197,-3.8566],[2.5276,-4.0414],[2.5955,-4.0833],[2.73,-4.2417],[2.8393,-4.3244],[2.9134,-4.3604],[2.9973,-4.3863],[3.0679,-4.3975],[3.1502,-4.3991],[3.2427,-4.3863],[3.3419,-4.3541],[3.4242,-4.3101],[3.494,-4.2567],[3.5648,-4.1801],[3.6151,-4.1015],[3.655,-4.0052],[3.675,-3.914],[3.6797,-3.8263],[3.6675,-3.7227],[3.6424,-3.6385],[3.6044,-3.5593],[3.5511,-3.4827],[3.4899,-3.4197],[3.4195,-3.367],[3.3419,-3.3259],[3.264,-3.2989],[3.1994,-3.2858],[3.0624,-3.2831],[2.934,-3.3119],[2.7489,-3.3973],[2.6959,-3.4061],[2.6422,-3.4047],[1.8926,-3.2381],[1.8429,-3.2164],[1.7984,-3.1855],[1.7607,-3.1466],[1.7311,-3.1011],[1.7109,-3.0509],[1.7007,-2.9976],[1.701,-2.9434],[1.7117,-2.8903],[1.9605,-2.337],[2.1069,-1.967],[2.2,-1.6699],[2.2373,-1.518],[2.2738,-1.3213],[2.3063,-1.003],[2.3025,-.6832],[2.2866,-.5264],[2.2522,-.3265],[2.2143,-.1712],[2.1675,-.0214],[2.0952,.1647],[1.9532,.4441],[1.8487,.6089],[1.6601,.8545],[1.5606,.9656],[1.34,1.181],[1.1164,1.3693],[.8466,1.5705],[.8063,1.6117],[.7636,1.6866],[.7231,1.8576],[.6788,1.9776],[.6094,2.1042],[.5341,2.2037],[.403,2.3275],[.2649,2.4158],[.1164,2.4774],[-.0437,2.5125],[-.1518,2.5198],[-.2404,2.5164],[-.3475,2.5006],[-.4521,2.4723],[-.5526,2.4319],[-.6476,2.38],[-.723,2.3275],[-.8046,2.2563],[-.8773,2.1759],[-.9294,2.1042],[-.9833,2.0103],[-1.0258,1.9106],[-1.0563,1.8067],[-1.0744,1.6999],[-1.0798,1.5918],[-1.0725,1.4837],[-1.0374,1.3236],[-.9666,1.1577],[-.8773,1.0241],[-.7511,.8952],[-.6779,.8398],[-.5849,.7842],[-.4176,.7169],[-.3314,.6962],[-.2239,.6824],[-.0082,.6857],[.0435,.6761],[.0925,.6569],[.137,.629],[.1922,.5727],[.2719,.4348],[.3162,.3356],[.3969,.1013],[.4605,-.176],[.5069,-.4657],[.5741,-1.0101],[.6316,-1.589],[.6518,-1.9206],[.6529,-2.2408],[.6315,-2.5316],[.6178,-2.5982],[.5853,-2.6692],[.5532,-2.7103],[.4382,-2.8076],[.3582,-2.8961],[.293,-2.9959],[.2443,-3.1047],[.2164,-3.2037],[.2019,-3.3086],[.2032,-3.4278],[.2296,-3.595],[.2266,-3.6491],[.2028,-3.7267],[.0484,-3.9744],[-.3396,-4.5453],[-.5457,-4.8841],[-.6761,-5.1328],[-.7451,-5.2813],[-.8649,-5.5849],[-1.0888,-6.3119],[-1.1859,-6.7458],[-1.247,-7.1436]],h:[[[.2597,1.6165],[.2548,1.5343],[.234,1.4546],[.1981,1.3806],[.1484,1.3149],[.0869,1.2602],[.0158,1.2186],[-.062,1.1916],[-.1435,1.1803],[-.2257,1.1852],[-.3054,1.206],[-.3794,1.2419],[-.4451,1.2916],[-.4998,1.3531],[-.5414,1.4242],[-.5684,1.502],[-.5797,1.5835],[-.5748,1.6657],[-.554,1.7454],[-.5181,1.8194],[-.4684,1.8851],[-.4069,1.9398],[-.3358,1.9814],[-.258,2.0084],[-.1765,2.0197],[-.0943,2.0148],[-.0146,1.994],[.0594,1.9581],[.1251,1.9084],[.1798,1.8469],[.2214,1.7758],[.2484,1.698]],[[1.8597,-.9435],[1.8548,-1.0257],[1.834,-1.1054],[1.7981,-1.1794],[1.7484,-1.2451],[1.6869,-1.2998],[1.6158,-1.3414],[1.538,-1.3684],[1.4565,-1.3797],[1.3743,-1.3748],[1.2946,-1.354],[1.2206,-1.3181],[1.1549,-1.2684],[1.1002,-1.2069],[1.0586,-1.1358],[1.0316,-1.058],[1.0203,-.9765],[1.0252,-.8943],[1.046,-.8146],[1.0819,-.7406],[1.1316,-.6749],[1.1931,-.6202],[1.2642,-.5786],[1.342,-.5516],[1.4235,-.5403],[1.5057,-.5452],[1.5854,-.566],[1.6594,-.6019],[1.7251,-.6516],[1.7798,-.7131],[1.8214,-.7842],[1.8484,-.862]],[[1.3797,-3.3435],[1.3748,-3.4257],[1.354,-3.5054],[1.3181,-3.5794],[1.2684,-3.6451],[1.2069,-3.6998],[1.1358,-3.7414],[1.058,-3.7684],[.9765,-3.7797],[.8943,-3.7748],[.8146,-3.754],[.7406,-3.7181],[.6749,-3.6684],[.6202,-3.6069],[.5786,-3.5358],[.5516,-3.458],[.5403,-3.3765],[.5452,-3.2943],[.566,-3.2146],[.6019,-3.1406],[.6516,-3.0749],[.7131,-3.0202],[.7842,-2.9786],[.862,-2.9516],[.9435,-2.9403],[1.0257,-2.9452],[1.1054,-2.966],[1.1794,-3.0019],[1.2451,-3.0516],[1.2998,-3.1131],[1.3414,-3.1842],[1.3684,-3.262]],[[3.4398,-3.8274],[3.4361,-3.8901],[3.4202,-3.9508],[3.3928,-4.0072],[3.355,-4.0572],[3.3081,-4.0989],[3.254,-4.1306],[3.1947,-4.1512],[3.1326,-4.1598],[3.0699,-4.1561],[3.0092,-4.1402],[2.9528,-4.1128],[2.9028,-4.075],[2.8611,-4.0281],[2.8294,-3.974],[2.8088,-3.9147],[2.8002,-3.8526],[2.8039,-3.7899],[2.8198,-3.7292],[2.8472,-3.6728],[2.885,-3.6228],[2.9319,-3.5811],[2.986,-3.5494],[3.0453,-3.5288],[3.1074,-3.5202],[3.1701,-3.5239],[3.2308,-3.5398],[3.2872,-3.5672],[3.3372,-3.605],[3.3789,-3.6519],[3.4106,-3.706],[3.4312,-3.7653]]]},coq:{o:[[6.5745,-2.5407],[6.6123,-2.5316],[6.6706,-2.5319],[6.7263,-2.549],[6.7597,-2.5691],[6.838,-2.6564],[6.9435,-2.8252],[7.0129,-2.9828],[7.0658,-3.1665],[7.0914,-3.3473],[7.092,-3.528],[7.0768,-3.6496],[7.0418,-3.7895],[6.9914,-3.912],[6.9392,-3.9996],[6.88,-4.073],[6.8126,-4.135],[6.7394,-4.1846],[6.5983,-4.2551],[6.5081,-4.3108],[6.4239,-4.375],[6.3464,-4.4472],[6.2308,-4.5881],[6.1751,-4.6783],[6.1172,-4.8006],[6.0829,-4.9008],[6.0474,-5.0796],[6.0407,-5.2147],[6.0474,-5.3204],[6.0829,-5.4992],[6.1285,-5.6266],[6.2144,-5.7874],[6.295,-5.8961],[6.3882,-5.9926],[6.6612,-5.6892],[6.8794,-5.4233],[7.087,-5.149],[7.2837,-4.8668],[7.4691,-4.5771],[7.6431,-4.2803],[7.8052,-3.977],[7.9553,-3.6675],[8.0932,-3.3523],[8.2186,-3.032],[8.3157,-2.752],[8.229,-2.5905],[8.0948,-2.381],[7.945,-2.1859],[7.8019,-2.0278],[7.6267,-1.8638],[7.4391,-1.7178],[7.2399,-1.5911],[6.9751,-1.4535],[6.9368,-1.413],[6.8613,-1.2743],[6.7833,-1.1671],[6.7001,-1.0805],[6.5862,-.9919],[6.4598,-.9221],[6.3354,-.8763],[6.2181,-.8505],[6.0859,-.8401],[5.9419,-.8505],[5.8246,-.8763],[5.7002,-.9221],[5.5943,-.9787],[5.4513,-1.0885],[5.3323,-1.2241],[5.2421,-1.3802],[5.1842,-1.551],[5.1606,-1.7298],[5.1724,-1.9097],[5.219,-2.0839],[5.2987,-2.2457],[5.4085,-2.3887],[5.5441,-2.5077],[5.7002,-2.5979],[5.871,-2.6558],[6.0498,-2.6794],[6.2297,-2.6676],[6.3929,-2.6251]],h:[[[6.5596,-1.7788],[6.5467,-1.8721],[6.5159,-1.961],[6.4683,-2.0421],[6.4058,-2.1125],[6.3308,-2.1693],[6.2461,-2.2103],[6.1551,-2.2341],[6.0612,-2.2396],[5.9679,-2.2267],[5.879,-2.1959],[5.7979,-2.1483],[5.7275,-2.0858],[5.6707,-2.0108],[5.6297,-1.9261],[5.6059,-1.8351],[5.6004,-1.7412],[5.6133,-1.6479],[5.6441,-1.559],[5.6917,-1.4779],[5.7542,-1.4075],[5.8292,-1.3507],[5.9139,-1.3097],[6.0049,-1.2859],[6.0988,-1.2804],[6.1921,-1.2933],[6.281,-1.3241],[6.3621,-1.3717],[6.4325,-1.4342],[6.4893,-1.5092],[6.5303,-1.5939],[6.5541,-1.6849]]]},ancre:{o:[[3.8783,-3.1858],[3.9016,-3.174],[3.9145,-3.1719],[3.9341,-3.1738],[4.3392,-3.323],[4.3553,-3.3342],[4.3672,-3.3498],[4.3914,-3.4088],[4.4309,-3.4686],[4.4372,-3.4871],[4.4365,-3.5131],[4.311,-4.0345],[4.2952,-4.0554],[4.0184,-4.2982],[3.9955,-4.3279],[3.9824,-4.3581],[3.9762,-4.3951],[3.9789,-4.4279],[3.9909,-4.4635],[4.0149,-4.4982],[4.0399,-4.5195],[4.0781,-4.5376],[4.1151,-4.5438],[4.1479,-4.5411],[4.1835,-4.5291],[4.213,-4.5098],[4.533,-4.23],[4.5578,-4.2026],[4.5722,-4.1767],[4.5807,-4.1509],[4.7185,-3.5735],[4.7241,-3.5616],[4.7367,-3.5466],[4.7971,-3.5117],[4.8366,-3.4793],[4.8676,-3.443],[4.8903,-3.4054],[4.9068,-3.3647],[4.9178,-3.3148],[4.9197,-3.2671],[4.9119,-3.2012],[4.921,-3.1725],[5.9866,-1.9842],[6.0065,-1.9496],[6.0137,-1.924],[6.0158,-1.9014],[6.0104,-1.8619],[5.9937,-1.8257],[5.9742,-1.8022],[5.9533,-1.7857],[5.9296,-1.7735],[5.8947,-1.7649],[5.8681,-1.7647],[5.8419,-1.7696],[5.8172,-1.7795],[5.7919,-1.7966],[4.7259,-2.9809],[4.7069,-2.9954],[4.6839,-3.0019],[4.6271,-3.0003],[4.5765,-3.0073],[4.5311,-3.0221],[4.4777,-3.0499],[4.465,-3.0533],[4.4454,-3.0534],[3.9274,-2.8641],[3.8962,-2.8571],[3.8618,-2.8573],[3.8239,-2.8676],[3.798,-2.8818],[3.5883,-3.0491],[3.573,-3.0638],[3.5563,-3.0865],[3.5444,-3.1121],[3.5376,-3.1394],[3.5364,-3.1676],[3.5406,-3.1955],[3.5502,-3.222],[3.5648,-3.2461],[3.5838,-3.267],[3.6065,-3.2837],[3.6321,-3.2956],[3.6594,-3.3024],[3.6876,-3.3036],[3.7109,-3.3005],[3.7504,-3.2855]],h:[]},logoT:{o:[[-.4424,.3779],[.3262,.3809],[.2451,.2197],[-.0273,.2197],[-.21,-.335],[-.248,-.2568],[-.2129,.2197],[-.377,.2197]]},logoF:{o:[[.042,.1514],[.7334,.1514],[.6123,.002],[.1895,.002],[-.0176,-.4883],[-.2568,-.6895]]},logoB:{o:[[.1436,-.3135],[.3564,-.3047],[.4639,-.165],[.2109,-.1621]]},logoA:{o:[[.5547,.3561],[.5318,.4098],[.504,.4593],[.4718,.5044],[.4355,.5452],[.3956,.5817],[.3525,.6138],[.3065,.6417],[.2582,.6652],[.2078,.6843],[.1559,.6991],[.1028,.7096],[.049,.7157],[-.0052,.7175],[-.0594,.7149],[-.1131,.7079],[-.166,.6968],[-.2179,.6816],[-.2684,.6625],[-.3173,.6397],[-.3642,.6133],[-.4088,.5835],[-.4509,.5505],[-.4901,.5144],[-.5262,.4754],[-.5588,.4336],[-.5876,.3892],[-.6125,.3424],[-.6334,.2935],[-.6502,.2429],[-.663,.1909],[-.6717,.1379],[-.6765,.0842],[-.6771,.0302],[-.6737,-.0238],[-.6662,-.0774],[-.6547,-.1304],[-.639,-.1823],[-.6193,-.2328],[-.5955,-.2815],[-.5676,-.3282],[-.5356,-.3724],[-.4994,-.4138],[-.4592,-.4521],[-.4148,-.4869],[-.3663,-.5178],[-.4074,-.4832],[-.4439,-.4466],[-.4766,-.4074],[-.5056,-.3659],[-.5311,-.3224],[-.5528,-.2771],[-.571,-.2302],[-.5857,-.1822],[-.5967,-.1332],[-.6043,-.0836],[-.6084,-.0335],[-.609,.0167],[-.6062,.0668],[-.5999,.1165],[-.5903,.1655],[-.5773,.2135],[-.561,.2603],[-.5413,.3057],[-.5184,.3493],[-.4923,.3908],[-.4629,.4301],[-.4302,.4667],[-.3945,.5006],[-.3558,.5315],[-.3146,.5593],[-.2711,.584],[-.2256,.6056],[-.1785,.6238],[-.1302,.6387],[-.0809,.6501],[-.0309,.6581],[.0193,.6624],[.0696,.663],[.1195,.6599],[.1688,.653],[.2171,.6421],[.264,.6273],[.3094,.6083],[.3527,.5853],[.3938,.5579],[.4323,.5263],[.4679,.4903],[.5002,.4498],[.5289,.4047]]}};var{PI:Lt,sin:ft,cos:lt,min:iu,max:$c,abs:ng,floor:xv,hypot:Vi,atan2:Tr}=Math,St=Lt*2;function Gi(i,e,t,n){let s=new Uint8Array(i*e*4),r=a=>$c(0,iu(255,Math.round(a*255)));for(let a=0;a<e;a++)for(let l=0;l<i;l++){let c=t((l+.5)/i,(a+.5)/e),h=(a*i+l)*4;s[h]=r(c[0]),s[h+1]=r(c[1]),s[h+2]=r(c[2]),s[h+3]=255}let o=new js(s,i,e);return o.magFilter=Vt,o.minFilter=Un,o.generateMipmaps=!0,o.anisotropy=8,n&&(o.wrapS=o.wrapT=rs),o.needsUpdate=!0,o}var Ta=(i,e=1)=>[lt(i)*.5+.5,ft(i)*.5+.5,e],jh=Gi(256,256,(i,e)=>Ta(Tr(e-.5,i-.5))),ig=Gi(256,256,(i,e)=>Ta(Tr(e-.5,i-.5)+Lt/2));function su(i,e){let t=null;for(let n=-1;n<=2;n++)for(let s=-1;s<=2;s++){let r=s*.5+(n&1?.25:0),o=n*.5,a=Vi(i-r,e-o);a<.36&&(t=[a/.36,Tr(e-o,i-r)])}return t||[1,0]}var sg=Gi(256,256,(i,e)=>{let t=su(i,e);return Ta(t[1],.95)},!0),rg=Gi(256,256,(i,e)=>{let t=su(i,e)[0],n=t>.88?1-(t-.88)*2.6:1;return[n,n,n]},!0),og=Gi(256,8,i=>[.5+(i-.5)*.42,.5,.97],!0),ag=Gi(256,8,i=>Ta(Lt/2+(i-.5)*1.1,.9),!0),cg=Gi(256,8,i=>{let e=i<.012||i>.988?.55:.86+.14*i;return[e,e,e]},!0);function _a(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new er(n);return s.colorSpace=Zt,s.anisotropy=8,s}var Ot=i=>new vs(i),$h=16241294,lg=15583102,eu=14078924,de={or:Ot({color:$h,metalness:1,roughness:.17}),orMat:Ot({color:lg,metalness:1,roughness:.42}),orCirc:Ot({color:$h,metalness:1,roughness:.3,anisotropy:.85,anisotropyMap:jh}),perle:Ot({color:10256466,metalness:1,roughness:.46,anisotropy:.6,anisotropyMap:sg,map:rg}),acier:Ot({color:eu,metalness:1,roughness:.2}),acierCirc:Ot({color:eu,metalness:1,roughness:.32,anisotropy:.85,anisotropyMap:jh}),geneve:Ot({color:12894390,metalness:1,roughness:.3,normalMap:og,normalScale:new pe(1,1),anisotropy:.7,anisotropyMap:ag,map:cg}),bleu:Ot({color:2772932,metalness:1,roughness:.16}),ressort:Ot({color:5926824,metalness:1,roughness:.24,side:Jt}),spiral:Ot({color:4155104,metalness:1,roughness:.2,side:Jt}),rubis:Ot({color:12716595,metalness:0,roughness:.04,clearcoat:1,clearcoatRoughness:.02,ior:1.76,emissive:7995416,emissiveIntensity:.55}),noir:Ot({color:657414,metalness:.2,roughness:.55}),boite:Ot({color:16044946,metalness:1,roughness:.12}),boiteB:Ot({color:11109964,metalness:1,roughness:.3,anisotropy:.5,anisotropyRotation:Lt/2}),cadran:Ot({color:1380620,metalness:.85,roughness:.42,anisotropy:.9,anisotropyMap:ig,clearcoat:1,clearcoatRoughness:.06}),lueur:new li({color:0}),verre:new vs({color:0,metalness:0,roughness:.02,specularIntensity:.55,blending:fi,transparent:!0,depthWrite:!1})};de.verre.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directSpecular = vec3(0.);`)};var jc=i=>new pe(i[0],i[1]),ct=(i,e=[])=>{let t=new ps(i.map(jc));return e.forEach(n=>t.holes.push(new Ci(n.map(jc)))),t},pi=(i,e=72,t=0,n=0)=>Array.from({length:e},(s,r)=>[t+lt(St*r/e)*i,n+ft(St*r/e)*i]);function dt(i,e,t=.03,n=2){let s=new gs(i,{depth:$c(.001,e-2*t),bevelEnabled:t>0,bevelThickness:t,bevelSize:t,bevelOffset:-t,bevelSegments:n,curveSegments:1});return s.translate(0,0,t),s}function sn(i,e=.6){if(i.index){let h=i.toNonIndexed();h.groups=i.groups,i=h}let t=i.attributes.position.array,n=t.length/9,s=new Float32Array(n*3),r=new Map,o=new Float32Array(t.length),a=lt(e),l=h=>Math.round(t[h]*2e3)+","+Math.round(t[h+1]*2e3)+","+Math.round(t[h+2]*2e3),c=new Array(n*3);for(let h=0;h<n;h++){let u=h*9,d=t[u+3]-t[u],p=t[u+4]-t[u+1],g=t[u+5]-t[u+2],S=t[u+6]-t[u],m=t[u+7]-t[u+1],f=t[u+8]-t[u+2],E=p*f-g*m,T=g*S-d*f,_=d*m-p*S,P=Vi(E,T,_)||1;s[h*3]=E/P,s[h*3+1]=T/P,s[h*3+2]=_/P;for(let C=0;C<3;C++){let U=c[h*3+C]=l(u+C*3),w=r.get(U);w||r.set(U,w=[]),w.push(h)}}for(let h=0;h<n;h++)for(let u=0;u<3;u++){let d=r.get(c[h*3+u]),p=h*3,g=0,S=0,m=0;for(let T of d){let _=T*3;s[p]*s[_]+s[p+1]*s[_+1]+s[p+2]*s[_+2]>=a&&(g+=s[_],S+=s[_+1],m+=s[_+2])}let f=Vi(g,S,m)||1,E=h*9+u*3;o[E]=g/f,o[E+1]=S/f,o[E+2]=m/f}return i.setAttribute("normal",new bt(o,3)),i}function Ft(i,e=128){let t=i.length===2?0:i.reduce((c,h)=>c+h[0],0)/i.length,n=i.reduce((c,h)=>c+h[1],0)/i.length,s=c=>{let h=new hr(c.map(jc),e);return h.rotateX(Lt/2),sn(h,.5)},r=s(i),o=r.attributes.position,a=r.attributes.normal,l=0;for(let c=0;c<o.count;c+=3){let h=Vi(o.getX(c),o.getY(c))||1;l+=(a.getX(c)*o.getX(c)+a.getY(c)*o.getY(c))/h*(h-t)+a.getZ(c)*(o.getZ(c)-n)}return l<0?s([...i].reverse()):r}var nn=(i,e,t=32,n=.02)=>Ft([[0,0],[i-n,0],[i,n],[i,e-n],[i-n,e],[0,e]].reverse(),t),Qn=(i,e,t=0,n=0,s=0)=>{let r=i.attributes.position,o=new Float32Array(r.count*2),a=lt(s),l=ft(s);for(let c=0;c<r.count;c++){let h=r.getX(c),u=r.getY(c);o[c*2]=(h*a+u*l)*e+t,o[c*2+1]=(-h*l+u*a)*e+n}return i.setAttribute("uv",new bt(o,2)),i},ki=(i,e)=>Qn(i,.5/e,.5,.5);function ru(i,e,t,n,s){let r=Math.asin(iu(.9,s/t)),o=Math.asin(s/n),a=[],l=14;for(let c=0;c<=l;c++){let h=i+o+(e-i-2*o)*c/l;a.push([lt(h)*n,ft(h)*n])}for(let c=0;c<=l/2;c++){let h=e-r-(e-i-2*r)*c/(l/2);a.push([lt(h)*t,ft(h)*t])}return a}function br(i,e,t,n,{ray:s=0,moy:r=.27,jan:o=.8,w:a=.055,b:l=.022,trou:c=0}={}){let h=[];for(let d=0;d<e;d++)for(let[p,g]of[[0,-.5],[0,-.27],[.62,-.19],[1,-.07],[1,.07],[.62,.19],[0,.27]]){let S=St*(d+g)/e,m=i-t+t*p;h.push([lt(S)*m,ft(S)*m])}let u=[];for(let d=0;d<s;d++)u.push(ru(St*d/s,St*(d+1)/s,i*r,i*o,i*a));return c&&u.push(pi(c,48)),ki(dt(ct(h,u),n,l,1),i)}function tu(i,e,t,n,s=64){let r=Math.round(t*s),o=[],a=[],l=[],c=[];for(let u=0;u<=r;u++){let d=u/r,p=d*t*St,g=i+(e-i)*d,S=lt(p),m=ft(p);for(let f of[0,n])o.push(S*g,m*g,f),a.push(S,m,0),c.push(d*20,f/n);if(u<r){let f=u*2;l.push(f,f+2,f+1,f+1,f+2,f+3)}}let h=new Mt;return h.setAttribute("position",new et(o,3)),h.setAttribute("normal",new et(a,3)),h.setAttribute("uv",new et(c,2)),h.setIndex(l),h}var nu=(i,e,t)=>{let n=Math.asin(e/i),s=[];for(let r=0;r<=20;r++){let o=n+(Lt-2*n)*r/20;s.push([lt(o)*i,t*ft(o)*i])}return t>0?s:s.reverse()};function ba(i=.3,e=.16){let t=new gs([ct(nu(i,i*.13,1)),ct(nu(i,i*.13,-1))],{depth:e*.55,bevelEnabled:!0,bevelThickness:.025,bevelSize:.03,bevelOffset:-.03,bevelSegments:2});return t.translate(0,0,e*.4),ou([sn(t,.7),nn(i*.97,e*.5,28,.01)])}function ou(i){i=i.map(n=>n.index?n.toNonIndexed():n);let e=i.reduce((n,s)=>n+s.attributes.position.count,0),t=new Mt;for(let[n,s]of[["position",3],["normal",3],["uv",2]]){let r=new Float32Array(e*s),o=0;for(let a of i)a.attributes[n]&&r.set(a.attributes[n].array,o),o+=a.attributes.position.count*s;t.setAttribute(n,new bt(r,s))}return t}var Tt=class{constructor(){this.m=new Map}add(e,t,n=0,s=0,r=0,o=0){t.index?t=t.toNonIndexed():t=t.clone(),o&&t.rotateZ(o),t.translate(n,s,r);let a=this.m.get(e)||[];return a.push(t),this.m.set(e,a),this}duo(e,t,n,s=0,r=0,o=0){let a=l=>{let c=n.groups.filter(u=>u.materialIndex===l),h=new Mt;for(let[u,d]of[["position",3],["normal",3],["uv",2]]){let p=n.attributes[u].array,g=c.reduce((f,E)=>f+E.count,0),S=new Float32Array(g*d),m=0;for(let f of c)S.set(p.subarray(f.start*d,(f.start+f.count)*d),m),m+=f.count*d;h.setAttribute(u,new bt(S,d))}return h};return this.add(e,a(0),s,r,o),this.add(t,a(1),s,r,o),this}dans(e){for(let[t,n]of this.m){let s=new mt(ou(n),t);s.castShadow=s.receiveShadow=t!==de.verre&&t!==de.lueur,e.add(s)}return e}},tn=(i,e)=>[i/25,-e/25];function au(){let i=new $e,e={},t=[],n=tn(152,44),s=tn(-104,-92),r=tn(-92,118),o=tn(92,-134),a=tn(78,96),l={ce:[...tn(-4,-40),2.55,60,5,.34],tr:[...tn(36,24),1.92,54,5,.72],se:[...tn(24,84),1.52,48,4,.2]},c=(w,y)=>{let v=new $e,R=new $e;y(R),v.add(R);let L=new Dn().setFromObject(v),O=L.getCenter(new N),X=L.getSize(new N);R.position.sub(O),v.position.copy(O),v.userData={n:w,home:O.clone(),r:$c(X.x,X.y)/2},t[w]=v,i.add(v)};c(1,w=>{let y=new Tt,v=Qn(dt(ct(pi(10.02,160)),.55,.04),.95),R=Qn(sn(dt(ct(Dt.platine.o,Dt.platine.h),.62,.05),.7),.95);y.duo(de.perle,de.or,v,0,0,-1.2).duo(de.perle,de.or,R,0,0,-.68);for(let[L,O]of[s,l.ce,l.tr,l.se,a,n])y.add(de.or,Ft([[.62,0],[.62,.06],[.5,.1],[.34,.1],[.34,0]].reverse(),40),L,O,-.66);for(let L of[[-196,-28],[-20,-196],[196,-52],[-22,186],[-206,78],[60,214]]){let O=tn(...L);y.add(de.or,Ft([[.4,0],[.4,.03],[.31,.05]].reverse(),32),O[0],O[1],-.07).add(de.bleu,ba(.29),O[0],O[1],-.04,L[0])}y.dans(w)}),c(2,w=>{let y=e.ba=new $e,v=new Tt;y.position.set(...s,0),v.add(de.orCirc,br(3.55,84,.2,.3,{trou:2.98}),0,0,-.42).add(de.or,sn(Qn(dt(ct(pi(3.1,96),[pi(2.94,96)]),.78,.03),.2),.7),0,0,-.42).add(de.orCirc,ki(dt(ct(pi(2.98,96)),.1,.01),3),0,0,-.44).add(de.ressort,tu(.72,2.82,8.5,.5),0,0,-.3).add(de.or,nn(.66,.62,48,.04),0,0,-.34).add(de.acierCirc,br(1.02,30,.16,.16,{trou:.3}),0,0,.3).add(de.bleu,ba(.42,.2),0,0,.42),y.add(v.dans(new $e)),w.add(y)}),c(3,w=>{let y=e.bl=new $e,v=new Tt;y.position.set(...n,0),v.add(de.or,Ft([[2.24,0],[2.24,.34],[2.3,.38],[2.5,.38],[2.55,.33],[2.55,.05],[2.5,0]],128),0,0,.12);let R=[];for(let O=0;O<3;O++){let X=St*O/3;R.push(X);let V=[[.2,-.17],[1.2,-.1],[2.3,-.2],[2.3,.2],[1.2,.1],[.2,.17]].map(([G,q])=>[G,q]);v.add(de.or,dt(ct(V),.16,.03),0,0,.22,X)}v.add(de.or,nn(.42,.3,40),0,0,.15).add(de.acier,nn(.09,1.5,16),0,0,-.35);for(let O=0;O<12;O++){let X=St*(O+.5)/12,V=nn(.13,.22,18,.03);V.rotateY(Lt/2),V.translate(2.52,0,.31),v.add(O%3?de.or:de.acier,V,0,0,0,X)}y.add(v.dans(new $e)),w.add(y);let L=e.sp=new mt(tu(.3,1.5,11,.13,56),de.spiral);L.position.set(...n,.66),L.castShadow=!0,w.add(L)}),c(4,w=>{for(let[y,v]of[["se",-.36],["tr",-.12],["ce",.12]]){let[R,L,O,X,V]=l[y],G=e[y]=new $e,q=new Tt;G.position.set(R,L,0),q.add(de.orCirc,br(O,X,.17,.13,{ray:V,jan:.82,moy:.26}),0,0,v).add(de.acier,br(.34,10,.12,.5,{b:.015}),0,0,v-.45).add(de.or,nn(.4,.12,40),0,0,v+.1).add(de.acier,nn(.1,1.35,16),0,0,-.55),G.add(q.dans(new $e)),w.add(G)}}),c(5,w=>{e.ru=[];for(let[y,v,R,L]of[[l.ce[0],l.ce[1],.93,1],[l.tr[0],l.tr[1],.93,1],[l.se[0],l.se[1],.93,1],[...a,.93,.75],[...n,1.52,1],[r[0],r[1]-2.9,-.04,.8]]){let X=new Tt,V=new $e;X.add(de.or,Ft([[.4*.66,0],[.4*.66,.08],[.4*.82,.14],[.4,.14],[.4*1.04,.08],[.4*1.04,0]],48),0,0,-.02).add(de.rubis,Ft([[.05,0],[.05,.07],[.1,.1],[.4*.5,.13],[.4*.66,.06],[.4*.66,0]],40)),V.position.set(y,v,R),V.scale.setScalar(L),X.dans(V),V.userData={h:V.position.clone(),k:L},w.add(V),e.ru.push(V)}}),c(6,w=>{let y=new Tt;y.duo(de.geneve,de.or,Qn(sn(dt(ct(Dt.pont1.o,Dt.pont1.h),.42,.07,3),.75),1.05,0,0,.5),0,0,.52).duo(de.geneve,de.or,Qn(sn(dt(ct(Dt.pont2.o,Dt.pont2.h),.42,.07,3),.75),1.05,0,0,-.35),0,0,.52).duo(de.geneve,de.or,Qn(sn(dt(ct(Dt.coq.o,Dt.coq.h),.42,.07,3),.75),1.05,0,0,.5),0,0,1.12),y.add(de.or,nn(.9,1.15,40),...tn(180,122),.02);for(let v of[[-186,-78],[-66,-192],[-10,190],[-6,160]]){let R=tn(...v);y.add(de.or,Ft([[.42,0],[.42,.03],[.32,.05]].reverse(),36),R[0],R[1],.92).add(de.bleu,ba(.31),R[0],R[1],.95,v[0]*.7)}{let v=tn(182,118);y.add(de.or,Ft([[.42,0],[.42,.03],[.32,.05]].reverse(),36),v[0],v[1],1.52).add(de.bleu,ba(.31),v[0],v[1],1.55,.8)}y.dans(w)}),c(7,w=>{let y=e.ec=new $e,v=new Tt,R=[];y.position.set(...a,0);for(let q=0;q<15;q++){let B=St*q/15;for(let[le,ee]of[[.72,0],[.76,.1],[.98,.2],[1.02,.3],[.93,.31],[.72,.22]])R.push([lt(B+ee)*le,ft(B+ee)*le])}let L=[];for(let q=0;q<4;q++)L.push(ru(St*q/4,St*(q+1)/4,.24,.58,.05));v.add(de.acierCirc,ki(dt(ct(R,L),.12,.015,1),1),0,0,.2).add(de.acier,br(.24,8,.08,.5,{b:.01}),0,0,-.35).add(de.or,nn(.17,.1,28),0,0,.3),y.add(v.dans(new $e)),w.add(y);let O=e.an=new $e,X=new Tt,V=tn(116,82);O.position.set(V[0],V[1],0);let G=Qn(sn(dt(ct(Dt.ancre.o),.14,.03),.7),.3);G.translate(-V[0],-V[1],0),X.add(de.acier,G,0,0,.12).add(de.or,nn(.16,.2,28),0,0,.12);for(let q of[[90,80.5],[101.5,111.5]]){let B=tn(...q),le=new xn(.2,.3,.16);X.add(de.rubis,le,B[0]-V[0],B[1]-V[1],.2,.5)}O.add(X.dans(new $e)),w.add(O)}),c(8,w=>{let y=new Tt,v=2.02,R=_a(512,512,(se,Te)=>{let He=se.createRadialGradient(Te*.4,Te*.36,10,Te/2,Te/2,Te/2);He.addColorStop(0,"#2c55c9"),He.addColorStop(.55,"#14296f"),He.addColorStop(1,"#070d2a"),se.fillStyle=He,se.fillRect(0,0,Te,Te),se.fillStyle="#ffe9ae";for(let Ue=0;Ue<70;Ue++){let We=Ue*2.39996,Q=20+Ue*53%220,oe=.8+Ue*7%5*.55;se.globalAlpha=.35+.65*(Ue*13%7/7),se.beginPath(),se.arc(Te/2+lt(We)*Q,Te/2+ft(We)*Q,oe,0,St),se.fill()}});de.ciel=Ot({map:R,metalness:.35,roughness:.3,clearcoat:1,clearcoatRoughness:.04}),y.add(de.ciel,ki(dt(ct(pi(v,96)),.14,.01),v),...r,-.46).add(de.or,Ft([[1.94,0],[1.94,.28],[2.02,.36],[2.14,.36],[2.22,.28],[2.22,0]],96),...r,-.46),y.dans(w);let L=e.lu=new $e;L.position.set(r[0],r[1],-.33);let O=[],X=40;for(let se=0;se<=X;se++){let Te=1.05+(St-2.1)*se/X;O.push([lt(Te)*1.05,ft(Te)*1.05])}let V=lt(1.05)*1.05,G=ft(1.05)*1.05,q=.42,B=Vi(V-q,G),le=Tr(G,V-q);for(let se=1;se<X;se++){let Te=-le-(St-2*le)*se/X;O.push([q+lt(Te)*B,ft(Te)*B])}let ee=new Tt;ee.add(de.or,sn(dt(ct(O),.2,.07,3),.7));for(let[se,Te,He]of[[.72,.1,.13],[.98,.62,.08],[.62,-.72,.09]]){let Ue=[];for(let We=0;We<10;We++){let Q=Lt/2+St*We/10,oe=We%2?He*.42:He;Ue.push([se+lt(Q)*oe,Te+ft(Q)*oe])}ee.add(de.or,dt(ct(Ue),.08,.015,1))}L.add(ee.dans(new $e)),w.add(L)}),c(9,w=>{let y=e.ma=new $e,v=-.95,R=.95,L=60,O=[];for(let ee=0;ee<=L;ee++){let se=v+(R-v)*ee/L;O.push([lt(se)*9.96,ft(se)*9.96])}for(let ee=0;ee<=L;ee++){let se=R-(R-v)*ee/L;O.push([lt(se)*8.75,ft(se)*8.75])}let X=new Tt;X.duo(de.orCirc,de.or,ki(sn(dt(ct(O),.62,.09,3),.75),10),0,0,1.05);for(let ee=1;ee<40;ee++){let se=v+(R-v)*ee/40;ng(se)<.32||X.add(de.noir,new xn(.82,.035,.02),lt(se)*9.355,ft(se)*9.355,1.668,se)}y.add(X.dans(new $e));let V=_a(1024,128,(ee,se,Te)=>{ee.clearRect(0,0,se,Te),ee.fillStyle="#1a1106",ee.font="600 84px TFBodoni, serif",ee.textAlign="center",ee.textBaseline="middle",ee.fillText("Trading Family",se/2,Te/2+4)}),G=new xs(8.95,9.76,48,1,-.3,.6),q=G.attributes.uv,B=G.attributes.position;for(let ee=0;ee<B.count;ee++){let se=Tr(B.getY(ee),B.getX(ee)),Te=Vi(B.getX(ee),B.getY(ee));q.setXY(ee,.5-se/.6,(Te-8.95)/.81)}de.gravure=new hi({map:V,transparent:!0,metalness:.4,roughness:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});let le=new mt(G,de.gravure);le.position.z=1.675,y.add(le),y.rotation.z=2.75,w.add(y)}),c(10,w=>{let y=new Tt,v=1.6;for(let R=0;R<3;R++){let L=St*R/3-.5,O=new fs([[.34,0],[.5,.22],[.62,.1],[.72,.34],[.52,.52]].map(([X,V])=>new N(X,V,0)));y.add(de.or,new dr(O,28,.045,8),...n,v+.05,L)}y.add(de.or,Ft([[.68,0],[.68,.1],[.74,.16],[.84,.16],[.88,.1],[.88,0]],64),...n,v-.07).add(de.or,new ur(.34,.04,10,40),...n,v+.05),y.dans(w)}),c(11,w=>{let y=new Tt,v=Lt*-.15,R=Lt*1.15,L=(V,G,q,B,le=60)=>{let ee=[];for(let se=0;se<=le;se++){let Te=q+(B-q)*se/le;ee.push([lt(Te)*G,ft(Te)*G])}for(let se=0;se<=le;se++){let Te=B-(B-q)*se/le;ee.push([lt(Te)*V,ft(Te)*V])}return ct(ee)};y.add(de.noir,dt(ct(pi(2.1,80)),.1,.01),...o,-.47).add(de.or,Ft([[2.06,0],[2.06,.3],[2.12,.36],[2.22,.36],[2.27,.3],[2.27,0]],96),...o,-.47),y.add(de.or,dt(L(1.42,1.62,v,R),.1,.025),...o,-.36);for(let V=0;V<=8;V++){let G=v+(R-v)*V/8,q=new xn(V%4?.24:.38,.05,.06);y.add(de.or,q,o[0]+lt(G)*1.16,o[1]+ft(G)*1.16,-.33,G)}y.dans(w);let O=e.re=new $e,X=new Tt;O.position.set(...o,0),X.add(de.bleu,dt(ct([[-.42,-.06],[0,-.1],[1.36,-.02],[1.36,.02],[0,.1],[-.42,.06]]),.08,.02),0,0,-.2).add(de.or,nn(.18,.16,28),0,0,-.24),O.add(X.dans(new $e)),w.add(O)}),c(12,w=>{let y=e.co=new $e,v=new Tt,R=58,L=1.3,O=[];for(let q=0;q<R;q++)for(let[B,le]of[[L-.062,-.5],[L-.03,-.4],[L-.009,-.24],[L,0],[L-.009,.24],[L-.03,.4]]){let ee=St*(q+le)/R;O.push([lt(ee)*B,ft(ee)*B])}v.add(de.or,Qn(sn(dt(ct(O),1.35,.06,3),.5),.3),0,0,0),v.add(de.or,Ft([[1.02,0],[1.02,.02],[1.06,.1],[1.13,.13],[1.2,.1],[1.23,0]],128),0,0,1.34).add(de.fond=Ot({color:6046752,metalness:1,roughness:.55}),new us(1.03,96),0,0,1.358);let X=1.26,V=(q,B=.024)=>dt(ct(q.o.map(([le,ee])=>[le*X,ee*X])),.1,B,3);v.add(de.or,V(Dt.logoT),0,0,1.35).add(de.or,sn(V(Dt.logoA,.005),.5),0,0,1.35).add(de.acier,V(Dt.logoF),0,0,1.35).add(de.acier,V(Dt.logoB),0,0,1.35),v.add(de.or,nn(.62,.3,48,.04),0,0,-.26).add(de.acier,nn(.16,5.2,24),0,0,-5.3),y.add(v.dans(new $e));let G=new $e;G.rotation.y=Lt/2,G.position.set(12.85,0,-.1),G.add(y),w.add(G)});let h=new $e,u=new Tt;u.add(de.boite,Ft([[10.35,-1.75],[10.35,2.1],[10.5,2.5],[10.62,2.56],[11.35,2.44],[11.45,2.36],[11.5,2.2],[12.1,1.85],[12.3,1.6]].reverse(),200)).add(de.boiteB,Ft([[12.3,1.6],[12.3,-1.3]].reverse(),200)).add(de.boite,Ft([[12.3,-1.3],[12.1,-1.6],[11.6,-1.85],[11.55,-2.05],[10.8,-2.6],[10.55,-2.62],[10.2,-2.4],[10.02,-1.7],[10.35,-1.7]].reverse(),200));let d=w=>{let y=sn(dt(ct([[9.4,1.45],[12.3,1.42],[14.1,.75],[15.5,-.6],[16.1,-2.2],[15.9,-2.55],[15.4,-2.6],[14.4,-1.9],[12.6,-1.4],[9.4,-1.35]]),1.9,.16,4),.6),v=y.attributes.position,R=y.attributes.normal;for(let L=0;L<v.count;L++){let[O,X,V]=[v.getX(L),v.getY(L),v.getZ(L)],[G,q,B]=[R.getX(L),R.getY(L),R.getZ(L)];v.setXYZ(L,V+w,O,X),R.setXYZ(L,B,G,q)}return y};for(let[w,y]of[[4.35,0],[-6.25,0],[4.35,Lt],[-6.25,Lt]])u.add(de.boite,d(w),0,0,0,y);{let w=nn(.7,.5,48,.05);w.rotateY(Lt/2),u.add(de.boite,w,12.2,0,-.1)}u.dans(h),i.add(h),e.boite=h;let p=_a(2048,2048,(w,y)=>{w.clearRect(0,0,y,y),w.translate(y/2,y/2),w.fillStyle="#1d1305";let v=y/2*(10.98/11.45),R=(L,O,X)=>{w.font="600 44px TFBodoni, serif";let V=[...L].map(q=>w.measureText(q).width+X),G=O-V.reduce((q,B)=>q+B,0)/2/v;[...L].forEach((q,B)=>{G+=V[B]/2/v,w.save(),w.rotate(G),w.textAlign="center",w.textBaseline="middle",w.fillText(q,0,-v),w.restore(),G+=V[B]/2/v})};R("Haute Précision",0,7),R("Douze semaines",St/3,7),R("Douze pièces",-St/3,7)}),g=new xs(10.62,11.36,160,1),S=g.attributes.uv,m=g.attributes.position;for(let w=0;w<m.count;w++)S.setXY(w,m.getX(w)/22.9+.5,m.getY(w)/22.9+.5),m.setZ(w,2.575-(Vi(m.getX(w),m.getY(w))-10.62)*.164);let f=new mt(g,new hi({map:p,transparent:!0,metalness:.5,roughness:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));h.add(f);let E=new $e,T=new Tt;E.rotation.y=Lt,E.position.z=-1.5,e.cadran=E,T.add(de.cadran,ki(dt(ct(pi(10.2,160)),.16,.01),10.2));let _=ki(new us(10.2,128),10.2);_.rotateY(Lt),T.add(de.acierCirc,_,0,0,-.01),T.add(de.or,Ft([[9.72,0],[9.72,.07],[9.78,.1],[9.86,.1],[9.92,.07],[9.92,0]],160),0,0,.15);for(let w=0;w<60;w++)if(w%5){let y=St*w/60;T.add(de.or,new xn(.3,.035,.03),lt(y)*9.42,ft(y)*9.42,.17,y)}e.idx=[];for(let w=1;w<=12;w++){let y=Lt/2-St*w/12,v=1.05+.1*w,R=.62,L=8.75,O=L-v/2,X=(q,B)=>[[-q/2,-B/2],[q/2,-B/2],[q/2,B/2],[-q/2,B/2]],V=dt(ct(X(v,R),[X(v-.24,R-.24)]),.26,.045,2);T.add(de.or,V,lt(y)*O,ft(y)*O,.15,y);for(let[q,B]of[[L+.24,.48],[L-v-.2-.02*w,.4+.04*w]])T.add(de.or,new xn(B,.085,.1),lt(y)*q,ft(y)*q,.22,y);let G=new mt(new wn(v-.22,R-.22),new li({color:0,transparent:!0,opacity:0,depthWrite:!1,blending:w>1?fi:Xn}));G.position.set(lt(y)*O,ft(y)*O,.2),G.rotation.z=y,G.userData={a:y,c:O,L:v-.22,w:R},E.add(G),e.idx[w]=G}{let y=(v,R=.03)=>dt(ct(v.o.map(([L,O])=>[L*1.7,O*1.7])),.12,R,2);T.add(de.or,y(Dt.logoT),0,3.7,.15).add(de.or,sn(y(Dt.logoA,.007),.5),0,3.7,.15).add(de.acier,y(Dt.logoF),0,3.7,.15).add(de.acier,y(Dt.logoB),0,3.7,.15)}T.dans(E);let P=_a(1024,512,(w,y,v)=>{w.clearRect(0,0,y,v),w.fillStyle="#f0cf86",w.textAlign="center",w.font="500 104px TFBodoni, serif",w.fillText("Haute Précision",y/2,180),w.font="500 50px TFArchivo, sans-serif",w.globalAlpha=.75,w.fillText("Trading Family",y/2,262)}),C=new mt(new wn(8.4,4.2),new hi({map:P,transparent:!0,metalness:.7,roughness:.35,emissive:16777215,emissiveMap:P,emissiveIntensity:.12,depthWrite:!1}));C.position.set(0,-4,.175),E.add(C);let U=(w,y,v,R)=>{let L=new $e,O=new Tt;O.add(de.or,dt(ct([[-y,-1.5],[0,-1.75],[y,-1.5],[y*.55,0],[y*.95,w*.3],[.02,w],[-.02,w],[-y*.95,w*.3],[-y*.55,0]].reverse()),.12,.055,1)),O.dans(L),L.position.z=v,E.add(L),e[R]=L};U(4.7,.26,.42,"h"),U(7.6,.19,.6,"m"),E.add(new Tt().add(de.or,Ft([[.42,0],[.42,.3],[.34,.38],[.14,.42],[0,.42]].reverse(),48),0,0,.42).dans(new $e));{let w=new Ii(26,96,24,0,St,0,.4);w.rotateX(Lt/2),w.translate(0,0,-24.75);let y=new mt(w,de.verre);e.verre=y,E.add(y)}return i.add(E),{tout:i,S:e,pieces:t,BL:n,W:l}}var{PI:jn,sin:qt,cos:Aa,min:el,max:yn,abs:wa,floor:tl,pow:lu,exp:Hi}=Math,Rs=jn*2,$n=(i,e=0,t=1)=>i<e?e:i>t?t:i,Rn=(i,e,t)=>i+(e-i)*t,rn=(i,e,t)=>(t=$n((t-i)/(e-i)),t*t*(3-2*t)),mi=(i,e,t)=>(t=$n((t-i)/(e-i)),t*t*t*(t*(t*6-15)+10)),cu=(i,e,t)=>1-lu(1-$n((t-i)/(e-i)),3),At={eclate:6,ronde:9.3,traverse:13,vide:14.2,face:17,note:19.15,plonge:22.7,fin:24.8};function hu(i,{petit:e=!1,force:t=!1}={}){let n=new Ma({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1});n.toneMapping=En,n.shadowMap.enabled=!0,n.shadowMap.type=wo,n.autoClear=!0;let s=new wi,r=new Ut(30,1,.1,400),o=au(),{S:a,pieces:l}=o;s.add(o.tout);let c=new wi,h=(x,D,k,z,$,j,_e=16777215,be=.25)=>{let ae=new mt(new wn(z,$),new Wt({side:Jt,uniforms:{c:{value:new Ze(_e).multiplyScalar(j)},b:{value:be}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform vec3 c;uniform float b;void main(){vec2 d=smoothstep(vec2(0.),vec2(b),min(u,1.-u));gl_FragColor=vec4(c*d.x*d.y,1.);}"}));ae.position.set(x,D,k),ae.lookAt(0,0,0),c.add(ae)};c.add(new mt(new Ii(60,32,24),new Wt({side:Nt,vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;void main(){vec3 a=mix(vec3(.010,.007,.005),vec3(.075,.058,.042),smoothstep(-.6,1.,p.y));a+=vec3(.05,.034,.018)*smoothstep(.1,1.,p.z);gl_FragColor=vec4(a,1.);}"}))),h(-16,20,16,22,13,6.5,16775406),h(22,7,12,4,26,7.5,16773336),h(-25,-5,3,3,24,6,16771528),h(6,-22,13,24,3.2,3,16769722),h(-7,8,34,36,28,1.75,16774372,.5),h(7,8,-34,34,28,2.3,16774372,.5),h(36,1,-8,22,17,2.6,16774888,.5),h(4,5,30,10,2,4.5,16777215),h(14,18,-18,18,9,6,16774890),h(-20,6,-20,3.4,24,7,16773338),h(4,-14,-26,20,3,3.4,16770756);let u=new Es(n);s.environment=u.fromScene(c,.012,.1,100).texture,u.dispose();let d=new Ze(2826257),p=de.boiteB.color.clone(),g=new mr(16766090,0,26,1.6);o.S.cadran.add(g),g.position.set(8*Aa(jn/3),8*qt(jn/3),.62);let S=new ys(16774888,2.6),m=new ys(16768174,1.1);S.castShadow=!0,S.shadow.mapSize.setScalar(e?1024:2048),S.shadow.bias=-6e-4,S.shadow.normalBias=.03,S.shadow.radius=3.2,s.add(S,S.target,m);let f=e?110:240,E=new Float32Array(f*3),T=new Float32Array(f);for(let x=0;x<f;x++){let D=k=>{let z=qt(x*127.1+k*311.7)*43758.5453;return z-tl(z)};E.set([(D(1)-.5)*70,(D(2)-.5)*60,(D(3)-.5)*60],x*3),T[x]=D(4)}let _=new Mt;_.setAttribute("position",new bt(E,3)),_.setAttribute("s",new bt(T,1));let P=new $s(_,new Wt({transparent:!0,depthWrite:!1,blending:fi,uniforms:{t:{value:0},k:{value:1},h:{value:900},f:{value:40}},vertexShader:"attribute float s;uniform float t,h,f;varying float a;void main(){vec3 p=position;p.y+=sin(t*.13+s*40.)*2.2;p.x+=cos(t*.1+s*70.)*2.4;vec4 m=modelViewMatrix*vec4(p,1.);float z=-m.z,c=abs(z-f)/max(z,.1);gl_PointSize=clamp((.05+.05*s+c*.42)*h/max(z,.5),1.,h*.05);a=(.35+.65*s)*.0085/(.012+c*c*.6)*smoothstep(1.,6.,z)*(.6+.4*sin(t*.7+s*90.));gl_Position=projectionMatrix*m;}",fragmentShader:"uniform float k;varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,.78,.46)*a*k*smoothstep(.5,.36,d),1.);}"}));P.frustumCulled=!1,P.renderOrder=5,s.add(P);let C={type:Kn,minFilter:Vt,magFilter:Vt,depthBuffer:!1},U=0,w=0,y,v,R,L=[],O=e?4:5,X=new wi,V=new Di(-1,1,1,-1,0,1),G=new mt(new wn(2,2));G.frustumCulled=!1,X.add(G);let q=(x,D)=>new Wt({depthTest:!1,depthWrite:!1,uniforms:D,vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;
`+x}),B={c:{value:null},d:{value:null},px:{value:new pe},foc:{value:10},ouv:{value:.5},n:{value:.1},f:{value:400}},le=q(`uniform sampler2D c,d;uniform vec2 px;uniform float foc,ouv,n,f;
    float prof(vec2 p){float z=texture2D(d,p).x;return n*f/(f-z*(f-n));}
    float coc(float z){return clamp((z-foc)/z*ouv,-1.,1.)*${e?"7.":"11."};}
    void main(){float z=prof(u),s0=z>f*.6?0.:abs(coc(z)),cou=0.;vec3 col=texture2D(c,u).rgb;float tot=1.;float r=.55;
      for(int i=0;i<${e?26:54};i++){float a=float(i)*2.39996323;vec2 p=u+vec2(cos(a),sin(a))*px*r;float zz=prof(p),s=abs(coc(zz));if(zz>f*.6)s=s0;if(zz>z)s=clamp(s,0.,s0*2.);float m=smoothstep(r-.7,r+.7,s);if(zz<z*.985)cou+=m;vec3 k=min(texture2D(c,p).rgb,vec3(14.));col+=mix(col/tot,k,m);tot+=1.;r+=${e?".95":".82"}/r*${e?"1.05":"1.3"};if(r>${e?"7.":"11."})break;}
      gl_FragColor=vec4(col/tot,cou/tot);}`,B),ee={c:{value:null},px:{value:new pe},s:{value:0}},se=q("uniform sampler2D c;uniform vec2 px;uniform float s;void main(){vec3 a=texture2D(c,u).rgb*4.;a+=texture2D(c,u+px*vec2(1.,1.)).rgb+texture2D(c,u+px*vec2(-1.,1.)).rgb+texture2D(c,u+px*vec2(1.,-1.)).rgb+texture2D(c,u-px).rgb;a/=8.;if(s>0.){float l=max(a.r,max(a.g,a.b));a=min(a,vec3(30.))*smoothstep(s,s*3.,l);}gl_FragColor=vec4(a,1.);}",ee),Te={c:{value:null},e:{value:null},px:{value:new pe}},He=q("uniform sampler2D c,e;uniform vec2 px;void main(){vec3 a=texture2D(c,u+vec2(-2.,0.)*px).rgb+texture2D(c,u+vec2(2.,0.)*px).rgb+texture2D(c,u+vec2(0.,2.)*px).rgb+texture2D(c,u+vec2(0.,-2.)*px).rgb+2.*(texture2D(c,u+px).rgb+texture2D(c,u-px).rgb+texture2D(c,u+px*vec2(1.,-1.)).rgb+texture2D(c,u+px*vec2(-1.,1.)).rgb);gl_FragColor=vec4(a/12.+texture2D(e,u).rgb,1.);}",Te),Ue={c:{value:null},b:{value:null},h:{value:null},d:{value:null},foc:B.foc,ouv:B.ouv,n:B.n,f:B.f,ex:{value:1},ec:{value:.1},no:{value:0},bl:{value:0},t:{value:0},asp:{value:1},ct:{value:new pe(.5,.5)},fd:{value:.02},c2:{value:new pe(.5,.5)}},We=q(`uniform sampler2D c,b,h,d;uniform float foc,ouv,n,f,ex,ec,no,bl,t,asp,fd;uniform vec2 ct,c2;
    float al(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+t)*43758.5453);}
    vec3 aces(vec3 x){const mat3 A=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=A*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(B*x,0.,1.);}
    void main(){float zz=texture2D(d,u).x,z=n*f/(f-zz*(f-n)),k=z>f*.6?0.:abs(clamp((z-foc)/z*ouv,-1.,1.))*${e?"7.":"11."};vec4 fl=texture2D(b,u);vec3 a=mix(texture2D(c,u).rgb,fl.rgb,max(smoothstep(.35,1.3,k),smoothstep(.015,.3,fl.a)));
      vec2 q=(u-ct)*vec2(asp,1.);float g=dot(q,q);a+=vec3(1.,.62,.27)*fd*exp(-g*3.2)*step(.9999,zz);
      a+=texture2D(h,u).rgb*ec;a*=ex;vec2 v=(u-.5)*vec2(min(asp,1.2),1.);a*=1.-dot(v,v)*.62;
      a=aces(a*1.05);a=pow(a,vec3(1.,1.,1.015));{vec2 e=(u-c2)*vec2(asp,1.);float m=smoothstep(0.,1.,(bl*(max(asp,1.)*1.1+1.)-length(e))/.75);a=mix(a,mix(vec3(.80,.47,.13),vec3(.955,.92,.845),smoothstep(.25,.9,m)),m);}a*=1.-no;a=mix(12.92*a,1.055*pow(max(a,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,a));a+=(al(u*917.)-.5)*.012*(1.-bl);gl_FragColor=vec4(a,1.);}`,Ue),Q=(x,D)=>{G.material=x,n.setRenderTarget(D),n.render(X,V)};function oe(x,D,k){n.setPixelRatio(1),U=yn(2,Math.round(x*k)),w=yn(2,Math.round(D*k)),n.setSize(U,w,!1),[y,v,R,...L].forEach(j=>{j&&(j.depthTexture&&j.depthTexture.dispose(),j.dispose())}),y=new Gt(U,w,{type:Kn,samples:e?2:4,depthTexture:new Ei(U,w,Nn)});let z=U>>1,$=w>>1;v=new Gt(z,$,C),R=new Gt(z,$,C),L=[];for(let j=0;j<O;j++)L.push(new Gt(yn(2,z>>j+1),yn(2,$>>j+1),C),new Gt(yn(2,z>>j+1),yn(2,$>>j+1),C));r.aspect=x/D,Ue.asp.value=x/D,P.material.uniforms.h.value=w*1.8}function Ee(){n.setRenderTarget(y),n.setClearColor(0,1),n.render(s,r),ee.c.value=y.texture,ee.px.value.set(.75/U,.75/w),ee.s.value=0,Q(se,R),B.c.value=R.texture,B.d.value=y.depthTexture,B.px.value.set(2/U,2/w),Q(le,v);let x=v;for(let D=0;D<O;D++)ee.c.value=x.texture,ee.px.value.set(1/x.width,1/x.height),ee.s.value=D?0:.85,Q(se,L[D*2]),x=L[D*2];for(let D=O-2;D>=0;D--)Te.c.value=x.texture,Te.e.value=L[D*2].texture,Te.px.value.set(.5/x.width,.5/x.height),Q(He,L[D*2+1]),x=L[D*2+1];Ue.c.value=y.texture,Ue.b.value=v.texture,Ue.h.value=x.texture,Ue.d.value=y.depthTexture,Q(We,null)}let Ce=[6.08,-1.76,.8],Re=[14.2,0,-.1],Qe=[[-3,[23.6,1.3,3.6],[13.8,0,-.1],24,Re,.85,1.62],[0,[22.9,.6,1.9],[13.8,0,-.1],24,Re,.85,1.56],[1.05,[19.6,-2,8.6],[11.8,-.6,.2],27,[12.6,-.5,.6],.6,3.2],[1.9,[14.2,-5,8.6],[8.2,-1.6,.5],29,[8.2,-1.6,.9],.6,3.2],[2.8,[10.6,-6.3,4.9],[6.2,-1.9,.7],29,Ce,.8,2.9],[4.1,[2.6,-8.4,5.2],[1.1,-1.9,.4],30,[.9,-2.2,.7],.7,3.6],[5.2,[-7.6,-8.6,10.6],[-2.6,.6,.3],30,[-3.6,1.6,.6],.5,6],[6,[-12,-18,33],[.4,-.4,0],33,[0,0,1],.3,13.8],[7.2,[-24,-20,39],[2.6,2.4,9],35,[0,0,9],.34,14,18],[8.6,[-30,-8,36],[.6,1.9,12.4],36,[0,0,12],.4,15,20],[9.4,[-23,-14,57],[1,1,9],35,[0,0,11],.3,18,21],[10.9,[-3,-7,87],[0,-1.1,0],35,[0,0,3],.16,30.5,22],[13,[2,-3,83],[0,-1.1,0],35,[0,0,3],.16,30.5,22],[15.2,[5,-6,41],[0,0,0],33,[0,0,1.5],.4,13.2],[16.6,[27,-8,30],[0,0,0],32,[3,0,1],.42,13.6],[17.9,[36,2,-14],[0,0,0],31,[6,0,-1],.45,13.4],[19.15,[13,5,-39],[0,0,-1.4],30,[-2,3,-1.9],.4,12.8],[22.4,[2.5,3.5,-35],[0,0,-1.6],29,[-2,4,-1.9],.42,11.6],[23.6,[-3.5,6.4,-11],[-4.03,6.98,-1.7],28,[-4.03,6.98,-1.8],.6,1],[24.8,[-4.03,6.98,-2.2],[-4.03,6.98,-1.7],28,[-4.03,6.98,-1.8],.6,0]].map(x=>[x[0],...x[1],...x[2],x[3],...x[4],x[5],x[6],x[7]??x[6]]);function I(x){let D=0;for(;D<Qe.length-2&&x>Qe[D+1][0];)D++;let k=Qe[yn(0,D-1)],z=Qe[D],$=Qe[D+1],j=Qe[el(Qe.length-1,D+2)],_e=$[0]-z[0],be=$n((x-z[0])/_e),ae=be*be,ve=ae*be;return z.map((De,Se)=>{if(!Se)return x;let ge=D?($[Se]-k[Se])/($[0]-k[0]):0,Ne=D<Qe.length-2?(j[Se]-z[Se])/(j[0]-z[0]):0;return(2*ve-3*ae+1)*z[Se]+(ve-2*ae+be)*_e*ge+(-2*ve+3*ae)*$[Se]+(ve-ae)*_e*Ne})}let he={1:2.6,2:6.6,4:9.4,7:11.6,8:5.4,11:5.8,3:14.2,6:18,5:21,10:23.4,9:26,12:1},te=[9,10,5,6,3,7,4,2,11,8,1,12],K=new N,J=new N,Me=new An,ue=new un,xe=[];for(let x=1;x<=12;x++){let D=jn/2-Rs*x/12,k=l[x].userData;k.a=D,k.rg=te.indexOf(x),k.ech=x===5?2.5:x===10?3.6:x===12?1.9:el(2.9,(x===12?3.4:x===6||x===9?4.9:4.1)/k.r)}function Oe(x){let D=r.aspect<1,k=D?16.6:26.5,z=D?27:19.2;for(let $=1;$<=12;$++){let j=l[$],_e=j.userData,be=_e.rg,ae=At.eclate+be*.055,ve=mi(ae,ae+1.7,x),De=At.ronde-.5+($-1)*.07,Se=mi(De,De+1.75,x),ge=rn(At.traverse-.3,At.traverse+3.2,x);if(j.visible=x<At.traverse+3.1,!j.visible)continue;K.copy(_e.home),K.z+=he[$]*ve+(x>At.eclate?(x-At.eclate)*.12*ve:0),$===12&&(K.x+=6.5*ve),J.set(Aa(_e.a)*k,qt(_e.a)*z,3+qt(x*.9+$)*.35),$===12&&(J.x-=1.5,D&&(J.y+=3.4)),D&&$===9&&(J.x-=1.5);let Ne=1+ge*.5;J.x*=Ne,J.y*=Ne,J.z+=ge*9;let F=qt(Se*jn)*7;j.position.lerpVectors(K,J,Se),j.position.z+=F,j.scale.setScalar(Rn(1,_e.ech*(D?.92:1),Se));let ie=(x-De)*.5;ue.set(Se*(.42*qt(ie*1.1+$))-ge*1.2,Se*(.62*qt(ie+$*1.7))+($===12?-Se*1.25:0)+ge*1.4*($%2?1:-1),Se*(1-Se)*3*($%2?1:-1)),j.quaternion.setFromEuler(ue),$===5&&a.ru.forEach((re,ye)=>{let ce=Rs*ye/6+.5;Me.set(0,0,0,1),K.set(Aa(ce)*.95,qt(ce)*.95,0).sub(j.children[0].position),re.position.lerpVectors(re.userData.h,K,Se),re.scale.setScalar(Rn(re.userData.k,1,Se))}),xe[$]={v:Se,s:ge}}}let Be=-99;function A(x,D={}){let k=D.t??x,z=D.rem??1,$=I(x<0?Rn(-3,0,mi(0,1,z)):x),j=Math.tan($[7]*jn/360)*r.aspect;K.set($[1],$[2],$[3]),J.set($[4],$[5],$[6]);let _e=K.distanceTo(J),be=r.aspect<1,ae=$[be?13:12]/j,ve=x>23.9?1:yn(1,ae/_e);K.sub(J).multiplyScalar(ve).add(J),r.position.copy(K),r.fov=$[7],r.up.set(0,1,0),r.lookAt(J),r.updateProjectionMatrix();{let Et=rn(18.2,19.4,x)*(1-rn(22.3,23.4,x)),In=1-rn(.1,1.5,x),on=be?0:.4*Et,Mn=.2*In+(be?.2*Et:0);r.projectionMatrix.elements[8]=-on,r.projectionMatrix.elements[9]=-Mn,r.projectionMatrixInverse.copy(r.projectionMatrix).invert()}B.foc.value=yn(.6,J.set($[8],$[9],$[10]).sub(K).dot(r.getWorldDirection(new N))),B.ouv.value=$[11]*(ve>1?Rn(1,.7,$n(ve-1)):1),Oe(x);let De=x<0?0:x<5.7?x:5.7+.45*(1-Hi(-(x-5.7)/.45)),Se=cu(0,1.2,De),ge=2.3*Se*(x<5.7?1:Hi(-(x-5.7)*2.2)),Ne=qt(De*jn*5)*ge;a.bl.rotation.z=Ne,a.sp.rotation.z=Ne*.42,a.sp.scale.set(1+Ne*.022,1+Ne*.022,1);let F=De*5,ie=tl(F)+$n(F%1*5),re=ie*Rs/30;a.ec.rotation.z=-re,a.an.rotation.z=(tl(F)%2?1:-1)*.085*Se,a.se.rotation.z=re*.5,a.tr.rotation.z=-re*.3,a.ce.rotation.z=re*.22,a.ba.rotation.z=-.5*z-re*.06,a.ma.rotation.z=2.75+qt(De*.9)*1.1*Se,a.re.rotation.z=Rn(jn*1.13,jn*.02,mi(0,1,z)),a.lu.position.x=-3.68-.25+qt(De*.4)*.2,a.co.rotation.z=-Rs*2*(z<1?z:1);let ye=mi(16.9,At.note,x),ce=x>At.note?qt((x-At.note)*22)*.012*Hi(-(x-At.note)*5):0;a.m.rotation.z=-Rs*ye+ce,a.h.rotation.z=-Rs/12*ye;let ne=cu(At.note-.05,At.note+.5,x),fe=ne*(1+.5*Hi(-yn(0,x-At.note)*2.2))+rn(At.plonge,At.plonge+1,x)*2.5,Pe=a.idx[1],Ve=mi(18.35,At.note,x),Xe=Pe.userData;Pe.scale.x=yn(.001,Ve),Pe.position.set(Aa(Xe.a)*(Xe.c-Xe.L*(1-Ve)/2),qt(Xe.a)*(Xe.c-Xe.L*(1-Ve)/2),.2),Pe.material.opacity=$n(Ve*3),Pe.material.color.setRGB(3.6*(fe+.22),2.7*(fe+.2),1.5*(fe+.18)),a.cadran.visible=x>17.35,a.verre.visible=x>15;let ot=x<0?lu(z,1.4):1,_t=(x>15.5,1);s.environmentIntensity=Rn(.17,1,ot)*_t*(1-.24*rn(.6,2,x)*(1-rn(5,6.4,x)))*Rn(1,.8,rn(13,15,x))*Rn(1,1.15,rn(17,19,x)),s.environmentRotation.set(.12*qt(k*.21),x<0?Rn(-1.5,.15,mi(0,1,z)):.15+qt(x*.33)*.5+mi(16,21,x)*.9,.1*qt(k*.17));let Bt=x>16.9?-1:1,It=rn(16.4,17.4,x);de.boiteB.color.lerpColors(d,p,rn(.8,2.8,x)),g.intensity=260*(ne*.55+.9*ne*Hi(-yn(0,x-At.note)*2.4))*(1-rn(23.4,24.2,x))+40*Ve*(1-ne);for(let Et=2;Et<=12;Et++){let In=a.idx[Et],on=(x-At.note-.75-Et*.13)/.42,Mn=on>0?on*Hi(1-on):0;In.material.opacity=Mn,In.material.color.setRGB(1.5*Mn,1.02*Mn,.42*Mn)}S.intensity=2.2*ot*(x>16.4&&x<17.4?wa(It-.5)*2:1),S.position.set(-15*Bt,17,27*Bt),m.position.set(18*Bt,-9,9*Bt),m.intensity=1.1*ot;let Qt=x>6&&x<16?36:17.5;Qt!==Be&&(Be=Qt,Object.assign(S.shadow.camera,{left:-Qt,right:Qt,top:Qt,bottom:-Qt,near:1,far:90}),S.shadow.camera.updateProjectionMatrix()),P.material.uniforms.t.value=k,P.material.uniforms.f.value=B.foc.value,P.material.uniforms.k.value=ot*(1-rn(23,24,x)),Ue.t.value=k*60%97|0,Ue.ec.value=.085+.05*Hi(-wa(x-At.note)*1.6)+rn(At.plonge,24.4,x)*.35,Ue.ex.value=1.12,Ue.fd.value=.03*ot,Ue.no.value=(x<0,0),Ue.bl.value=$n((x-23.55)/1.15),a.idx[1].getWorldPosition(K).project(r),Ue.c2.value.set(K.x*.5+.5,K.y*.5+.5),K.set(0,0,0).project(r),Ue.ct.value.set(Rn(.5,K.x*.5+.5,.6),Rn(.5,K.y*.5+.5,.6))}return{R:n,sc:s,cam:r,S:a,pieces:l,M:de,taille:oe,image:Ee,maj:A,ecran:(x,D)=>{let k=l[x],z=el(4.9,k.userData.r*k.scale.x)+.5,$=r.aspect>1.25;return D.c=$&&x>1&&x<5?1:$&&x>7&&x<11?-1:$&&x===12?2:0,K.copy(k.position),J.setFromMatrixColumn(r.matrixWorld,wa(D.c)===1?0:1),K.addScaledVector(J,wa(D.c)===1?D.c*(z+.5):D.c?z*.57:-z*(x===9?.72:x===6?.95:1)).project(r),D.x=K.x*.5+.5,D.y=.5-K.y*.5,D.v=xe[x]?xe[x].v*(1-$n(xe[x].s*6)):0,D},dispose(){n.dispose()},precharge(){return n.compileAsync?n.compileAsync(s,r):Promise.resolve()}}}var uu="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",du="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",fu=`#scene{--or:#f0cd84;--ivoire:#f3e9d4;--noir:#060504}
*{box-sizing:border-box;margin:0;-webkit-tap-highlight-color:transparent}
#scene{color:var(--ivoire);font:16px/1.5 TFArchivo,system-ui,sans-serif;text-align:left;letter-spacing:normal}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
[hidden]{display:none!important}
#scene{position:fixed;inset:0;overflow:hidden;background:var(--noir);user-select:none;-webkit-user-select:none;touch-action:none}
#c,#images,#images img{position:absolute;inset:0;width:100%;height:100%;display:block}
#c{opacity:0;transition:opacity 1.6s}.pret #c{opacity:1}
#images img{object-fit:cover;opacity:0;transition:opacity 1.2s}#images img.la{opacity:1}
#cour{position:absolute;inset:0;width:100%;height:100%;cursor:grab;outline:0}#cour:active{cursor:grabbing}
.joue #cour{pointer-events:none}
#cour:focus-visible::after{content:"";position:absolute;left:50%;top:40%;width:min(58vh,78vw);aspect-ratio:1;translate:-50% -50%;border-radius:50%;outline:2px solid var(--or);outline-offset:8px}
#accueil{isolation:isolate;position:absolute;left:0;right:0;bottom:max(6.5vh,28px);text-align:center;pointer-events:none;transition:opacity .5s;opacity:0}
#accueil::before{content:"";position:absolute;inset:-9vh 0 -8vh;background:linear-gradient(#06050400,#060504d9 45%,#060504f0);z-index:-1}
.pret #accueil{opacity:1;transition:opacity 1.2s .9s}.joue #accueil{opacity:0!important;transition:opacity .4s}
#accueil h1{font:500 clamp(34px,5.2vw,68px)/1.05 TFBodoni,Didot,serif;letter-spacing:.005em}
#accueil p{margin-top:12px;font-size:clamp(16px,1.35vw,19px);color:#cdbf9f}
#jauge{width:min(220px,46vw);height:2px;margin:18px auto 0;background:#f0cd8433}#jauge i{display:block;height:100%;width:100%;background:var(--or);transform:scaleX(0);transform-origin:0 50%}
#mots{position:absolute;inset:0;pointer-events:none}
#mots p{position:absolute;font:500 clamp(32px,4.9vw,70px)/1.1 TFBodoni,Didot,serif;text-wrap:balance;opacity:0;text-shadow:0 0 34px #000c,0 2px 14px #000b}
#mots .bas{left:6vw;right:6vw;bottom:9vh}#mots .droite{text-align:right}
#voile{position:absolute;inset:auto 0 0;height:46vh;background:linear-gradient(#06050400,#060504a6 55%,#060504e6);opacity:0;pointer-events:none}
#mots .cent{left:0;right:0;top:50%;translate:0 -50%;text-align:center}
#mots .cote{left:6vw;top:50%;translate:0 -50%;max-width:40vw;font-size:clamp(38px,5.6vw,84px)}
#mots .petit{font-size:clamp(26px,3.3vw,48px)}
#noms span{position:absolute;left:0;top:0;text-align:center;pointer-events:none;opacity:0;white-space:nowrap;font-size:clamp(13px,1vw,15px);line-height:1.25;color:#d9ccb0;text-shadow:0 1px 8px #000}
#noms b{display:block;font:500 clamp(18px,1.6vw,24px)/1.1 TFBodoni,serif;color:var(--or)}
#outils{position:absolute;top:max(14px,env(safe-area-inset-top));right:14px;display:flex;gap:4px;z-index:3}
#outils button{min-width:44px;height:44px;padding:0 14px;border-radius:22px;color:#f3e9d4;font-size:15px;display:grid;place-items:center;transition:background .2s;background:#06050466}
#outils button:hover{background:#3a2f18cc}#outils button:focus-visible{outline:2px solid var(--or);outline-offset:-2px}
#outils svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
#passer{opacity:0;pointer-events:none;transition:opacity .5s}.pret #passer,.lent #passer{opacity:1;pointer-events:auto}
#attente{position:absolute;inset:0;display:grid;place-items:center;transition:opacity .8s;pointer-events:none}#attente i{width:120px;height:1px;background:#f0cd8430;overflow:hidden}#attente i::after{content:"";display:block;height:100%;width:40%;background:var(--or);animation:va 1.3s ease-in-out infinite}
@keyframes va{0%{translate:-100% 0}100%{translate:250% 0}}
.pret #attente{opacity:0}#attente{align-content:center;gap:22px}#attente p{order:-1;font:500 clamp(24px,2.4vw,34px)/1.2 TFBodoni,Didot,serif;color:#f3e9d4;opacity:0;transition:opacity .9s}.lent #attente p{opacity:1}
#seuil{position:absolute;inset:0;width:100%;height:100%;display:none;place-items:center;padding:0 10vw;font:500 clamp(28px,7.6vw,46px)/1.16 TFBodoni,serif;text-wrap:balance;z-index:2}.pret.seuil #seuil{display:grid;animation:vient 1s both}.pret.seuil #c,.pret.seuil #accueil{opacity:0;transition:none}@keyframes vient{0%{opacity:0}}
#scene.sort{opacity:0;transition:opacity 1.6s cubic-bezier(.3,.1,.2,1);pointer-events:none;background:none}#scene.vite{transition:opacity .6s}
@media(max-width:700px),(orientation:portrait){#mots .cote{left:6vw;right:6vw;max-width:none;top:auto;bottom:11vh;translate:none;text-align:center;font-size:clamp(38px,10.5vw,64px)}#mots .bas,#mots .droite{text-align:center;bottom:12vh}#mots p{font-size:clamp(30px,8.4vw,54px)}#mots .petit{font-size:clamp(22px,6vw,40px)}#noms small{display:none}#noms b{font-size:17px}}
@media(prefers-reduced-motion:reduce){#attente i::after{animation:none;width:100%}}`,pu=`<section id="scene" aria-label="Ouverture de Haute Précision">
  <canvas id="c" aria-hidden="true"></canvas>
  <div id="images" hidden></div>
  <button id="cour" type="button" aria-label="Maintenir pour remonter la montre et lancer l'ouverture"></button>
  <div id="accueil"><h1>Haute Précision</h1><p id="aide">Maintiens la couronne pour la remonter.</p><div id="jauge"><i></i></div></div>
  <div id="voile"></div>
  <div id="noms" aria-hidden="true"></div>
  <div id="mots" aria-live="polite">
    <p class="bas" data-t="1,5">Voici la montre que tu vas construire.</p>
    <p class="bas droite" data-t="6.7,9.1">Douze pièces.</p>
    <p class="cent petit" data-t="10.3,13">Une par<br>semaine.</p>
    <p class="cent petit" data-t="14.35,16.5">Il manque<br>12 pièces<br>à ta montre.</p>
    <p class="cote" data-t="19.5,22.5">À toi de<br>les gagner.</p>
  </div>
  <button id="seuil" type="button">Monte le son, puis touche l’écran.</button>
  <div id="outils"><button id="son" type="button" aria-pressed="true" aria-label="Couper le son"></button><button id="passer" type="button">Passer</button></div>
  <div id="attente"><i></i><p>On allume l’atelier</p></div>
</section>`;var mu=i=>{let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer};window.tfEtabli=function({sons:i,images_:e,fin:t}){let n=document.createElement("div");n.id="tf-etabli",n.style.cssText="position:fixed;inset:0;z-index:2147483600;display:block",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","Ouverture de Haute Précision");let s=n.attachShadow({mode:"open"});s.innerHTML="<style>"+fu+"</style>"+pu,document.body.appendChild(n),n.tabIndex=-1,n.style.outline="none";try{window.focus()}catch{}n.focus({preventScroll:!0});let r=new AbortController,o=(x,D,k,z)=>x.addEventListener(D,k,{signal:r.signal,capture:!!z});for(let x of["keydown","keyup","pointerdown","pointerup","click","wheel","touchstart","touchmove","touchend"])n.addEventListener(x,D=>D.stopPropagation(),{passive:!0});let a=document.documentElement,l=a.style.overflow;a.style.overflow="hidden";let c=[...document.body.children].filter(x=>x!==n&&!x.inert&&!/^(SCRIPT|STYLE|LINK)$/.test(x.tagName));c.forEach(x=>x.inert=!0);let h=null;function u(){r.abort(),c.forEach(x=>x.inert=!1),a.style.overflow=l,n.remove();try{h&&(h.R.dispose(),h.R.forceContextLoss())}catch{}setTimeout(()=>{try{C.c&&C.c.close()}catch{}},2500),t&&t()}for(let[x,D,k]of[["TFBodoni",uu,"400 900"],["TFArchivo",du,"100 900"]])[...document.fonts].some(z=>z.family.replace(/"/g,"")===x)||document.fonts.add(new FontFace(x,mu(D),{weight:k}));let d=x=>s.querySelector(x),p=d("#scene"),g=d("#c"),S=(x,D=0,k=1)=>x<D?D:x>k?k:x,m=(x,D,k)=>(k=S((k-x)/(D-x)),k*k*(3-2*k)),f=["Lire un graphique","Gérer le risque","Décider à froid","Le day trading","Le swing","Lire les gros acteurs","Pourquoi la plupart perdent","Les émotions du marché","La discipline","Les séries noires","Prop firm et performance","À toi de jouer"],E=["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"];d("#noms").innerHTML=f.map((x,D)=>`<span><b>${E[D]}</b><small>${x}</small></span>`).join("");let T=[...s.querySelectorAll("#noms span")],_=[...s.querySelectorAll("#mots p")].map(x=>({p:x,t:x.dataset.t.split(",").map(Number)})),P=(x,D)=>{try{if(D===void 0)return localStorage.getItem(x);localStorage.setItem(x,D)}catch{return null}},C=(()=>{let x,D,k=P("tf_etabli_son")!=="0",z={},$=[],j,_e=!1,be=0,ae={bas:1,haut:1,remonte:1,tic:1,meca:1,musique:1},ve={};for(let ie in ae)ve[ie]=i.then(re=>mu(re[ie]));let De=(()=>{try{return new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(2,1,44100)}catch{return null}})(),Se={},ge=ie=>Se[ie]||(Se[ie]=ve[ie].then(re=>new Promise((ye,ce)=>{let ne=(De||x).decodeAudioData(re.slice(0),ye,ce);ne&&ne.catch&&ne.catch(ce)})).then(re=>z[ie]=re));if(De)for(let ie in ae)ge(ie).catch(()=>{});function Ne(){if(!x){let ie=window.AudioContext||window.webkitAudioContext;if(!ie)return;x=new ie,D=x.createGain(),D.gain.value=k?1:0;let re=x.createDynamicsCompressor();re.threshold.value=-9,re.ratio.value=6;let ye=x.createGain();ye.gain.value=1.3,D.connect(ye),ye.connect(re),re.connect(x.destination),x.onstatechange=()=>{x.state==="running"&&_e&&v==="film"&&C.film(Ue())};for(let ce in ae)ge(ce).catch(()=>{})}x.state!=="running"&&x.resume().catch(()=>{})}function F(ie,{v:re=1,quand:ye=0,de:ce=0,dur:ne,boucle:fe,fin:Pe,courbe:Ve,h:Xe=1}={}){if(!x||!z[ie])return null;let ot=x.createBufferSource(),_t=x.createGain(),Bt=x.currentTime+Math.max(0,ye);ot.buffer=z[ie],ot.playbackRate.value=Xe,fe&&(ot.loop=!0,fe>1&&(ot.loopStart=0,ot.loopEnd=fe-1));let It=x.currentTime+ye;if(ye<0&&(ce=fe>1?(ce-ye)%(fe-1):ce-ye),_t.gain.setValueAtTime(Ve?0:re,Bt),Pe){if(It+Pe[0]<=Bt)return null;_t.gain.setValueAtTime(re,It+Pe[0]),_t.gain.linearRampToValueAtTime(0,It+Pe[0]+Pe[1])}if(Ve){let Et=0;for(;Et<Ve.length-2&&It+Ve[Et+1][0]<=Bt;)Et++;let[In,on]=Ve[Et],[Mn,Wi]=Ve[Et+1];_t.gain.linearRampToValueAtTime(on+(Wi-on)*Math.min(1,Math.max(0,(Bt+.05-It-In)/(Mn-In))),Bt+.05);for(let[Is,Ar]of Ve.slice(Et+1))It+Is>Bt+.05&&_t.gain.linearRampToValueAtTime(Ar,It+Is);Pe=[Ve[Ve.length-1][0],0]}ot.connect(_t),_t.connect(D),ne?ot.start(Bt,ce,ne):ot.start(Bt,ce),Pe&&ot.stop(It+Pe[0]+Pe[1]+.05);let Qt={s:ot,q:_t};return $.push(Qt),ot.onended=()=>$=$.filter(Et=>Et!==Qt),Qt}return{get on(){return k},get c(){return x},get g(){return D},ouvre:Ne,seul:F,bascule(){k=!k,P("tf_etabli_son",k?"1":"0"),x&&D.gain.setTargetAtTime(k?1:0,x.currentTime,.08)},remonte(ie){if(x){if(ie&&!j){if(!z.remonte)return ge("remonte").then(()=>L&&C.remonte(!0)).catch(()=>{});j=F("remonte",{v:.62,boucle:1})}else if(!ie&&j){let re=j;j=null,re.q.gain.setTargetAtTime(0,x.currentTime,.03),re.s.stop(x.currentTime+.2)}}},film(ie=0){if(!x||x.state!=="running"){_e=!0;return}_e=!1;let re=[],ye=(fe,Pe,Ve,Xe)=>re.push(["meca",Ve,{v:Pe,de:fe*.11,dur:.105,h:Xe}]);ye(12,.9,0,.8),re.push(["tic",.1,{v:.5,boucle:1.79818594,fin:[5.5,.04],long:1}],["bas",6,{v:.72}],["haut",19.1,{v:.62}],["musique",0,{long:1,de:.55,courbe:[[0,0],[2.4,.5],[5.55,.5],[5.92,.2],[6.02,.76],[24.2,.76],[25.7,0]]}]);for(let fe=0;fe<12;fe++)ye(6+fe%6,.38,6.12+fe*.055,.95),ye(fe%6,.3,10.25+fe*.07,1);for(let fe=0;fe<9;fe++)ye(fe%6,.22,17+fe*.24,1);for(let fe=2;fe<=12;fe++)ye(6+fe%6,.13,19.95+fe*.13,1.05);let ce=([fe,Pe,Ve],Xe)=>{(Ve.long?Xe<24:Pe>Xe-.06)&&F(fe,{...Ve,quand:Pe-Xe})},ne=++be;for(let fe of re)z[fe[0]]?ce(fe,ie):ge(fe[0]).then(()=>{ne===be&&v==="film"&&ce(fe,Ue())}).catch(()=>{})},stop(ie=.4){$.forEach(re=>{try{re.q.gain.cancelScheduledValues(x.currentTime),re.q.gain.setTargetAtTime(0,x.currentTime,ie/3),re.s.stop(x.currentTime+ie+.1)}catch{}}),$=[],j=null,be++,_e=!1},dort(ie){x&&(ie?x.suspend():x.resume())}}})(),U=d("#son"),w=()=>{U.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.4L12 18.5v-13L7.4 9.5z"/>'+(C.on?'<path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.6a7.6 7.6 0 0 1 0 10.8"/>':'<path d="m16 9.8 4.6 4.6M20.6 9.8 16 14.4"/>')+"</svg>",U.setAttribute("aria-pressed",C.on),U.setAttribute("aria-label",C.on?"Couper le son":"Activer le son")};w(),U.onclick=()=>{C.ouvre(),C.bascule(),w()};let y=null,v="charge",R=0,L=!1,O=0,X=0,V=0,G=1,q=0,B=0,le=0,ee=0,se=0,Te=24.8,He=2.3,Ue=()=>((le||performance.now())-O)/1e3,We=matchMedia("(prefers-reduced-motion:reduce)").matches,Q=matchMedia("(pointer:coarse)").matches;function oe(){y&&y.taille(innerWidth,innerHeight,G)}o(window,"resize",()=>{oe(),y&&v!=="film"&&Ye()});function Ee(x){d("#voile").style.opacity=m(.7,1.8,x)*(1-m(4.8,5.8,x))+(innerWidth<innerHeight?m(19.2,20.2,x)*(1-m(22,22.8,x))*.7:0);for(let{p:D,t:[k,z]}of _){let $=m(k,k+.7,x)*(1-m(z-.45,z,x));D._o!==$&&(D._o=$,D.style.opacity=$,D.style.transform=`translateY(${(1-m(k,k+1.1,x))*16}px)`)}}let Ce={};function Re(x){let D=x>9.6&&x<14;T.forEach((k,z)=>{if(!D){k._o&&(k.style.opacity=0,k._o=0);return}y.ecran(z+1,Ce);let $=m(.8,1,Ce.v)*m(10+z*.09,10.4+z*.09,x)*(1-m(12.75,13.1,x));k._o=$,k.style.opacity=$,k.style.transform=`translate(${Ce.x*innerWidth}px,${Ce.y*innerHeight}px) translate(${Ce.c===1?"0,-50%":Ce.c===-1?"-100%,-50%":Ce.c?"-50%,-100%":"-50%,0"})`,k.style.textAlign=Ce.c===1?"left":Ce.c===-1?"right":"center"})}function Ye(){let x=v==="film"?X:-1;y.maj(x,{rem:Math.max(1e-4,1-Math.pow(1-R,1.25)),t:performance.now()/1e3%1e3}),y.image(),v==="film"&&Re(x)}function Qe(x){se=requestAnimationFrame(Qe);let D=Math.min(.1,(x-V)/1e3||0);if(V=x,!le){if(v==="attend"){if(L){let k=R;if(R=Math.min(1,R+D/He),Q&&(k*18|0)!==(R*18|0))try{navigator.vibrate?.(8)}catch{}R>=1&&I()}d("#jauge i").style.transform=`scaleX(${R})`}if(v==="film"&&(X=(x-O)/1e3,Ee(X),X>=Te))return he();if(Ye(),(D>0&&D<.1||v==="film")&&(B++,q+=D,B>=24)){let k=q/B;B=q=0,k>.026&&G>.62&&ee<6?(ee++,G=Math.max(.6,G*(k>.05?.66:.82)),oe()):k>.085&&G<=.62&&v==="attend"&&(cancelAnimationFrame(se),A())}}}function I(){v==="attend"&&(L=!1,C.remonte(!1),v="film",p.classList.add("joue"),d("#cour").blur(),O=performance.now(),P("tf_etabli_vu","1"),C.film())}function he(x){v!=="fini"&&(v="fini",P("tf_etabli_vu","1"),cancelAnimationFrame(se),clearTimeout(Be),x&&C.stop(.5),p.classList.add("sort"),x&&p.classList.add("vite"),setTimeout(()=>{u()},x?700:1700))}d("#passer").onclick=()=>he(!0);let te=d("#cour"),K=d("#aide").textContent,J=0,Me=0,ue=x=>{if(v==="attend"&&(C.ouvre(),L=!0,J=performance.now(),setTimeout(()=>L&&C.remonte(!0),30),x.pointerId!=null))try{te.setPointerCapture(x.pointerId)}catch{}},xe=()=>{C.c&&C.c.state!=="running"&&!document.hidden&&C.ouvre()};for(let x of["pointerup","touchend","click","keyup"])o(window,x,xe,!0);let Oe=()=>{L&&(L=!1,C.remonte(!1),v==="attend"&&performance.now()-J<260&&(R=Math.min(1,R+.16),++Me>0&&(d("#aide").textContent="Reste appuyé : elle se remonte."),R>=1&&I()))};te.addEventListener("pointerdown",ue),te.addEventListener("pointerup",Oe),te.addEventListener("pointercancel",Oe),te.addEventListener("contextmenu",x=>x.preventDefault()),te.addEventListener("keydown",x=>{(x.key===" "||x.key==="Enter")&&!x.repeat&&(x.preventDefault(),ue(x))}),te.addEventListener("keyup",x=>{(x.key===" "||x.key==="Enter")&&(x.preventDefault(),Oe())}),te.addEventListener("blur",Oe),o(window,"keydown",x=>{if(x.key==="Escape"&&v!=="fini")return x.stopPropagation(),he(!0);(x.key===" "||x.key==="Enter")&&!x.repeat&&!s.activeElement&&!p.classList.contains("seuil")&&(x.preventDefault(),te.onclick?te.click():ue(x))},!0),o(window,"keyup",x=>{(x.key===" "||x.key==="Enter")&&!s.activeElement&&Oe()},!0),Q&&!We&&p.classList.add("seuil"),d("#seuil").onclick=()=>{C.ouvre(),p.classList.remove("seuil"),setTimeout(()=>C.seul("bas",{v:.3}),350),V=performance.now()},o(document,"visibilitychange",()=>{document.hidden?(le=performance.now(),Oe(),C.dort(!0)):le&&(O+=performance.now()-le,V=performance.now(),le=0,C.dort(!1))});let Be=0;function A(){if(v==="fini")return;y=null,g.hidden=!0,p.classList.remove("seuil");let x=d("#images");x.hidden=!1,x.children.length||(x.innerHTML='<img alt="">'.repeat(4),e().then(z=>[...x.children].forEach(($,j)=>$.src=z[`${j+1}${innerWidth<innerHeight?"p":""}`]),()=>{}));let D=[...x.children],k=z=>D.forEach(($,j)=>$.classList.toggle("la",j===z));k(0),v="attend",p.classList.add("pret"),d("#aide").textContent="Touche la couronne pour commencer.",d("#jauge").hidden=!0,te.onclick=()=>{if(v!=="attend")return;C.ouvre(),v="film",p.classList.add("joue"),O=performance.now(),C.film(),P("tf_etabli_vu","1"),[[.1,0,2.6],[4.5,1,11.4],[9,2,15.4],[13.6,3,21],[18.4]].forEach(([$,j,_e],be)=>{Be=setTimeout(()=>{if(v==="film"){if(j==null)return he(!0);k(j),Ee(_e)}},$*1e3)})}}async function M(){if(setTimeout(()=>p.classList.add("lent"),1200),We)return A();try{await Promise.race([Promise.all([document.fonts.load("600 40px TFBodoni","Aé"),document.fonts.load("500 40px TFArchivo","Aé")]),new Promise(k=>setTimeout(k,2500))]);let x=document.createElement("canvas").getContext("webgl2");if(!x)throw 0;x.getExtension("WEBGL_lose_context")?.loseContext();let D=Q||innerWidth<700;y=h=hu(g,{petit:D}),G=Math.min(devicePixelRatio||1,D?1.6:1.75),!D&&innerWidth*innerHeight*G*G>36e5&&(G=Math.sqrt(36e5/innerWidth/innerHeight)),oe(),g.addEventListener("webglcontextlost",k=>{k.preventDefault(),cancelAnimationFrame(se),v==="film"?he(!0):A()}),await Promise.race([y.precharge(),new Promise((k,z)=>setTimeout(()=>z(new Error("trop long")),12e3))]);for(let k of[20,12,8]){if(v==="fini")return;y.maj(k,{}),y.image(),await new Promise(z=>setTimeout(z,0))}if(v==="fini")return;y.maj(-1,{rem:1e-4}),y.image(),v="attend",p.classList.add("pret"),V=performance.now(),se=requestAnimationFrame(Qe)}catch(x){console.warn(x),A()}}return M(),{range:u,get etat(){return v},get S(){return y},get Son(){return C},get T(){return X},get dpr(){return G},fige(){cancelAnimationFrame(se)},film(x){v="film",X=x,p.classList.add("joue"),Ee(x),Ye()}}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
